import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import crypto from 'crypto';

export type InquiryStatus = 'New' | 'In Progress' | 'Completed' | 'Rejected';

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  message?: string;
  website?: string; // honeypot field
  source?: 'full-form' | 'quick-banner';
}

export interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  projectType: string;
  requirements: string;
  source: string;
  status: InquiryStatus;
  createdAt: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATA_DIR = path.join(process.cwd(), 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

// Simple in-memory rate limiter (max 5 submissions per minute per IP)
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }
  entry.count += 1;
  return false;
}

async function readInquiries(): Promise<StoredInquiry[]> {
  try {
    const raw = await fs.readFile(INQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function persistInquiry(inquiry: StoredInquiry): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const existing = await readInquiries();
  existing.push(inquiry);
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

async function sendNotificationEmail(inquiry: StoredInquiry): Promise<{
  sent: boolean;
  reason?: string;
}> {
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.TOREN_INQUIRY_EMAIL || 'hello@toren.dev';
  const fromAddress = process.env.RESEND_FROM_EMAIL || 'TOREN Inquiries <onboarding@resend.dev>';

  if (!apiKey) {
    return { sent: false, reason: 'RESEND_API_KEY is not configured.' };
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromAddress,
      to: [recipient],
      reply_to: inquiry.email,
      subject: `[TOREN Inquiry] ${inquiry.projectType} — ${inquiry.name}`,
      text: [
        `New TOREN Project Inquiry`,
        `ID: ${inquiry.id}`,
        `Status: ${inquiry.status}`,
        `Submitted: ${inquiry.createdAt}`,
        ``,
        `Name: ${inquiry.name}`,
        `Email: ${inquiry.email}`,
        `Project Type: ${inquiry.projectType}`,
        ``,
        `Requirements:`,
        inquiry.requirements,
      ].join('\n'),
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    return { sent: false, reason: `Resend error (${res.status}): ${errText}` };
  }

  return { sent: true };
}

export async function GET() {
  const inquiries = await readInquiries();
  return NextResponse.json({
    ok: true,
    count: inquiries.length,
    inquiries: [...inquiries].reverse(),
  });
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown';

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: 'Too many requests. Please wait a minute before trying again.' },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ContactPayload;

    // Honeypot spam protection
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: true, message: 'Thank you. Your inquiry has been received.' },
        { status: 200 }
      );
    }

    const source = body.source === 'quick-banner' ? 'quick-banner' : 'full-form';
    const name = (body.name ?? '').trim();
    const email = (body.email ?? '').trim();
    const phone = (body.phone ?? '').trim();
    const projectType = (body.projectType ?? '').trim();
    const requirements = (body.message ?? '').trim();

    if (source === 'quick-banner') {
      if (!email || !EMAIL_REGEX.test(email)) {
        return NextResponse.json(
          { ok: false, error: 'Please enter a valid email address.' },
          { status: 400 }
        );
      }
    } else {
      if (name.length < 2) {
        return NextResponse.json(
          { ok: false, error: 'Please enter your full name (at least 2 characters).' },
          { status: 400 }
        );
      }
      if (!email || !EMAIL_REGEX.test(email)) {
        return NextResponse.json(
          { ok: false, error: 'Please enter a valid email address.' },
          { status: 400 }
        );
      }
      if (requirements.length < 10) {
        return NextResponse.json(
          {
            ok: false,
            error: 'Please describe your project requirements (at least 10 characters).',
          },
          { status: 400 }
        );
      }
    }

    const inquiry: StoredInquiry = {
      id: crypto.randomUUID(),
      name: name || 'Quick Consultation Request',
      email,
      phone,
      projectType: projectType || 'General Inquiry',
      requirements: requirements || 'Requested a consultation via quick banner.',
      source,
      status: 'New',
      createdAt: new Date().toISOString(),
    };

    await persistInquiry(inquiry);

    const emailResult = await sendNotificationEmail(inquiry);

    return NextResponse.json(
      {
        ok: true,
        id: inquiry.id,
        status: inquiry.status,
        emailSent: emailResult.sent,
        emailNotice: emailResult.sent ? undefined : emailResult.reason,
        message: emailResult.sent
          ? 'Thank you. Your project inquiry has been saved and our team has been notified.'
          : 'Your project inquiry has been saved.',
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('Contact API error:', err);
    return NextResponse.json(
      { ok: false, error: 'Unable to process your inquiry right now. Please try again.' },
      { status: 500 }
    );
  }
}
