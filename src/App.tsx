/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCcw, User, CheckCircle2, XCircle } from 'lucide-react';

// Math Grade 4 Problem Generator
const generateQuestion = () => {
  const types = ['add', 'sub', 'mul', 'div'];
  const type = types[Math.floor(Math.random() * types.length)];
  let num1, num2, answer, question;

  switch (type) {
    case 'add':
      num1 = Math.floor(Math.random() * 900) + 100;
      num2 = Math.floor(Math.random() * 900) + 100;
      answer = num1 + num2;
      question = `${num1} + ${num2}`;
      break;
    case 'sub':
      num1 = Math.floor(Math.random() * 900) + 500;
      num2 = Math.floor(Math.random() * 400) + 100;
      answer = num1 - num2;
      question = `${num1} - ${num2}`;
      break;
    case 'mul':
      num1 = Math.floor(Math.random() * 20) + 10;
      num2 = Math.floor(Math.random() * 9) + 2;
      answer = num1 * num2;
      question = `${num1} × ${num2}`;
      break;
    case 'div':
      num2 = Math.floor(Math.random() * 9) + 2;
      answer = Math.floor(Math.random() * 20) + 2;
      num1 = answer * num2;
      question = `${num1} ÷ ${num2}`;
      break;
    default:
      question = "2 + 2";
      answer = 4;
  }

  // Generate variants
  let variants = [answer];
  while (variants.length < 3) {
    const offset = Math.floor(Math.random() * 20) - 10;
    const variant = answer + (offset === 0 ? 5 : offset);
    if (!variants.includes(variant) && variant > 0) {
      variants.push(variant);
    }
  }

  return {
    question,
    answer,
    variants: variants.sort(() => Math.random() - 0.5)
  };
};

