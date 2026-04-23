import { MAX_ITEMS } from '../data/constants';

export default function IntroScreen({ onStart }) {
  return (
    <div style={{ maxWidth: 640, margin: '0 auto', paddingTop: 40, textAlign: 'center' }}>
      <div style={{ fontSize: 80, marginBottom: 10 }}>{'🏔️'}</div>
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
        Aconcagua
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
        6961
      </h1>
      <div style={{ fontSize: 17, fontStyle: 'italic', color: '#78350f', marginTop: 16 }}>
        3 noches de trekking. Una mochila. 6.961 metros.
        <br />
        Llegá a la cumbre con energía, o no llegás.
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
          {'🏕️'} Son <strong>3 noches</strong> de trekking hasta la cumbre
          <br />
          {'🎒'} Elegís <strong>hasta {MAX_ITEMS} ítems</strong> de 10 para tu mochila
          <br />
          {'💧'} El agua <strong>no se gasta</strong> — siempre vuelve a la mochila
          <br />
          {'📉'} Empezás con <strong>100 de energía</strong>
          <br />
          {'📦'} La mochila solo se abre desde arriba
          <br />
          {'👉'} Vas a <strong>arrastrar cada ítem</strong> a tu mano para sacarlo
          <br />
          {'⛰️'} Vas a enfrentar <strong>situaciones</strong> subiendo al Aconcagua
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
        EMPEZAR {'→'}
      </button>
    </div>
  );
}
