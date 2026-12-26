import { useState } from 'react';
import TearTicket from '../reactbits/TearTicket';
import './Boletos.css';

interface Props {
  adulto: string;
  nino: string;
  camping: string;
  waDia: string;
  waCamping: string;
}

export default function Boletos({ adulto, nino, camping, waDia, waCamping }: Props) {
  const [cortado, setCortado] = useState<'dia' | 'camping' | null>(null);
  const [vuelta, setVuelta] = useState(0);
  const base = { width: 520, stubSize: 116, radius: 18, holes: 11, holeSize: 6, notch: 10, roughness: 1.4, tiltMax: 7, border: false, color: '#10210f' };

  return (
    <div className="boletos-rb">
      <TearTicket
        key={`d${vuelta}`}
        {...base}
        height={188}
        rotate={-2}
        background="#ffffff"
        stubBackground="#c84c00"
        ariaLabel="Cortar el boleto de acceso de día"
        onTear={() => setCortado('dia')}
        stub={<span className="talon talon--claro">Pasa al río</span>}
      >
        <div className="bol">
          <h3>Acceso de día</h3>
          <dl>
            <div><dt>Adulto</dt><dd>{adulto}</dd></div>
            <div><dt>Niño</dt><dd>{nino}</dd></div>
          </dl>
        </div>
      </TearTicket>
      <TearTicket
        key={`c${vuelta}`}
        {...base}
        height={188}
        rotate={1.5}
        background="#ffffff"
        stubBackground="#24561f"
        ariaLabel="Cortar el boleto de camping"
        onTear={() => setCortado('camping')}
        stub={<span className="talon talon--claro">Trae tu casa</span>}
      >
        <div className="bol">
          <h3>Camping</h3>
          <dl>
            <div><dt>Por persona</dt><dd>{camping}</dd></div>
          </dl>
          <p>Con río, alberca, sanitarios y regaderas.</p>
        </div>
      </TearTicket>
      <p className="bol-aviso" aria-live="polite">
        {cortado ? (
          <>
            <span>{cortado === 'dia' ? 'Boleto cortado. ¿Qué día vienes?' : 'Boleto cortado. ¿Cuándo acampas?'}</span>
            <a className="btn btn--sm" href={cortado === 'dia' ? waDia : waCamping} target="_blank" rel="noopener">
              Avísanos por WhatsApp
            </a>
            <button type="button" onClick={() => { setCortado(null); setVuelta(v => v + 1); }}>
              Sacar otro
            </button>
          </>
        ) : (
          <span>Jala el talón para cortar tu boleto.</span>
        )}
      </p>
    </div>
  );
}
