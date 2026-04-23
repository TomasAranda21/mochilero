import { ITEMS } from '../data/items';

export default function StaticBackpack({ items, editable = false, onMove = null }) {
  const itemObjs = items.map((id) => ITEMS.find((i) => i.id === id)).filter(Boolean);

  return (
    <div style={{ width: '100%', maxWidth: 280, margin: '0 auto', position: 'relative' }}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '15%',
          right: '15%',
          height: 18,
          background: 'linear-gradient(180deg, #451a03, #78350f)',
          borderRadius: '12px 12px 0 0',
          zIndex: 1,
        }}
      />
      <div
        style={{
          height: 28,
          background: 'linear-gradient(180deg, #78350f, #92400e)',
          borderRadius: '8px 8px 4px 4px',
          marginTop: 14,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'inset 0 -4px 8px rgba(0,0,0,0.3)',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <div style={{ width: '60%', height: 5, background: 'rgba(0,0,0,0.4)', borderRadius: 3 }} />
      </div>
      <div
        style={{
          background: 'linear-gradient(180deg, #a16207 0%, #854d0e 100%)',
          borderRadius: '4px 4px 22px 22px',
          boxShadow: 'inset 0 8px 16px rgba(0,0,0,0.3), 0 6px 16px rgba(0,0,0,0.25)',
          padding: '14px 12px',
          minHeight: 280,
          display: 'flex',
          flexDirection: 'column-reverse',
          gap: 5,
        }}
      >
        {itemObjs.length === 0 && (
          <div
            style={{
              color: 'rgba(254,243,199,0.5)',
              textAlign: 'center',
              fontStyle: 'italic',
              fontSize: 13,
              padding: 20,
            }}
          >
            Mochila vac\u00eda
          </div>
        )}
        {itemObjs.map((item, i) => {
          const isTop = i === itemObjs.length - 1;
          const isBottom = i === 0;
          return (
            <div
              key={item.id}
              style={{
                background: item.color,
                color: '#fff',
                padding: '8px 10px',
                borderRadius: 4,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 12,
                fontWeight: 700,
                boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                border: '2px solid rgba(0,0,0,0.15)',
              }}
            >
              <span style={{ fontSize: 20 }}>{item.emoji}</span>
              <span style={{ flex: 1 }}>{item.name}</span>
              {editable && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <button
                    onClick={() => onMove(item.id, 1)}
                    disabled={isTop}
                    style={{
                      background: 'rgba(0,0,0,0.3)',
                      border: 'none',
                      color: isTop ? 'rgba(255,255,255,0.3)' : '#fff',
                      cursor: isTop ? 'not-allowed' : 'pointer',
                      fontSize: 10,
                      padding: '1px 5px',
                      borderRadius: 2,
                      lineHeight: 1,
                    }}
                  >
                    {'\u25B2'}
                  </button>
                  <button
                    onClick={() => onMove(item.id, -1)}
                    disabled={isBottom}
                    style={{
                      background: 'rgba(0,0,0,0.3)',
                      border: 'none',
                      color: isBottom ? 'rgba(255,255,255,0.3)' : '#fff',
                      cursor: isBottom ? 'not-allowed' : 'pointer',
                      fontSize: 10,
                      padding: '1px 5px',
                      borderRadius: 2,
                      lineHeight: 1,
                    }}
                  >
                    {'\u25BC'}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
