import { useState, type ReactNode } from 'react';
import Counter from '../reactbits/Counter';
import './Cotizador.css';

interface Props {
  tour: string;
  tel: string;
  minimo: number;
  vigencia: string;
  opciones: { nombre: string; precio: number; detalle?: string }[];
  menos?: ReactNode;
  mas?: ReactNode;
  whatsapp?: ReactNode;
}
const MAX = 40;
const pesos = (n: number) => `$${n.toLocaleString('en-US')}`;

export default function Cotizador({ tour, tel, minimo, vigencia, opciones, menos, mas, whatsapp }: Props) {
  const [op, setOp] = useState(0);
  const [n, setN] = useState(minimo);
  const total = opciones[op].precio * n;
  const msg = `Hola, quiero el tour ${tour} (${opciones[op].nombre}) para ${n} personas. Me sale en ${pesos(total)}. ¿Qué fechas tienen disponibles?`;

  return (
    <aside className="cotiza" aria-labelledby="cotiza-t">
      <h2 id="cotiza-t">Calcula tu salida</h2>
      {opciones.length > 1 ? (
        <fieldset>
          <legend>Elige tu recorrido</legend>
          {opciones.map((o, k) => (
            <label className="op" key={o.nombre}>
              <input type="radio" name="opcion" checked={k === op} onChange={() => setOp(k)} />
              <span className="op__n">
                {o.nombre}
                {o.detalle && <small>{o.detalle}</small>}
              </span>
              <b>{pesos(o.precio)}</b>
            </label>
          ))}
        </fieldset>
      ) : (
        <p className="unica">
          <span>{opciones[0].nombre}, por persona</span>
          <b>{pesos(opciones[0].precio)}</b>
        </p>
      )}
      <div className="cuantos">
        <span id="cuantos-l">Personas</span>
        <div className="paso" role="group" aria-labelledby="cuantos-l">
          <button type="button" aria-label="Una persona menos" disabled={n <= minimo} onClick={() => setN(n - 1)}>{menos}</button>
          <Counter className="paso__n" value={n} fontSize={30} fontWeight={600} fade={0.12} motionBlur={false} />
          <button type="button" aria-label="Una persona más" disabled={n >= MAX} onClick={() => setN(n + 1)}>{mas}</button>
        </div>
      </div>
      <dl className="total" aria-live="polite">
        <div className="t">
          <dt>Total</dt>
          <dd><Counter value={total} prefix="$" locale="en-US" fontSize="2.75rem" fontWeight={600} textColor="#ffc83d" fade={0.12} stagger={0.03} /></dd>
        </div>
        <div>
          <dt>Apartas con el 50 %</dt>
          <dd>{pesos(total / 2)}</dd>
        </div>
      </dl>
      <a className="btn" href={`https://wa.me/${tel}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener">
        {whatsapp}
        Pedir fecha por WhatsApp
      </a>
      <p className="chico">{vigencia}. Precios en pesos mexicanos.</p>
    </aside>
  );
}
