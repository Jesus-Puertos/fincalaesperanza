import MaskedHeading from '../reactbits/MaskedHeading';

export default function NombreGigante({ src }: { src: string }) {
  return (
    <MaskedHeading
      tag="p"
      text="La Esperanza"
      src={src}
      className="nombre-gigante"
      textScale={0.168}
      weight={600}
      tracking={-0.05}
      lineHeight={1.08}
      fillScale={1.2}
      brightness={1.05}
      saturation={1.1}
      parallax={30}
      drift={14}
      stagger={0.05}
      style={{ fontFamily: 'var(--f-display)',  }}
    />
  );
}
