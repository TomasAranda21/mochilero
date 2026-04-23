import { MAX_ITEMS } from '../data/constants';
import { SITUATIONS } from '../data/situations';

export default function IntroScreen({ onStart }) {
  return (
    <div style={{ maxWidth: 640, margin: '0 auto', paddingTop: 40, textAlign: 'center' }}>
      <div style={{ fontSize: 80, marginBottom: 10 }}>{'\u{1F3D4}\uFE0F'}</div>
      <div
        style={{
          fontSize: 11,
          letterSpacing: 6,
          color: '#92400e',
          fontFamily: 'monospace',
          textTransform: 'uppercase',
          marginBottom: 6,
        }}
      >
        Trekking Trainer
      </div>
      <h1
        style={{
          fontSize: 84,
          fontWeight: 900,
          margin: 0,
          lineHeight: 0.95,
          color: '#451a03',
          letterSpacing: -4,
        }}
      >
        Mochilero
      </h1>
      <div style={{ fontSize: 17, fontStyle: 'italic', color: '#78350f', marginTop: 16 }}>
        Lleg\u00e1 a la cumbre con energ\u00eda.
        <br />
        Equivocarte cuesta caro.
      </div>

      <div
        style={{
          background: 'rgba(69,26,3,0.08)',
          border: '2px solid rgba(69,26,3,0.2)',
          padding: '18px 22px',
          borderRadius: 4,
          marginTop: 30,
          textAlign: 'left',
          fontSize: 14,
          lineHeight: 1.8,
          color: '#451a03',
        }}
      >
        <div
          style={{
            fontFamily: 'monospace',
            fontSize: 11,
            letterSpacing: 3,
            color: '#92400e',
            marginBottom: 12,
            textTransform: 'uppercase',
          }}
        >
          Las reglas
        </div>
        <div>
          {'\u{1F392}'} Eleg\u00eds <strong>hasta {MAX_ITEMS} \u00edtems</strong> de 10 para tu mochila
          <br />
          {'\u26A0\uFE0F'} Hay <strong>\u00edtems trampa</strong> que solo pesan y no sirven
          <br />
          {'\u{1F4C9}'} Empez\u00e1s con <strong>100 de energ\u00eda</strong>
          <br />
          {'\u{1F4E6}'} La mochila solo se abre desde arriba
          <br />
          {'\u{1F449}'} Vas a <strong>arrastrar cada \u00edtem</strong> a tu mano para sacarlo
          <br />
          {'\u26F0\uFE0F'} Vas a enfrentar <strong>{SITUATIONS.length} situaciones</strong> subiendo
        </div>
      </div>

      <button
        onClick={onStart}
        style={{
          background: '#451a03',
          color: '#fef3c7',
          border: 'none',
          padding: '18px 52px',
          fontFamily: 'inherit',
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: 3,
          cursor: 'pointer',
          borderRadius: 2,
          marginTop: 30,
          boxShadow: '0 4px 0 #292524',
        }}
        onMouseDown={(e) => (e.currentTarget.style.transform = 'translateY(2px)')}
        onMouseUp={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
      >
        EMPEZAR {'\u2192'}
      </button>
    </div>
  );
}
