import React, { useState, useEffect, useRef } from 'react';
import { SectionViewer, SectionHeader } from '../components/SectionViewer';

// --- Game Types ---
type CardType = 'ATTACK' | 'SKILL' | 'POWER';

interface Card {
  id: string;
  name: string;
  cost: number;
  type: CardType;
  value: number; // Dmg or Block
  description: string;
}

interface GameState {
  playerHp: number;
  playerMaxHp: number;
  playerBlock: number;
  playerMana: number;
  maxMana: number;
  chronoPoints: number;
  turnCount: number;
  
  enemyHp: number;
  enemyMaxHp: number;
  enemyIntent: 'ATTACK' | 'DEFEND' | 'BUFF';
  enemyIntentValue: number;

  deck: Card[];
  hand: Card[];
  discard: Card[];
  
  status: 'PLAYING' | 'VICTORY' | 'DEFEAT';
}

// --- Card Database ---
const CARDS: Record<string, Omit<Card, 'id'>> = {
  strike: { name: 'Time Strike', cost: 1, type: 'ATTACK', value: 6, description: 'Deal 6 damage.' },
  defend: { name: 'Barrier', cost: 1, type: 'SKILL', value: 5, description: 'Gain 5 Block.' },
  rewind_strike: { name: 'Echo Slash', cost: 0, type: 'ATTACK', value: 4, description: 'Deal 4 damage. Return to hand.' },
  blast: { name: 'Chrono Blast', cost: 2, type: 'ATTACK', value: 14, description: 'Deal 14 damage.' },
  charge: { name: 'Recharge', cost: 1, type: 'SKILL', value: 0, description: 'Gain 2 Mana.' },
};

const INITIAL_DECK = [
  ...Array(4).fill('strike'),
  ...Array(4).fill('defend'),
  'blast',
  'rewind_strike'
].map((key, i) => ({ ...CARDS[key], id: `card_${i}_${Date.now()}` }));

