import { ITEMS } from '../data/items';
import { MAX_ITEMS } from '../data/constants';
import { useIsMobile } from '../hooks/useIsMobile';
import StaticBackpack from './StaticBackpack';
import FloatingMessages from './FloatingMessages';

export default function PackingScreen({ selected, onToggle, onMove, onStart, floatingMessages }) {
  const canStart = selected.length > 0;
  const isMobile = useIsMobile();

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', position: 'relative' }}>
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <div
          style={{
            fontFamily: 'monospace',
            fontSize: 11,
            letterSpacing: 4,
            color: '#92400e',
            textTransform: 'uppercase',
          }}
        >
          Paso 1 de 2 — {selected.length}/{MAX_ITEMS} ítems
        </div>
        <h2 style={{ fontSize: isMobile ? 28 : 38, margin: '6px 0 0', color: '#451a03', fontWeight: 900 }}>
          Armá tu mochila
        </h2>
        <div style={{ fontSize: 13, color: '#78350f', marginTop: 6, fontStyle: 'italic' }}>
          Elegí ítems y ordenalos con las flechas. Lo de arriba es lo primero que vas a sacar.
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 300px',
          gap: isMobile ? 20 : 32,
          alignItems: 'start',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: 'monospace',
              fontSize: 11,
              letterSpacing: 3,
              color: '#92400e',
              marginBottom: 10,
              textTransform: 'uppercase',
            }}
          >
            10 ítems disponibles
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? 'repeat(auto-fill, minmax(100px, 1fr))' : 'repeat(auto-fill, minmax(140px, 1fr))',
              gap: isMobile ? 8 : 10,
            }}
          >
            {ITEMS.map((item) => {
              const isPacked = selected.includes(item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => onToggle(item.id)}
                  style={{
                    background: isPacked ? '#451a03' : '#fef3c7',
                    color: isPacked ? '#fef3c7' : '#451a03',
                    border: `3px solid ${isPacked ? '#451a03' : item.color}`,
                    borderRadius: 4,
                    padding: isMobile ? '10px 6px' : '14px 10px',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    textAlign: 'center',
                    transition: 'all 0.15s',
                    boxShadow: isPacked ? 'none' : '0 3px 0 rgba(69,26,3,0.25)',
                    transform: isPacked ? 'translateY(3px)' : 'translateY(0)',
                  }}
                >
                  <div style={{ fontSize: isMobile ? 28 : 40, lineHeight: 1 }}>{item.emoji}</div>
                  <div style={{ fontSize: isMobile ? 11 : 13, fontWeight: 700, marginTop: 4 }}>{item.name}</div>
                  <div
                    style={{
                      fontFamily: 'monospace',
                      fontSize: 9,
                      letterSpacing: 1,
                      marginTop: 4,
                      opacity: 0.75,
                    }}
                  >
                    {isPacked ? '✓ AGREGADO' : 'AGREGAR'}
                  </div>
                </button>
              );
            })}
          </div>

          <div
            style={{
              marginTop: 16,
              padding: '12px 16px',
              background: 'rgba(69,26,3,0.06)',
              border: '1px dashed rgba(69,26,3,0.3)',
              borderRadius: 4,
              fontSize: 12,
              color: '#78350f',
              lineHeight: 1.6,
              fontStyle: 'italic',
            }}
          >
            {'💡'} Cuidado: no todos son útiles. Algunos solo pesan.
          </div>
        </div>

        <div>
          <div
            style={{
              fontFamily: 'monospace',
              fontSize: 11,
              letterSpacing: 3,
              color: '#92400e',
              marginBottom: 10,
              textTransform: 'uppercase',
              textAlign: 'center',
            }}
          >
            Tu mochila
          </div>
          <StaticBackpack items={selected} editable onMove={onMove} />
          <button
            onClick={onStart}
            disabled={!canStart}
            style={{
              width: '100%',
              background: canStart ? '#451a03' : 'rgba(69,26,3,0.3)',
              color: '#fef3c7',
              border: 'none',
              padding: '16px',
              fontFamily: 'inherit',
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: 3,
              cursor: canStart ? 'pointer' : 'not-allowed',
              borderRadius: 2,
              marginTop: 16,
              boxShadow: canStart ? '0 4px 0 #292524' : 'none',
            }}
          >
            A LA MONTAÑA {'→'}
          </button>
        </div>
      </div>

      <FloatingMessages messages={floatingMessages} />
    </div>
  );
}
