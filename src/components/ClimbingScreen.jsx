import { ITEMS } from '../data/items';
import { SITUATIONS } from '../data/situations';
import { EFFORT_PER_REMOVAL } from '../data/constants';
import { useIsMobile } from '../hooks/useIsMobile';
import InteractiveBackpack from './InteractiveBackpack';
import DropZone from './DropZone';
import FloatingMessages from './FloatingMessages';

export default function ClimbingScreen({
  situation,
  situationIdx,
  backpackOrder,
  pulledOut,
  phase,
  energy,
  onPullItem,
  onContinue,
  showHint,
  floatingMessages,
}) {
  const isMobile = useIsMobile();
  const isDarkBg = ['oscuridad', 'noche'].includes(situation.id);
  const textColor = isDarkBg ? '#fef3c7' : '#451a03';
  const subTextColor = isDarkBg ? 'rgba(254,243,199,0.8)' : '#78350f';

  const neededItemId = ITEMS.find((i) => i.neededFor === situation.id)?.id;
  const neededItem = ITEMS.find((i) => i.id === neededItemId);
  const energyColor = energy > 60 ? '#10b981' : energy > 30 ? '#f59e0b' : '#ef4444';

  const extrasRemoved = pulledOut.filter((id) => id !== neededItemId).length;

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', color: textColor }}>
      <Header
        situation={situation}
        situationIdx={situationIdx}
        energy={energy}
        energyColor={energyColor}
        textColor={textColor}
        subTextColor={subTextColor}
        isMobile={isMobile}
      />

      <div style={{ textAlign: 'center', marginBottom: isMobile ? 12 : 16 }}>
        <div style={{ fontSize: isMobile ? 40 : 60, marginBottom: 2 }}>{situation.emoji}</div>
        <h2 style={{ fontSize: isMobile ? 24 : 34, margin: 0, fontWeight: 900, color: textColor }}>
          {situation.title}
        </h2>
        <div style={{ fontSize: isMobile ? 13 : 14, fontStyle: 'italic', color: subTextColor, marginTop: 4 }}>
          {situation.description}
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 300px',
          gap: isMobile ? 16 : 32,
          alignItems: 'start',
        }}
      >
        {isMobile && (
          <div>
            <InteractiveBackpack
              items={backpackOrder}
              onPullItem={onPullItem}
              showHint={showHint && phase === 'pull'}
              disabled={phase !== 'pull'}
            />
          </div>
        )}

        <div>
          {phase === 'pull' && (
            <PullPhase
              neededItem={neededItem}
              extrasRemoved={extrasRemoved}
              pulledOut={pulledOut}
              isDarkBg={isDarkBg}
              textColor={textColor}
              subTextColor={subTextColor}
              showHint={showHint}
            />
          )}

          {phase === 'used' && (
            <UsedPhase
              neededItem={neededItem}
              extrasRemoved={extrasRemoved}
              isDarkBg={isDarkBg}
              textColor={textColor}
              subTextColor={subTextColor}
              onContinue={onContinue}
            />
          )}

          {phase === 'missing' && (
            <MissingPhase
              neededItem={neededItem}
              situation={situation}
              isDarkBg={isDarkBg}
              textColor={textColor}
              onContinue={onContinue}
            />
          )}
        </div>

        {!isMobile && (
          <div>
            <InteractiveBackpack
              items={backpackOrder}
              onPullItem={onPullItem}
              showHint={showHint && phase === 'pull'}
              disabled={phase !== 'pull'}
            />
          </div>
        )}
      </div>

      <FloatingMessages messages={floatingMessages} />
    </div>
  );
}

