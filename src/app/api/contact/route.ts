import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseServerClient } from '@/lib/supabase/server';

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

interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  project_type: string;
  requirements: string;
  source: string;
  status: InquiryStatus;
  created_at: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * In-memory rate limiter (max 5 submissions per minute per IP).
 * LIMITATION: In serverless/multi-instance deployments, memory is not shared
 * across instances; this provides best-effort per-instance protection only.
 */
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

async function sendNotificationEmail(inquiry: InquiryRecord): Promise<{
  sent: boolean;
  reason?: string;
}> {
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.TOREN_INQUIRY_EMAIL || 'torrenofficials@gmail.com';
  const fromAddress = process.env.RESEND_FROM_EMAIL || 'TOREN Inquiries <onboarding@resend.dev>';

  if (!apiKey) {
    return { sent: false, reason: 'Email notification is not configured.' };
  }

  try {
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
        subject: `[TOREN Inquiry] ${inquiry.project_type} — ${inquiry.name}`,
        text: [
          `New TOREN Project Inquiry`,
          `ID: ${inquiry.id}`,
          `Status: ${inquiry.status}`,
          `Submitted: ${inquiry.created_at}`,
          ``,
          `Name: ${inquiry.name}`,
          `Email: ${inquiry.email}`,
          `Project Type: ${inquiry.project_type}`,
          ``,
          `Requirements:`,
          inquiry.requirements,
        ].join('\n'),
      }),
    });

    if (!res.ok) {
      console.error(`Resend API error (${res.status})`);
      return { sent: false, reason: 'Email notification could not be delivered.' };
    }

    return { sent: true };
  } catch (err) {
    console.error('Resend request failed:', err);
    return { sent: false, reason: 'Email notification could not be delivered.' };
  }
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

    const supabase = getSupabaseServerClient();
    const insertPayload = {
      name: name || 'Quick Consultation Request',
      email,
      phone,
      project_type: projectType || 'General Inquiry',
      requirements: requirements || 'Requested a consultation via quick banner.',
      source,
      status: 'New' as InquiryStatus,
    };

    const { data, error } = await supabase
      .from('inquiries')
      .insert(insertPayload)
      .select('id, name, email, phone, project_type, requirements, source, status, created_at')
      .single();

    if (error || !data) {
      console.error('Supabase insert error:', error);
      return NextResponse.json(
        { ok: false, error: 'Unable to save your inquiry right now. Please try again.' },
        { status: 500 }
      );
    }

    const savedInquiry = data as InquiryRecord;
    const emailResult = await sendNotificationEmail(savedInquiry);

    return NextResponse.json(
      {
        ok: true,
        id: savedInquiry.id,
        status: savedInquiry.status,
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
