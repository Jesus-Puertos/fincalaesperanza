import Topography from '../reactbits/Topography';

/** Curvas de nivel de la sierra. Se levantan bajo el cursor. */
export default function Relieve() {
  return (
    <Topography
      color="#ffc83d"
      lineCount={20}
      lineWidth={1.6}
      elevation={1.15}
      tilt={38}
      speed={0.12}
      morph={0.15}
      glow={0.3}
      fog={0.2}
      depthOfField={0}
      brightness={1.1}
      opacity={0.5}
      hoverEffect="lift"
      clickEffect="none"
      dpr={1.25}
    />
  );
}
