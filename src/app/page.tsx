import '@/components/toren/toren.css';
import { TorenHeader } from '@/components/toren/TorenHeader';
import { TorenHero } from '@/components/toren/TorenHero';
import { TorenAbout } from '@/components/toren/TorenAbout';
import { TorenApproach } from '@/components/toren/TorenApproach';
import { TorenProductsAndWork } from '@/components/toren/TorenProductsAndWork';
import { TorenServices } from '@/components/toren/TorenServices';
import { TorenContactAndFooter } from '@/components/toren/TorenContactAndFooter';

export default function HomePage() {
  return (
    <>
      <TorenHeader />
      <main>
        <TorenHero />
        <TorenAbout />
        <TorenApproach />
        <TorenProductsAndWork />
        <TorenServices />
        <TorenContactAndFooter />
      </main>
    </>
  );
}
