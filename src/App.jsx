import { useState, useEffect } from 'react';
import { ITEMS } from './data/items';
import { SITUATIONS } from './data/situations';
import { MAX_ITEMS, EFFORT_PER_REMOVAL, TRAP_WEIGHT_PENALTY } from './data/constants';
import { useFloatingMessages } from './hooks/useFloatingMessages';
import IntroScreen from './components/IntroScreen';
import PackingScreen from './components/PackingScreen';
import ClimbingScreen from './components/ClimbingScreen';
import EndScreen from './components/EndScreen';

export default function App() {
  const [screen, setScreen] = useState('intro');
  const [selected, setSelected] = useState([]);
  const [energy, setEnergy] = useState(100);
  const [situationIdx, setSituationIdx] = useState(0);
  const [backpackOrder, setBackpackOrder] = useState([]);
  const [pulledOut, setPulledOut] = useState([]);
  const [phase, setPhase] = useState('pull');
  const [log, setLog] = useState([]);
  const [showHint, setShowHint] = useState(true);
  const { messages: floatingMessages, addMessage } = useFloatingMessages();

  const toggleItem = (itemId) => {
    if (selected.includes(itemId)) {
      setSelected(selected.filter((id) => id !== itemId));
    } else if (selected.length < MAX_ITEMS) {
      setSelected([...selected, itemId]);
    } else {
      addMessage(`Máximo ${MAX_ITEMS} ítems`, 'warn');
    }
  };

  const moveItem = (itemId, direction) => {
    const idx = selected.indexOf(itemId);
    if (idx === -1) return;
    const newIdx = idx + direction;
    if (newIdx < 0 || newIdx >= selected.length) return;
    const newArr = [...selected];
    [newArr[idx], newArr[newIdx]] = [newArr[newIdx], newArr[idx]];
    setSelected(newArr);
  };

  const startClimb = () => {
    if (selected.length === 0) return;
    const trapItems = selected.filter((id) => ITEMS.find((i) => i.id === id)?.isTrap);
    const trapPenalty = trapItems.length * TRAP_WEIGHT_PENALTY;
    setEnergy(100 - trapPenalty);
    setSituationIdx(0);
    setBackpackOrder([...selected]);
    setPulledOut([]);
    setLog(
      trapItems.length > 0
        ? [{ type: 'trap_weight', items: trapItems, penalty: trapPenalty }]
        : []
    );
    setScreen('climbing');
    setPhase('pull');
  };

  useEffect(() => {
    if (screen !== 'climbing') return;
    const situation = SITUATIONS[situationIdx];
    const neededItemId = ITEMS.find((i) => i.neededFor === situation.id)?.id;
    if (!backpackOrder.includes(neededItemId)) {
      setPhase('missing');
      setEnergy((e) => Math.max(0, e - situation.missingPenalty));
      setLog((l) => [
        ...l,
        {
          type: 'missing',
          situationId: situation.id,
          neededItem: neededItemId,
          penalty: situation.missingPenalty,
        },
      ]);
    } else {
      setPhase('pull');
    }
    setPulledOut([]);
  }, [situationIdx, screen]);

  const pullOutItem = (itemId) => {
    if (backpackOrder.length === 0) return;
    const topItem = backpackOrder[backpackOrder.length - 1];
    if (itemId !== topItem) {
      addMessage('Solo podés sacar el de arriba', 'warn');
      return;
    }

    setShowHint(false);

    const situation = SITUATIONS[situationIdx];
    const neededItemId = ITEMS.find((i) => i.neededFor === situation.id)?.id;

    if (itemId === neededItemId) {
      const extrasRemovedBefore = pulledOut.length;
      setPulledOut((p) => [...p, itemId]);
      setBackpackOrder((b) => b.slice(0, -1));
      setPhase('used');
      setLog((l) => [
        ...l,
        {
          type: 'success',
          situationId: situation.id,
          neededItem: neededItemId,
          removalCount: extrasRemovedBefore,
          effort: extrasRemovedBefore * EFFORT_PER_REMOVAL,
        },
      ]);
    } else {
      setPulledOut((p) => [...p, itemId]);
      setBackpackOrder((b) => b.slice(0, -1));
      setEnergy((e) => Math.max(0, e - EFFORT_PER_REMOVAL));
    }
  };

  const repackAndContinue = () => {
    const situation = SITUATIONS[situationIdx];
    const neededItem = ITEMS.find((i) => i.neededFor === situation.id);
    const neededItemId = neededItem?.id;
    const extras = pulledOut.filter((id) => id !== neededItemId);
    extras.reverse();
    if (neededItem?.reusable) {
      extras.push(neededItemId);
    }
    setBackpackOrder((b) => [...b, ...extras]);

    if (situationIdx < SITUATIONS.length - 1) {
      setSituationIdx((i) => i + 1);
    } else {
      setScreen('victory');
    }
  };

  const continueAfterMissing = () => {
    if (energy <= 0) {
      setScreen('gameover');
      return;
    }
    if (situationIdx < SITUATIONS.length - 1) {
      setSituationIdx((i) => i + 1);
    } else {
      setScreen('victory');
    }
  };

  useEffect(() => {
    if (screen === 'climbing' && energy <= 0) {
      const t = setTimeout(() => setScreen('gameover'), 1200);
      return () => clearTimeout(t);
    }
  }, [energy, screen]);

  const resetGame = () => {
    setSelected([]);
    setEnergy(100);
    setSituationIdx(0);
    setBackpackOrder([]);
    setPulledOut([]);
    setLog([]);
    setPhase('pull');
    setShowHint(true);
    setScreen('intro');
  };

  const bg =
    screen === 'climbing'
      ? SITUATIONS[situationIdx].bg
      : 'linear-gradient(180deg, #fef3c7 0%, #fde68a 50%, #fcd34d 100%)';

  return (
    <div
      style={{
        minHeight: '100vh',
        background: bg,
        fontFamily: "'Georgia', 'Palatino', serif",
        color: '#1c1917',
        position: 'relative',
        transition: 'background 1.2s ease',
        padding: 20,
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          opacity: 0.06,
          background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          zIndex: 1000,
        }}
      />

      {screen === 'intro' && <IntroScreen onStart={() => setScreen('packing')} />}
      {screen === 'packing' && (
        <PackingScreen
          selected={selected}
          onToggle={toggleItem}
          onMove={moveItem}
          onStart={startClimb}
          floatingMessages={floatingMessages}
        />
      )}
      {screen === 'climbing' && (
        <ClimbingScreen
          situation={SITUATIONS[situationIdx]}
          situationIdx={situationIdx}
          backpackOrder={backpackOrder}
          pulledOut={pulledOut}
          phase={phase}
          energy={energy}
          onPullItem={pullOutItem}
          onContinue={phase === 'missing' ? continueAfterMissing : repackAndContinue}
          showHint={showHint}
          floatingMessages={floatingMessages}
        />
      )}
      {screen === 'victory' && (
        <EndScreen victory energy={energy} log={log} selected={selected} onRetry={resetGame} />
      )}
      {screen === 'gameover' && (
        <EndScreen victory={false} energy={energy} log={log} selected={selected} onRetry={resetGame} />
      )}
    </div>
  );
}
