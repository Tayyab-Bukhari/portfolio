import PageShell from '@/components/layout/PageShell';
import Section from '@/components/common/Section';
import Icon from '@/components/common/Icon';
import CursorFX from '@/components/effects/CursorFX';
import MomentsGallery from '@/components/home/MomentsGallery';
import { home } from '@/data/home';

export const metadata = {
  title: 'Moments — Syed Tayyab Raza',
  description: 'Events, talks and team moments from Syed Tayyab Raza, mobile app developer.',
  openGraph: { title: 'Moments — Syed Tayyab Raza', description: 'Events, talks and team moments.', type: 'website' },
};

const links = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'moments', label: 'Moments', href: '#moments' },
  { id: 'contact', label: 'Contact' },
];

export default function MomentsPage() {
  return (
    <PageShell className="dev" base="/" links={links} switchTo={{ href: '/social-media/', label: 'Social Media' }}>
      <CursorFX />
      <div id="home" />
      <Section id="moments" icon="camera" eyebrow="Beyond code" title="All moments">
        <MomentsGallery items={home.gallery} />
        <div className="cta center">
          <a className="btn ghost" href="/"><Icon name="home" /> Back to the portfolio</a>
        </div>
      </Section>
    </PageShell>
  );
}
