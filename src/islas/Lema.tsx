import CurvedLoop from '../reactbits/CurvedLoop';

export default function Lema({ texto }: { texto: string }) {
  return (
    <CurvedLoop
      marqueeText={texto}
      className="lema-curvo"
      shape="wave"
      curveAmount={90}
      speed={1.1}
      fontSize={74}
      fontWeight={800}
      letterSpacing={-1.5}
      separator="✦"
      separatorColor="#ffffff"
      color="#c84c00"
      scrollBoost={0.6}
    />
  );
}
