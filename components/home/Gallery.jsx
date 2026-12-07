import Reveal from '@/components/effects/Reveal';
import Section from '@/components/common/Section';
import Icon from '@/components/common/Icon';
import { home } from '@/data/home';
import MomentsGallery from './MomentsGallery';

/** The first few moments, with a button to the page that shows all of them. */
export default function Gallery() {
  const featured = home.gallery.filter((photo) => photo.featured);
  const more = home.gallery.length - featured.length;

  return (
    <Section id="moments" icon="camera" eyebrow="Beyond code" title="Moments">
      <MomentsGallery items={featured} />
      <Reveal className="cta center">
        <a className="btn primary" href="/moments/">
          View all moments{more > 0 ? ` (${home.gallery.length})` : ''} <Icon name="arrow" />
        </a>
      </Reveal>
    </Section>
  );
}
