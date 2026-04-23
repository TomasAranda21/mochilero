export default function FloatingMessages({ messages }) {
  return (
    <div
      style={{
        position: 'fixed',
        top: 20,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 3000,
      }}
    >
      {messages.map((msg) => (
        <div
          key={msg.id}
          style={{
            background: msg.type === 'warn' ? '#ef4444' : '#451a03',
            color: '#fef3c7',
            padding: '10px 20px',
            borderRadius: 4,
            fontSize: 13,
            fontWeight: 700,
            marginBottom: 8,
            animation: 'slideDown 0.3s ease',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          }}
        >
          {msg.text}
        </div>
      ))}
      <style>{`
        @keyframes slideDown {
          from { transform: translateY(-20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