function Header({ situation, situationIdx, energy, energyColor, textColor, subTextColor, isMobile }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 14,
        gap: isMobile ? 8 : 16,
      }}
    >
      <div>
        <div
          style={{
            fontFamily: 'monospace',
            fontSize: 10,
            letterSpacing: 3,
            color: subTextColor,
            textTransform: 'uppercase',
          }}
        >
          Altitud
        </div>
        <div style={{ fontSize: isMobile ? 16 : 22, fontWeight: 900, color: textColor }}>
          {situation.altitude}
        </div>
      </div>

      <div style={{ display: 'flex', gap: isMobile ? 4 : 6, flex: 1, justifyContent: 'center' }}>
        {SITUATIONS.map((_, i) => (
          <div
            key={i}
            style={{
              width: i === situationIdx ? (isMobile ? 14 : 20) : (isMobile ? 6 : 8),
              height: isMobile ? 6 : 8,
              borderRadius: 4,
              background: i <= situationIdx ? textColor : `${textColor}33`,
              transition: 'all 0.3s',
            }}
          />
        ))}
      </div>

      <div style={{ minWidth: isMobile ? 100 : 160, textAlign: 'right' }}>
        <div
          style={{
            fontFamily: 'monospace',
            fontSize: 10,
            letterSpacing: 3,
            color: subTextColor,
            textTransform: 'uppercase',
          }}
        >
          Energía
        </div>
        <div style={{ fontSize: isMobile ? 16 : 22, fontWeight: 900, color: energyColor }}>{energy}/100</div>
        <div
          style={{
            height: 6,
            background: `${textColor}22`,
            borderRadius: 3,
            marginTop: 4,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${energy}%`,
              height: '100%',
              background: energyColor,
              transition: 'width 0.5s',
              boxShadow: energy < 30 ? `0 0 10px ${energyColor}` : 'none',
            }}
          />
        </div>
      </div>
    </div>
  );
}

function PullPhase({ neededItem, extrasRemoved, pulledOut, isDarkBg, textColor, subTextColor, showHint }) {
  return (
    <>
      <div
        style={{
          background: isDarkBg ? 'rgba(254,243,199,0.1)' : 'rgba(69,26,3,0.08)',
          border: `2px solid ${isDarkBg ? 'rgba(254,243,199,0.25)' : 'rgba(69,26,3,0.2)'}`,
          padding: '16px 20px',
          borderRadius: 4,
          fontSize: 14,
          lineHeight: 1.6,
          marginBottom: 14,
        }}
      >
        <div
          style={{
            fontFamily: 'monospace',
            fontSize: 10,
            letterSpacing: 3,
            color: subTextColor,
            marginBottom: 6,
            textTransform: 'uppercase',
          }}
        >
          Necesitás
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 40 }}>{neededItem?.emoji}</span>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>{neededItem?.name}</div>
            <div style={{ fontSize: 12, color: subTextColor }}>
              Sacá ítems de la mochila hasta encontrarlo.
            </div>
          </div>
        </div>
      </div>

      <DropZone isDarkBg={isDarkBg} textColor={textColor} subTextColor={subTextColor} showHint={showHint} />

      {extrasRemoved > 0 && (
        <div
          style={{
            marginTop: 14,
            padding: '10px 14px',
            background: 'rgba(239,68,68,0.12)',
            border: '1px solid rgba(239,68,68,0.35)',
            borderRadius: 4,
            fontSize: 13,
            color: isDarkBg ? '#fca5a5' : '#991b1b',
            fontWeight: 700,
          }}
        >
          {'🔻'} {extrasRemoved} {extrasRemoved === 1 ? 'ítem sacado' : 'ítems sacados'} de más
          {' '}· -{extrasRemoved * EFFORT_PER_REMOVAL} energía
        </div>
      )}

      {pulledOut.length > 0 && (
        <div
          style={{
            marginTop: 14,
            padding: '10px 14px',
            background: isDarkBg ? 'rgba(254,243,199,0.06)' : 'rgba(69,26,3,0.05)',
            borderRadius: 4,
          }}
        >
          <div
            style={{
              fontFamily: 'monospace',
              fontSize: 10,
              letterSpacing: 2,
              color: subTextColor,
              marginBottom: 6,
              textTransform: 'uppercase',
            }}
          >
            En el piso
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {pulledOut.map((id, i) => {
              const item = ITEMS.find((it) => it.id === id);
              return (
                <div
                  key={i}
                  style={{
                    background: item.color,
                    color: '#fff',
                    padding: '4px 8px',
                    borderRadius: 3,
                    fontSize: 11,
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <span style={{ fontSize: 14 }}>{item.emoji}</span>
                  <span>{item.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}

function UsedPhase({ neededItem, extrasRemoved, isDarkBg, textColor, subTextColor, onContinue }) {
  return (
    <>
      <div
        style={{
          background: 'rgba(16,185,129,0.12)',
          border: '2px solid rgba(16,185,129,0.4)',
          padding: '20px 24px',
          borderRadius: 4,
          fontSize: 14,
          lineHeight: 1.7,
        }}
      >
        <div
          style={{
            fontFamily: 'monospace',
            fontSize: 10,
            letterSpacing: 3,
            color: '#10b981',
            marginBottom: 8,
            textTransform: 'uppercase',
          }}
        >
          {'✓'} Problema resuelto
        </div>
        <div style={{ fontSize: 16, fontWeight: 700, color: textColor, marginBottom: 8 }}>
          Usaste {neededItem?.emoji} {neededItem?.name}
        </div>
        {extrasRemoved === 0 && (
          <div style={{ fontSize: 13, color: isDarkBg ? '#6ee7b7' : '#065f46', fontWeight: 700 }}>
            {'🎯'} Lo tenías justo arriba. Cero esfuerzo extra.
          </div>
        )}
        {extrasRemoved === 1 && (
          <div style={{ fontSize: 13, color: isDarkBg ? '#fcd34d' : '#92400e', fontWeight: 700 }}>
            Tuviste que sacar 1 cosa. Pudo haber sido peor.
          </div>
        )}
        {extrasRemoved === 2 && (
          <div style={{ fontSize: 13, color: isDarkBg ? '#fb923c' : '#b45309', fontWeight: 700 }}>
            Sacaste 2 cosas. Este ítem debería haber estado más arriba.
          </div>
        )}
        {extrasRemoved >= 3 && (
          <div style={{ fontSize: 13, color: isDarkBg ? '#fca5a5' : '#991b1b', fontWeight: 700 }}>
            Sacaste {extrasRemoved} cosas. Perdiste mucha energía por mal orden.
          </div>
        )}
        {neededItem?.reusable && (
          <div
            style={{
              marginTop: 10,
              fontSize: 13,
              color: isDarkBg ? '#93c5fd' : '#1d4ed8',
              fontWeight: 700,
            }}
          >
            💧 La guardaste de vuelta en la mochila.
          </div>
        )}
        <div
          style={{
            marginTop: 10,
            fontSize: 12,
            color: subTextColor,
            fontStyle: 'italic',
          }}
        >
          Ahora guardás todo y seguís subiendo.
        </div>
      </div>

      <button
        onClick={onContinue}
        style={{
          width: '100%',
          background: '#10b981',
          color: '#fff',
          border: 'none',
          padding: '16px',
          fontFamily: 'inherit',
          fontSize: 14,
          fontWeight: 700,
          letterSpacing: 3,
          cursor: 'pointer',
          borderRadius: 2,
          marginTop: 14,
          boxShadow: '0 4px 0 #065f46',
        }}
        onMouseDown={(e) => (e.currentTarget.style.transform = 'translateY(2px)')}
        onMouseUp={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
      >
        SIGUIENTE {'→'}
      </button>
    </>
  );
}

function MissingPhase({ neededItem, situation, isDarkBg, textColor, onContinue }) {
  return (
    <>
      <div
        style={{
          background: 'rgba(239,68,68,0.12)',
          border: '2px solid rgba(239,68,68,0.4)',
          padding: '20px 24px',
          borderRadius: 4,
          fontSize: 14,
          lineHeight: 1.7,
        }}
      >
        <div
          style={{
            fontFamily: 'monospace',
            fontSize: 10,
            letterSpacing: 3,
            color: '#ef4444',
            marginBottom: 8,
            textTransform: 'uppercase',
          }}
        >
          {'✗'} No lo trajiste
        </div>
        <div style={{ fontSize: 16, fontWeight: 700, color: textColor, marginBottom: 8 }}>
          Te faltó {neededItem?.emoji} {neededItem?.name}
        </div>
        <div style={{ fontSize: 13, color: textColor, marginBottom: 10 }}>
          {situation.missingMessage}
        </div>
        <div
          style={{
            fontSize: 12,
            color: isDarkBg ? '#fca5a5' : '#991b1b',
            fontWeight: 700,
            fontFamily: 'monospace',
          }}
        >
          -{situation.missingPenalty} ENERGÍA
        </div>
      </div>

      <button
        onClick={onContinue}
        style={{
          width: '100%',
          background: '#451a03',
          color: '#fef3c7',
          border: 'none',
          padding: '16px',
          fontFamily: 'inherit',
          fontSize: 14,
          fontWeight: 700,
          letterSpacing: 3,
          cursor: 'pointer',
          borderRadius: 2,
          marginTop: 14,
          boxShadow: '0 4px 0 #292524',
        }}
        onMouseDown={(e) => (e.currentTarget.style.transform = 'translateY(2px)')}
        onMouseUp={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
      >
        SIGUIENTE {'→'}
      </button>
    </>
  );
}
