import { ITEMS } from '../data/items';
import { SITUATIONS } from '../data/situations';

export default function EndScreen({ victory, energy, log, selected, onRetry }) {
  const trapsBrought = selected
    .map((id) => ITEMS.find((i) => i.id === id))
    .filter((i) => i && i.isTrap);

  const successes = log.filter((l) => l.type === 'success');
  const misses = log.filter((l) => l.type === 'missing');
  const trapEntry = log.find((l) => l.type === 'trap_weight');

  let stars = 0;
  let title, subtitle;
  if (victory) {
    if (energy > 70) stars = 3;
    else if (energy > 40) stars = 2;
    else stars = 1;
    if (stars === 3) {
      title = 'MOCHILERO EXPERTO';
      subtitle = 'Llegaste a la cumbre con energ\u00eda de sobra. Sab\u00e9s empacar.';
    } else if (stars === 2) {
      title = 'MOCHILERO H\u00c1BIL';
      subtitle = 'Llegaste, pero con algunos tropiezos en el camino.';
    } else {
      title = 'MOCHILERO NOVATO';
      subtitle = 'Llegaste de milagro. La pr\u00f3xima, pens\u00e1 mejor qu\u00e9 llevar.';
    }
  } else {
    title = 'NO LLEGASTE';
    subtitle = 'Te quedaste sin energ\u00eda. Tuviste que bajar de la monta\u00f1a.';
  }

  return (
    <div style={{ maxWidth: 680, margin: '0 auto', paddingTop: 20 }}>
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <div
          style={{
            fontFamily: 'monospace',
            fontSize: 11,
            letterSpacing: 6,
            color: victory ? '#92400e' : '#991b1b',
            marginBottom: 8,
            textTransform: 'uppercase',
          }}
        >
          {victory ? 'Misi\u00f3n completada' : 'Misi\u00f3n fallida'}
        </div>
        {victory && (
          <div style={{ fontSize: 44, marginBottom: 4 }}>
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  color: i < stars ? '#f59e0b' : 'rgba(69,26,3,0.15)',
                  display: 'inline-block',
                  animation: i < stars ? `popIn 0.5s ease ${i * 0.2}s both` : 'none',
                }}
              >
                {'\u2605'}
              </span>
            ))}
          </div>
        )}
        {!victory && <div style={{ fontSize: 64, marginBottom: 4 }}>{'\u26F0\uFE0F'}</div>}
        <h1
          style={{
            fontSize: 44,
            margin: '0 0 6px',
            color: victory ? '#451a03' : '#7f1d1d',
            fontWeight: 900,
            letterSpacing: -2,
          }}
        >
          {title}
        </h1>
        <div style={{ fontSize: 15, fontStyle: 'italic', color: '#78350f' }}>{subtitle}</div>
      </div>

      <Stats energy={energy} successes={successes} />

      <div
        style={{
          background: 'rgba(69,26,3,0.08)',
          border: '2px solid rgba(69,26,3,0.2)',
          padding: '18px 22px',
          borderRadius: 4,
          marginBottom: 18,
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
          Qu\u00e9 aprendiste
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {trapsBrought.length > 0 && (
            <TrapLesson trapsBrought={trapsBrought} penalty={trapEntry?.penalty ?? 0} />
          )}

          {misses.map((m, idx) => (
            <MissLesson key={idx} miss={m} />
          ))}

          {successes
            .filter((s) => s.removalCount >= 2)
            .map((s, idx) => (
              <OrderLesson key={idx} success={s} />
            ))}

          {trapsBrought.length === 0 &&
            misses.length === 0 &&
            successes.every((s) => s.removalCount < 2) && (
              <div
                style={{
                  padding: '12px 14px',
                  background: 'rgba(16,185,129,0.1)',
                  border: '1px solid rgba(16,185,129,0.3)',
                  borderRadius: 4,
                  fontSize: 14,
                  fontWeight: 700,
                  color: '#065f46',
                  textAlign: 'center',
                }}
              >
                {'\u{1F3AF}'} Empacaste como un profesional. No hay nada que mejorar.
              </div>
            )}
        </div>
      </div>

      <div
        style={{
          padding: '14px 18px',
          background: 'rgba(69,26,3,0.08)',
          border: '2px dashed rgba(69,26,3,0.3)',
          borderRadius: 4,
          fontSize: 13,
          fontStyle: 'italic',
          color: '#451a03',
          textAlign: 'center',
          marginBottom: 20,
        }}
      >
        {'\u{1F4A1}'} <strong>Regla de oro:</strong> lo \u00faltimo que guard\u00e1s es lo primero que necesit\u00e1s.
        <br />
        Y cada gramo de m\u00e1s, te cuesta un paso menos.
      </div>

      <button
        onClick={onRetry}
        style={{
          width: '100%',
          background: '#451a03',
          color: '#fef3c7',
          border: 'none',
          padding: '16px',
          fontFamily: 'inherit',
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: 3,
          cursor: 'pointer',
          borderRadius: 2,
          boxShadow: '0 4px 0 #292524',
        }}
        onMouseDown={(e) => (e.currentTarget.style.transform = 'translateY(2px)')}
        onMouseUp={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
      >
        REINTENTAR
      </button>

      <style>{`
        @keyframes popIn {
          0% { transform: scale(0) rotate(-180deg); opacity: 0; }
          100% { transform: scale(1) rotate(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

function Stats({ energy, successes }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: 28, marginBottom: 22 }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: 3, color: '#92400e' }}>
          ENERG\u00cdA FINAL
        </div>
        <div
          style={{
            fontSize: 40,
            fontWeight: 900,
            color: energy > 40 ? '#10b981' : energy > 0 ? '#f59e0b' : '#ef4444',
            lineHeight: 1,
          }}
        >
          {energy}
        </div>
      </div>
      <div style={{ width: 1, background: 'rgba(69,26,3,0.2)' }} />
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: 3, color: '#92400e' }}>
          SITUACIONES OK
        </div>
        <div style={{ fontSize: 40, fontWeight: 900, color: '#451a03', lineHeight: 1 }}>
          {successes.length}/{SITUATIONS.length}
        </div>
      </div>
    </div>
  );
}

function TrapLesson({ trapsBrought, penalty }) {
  return (
    <div
      style={{
        padding: '12px 14px',
        background: 'rgba(239,68,68,0.08)',
        border: '1px solid rgba(239,68,68,0.25)',
        borderRadius: 4,
        fontSize: 13,
        lineHeight: 1.6,
      }}
    >
      <div style={{ fontWeight: 700, color: '#991b1b', marginBottom: 6 }}>
        {'\u26A0\uFE0F'} Cargaste peso muerto ({penalty} energ\u00eda)
      </div>
      {trapsBrought.map((t) => (
        <div key={t.id} style={{ color: '#451a03', marginTop: 4 }}>
          <span style={{ fontSize: 16, marginRight: 6 }}>{t.emoji}</span>
          <strong>{t.name}:</strong> {t.trapReason}
        </div>
      ))}
    </div>
  );
}

function MissLesson({ miss }) {
  const sit = SITUATIONS.find((s) => s.id === miss.situationId);
  const item = ITEMS.find((i) => i.id === miss.neededItem);
  return (
    <div
      style={{
        padding: '12px 14px',
        background: 'rgba(239,68,68,0.08)',
        border: '1px solid rgba(239,68,68,0.25)',
        borderRadius: 4,
        fontSize: 13,
        lineHeight: 1.6,
      }}
    >
      <div style={{ fontWeight: 700, color: '#991b1b', marginBottom: 4 }}>
        {sit?.emoji} Te falt\u00f3: {item?.name} (-{miss.penalty} energ\u00eda)
      </div>
      <div style={{ color: '#451a03' }}>{sit?.missingMessage}</div>
    </div>
  );
}

function OrderLesson({ success }) {
  const sit = SITUATIONS.find((s) => s.id === success.situationId);
  const item = ITEMS.find((i) => i.id === success.neededItem);
  return (
    <div
      style={{
        padding: '12px 14px',
        background: 'rgba(245,158,11,0.08)',
        border: '1px solid rgba(245,158,11,0.25)',
        borderRadius: 4,
        fontSize: 13,
        lineHeight: 1.6,
      }}
    >
      <div style={{ fontWeight: 700, color: '#92400e', marginBottom: 4 }}>
        {sit?.emoji} {item?.name} estaba muy abajo (-{success.effort} energ\u00eda)
      </div>
      <div style={{ color: '#451a03' }}>
        Sacaste {success.removalCount} cosas para llegar. Deber\u00eda haber estado m\u00e1s arriba.
      </div>
    </div>
  );
}
