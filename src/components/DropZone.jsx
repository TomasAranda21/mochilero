export default function DropZone({ isDarkBg, textColor, subTextColor, showHint }) {
  return (
    <div
      id="drop-zone"
      style={{
        background: isDarkBg ? 'rgba(254,243,199,0.1)' : 'rgba(69,26,3,0.08)',
        border: `3px dashed ${isDarkBg ? 'rgba(254,243,199,0.5)' : 'rgba(69,26,3,0.4)'}`,
        borderRadius: 12,
        padding: '28px 20px',
        textAlign: 'center',
        minHeight: 180,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
        transition: 'all 0.2s',
        position: 'relative',
      }}
    >
      <div
        style={{
          fontSize: 56,
          animation: showHint ? 'handWave 1.5s ease-in-out infinite' : 'none',
        }}
      >
        {'\u270B'}
      </div>
      <div
        style={{
          fontFamily: 'monospace',
          fontSize: 11,
          letterSpacing: 3,
          color: subTextColor,
          textTransform: 'uppercase',
        }}
      >
        Solt\u00e1 ac\u00e1
      </div>
      <div style={{ fontSize: 13, color: textColor, maxWidth: 260 }}>
        Arrastr\u00e1 el \u00edtem <strong>resaltado</strong> de la mochila hasta tu mano
      </div>

      <style>{`
        @keyframes handWave {
          0%, 100% { transform: rotate(-5deg) scale(1); }
          50% { transform: rotate(10deg) scale(1.08); }
        }
      `}</style>
    </div>
  );
}