// --- Component ---
export const PlayablePrototype: React.FC = () => {
  // Game State
  const [state, setState] = useState<GameState>({
    playerHp: 50, playerMaxHp: 50, playerBlock: 0, playerMana: 3, maxMana: 3,
    chronoPoints: 3, turnCount: 1,
    enemyHp: 60, enemyMaxHp: 60, enemyIntent: 'ATTACK', enemyIntentValue: 8,
    deck: [...INITIAL_DECK].sort(() => Math.random() - 0.5),
    hand: [],
    discard: [],
    status: 'PLAYING'
  });

  // History Stack for Rewind (Snapshots of State at START of each turn)
  const [history, setHistory] = useState<GameState[]>([]);
  
  // Visual effects state
  const [feedback, setFeedback] = useState<{msg: string, type: 'dmg'|'block'|'heal'|'rewind'} | null>(null);

  // Initialize first hand
  useEffect(() => {
    drawCards(5);
    // Push initial state to history for Turn 1
    saveHistorySnapshot();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const saveHistorySnapshot = () => {
    setHistory(prev => [...prev, JSON.parse(JSON.stringify(state))]);
  };

  const drawCards = (count: number) => {
    setState(prev => {
      let newDeck = [...prev.deck];
      let newDiscard = [...prev.discard];
      const newHand = [...prev.hand];

      for (let i = 0; i < count; i++) {
        if (newDeck.length === 0) {
          if (newDiscard.length === 0) break;
          newDeck = [...newDiscard].sort(() => Math.random() - 0.5);
          newDiscard = [];
        }
        if (newDeck.length > 0) {
          newHand.push(newDeck.pop()!);
        }
      }
      return { ...prev, deck: newDeck, discard: newDiscard, hand: newHand };
    });
  };

  const playCard = (card: Card, index: number) => {
    if (state.status !== 'PLAYING') return;
    if (state.playerMana < card.cost) {
      showFeedback("Not enough Mana!", 'dmg');
      return;
    }

    // Effect Logic
    setState(prev => {
      let newState = { ...prev };
      newState.playerMana -= card.cost;
      
      // Move card to discard (unless special logic)
      const playedCard = newState.hand.splice(index, 1)[0];
      if (card.name !== 'Echo Slash') {
        newState.discard.push(playedCard);
      } else {
        newState.hand.push(playedCard); // Return to hand logic
      }

      // Apply effects
      if (card.type === 'ATTACK') {
        newState.enemyHp -= card.value;
        showFeedback(`-${card.value} HP`, 'dmg');
        if (newState.enemyHp <= 0) newState.status = 'VICTORY';
      } else if (card.type === 'SKILL') {
        if (card.name === 'Recharge') {
            newState.playerMana += 2;
            showFeedback(`+2 Mana`, 'heal');
        } else {
            newState.playerBlock += card.value;
            showFeedback(`+${card.value} Block`, 'block');
        }
      }

      return newState;
    });
  };

  const endTurn = () => {
    if (state.status !== 'PLAYING') return;

    // 1. Enemy Action
    let dmgTaken = 0;
    if (state.enemyIntent === 'ATTACK') {
      const dmg = state.enemyIntentValue;
      const blocked = Math.min(state.playerBlock, dmg);
      const unblocked = dmg - blocked;
      dmgTaken = unblocked;
      
      if (dmgTaken > 0) {
        setState(prev => {
            const hp = prev.playerHp - dmgTaken;
            return { ...prev, playerHp: hp, status: hp <= 0 ? 'DEFEAT' : 'PLAYING' };
        });
        showFeedback(`-${dmgTaken} Player HP`, 'dmg');
      } else {
        showFeedback("Blocked!", 'block');
      }
    }

    // 2. Prepare Next Turn
    setTimeout(() => {
        setState(prev => {
            if (prev.status !== 'PLAYING') return prev;

            // Discard hand
            const newDiscard = [...prev.discard, ...prev.hand];
            
            // New Enemy Intent
            const intents: ('ATTACK' | 'DEFEND')[] = ['ATTACK', 'DEFEND', 'ATTACK'];
            const nextIntent = intents[Math.floor(Math.random() * intents.length)];
            const nextVal = Math.floor(Math.random() * 5) + 6;

            const nextState = {
                ...prev,
                playerBlock: 0,
                playerMana: prev.maxMana,
                turnCount: prev.turnCount + 1,
                enemyIntent: nextIntent,
                enemyIntentValue: nextVal,
                hand: [],
                discard: newDiscard,
            };
            
            return nextState;
        });

        // 3. Draw Cards (needs to happen after state update in a real app, cheating a bit here with timeout/sequence)
        setTimeout(() => {
             drawCards(5);
             // CRITICAL: Save Snapshot for Rewind
             saveHistorySnapshot();
        }, 100);

    }, 600);
  };

  const rewindTurn = () => {
    if (state.chronoPoints <= 0) {
        showFeedback("No Chrono Points!", 'dmg');
        return;
    }
    if (history.length <= 1) {
        showFeedback("Cannot Rewind Further!", 'dmg');
        return;
    }

    // Pop the current state (which is the result of the last turn)
    // And revert to the one before it.
    const newHistory = [...history];
    newHistory.pop(); // Remove "current" invalid state
    const previousState = newHistory[newHistory.length - 1];

    if (previousState) {
        setState({
            ...previousState,
            chronoPoints: state.chronoPoints - 1 // Pay the cost
        });
        setHistory(newHistory);
        showFeedback("TIMELINE RESTORED", 'rewind');
    }
  };

  const showFeedback = (msg: string, type: 'dmg'|'block'|'heal'|'rewind') => {
    setFeedback({ msg, type });
    setTimeout(() => setFeedback(null), 1500);
  };

  // --- Render Helpers ---
  const HealthBar = ({ current, max, label, isPlayer }: any) => (
    <div className="w-full">
      <div className="flex justify-between text-xs uppercase font-bold text-gray-400 mb-1">
        <span>{label}</span>
        <span>{current}/{max}</span>
      </div>
      <div className="h-4 bg-gray-900 rounded-full overflow-hidden border border-gray-700">
        <div 
          className={`h-full transition-all duration-500 ${isPlayer ? 'bg-gradient-to-r from-green-600 to-green-400' : 'bg-gradient-to-r from-red-600 to-red-400'}`}
          style={{ width: `${Math.max(0, (current/max)*100)}%` }}
        ></div>
      </div>
    </div>
  );

  return (
    <SectionViewer title="Playable Prototype" subtitle="Core Loop & Rewind Mechanic Test">
        
        <div className="relative w-full max-w-4xl mx-auto aspect-video bg-[#0f0e13] rounded-xl overflow-hidden shadow-2xl border border-chrono-700">
            {/* Background Ambience */}
            <div className="absolute inset-0 bg-gradient-radial from-chrono-900/40 to-[#0f0e13] z-0"></div>

            {/* --- TOP HUD --- */}
            <div className="relative z-10 flex justify-between items-start p-6">
                
                {/* Player Stats */}
                <div className="w-48 bg-black/60 backdrop-blur-md p-3 rounded-lg border border-gray-700">
                    <HealthBar current={state.playerHp} max={state.playerMaxHp} label="You" isPlayer />
                    <div className="flex items-center mt-2 space-x-2">
                        <div className="flex items-center text-blue-400">
                            <span className="text-xl font-bold">{state.playerBlock}</span>
                            <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                        </div>
                        <div className="flex items-center text-yellow-400">
                            <span className="text-xl font-bold">{state.playerMana}/{state.maxMana}</span>
                            <span className="text-xs ml-1 font-bold uppercase tracking-widest">Mana</span>
                        </div>
                    </div>
                </div>

                {/* TIME BANK (Center) */}
                <div className="flex flex-col items-center">
                    <div className="text-xs text-chrono-300 font-bold tracking-widest uppercase mb-1">Time Bank</div>
                    <div className="flex space-x-1">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className={`w-3 h-8 rounded-sm transform skew-x-12 border ${i < state.chronoPoints ? 'bg-chrono-accent border-yellow-200 shadow-[0_0_10px_#ffd700]' : 'bg-gray-800 border-gray-700'}`}></div>
                        ))}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">Turn: {state.turnCount}</div>
                </div>

                {/* Enemy Stats */}
                <div className="w-48 bg-black/60 backdrop-blur-md p-3 rounded-lg border border-red-900/30">
                    <HealthBar current={state.enemyHp} max={state.enemyMaxHp} label="Void Construct" />
                    <div className="mt-2 flex items-center justify-end text-red-400">
                        <span className="text-sm mr-2 uppercase font-bold tracking-wide">{state.enemyIntent}</span>
                        <span className="text-xl font-bold">{state.enemyIntentValue}</span>
                        <svg className="w-5 h-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    </div>
                </div>
            </div>

            {/* --- BATTLEFIELD --- */}
            <div className="relative z-0 flex justify-between items-center px-32 h-48">
                {/* Player Sprite Placeholder */}
                <div className="w-24 h-24 bg-chrono-500 rounded-full shadow-[0_0_30px_rgba(122,101,144,0.5)] flex items-center justify-center animate-pulse-slow relative">
                    <span className="text-3xl">🧙‍♂️</span>
                    <div className="absolute -bottom-4 w-20 h-4 bg-black/50 blur-md rounded-[100%]"></div>
                </div>

                {/* Feedback Text Popups */}
                {feedback && (
                    <div className={`absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 text-4xl font-black italic tracking-tighter animate-slide-up 
                        ${feedback.type === 'dmg' ? 'text-red-500 text-shadow-red' : ''}
                        ${feedback.type === 'block' ? 'text-blue-400 text-shadow-blue' : ''}
                        ${feedback.type === 'heal' ? 'text-green-400' : ''}
                        ${feedback.type === 'rewind' ? 'text-chrono-accent text-shadow-gold text-5xl' : ''}
                    `}>
                        {feedback.msg}
                    </div>
                )}

                {/* Enemy Sprite Placeholder */}
                <div className="w-32 h-32 bg-gray-800 border-2 border-red-500/50 rounded-lg flex items-center justify-center shadow-[0_0_30px_rgba(255,0,0,0.2)] relative">
                    <span className="text-5xl grayscale opacity-80">👾</span>
                    <div className="absolute -bottom-4 w-24 h-4 bg-black/50 blur-md rounded-[100%]"></div>
                </div>
            </div>

            {/* --- CARD HAND --- */}
            <div className="absolute bottom-0 left-0 right-0 h-48 flex items-end justify-center pb-6 space-x-[-20px] z-20 overflow-hidden px-12">
                {state.hand.map((card, idx) => (
                    <button 
                        key={card.id}
                        onClick={() => playCard(card, idx)}
                        disabled={state.playerMana < card.cost}
                        className={`group relative w-32 h-44 rounded-xl bg-gray-200 text-gray-900 shadow-xl border-4 transition-all duration-300 transform hover:-translate-y-8 hover:z-30 hover:rotate-0 hover:scale-110 flex flex-col p-2 text-left
                        ${state.playerMana < card.cost ? 'opacity-50 cursor-not-allowed grayscale' : 'cursor-pointer hover:shadow-2xl'}
                        ${card.type === 'ATTACK' ? 'border-red-900 bg-red-100' : ''}
                        ${card.type === 'SKILL' ? 'border-blue-900 bg-blue-100' : ''}
                        `}
                        style={{ transform: `rotate(${(idx - (state.hand.length-1)/2) * 5}deg) translateY(${Math.abs((idx - (state.hand.length-1)/2) * 5)}px)` }}
                    >
                        {/* Cost Badge */}
                        <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center shadow-md border-2 border-white text-lg">
                            {card.cost}
                        </div>
                        
                        <div className="text-[10px] font-bold uppercase tracking-wide text-gray-500 mb-1">{card.type}</div>
                        <h4 className="font-bold text-sm leading-tight mb-2">{card.name}</h4>
                        <div className="flex-1 flex items-center justify-center">
                           <div className="text-3xl opacity-20">
                               {card.type === 'ATTACK' ? '⚔️' : '🛡️'}
                           </div>
                        </div>
                        <p className="text-xs font-medium text-center leading-tight">{card.description}</p>
                    </button>
                ))}
            </div>

            {/* --- CONTROLS --- */}
            <div className="absolute bottom-6 right-6 z-30 flex flex-col space-y-3">
                <button 
                    onClick={endTurn}
                    className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-800 text-white font-bold uppercase tracking-widest rounded shadow-lg hover:scale-105 transition-transform border border-red-400"
                >
                    End Turn
                </button>

                <button 
                    onClick={rewindTurn}
                    disabled={state.chronoPoints === 0 || history.length <= 1}
                    className={`px-4 py-2 flex items-center justify-center space-x-2 bg-chrono-900/90 backdrop-blur border border-chrono-accent text-chrono-accent font-bold uppercase text-xs rounded shadow-lg transition-all
                    ${(state.chronoPoints === 0 || history.length <= 1) ? 'opacity-50 cursor-not-allowed' : 'hover:bg-chrono-accent hover:text-black cursor-pointer'}
                    `}
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0019 16V8a1 1 0 00-1.6-.8l-5.333 4zM4.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0011 16V8a1 1 0 00-1.6-.8l-5.334 4z" /></svg>
                    <span>Rewind (-1 CP)</span>
                </button>
            </div>

            {/* --- GAME OVER OVERLAY --- */}
            {state.status !== 'PLAYING' && (
                <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center flex-col animate-fade-in">
                    <h2 className={`text-6xl font-black uppercase mb-4 ${state.status === 'VICTORY' ? 'text-chrono-accent' : 'text-red-600'}`}>
                        {state.status}
                    </h2>
                    <button 
                        onClick={() => window.location.reload()} 
                        className="px-8 py-3 bg-white text-black font-bold uppercase tracking-widest rounded hover:scale-105 transition-transform"
                    >
                        Play Again
                    </button>
                </div>
            )}
        </div>

        <div className="mt-8 text-center text-gray-500 text-sm italic">
            *This is a functional React prototype using the actual 'Time Bank' state logic defined in the Design Doc.*
        </div>
    </SectionViewer>
  );
};
