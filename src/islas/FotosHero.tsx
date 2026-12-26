import Stack from '../reactbits/Stack';

interface Foto {
  src: string;
  alt: string;
  lugar: string;
}

/** Pila de fotos impresas: se arrastran o cambian solas. */
export default function FotosHero({ fotos }: { fotos: Foto[] }) {
  return (
    <Stack
      layout="pile"
      spread={0.7}
      frame={10}
      frameColor="#ffffff"
      radius={14}
      autoplay
      autoplayDelay={4200}
      sendToBackOnClick
      cards={fotos.map(f => (
        <figure className="foto-hero" key={f.lugar}>
          <img src={f.src} alt={f.alt} draggable={false} fetchPriority="low" />
          <figcaption>{f.lugar}</figcaption>
        </figure>
      ))}
    />
  );
}
