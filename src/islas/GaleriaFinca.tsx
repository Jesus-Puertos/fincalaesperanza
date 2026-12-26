import { useEffect, useState } from 'react';
import AccordionGallery, { type AccordionGalleryItem } from '../reactbits/AccordionGallery';

export default function GaleriaFinca({ items }: { items: AccordionGalleryItem[] }) {
  const [vertical, setVertical] = useState(false);
  useEffect(() => {
    const mq = matchMedia('(max-width: 760px)');
    const on = () => setVertical(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return (
    <AccordionGallery
      items={items}
      defaultIndex={0}
      height={vertical ? 440 : 580}
      orientation={vertical ? 'vertical' : 'horizontal'}
      expandRatio={vertical ? 0.5 : 0.58}
      trigger={vertical ? 'click' : 'hover'}
      gap={vertical ? 8 : 12}
      radius={24}
      duration={0.9}
      tilt={vertical ? 0 : 6}
      parallax={0.8}
      grayscale={false}
      accentColor="#ffb020"
      overlayColor="#0f2a17"
      textColor="#ffffff"
    />
  );
}
