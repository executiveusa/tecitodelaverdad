'use client';

import './tea-box.css';

// The Edición 01 box, drawn in CSS 3D so the scroll can turn it and lift its lid.
// It is a design drawing, not a product photo: the copy around it says so. When
// the packaging renders exist, they replace the faces here (see tea-box.css).
// Motion reads custom properties set by the parent act:
//   --turn  rotation around Y, in degrees
//   --open  0 closed, 1 lid fully lifted
//   --rise  0 sachets inside, 1 sachets fully out

const SACHETS = ['001', '002', '003'];

export default function TeaBox({ edition, lang }) {
  const series = lang === 'en' ? 'Edition 01' : 'Edición 01';
  return (
    <div className="teabox" role="img" aria-label={lang === 'en'
      ? 'Design drawing of the Edition 01 box: black, with a gold T of Truth on the front and a gold wordmark on the lid.'
      : 'Dibujo del diseño de la caja de la Edición 01: negra, con la T de la Verdad en oro al frente y el nombre en oro en la tapa.'}>
      <div className="teabox__body">
        {/* Inside walls first, so the open box reads as hollow. */}
        <div className="teabox__face teabox__inner-back" />
        <div className="teabox__face teabox__floor" />
        <div className="teabox__face teabox__back" />
        <div className="teabox__face teabox__left" />
        <div className="teabox__face teabox__right"><span>TECITO DE LA VERDAD</span></div>

        {SACHETS.map((n, i) => (
          <div key={n} className="teabox__sachet" style={{ '--i': i }}>
            <span className="teabox__sachet-t">T</span>
            <span className="teabox__sachet-tag">N.º {n}</span>
          </div>
        ))}

        <div className="teabox__face teabox__front">
          <span className="teabox__rule" />
          <span className="teabox__t">T</span>
          <span className="teabox__front-line">{series} · {edition}</span>
        </div>

        <div className="teabox__lid">
          <div className="teabox__face teabox__lid-top">
            <span className="teabox__lid-mark">TECITO</span>
            <span className="teabox__lid-sub">DE LA VERDAD</span>
          </div>
          <div className="teabox__face teabox__lid-front"><span>CASA DE EDICIONES · CDMX</span></div>
          <div className="teabox__face teabox__lid-right" />
          <div className="teabox__face teabox__lid-left" />
          <div className="teabox__face teabox__lid-back" />
          <div className="teabox__face teabox__lid-under" />
        </div>
      </div>
    </div>
  );
}
