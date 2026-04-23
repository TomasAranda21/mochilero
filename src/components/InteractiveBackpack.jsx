import { useState, useEffect } from 'react';
import { ITEMS } from '../data/items';

export default function InteractiveBackpack({ items, onPullItem, showHint, disabled }) {
  const itemObjs = items.map((id) => ITEMS.find((i) => i.id === id)).filter(Boolean);
  const topId = items[items.length - 1];
  const [dragging, setDragging] = useState(null);
  const [dragPos, setDragPos] = useState({ x: 0, y: 0 });
  const [isOverDrop, setIsOverDrop] = useState(false);

  const handlePointerDown = (itemId, e) => {
    if (disabled) return;
    if (itemId !== topId) return;
    e.preventDefault();
    setDragging(itemId);
    setDragPos({ x: e.clientX, y: e.clientY });
  };

  useEffect(() => {
    if (!dragging) return;

    const handleMove = (e) => {
      setDragPos({ x: e.clientX, y: e.clientY });
      const dropzone = document.getElementById('drop-zone');
      if (dropzone) {
        const rect = dropzone.getBoundingClientRect();
        const over =
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom;
        setIsOverDrop(over);
      }
    };

    const handleUp = (e) => {
      const dropzone = document.getElementById('drop-zone');
      if (dropzone) {
        const rect = dropzone.getBoundingClientRect();
        if (
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom
        ) {
          onPullItem(dragging);
        }
      }
      setDragging(null);
      setIsOverDrop(false);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [dragging, onPullItem]);

  const draggedItem = dragging ? ITEMS.find((i) => i.id === dragging) : null;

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
          position: 'relative',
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

        {itemObjs.map((item) => {
          const isTop = item.id === topId;
          const isDragged = item.id === dragging;
          const canPull = isTop && !disabled;
          return (
            <div
              key={item.id}
              onPointerDown={(e) => handlePointerDown(item.id, e)}
              style={{
                background: item.color,
                color: '#fff',
                padding: '10px 12px',
                borderRadius: 4,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 12,
                fontWeight: 700,
                boxShadow: canPull
                  ? '0 2px 4px rgba(0,0,0,0.3), 0 0 0 3px #fef3c7, 0 0 18px rgba(254,243,199,0.5)'
                  : '0 2px 4px rgba(0,0,0,0.3)',
                border: '2px solid rgba(0,0,0,0.15)',
                cursor: canPull ? 'grab' : 'not-allowed',
                opacity: isDragged ? 0.25 : 1,
                transform: canPull ? 'scale(1)' : 'scale(0.98)',
                touchAction: 'none',
                userSelect: 'none',
                animation: canPull && showHint ? 'wigglePull 1.5s ease-in-out infinite' : 'none',
              }}
            >
              <span style={{ fontSize: 20 }}>{item.emoji}</span>
              <span style={{ flex: 1 }}>{item.name}</span>
              {canPull && (
                <span
                  style={{
                    fontFamily: 'monospace',
                    fontSize: 9,
                    background: 'rgba(255,255,255,0.25)',
                    padding: '2px 6px',
                    borderRadius: 2,
                    letterSpacing: 1,
                  }}
                >
                  ARRASTR\u00c1
                </span>
              )}
            </div>
          );
        })}
      </div>

      {draggedItem && (
        <div
          style={{
            position: 'fixed',
            left: dragPos.x,
            top: dragPos.y,
            transform: `translate(-50%, -50%) rotate(${isOverDrop ? '0' : '-5'}deg) scale(${isOverDrop ? 1.1 : 1})`,
            background: draggedItem.color,
            color: '#fff',
            padding: '12px 16px',
            borderRadius: 4,
            fontSize: 13,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            boxShadow: isOverDrop
              ? '0 10px 30px rgba(0,0,0,0.5), 0 0 0 4px #10b981'
              : '0 8px 20px rgba(0,0,0,0.4), 0 0 0 3px #fef3c7',
            pointerEvents: 'none',
            zIndex: 2000,
            border: '2px solid rgba(0,0,0,0.2)',
            transition: 'transform 0.15s, box-shadow 0.15s',
          }}
        >
          <span style={{ fontSize: 24 }}>{draggedItem.emoji}</span>
          <span>{draggedItem.name}</span>
        </div>
      )}

      <style>{`
        @keyframes wigglePull {
          0%, 100% { transform: translateX(0) scale(1); }
          50% { transform: translateX(3px) scale(1.02); }
        }
      `}</style>
    </div>
  );
}
