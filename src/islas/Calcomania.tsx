import { useEffect, useState } from 'react';
import StickerPeel from '../reactbits/StickerPeel';

/** El logo como calcomanía: se despega y se puede mover. */
export default function Calcomania() {
  const [w, setW] = useState(0);
  useEffect(() => setW(innerWidth < 760 ? 190 : 300), []);
  return (
    <div className="calcomania" role="img" aria-label="Calcomanía con el logotipo de Finca La Esperanza">
      {w > 0 && (
        <StickerPeel imageSrc="/calcomania.png" width={w} rotate={10} peelDirection={35} backColor="#cfe0d9" lightingIntensity={0.35} />
      )}
    </div>
  );
}
