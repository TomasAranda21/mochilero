import { useState, useCallback } from 'react';

export function useFloatingMessages() {
  const [messages, setMessages] = useState([]);

  const addMessage = useCallback((text, type = 'info') => {
    const id = Math.random();
    setMessages((m) => [...m, { id, text, type }]);
    setTimeout(() => setMessages((m) => m.filter((x) => x.id !== id)), 2000);
  }, []);

  return { messages, addMessage };
}
