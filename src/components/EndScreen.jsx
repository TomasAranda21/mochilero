import { ITEMS } from '../data/items';
import { SITUATIONS } from '../data/situations';
import { useIsMobile } from '../hooks/useIsMobile';

export default function EndScreen({ victory, energy, log, selected, onRetry }) {
  const isMobile = useIsMobile();
  const trapsBrought = selected
    .map((id) => ITEMS.find((i) => i.id === id))
    .filter((i) => i && i.isTrap);

  const successes = log.filter((l) => l.type === 'success');
  const misses = log.filter((l) => l.type === 'missing');

  let stars = 0;
  let title, subtitle;
  if (victory) {
    if (energy > 70) stars = 3;
    else if (energy > 40) stars = 2;
    else stars = 1;
    if (stars === 3) {
      title = 'CUMBRE — 6.961 m';
      subtitle = 'Llegaste al Aconcagua con energía de sobra. Sabés empacar.';
    } else if (stars === 2) {
      title = 'CUMBRE — 6.961 m';
      subtitle = 'Llegaste, pero con algunos tropiezos en el camino.';
    } else {
      title = 'CUMBRE — 6.961 m';
      subtitle = 'Llegaste de milagro. La próxima, pensá mejor qué llevar.';
    }
  } else {
    title = 'NO LLEGASTE';
    subtitle = 'Te quedaste sin energía. Tuviste que bajar de la montaña.';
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
          {victory ? 'Misión completada' : 'Misión fallida'}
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
                {'★'}
              </span>
            ))}
          </div>
        )}
        {!victory && <div style={{ fontSize: 64, marginBottom: 4 }}>{'⛰️'}</div>}
        <h1
          style={{
            fontSize: isMobile ? 28 : 44,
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

      <Stats energy={energy} successes={successes} isMobile={isMobile} />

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
          Qué aprendiste
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {trapsBrought.length > 0 && (
            <TrapLesson trapsBrought={trapsBrought} />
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
                {'🎯'} Empacaste como un profesional. No hay nada que mejorar.
              </div>
            )}
        </div>
      </div>

      <OptimalOrder isMobile={isMobile} />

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
        {'💡'} <strong>Regla de oro:</strong> lo último que guardás es lo primero que necesitás.
        <br />
        Y cada gramo de más, te cuesta un paso menos.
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

function Stats({ energy, successes, isMobile }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: isMobile ? 20 : 28, marginBottom: 22 }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: 3, color: '#92400e' }}>
          ENERGÍA FINAL
        </div>
        <div
          style={{
            fontSize: isMobile ? 30 : 40,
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
        <div style={{ fontSize: isMobile ? 30 : 40, fontWeight: 900, color: '#451a03', lineHeight: 1 }}>
          {successes.length}/{SITUATIONS.length}
        </div>
      </div>
    </div>
  );
}

function TrapLesson({ trapsBrought }) {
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
        {'⚠️'} Trajiste {trapsBrought.length === 1 ? 'un ítem inútil' : `${trapsBrought.length} ítems inútiles`} — te ocuparon lugar en la mochila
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
        {sit?.emoji} Te faltó: {item?.name} (-{miss.penalty} energía)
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
        {sit?.emoji} {item?.name} estaba muy abajo (-{success.effort} energía)
      </div>
      <div style={{ color: '#451a03' }}>
        Sacaste {success.removalCount} cosas para llegar. Debería haber estado más arriba.
      </div>
    </div>
  );
}

function OptimalOrder({ isMobile }) {
  // Optimal: items in reverse situation order (first needed on top)
  const optimalItems = SITUATIONS.map((sit) =>
    ITEMS.find((i) => i.neededFor === sit.id)
  ).reverse();

  return (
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
        Orden óptimo de la mochila
      </div>

      <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: 20, alignItems: 'start' }}>
        <div style={{ flex: isMobile ? 'none' : '0 0 220px', width: isMobile ? '100%' : 'auto' }}>
          <div
            style={{
              background: 'linear-gradient(180deg, #a16207 0%, #854d0e 100%)',
              borderRadius: '4px 4px 16px 16px',
              padding: '10px 8px',
              display: 'flex',
              flexDirection: 'column-reverse',
              gap: 4,
            }}
          >
            {optimalItems.map((item, i) => {
              const isTop = i === optimalItems.length - 1;
              return (
                <div
                  key={item.id}
                  style={{
                    background: item.color,
                    color: '#fff',
                    padding: '6px 8px',
                    borderRadius: 3,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 11,
                    fontWeight: 700,
                    border: '1px solid rgba(0,0,0,0.15)',
                  }}
                >
                  <span style={{ fontSize: 16 }}>{item.emoji}</span>
                  <span style={{ flex: 1 }}>{item.name}</span>
                  {isTop && (
                    <span
                      style={{
                        fontFamily: 'monospace',
                        fontSize: 8,
                        background: 'rgba(255,255,255,0.3)',
                        padding: '1px 4px',
                        borderRadius: 2,
                      }}
                    >
                      ARRIBA
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ fontSize: 13, lineHeight: 1.7, color: '#451a03' }}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>
              ¿Por qué este orden?
            </div>
            <div style={{ marginBottom: 6 }}>
              <strong>💧 Agua arriba de todo</strong> — Es lo primero que necesitás (sed a las 2 horas).
              Además es reutilizable: siempre vuelve a la mochila, así que va a quedar arriba
              el resto del viaje.
            </div>
            <div style={{ marginBottom: 6 }}>
              <strong>📦 Cada ítem en orden de uso</strong> — Snacks segundo (hambre llega antes que el frío),
              buzo tercero, botiquín cuarto... Cuanto antes lo necesitás, más arriba va.
            </div>
            <div style={{ marginBottom: 6 }}>
              <strong>⛺ Carpa al fondo</strong> — Solo la usás la última noche.
              Dejarla abajo de todo evita sacarla y meterla cada vez.
            </div>
            <div>
              <strong>🚫 Cero trampas</strong> — Game Boy, birra y zapatillas extra solo pesan.
              Cada ítem trampa te ocupa un lugar que necesitás.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