export default function App() {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'end'>('start');
  const [position, setPosition] = useState(0); // -X to X
  const [qP1, setQP1] = useState(generateQuestion());
  const [qP2, setQP2] = useState(generateQuestion());
  const [feedbackP1, setFeedbackP1] = useState<'correct' | 'wrong' | null>(null);
  const [feedbackP2, setFeedbackP2] = useState<'correct' | 'wrong' | null>(null);
  const [winner, setWinner] = useState<'p1' | 'p2' | null>(null);

  const WIN_THRESHOLD = 5;

  const handleAnswer = (player: 1 | 2, selected: number) => {
    if (gameState !== 'playing') return;
    
    if (player === 1) {
      if (feedbackP1) return;
      if (selected === qP1.answer) {
        setFeedbackP1('correct');
        const newPos = position - 1;
        setPosition(newPos);
        setTimeout(() => {
          if (newPos <= -WIN_THRESHOLD) {
            setWinner('p1');
            setGameState('end');
          } else {
            setFeedbackP1(null);
            setQP1(generateQuestion());
          }
        }, 600);
      } else {
        setFeedbackP1('wrong');
        const newPos = position + 0.5;
        setPosition(newPos);
        setTimeout(() => {
          setFeedbackP1(null);
        }, 600);
      }
    } else {
      if (feedbackP2) return;
      if (selected === qP2.answer) {
        setFeedbackP2('correct');
        const newPos = position + 1;
        setPosition(newPos);
        setTimeout(() => {
          if (newPos >= WIN_THRESHOLD) {
            setWinner('p2');
            setGameState('end');
          } else {
            setFeedbackP2(null);
            setQP2(generateQuestion());
          }
        }, 600);
      } else {
        setFeedbackP2('wrong');
        const newPos = position - 0.5;
        setPosition(newPos);
        setTimeout(() => {
          setFeedbackP2(null);
        }, 600);
      }
    }
  };

  const resetGame = () => {
    setGameState('playing');
    setPosition(0);
    setWinner(null);
    setFeedbackP1(null);
    setFeedbackP2(null);
    setQP1(generateQuestion());
    setQP2(generateQuestion());
  };

  return (
    <div className="min-h-screen bg-sky-100 flex flex-col font-sans overflow-hidden">
      <header className="p-4 text-center">
        <h1 className="text-3xl font-black text-sky-800 uppercase tracking-tighter">
          Arqon Tortish <span className="text-orange-500">Matematikasi</span>
        </h1>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-4">
        {gameState === 'start' ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-12 rounded-[3rem] shadow-2xl text-center max-w-xl border-b-8 border-sky-200"
          >
            <div className="flex justify-center items-end gap-12 mb-10">
              <div className="flex flex-col items-center">
                <div className="w-20 h-24 bg-blue-600 rounded-t-3xl border-4 border-white shadow-lg" />
                <span className="mt-2 font-black text-blue-600 uppercase">1-O'yinchi</span>
              </div>
              <div className="text-4xl font-black text-sky-200 mb-10">VS</div>
              <div className="flex flex-col items-center">
                <div className="w-20 h-24 bg-red-600 rounded-t-3xl border-4 border-white shadow-lg" />
                <span className="mt-2 font-black text-red-600 uppercase">2-O'yinchi</span>
              </div>
            </div>
            <p className="text-xl text-gray-500 mb-10 font-medium italic">Matematika yordamida o'z kuchingizni sinab ko'ring!</p>
            <button 
              onClick={() => setGameState('playing')}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-black py-6 rounded-3xl transition-all shadow-xl text-2xl uppercase tracking-widest"
            >
              Boshladik!
            </button>
          </motion.div>
        ) : gameState === 'playing' ? (
          <div className="w-full max-w-6xl flex flex-col gap-8 h-full">
            
            {/* Visualizer - Landscape Arena */}
            <div className="relative w-full h-96 flex items-center justify-center bg-gradient-to-b from-sky-300 via-sky-200 to-green-100 rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl">
              
              {/* Sun */}
              <div className="absolute top-8 left-12 w-20 h-20 bg-yellow-300 rounded-full shadow-[0_0_50px_rgba(253,224,71,0.6)] animate-pulse">
                <div className="absolute inset-0 w-full h-full bg-yellow-400 rounded-full scale-90 blur-sm" />
              </div>

              {/* Birds - Group 1 */}
              <motion.div 
                animate={{ 
                  x: [-100, 1100],
                  y: [80, 40, 70]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute top-10 -left-20 z-0 opacity-40"
              >
                <div className="flex gap-6">
                  <div className="w-5 h-2 border-t-2 border-slate-700 rounded-[100%] rotate-[-10deg]" />
                  <div className="w-5 h-2 border-t-2 border-slate-700 rounded-[100%] rotate-[-10deg] mt-3" />
                </div>
              </motion.div>

              {/* Birds - Group 2 */}
              <motion.div 
                animate={{ 
                  x: [1100, -200],
                  y: [120, 150, 130]
                }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear', delay: 5 }}
                className="absolute top-20 -right-20 z-0 opacity-30"
              >
                <div className="flex gap-8">
                  <div className="w-4 h-2 border-t-2 border-slate-800 rounded-[100%] rotate-[15deg]" />
                  <div className="w-4 h-2 border-t-2 border-slate-800 rounded-[100%] rotate-[15deg] mb-2" />
                  <div className="w-4 h-2 border-t-2 border-slate-800 rounded-[100%] rotate-[15deg] mt-2" />
                </div>
              </motion.div>

              {/* Floating Clouds */}
              <motion.div 
                animate={{ x: [-20, 20, -20] }} 
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-10 left-20 opacity-60"
              >
                <div className="w-16 h-8 bg-white rounded-full blur-md" />
                <div className="w-12 h-12 bg-white rounded-full -mt-6 ml-4 blur-md" />
              </motion.div>
              
              <motion.div 
                animate={{ x: [20, -20, 20] }} 
                transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-20 right-32 opacity-40"
              >
                <div className="w-20 h-10 bg-white rounded-full blur-md" />
                <div className="w-14 h-14 bg-white rounded-full -mt-8 ml-6 blur-md" />
              </motion.div>

              {/* Mountains */}
              <div className="absolute inset-x-0 bottom-32 h-32 flex items-end justify-center gap-0 opacity-30 pointer-events-none">
                <div className="w-96 h-48 bg-slate-400 rotate-45 translate-y-24 translate-x-10 rounded-3xl" />
                <div className="w-80 h-64 bg-slate-500 rotate-45 translate-y-32 -translate-x-10 rounded-3xl" />
                <div className="w-96 h-48 bg-slate-400 rotate-45 translate-y-24 translate-x-20 rounded-3xl" />
              </div>

              {/* Roaming Sheep */}
              <motion.div 
                animate={{ x: [0, 60, 0] }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="absolute bottom-16 left-1/4 opacity-100 scale-75 z-10"
              >
                <div className="relative">
                  <div className="w-12 h-8 bg-white rounded-full shadow-md" />
                  <div className="absolute -left-2 top-1 w-5 h-5 bg-slate-100 rounded-full" />
                  <div className="absolute left-2 bottom-[-6px] flex gap-4">
                    <div className="w-1.5 h-3 bg-slate-800" />
                    <div className="w-1.5 h-3 bg-slate-800" />
                  </div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ x: [0, -50, 0] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear', delay: 2 }}
                className="absolute bottom-12 right-1/3 opacity-100 scale-[0.6] z-10"
              >
                <div className="relative">
                  <div className="w-12 h-8 bg-white rounded-full shadow-md" />
                  <div className="absolute -left-2 top-1 w-5 h-5 bg-slate-100 rounded-full" />
                  <div className="absolute left-2 bottom-[-6px] flex gap-4">
                    <div className="w-1.5 h-3 bg-slate-800" />
                    <div className="w-1.5 h-3 bg-slate-800" />
                  </div>
                </div>
              </motion.div>

              {/* Ground - Grass with details */}
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-green-300 to-green-200/40">
                <div className="absolute top-0 w-full h-2 bg-green-400/20" />
                {/* Decorative Flowers/Grass tufts */}
                <div className="absolute top-10 left-1/4 w-2 h-2 bg-yellow-400 rounded-full opacity-50" />
                <div className="absolute top-16 right-1/3 w-2 h-2 bg-pink-400 rounded-full opacity-50" />
                <div className="absolute bottom-10 left-1/3 w-3 h-3 bg-white rounded-full opacity-40 ml-20" />
              </div>

              {/* Trees */}
              <div className="absolute bottom-32 left-10 flex flex-col items-center opacity-40">
                <div className="w-12 h-12 bg-green-600 rounded-full" />
                <div className="w-8 h-10 bg-green-700 rounded-full -mt-6" />
                <div className="w-3 h-8 bg-amber-900 rounded-b-sm" />
              </div>
              <div className="absolute bottom-32 right-12 flex flex-col items-center opacity-40">
                <div className="w-10 h-10 bg-green-600 rounded-full" />
                <div className="w-6 h-8 bg-green-700 rounded-full -mt-5" />
                <div className="w-2 h-6 bg-amber-900 rounded-b-sm" />
              </div>

              <div className="absolute left-1/2 top-0 bottom-0 w-2 bg-white/40 z-0" />
              <div className="absolute w-[120%] h-6 bg-orange-950 border-y-2 border-orange-800 rounded-full shadow-lg" />
              
              <motion.div 
                animate={{ x: position * 50 }}
                className="absolute z-10 w-8 h-14 bg-red-600 rounded-xl shadow-2xl border-4 border-red-900"
              />

              {/* Character 1 (Blue) */}
              <motion.div 
                animate={{ 
                  x: (position * 50) - 160, 
                  rotateZ: position > 0 ? -20 : -10, // Lean back more if losing, stay leaned if winning
                  scale: feedbackP1 === 'correct' ? [1, 1.1, 1] : 1,
                  y: feedbackP1 === 'correct' ? [0, -10, 0] : 0
                }} 
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="absolute flex flex-col items-center"
              >
                 {/* Head */}
                 <div className="relative w-20 h-20 bg-blue-400 rounded-full border-4 border-white shadow-lg mb-[-12px] z-30 overflow-hidden">
                    {/* Traditional Uzbek Do'ppi (Chust Style) */}
                    <div className="absolute top-0 left-0 w-full h-7 bg-black z-40">
                      <div className="flex justify-around items-center h-full px-2">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="flex flex-col items-center opacity-90 scale-75">
                            {/* Kalampir Pattern */}
                            <div className="w-3 h-4 bg-white rounded-t-full rounded-bl-full rotate-[15deg] shadow-sm" />
                          </div>
                        ))}
                      </div>
                      <div className="absolute bottom-0 w-full h-[1px] bg-white/20" />
                    </div>
                    <div className="absolute top-8 left-5 w-2 h-2 bg-black rounded-full" />
                    <div className="absolute top-8 right-5 w-2 h-2 bg-black rounded-full" />
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-6 h-3 border-b-2 border-black/30 rounded-full" />
                 </div>
                 {/* Body + Arms */}
                 <div className="w-24 h-28 bg-slate-900 rounded-t-[2.5rem] shadow-xl border-x-4 border-t-4 border-white relative z-20 overflow-hidden">
                    {/* White Shirt Triangle */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-10 bg-white" 
                         style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }} />
                    {/* Blue Tie */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-14 bg-blue-600 shadow-sm"
                         style={{ clipPath: 'polygon(50% 0, 100% 20%, 50% 100%, 0 20%)' }} />
                    {/* Jacket Lapels */}
                    <div className="absolute top-0 left-2 w-8 h-20 bg-slate-800 rotate-[-10deg] origin-top-left border-r border-white/10" />
                    <div className="absolute top-0 right-2 w-8 h-20 bg-slate-800 rotate-[10deg] origin-top-right border-l border-white/10" />
                    
                    {/* Hand on rope */}
                    <div className="absolute -right-6 top-10 w-12 h-6 bg-slate-800 rounded-full border-2 border-white rotate-[-30deg]" />
                    <div className="absolute -right-4 top-14 w-10 h-6 bg-slate-800 rounded-full border-2 border-white rotate-[-20deg]" />
                 </div>
                 {/* Legs */}
                 <div className="flex gap-4 -mt-2">
                    <div className="w-8 h-12 bg-blue-700 rounded-b-xl border-x-4 border-b-4 border-white" />
                    <div className="w-8 h-12 bg-blue-700 rounded-b-xl border-x-4 border-b-4 border-white" />
                 </div>
                 <div className="absolute -top-16 px-4 py-1 bg-blue-600 text-white text-xs font-black rounded-full border-2 border-white shadow-lg uppercase">O'yinchi 1</div>
              </motion.div>

              {/* Character 2 (Red) */}
              <motion.div 
                animate={{ 
                  x: (position * 50) + 160, 
                  rotateZ: position < 0 ? 20 : 10,
                  scale: feedbackP2 === 'correct' ? [1, 1.1, 1] : 1,
                  y: feedbackP2 === 'correct' ? [0, -10, 0] : 0
                }} 
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="absolute flex flex-col items-center"
              >
                 {/* Head */}
                 <div className="relative w-20 h-20 bg-red-400 rounded-full border-4 border-white shadow-lg mb-[-12px] z-30 overflow-hidden">
                    {/* Traditional Uzbek Do'ppi (Chust Style) */}
                    <div className="absolute top-0 left-0 w-full h-7 bg-black z-40">
                      <div className="flex justify-around items-center h-full px-2">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="flex flex-col items-center opacity-90 scale-75">
                            {/* Kalampir Pattern */}
                            <div className="w-3 h-4 bg-white rounded-t-full rounded-bl-full rotate-[15deg] shadow-sm" />
                          </div>
                        ))}
                      </div>
                      <div className="absolute bottom-0 w-full h-[1px] bg-white/20" />
                    </div>
                    <div className="absolute top-8 left-5 w-2 h-2 bg-black rounded-full" />
                    <div className="absolute top-8 right-5 w-2 h-2 bg-black rounded-full" />
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-6 h-3 border-b-2 border-black/30 rounded-full" />
                 </div>
                 {/* Body + Arms */}
                 <div className="w-24 h-28 bg-slate-900 rounded-t-[2.5rem] shadow-xl border-x-4 border-t-4 border-white relative z-20 overflow-hidden">
                    {/* White Shirt Triangle */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-10 bg-white" 
                         style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }} />
                    {/* Red Tie */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-14 bg-red-600 shadow-sm"
                         style={{ clipPath: 'polygon(50% 0, 100% 20%, 50% 100%, 0 20%)' }} />
                    {/* Jacket Lapels */}
                    <div className="absolute top-0 left-2 w-8 h-20 bg-slate-800 rotate-[-10deg] origin-top-left border-r border-white/10" />
                    <div className="absolute top-0 right-2 w-8 h-20 bg-slate-800 rotate-[10deg] origin-top-right border-l border-white/10" />
                    
                    {/* Hand on rope */}
                    <div className="absolute -left-6 top-10 w-12 h-6 bg-slate-800 rounded-full border-2 border-white rotate-[30deg]" />
                    <div className="absolute -left-4 top-14 w-10 h-6 bg-slate-800 rounded-full border-2 border-white rotate-[20deg]" />
                 </div>
                 {/* Legs */}
                 <div className="flex gap-4 -mt-2">
                    <div className="w-8 h-12 bg-red-700 rounded-b-xl border-x-4 border-b-4 border-white" />
                    <div className="w-8 h-12 bg-red-700 rounded-b-xl border-x-4 border-b-4 border-white" />
                 </div>
                 <div className="absolute -top-16 px-4 py-1 bg-red-600 text-white text-xs font-black rounded-full border-2 border-white shadow-lg uppercase">O'yinchi 2</div>
              </motion.div>
            </div>

            {/* Split Screen Controls */}
            <div className="grid grid-cols-2 gap-12 flex-1 items-stretch">
              
              {/* Player 1 Area */}
              <div className={`p-8 rounded-[3rem] border-8 transition-all flex flex-col justify-between ${feedbackP1 === 'correct' ? 'bg-green-50 border-green-400' : feedbackP1 === 'wrong' ? 'bg-red-50 border-red-400' : 'bg-white/50 border-blue-200'}`}>
                <div className="text-6xl font-black text-center text-blue-900 mb-8 p-8 bg-white rounded-3xl shadow-sm">
                  {qP1.question}
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {qP1.variants.map((v, i) => (
                    <button
                      key={i}
                      disabled={!!feedbackP1}
                      onClick={() => handleAnswer(1, v)}
                      className="py-5 text-3xl font-black rounded-2xl transition-all shadow-lg bg-white hover:bg-blue-50 text-blue-800 disabled:opacity-50"
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              {/* Player 2 Area */}
              <div className={`p-8 rounded-[3rem] border-8 transition-all flex flex-col justify-between ${feedbackP2 === 'correct' ? 'bg-green-50 border-green-400' : feedbackP2 === 'wrong' ? 'bg-red-50 border-red-400' : 'bg-white/50 border-red-200'}`}>
                <div className="text-6xl font-black text-center text-red-900 mb-8 p-8 bg-white rounded-3xl shadow-sm">
                  {qP2.question}
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {qP2.variants.map((v, i) => (
                    <button
                      key={i}
                      disabled={!!feedbackP2}
                      onClick={() => handleAnswer(2, v)}
                      className="py-5 text-3xl font-black rounded-2xl transition-all shadow-lg bg-white hover:bg-red-50 text-red-800 disabled:opacity-50"
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`p-16 rounded-[4rem] shadow-2xl text-center max-w-xl ${winner === 'p1' ? 'bg-blue-50' : 'bg-red-50'}`}
          >
            <Trophy size={140} className={`mx-auto mb-8 drop-shadow-2xl ${winner === 'p1' ? 'text-blue-500' : 'text-red-500'}`} />
            <h2 className="text-5xl font-black mb-6 uppercase">
              {winner === 'p1' ? '1-O\'yinchi G\'olib!' : '2-O\'yinchi G\'olib!'}
            </h2>
            <button 
              onClick={resetGame}
              className={`w-full font-black py-6 rounded-3xl transition-all text-2xl text-white shadow-xl ${winner === 'p1' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-red-600 hover:bg-red-700'}`}
            >
              YANA O'YNAYMIZ!
            </button>
          </motion.div>
        )}
      </main>

      {/* Footer Decoration */}
      <footer className="p-4 text-center text-sky-500/50 text-sm">
        <p>© 2024 Matematik Poyga. Bilim - bu kuch!</p>
      </footer>

      {/* Decorative Floating Shapes */}
      <div className="fixed -bottom-20 -left-20 w-64 h-64 bg-green-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed -top-20 -right-20 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl pointer-events-none" />
    </div>
  );
}
