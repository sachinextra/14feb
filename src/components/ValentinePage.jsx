import React, { useState } from 'react';
import confetti from 'canvas-confetti';

const ValentinePage = () => {
  const [step, setStep] = useState(1); 
  const [introNoCount, setIntroNoCount] = useState(0);
  const [noButtonPos, setNoButtonPos] = useState({ top: '55%', left: '60%' });
  const [proposalNoStep, setProposalNoStep] = useState(0);

  const fireConfetti = () => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);
      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  const handleFinalYes = () => {
    setStep(4); 
    fireConfetti();
  };

  const introTaunts = [
    "Arey aise kaise nahi jaanti? 🙄",
    "itni jaldi bhool gaye aap 😭",
    "hawww... 💀",
    "dont lie gurl, upar wala button dabao! 👉",
    "its over 😭"
  ];

  const proposalTaunts = [
    "No", 
    "No ???? Sach mai ????",
    "Madddd???? 🙄",
    "Juthhhhhhhhh!!",
    "Kya itna bura hu mai maaaaa??? 🥺",
    "cancel button ??...",
    "try again ??",
    "you sure??",
    "Rasmalai khilaoga❤️"
  ];

  const moveNoButton = () => {
    const randomTop = Math.floor(Math.random() * 75) + 10;
    const randomLeft = Math.floor(Math.random() * 75) + 10;
    setNoButtonPos({ top: `${randomTop}%`, left: `${randomLeft}%` });
    if (proposalNoStep < proposalTaunts.length - 1) {
        setProposalNoStep(prev => prev + 1);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-200 via-red-50 to-pink-100 p-6 font-sans text-center overflow-hidden">
      
      {/* STEP 1: INTRO */}
      {step === 1 && (
        <div className="bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-2xl border-2 border-pink-200 w-full max-w-md animate-in fade-in zoom-in duration-500">
          <div className="text-6xl mb-6 animate-bounce">👋</div>
          <h2 className="text-3xl font-extrabold text-gray-800 mb-2">Hii, Sachin this side!</h2>
          <p className="text-xl text-gray-600 mb-8 font-medium italic">Do you know me?</p>
          
          {introNoCount > 0 && (
            <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl animate-pulse font-bold border-l-4 border-red-500 shadow-sm text-sm">
              {introTaunts[(introNoCount - 1) % introTaunts.length]}
            </div>
          )}

          <div className="flex flex-col gap-4">
            <button 
              onClick={() => setStep(2)}
              className="w-full bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-2xl font-bold text-xl shadow-lg transition-all hover:scale-105 active:scale-95"
            >
              Yes, Of Course! ❤️
            </button>
            <button 
              onClick={() => setIntroNoCount(introNoCount + 1)}
              className="w-full bg-white border-2 border-gray-200 text-gray-400 px-8 py-3 rounded-2xl font-semibold transition-all"
            >
              No, who are you? 🤔
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: PINK ROSES & QUOTE */}
      {step === 2 && (
        <div className="bg-white/80 backdrop-blur-sm p-10 rounded-3xl shadow-2xl border-2 border-pink-300 w-full max-w-lg animate-in fade-in slide-in-from-bottom duration-700">
          <div className="text-8xl mb-6 animate-pulse">🌸🌷</div>
          <h2 className="text-2xl font-bold text-pink-600 mb-4 italic px-4 leading-relaxed">
            "I brought you pink roses, they need sunshine so you were the obvious option."
          </h2>
          <p className="text-pink-400 mb-8 font-semibold tracking-widest uppercase text-sm">For you, Lady! ✨</p>
          <button 
            onClick={() => setStep(3)}
            className="bg-pink-500 hover:bg-pink-600 text-white px-10 py-3 rounded-full font-bold text-lg shadow-lg transition-all hover:scale-110"
          >
            Thank you! 😊
          </button>
        </div>
      )}

      {/* STEP 3: THE PROPOSAL */}
      {step === 3 && (
        <div className="relative w-full max-w-lg h-[450px] flex flex-col items-center justify-center">
          <div className="bg-white p-10 rounded-[3rem] shadow-[0_20px_50px_rgba(255,182,193,0.5)] border-4 border-pink-400 z-10 w-full relative">
            <div className="text-7xl mb-6 drop-shadow-lg animate-bounce">💍</div>
            <h1 className="text-4xl font-black text-pink-600 mb-10 leading-tight">
              Will you be my Valentine, <span className="underline decoration-wavy decoration-pink-300">Shagun?</span>
            </h1>
            <div className="flex gap-6 justify-center">
              <button
                onClick={handleFinalYes}
                className="bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-white font-black py-4 px-14 rounded-full text-2xl shadow-xl transform transition-all hover:scale-125"
              >
                YES! 😍
              </button>
              <button
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
                style={{
                  position: 'fixed',
                  top: noButtonPos.top,
                  left: noButtonPos.left,
                  transition: 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                  zIndex: 50
                }}
                className="bg-red-500 text-white font-bold py-3 px-8 rounded-full text-lg shadow-2xl border-2 border-white"
              >
                {proposalTaunts[proposalNoStep]}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 4: SUCCESS (UPGRADED VERSION) */}
      {step === 4 && (
        <div className="flex flex-col items-center animate-in zoom-in duration-1000">
          <div className="relative">
            <h1 className="text-7xl md:text-9xl font-black text-pink-600 mb-2 drop-shadow-2xl animate-bounce">
              YAYYYY!
            </h1>
            <div className="absolute -top-10 -right-10 text-5xl rotate-12">💖</div>
            <div className="absolute -top-5 -left-10 text-5xl -rotate-12">💖</div>
          </div>

          <div className="bg-white/80 backdrop-blur-lg p-8 rounded-[2.5rem] shadow-2xl border-4 border-pink-200 mt-6 max-w-md relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-20 text-4xl">🌷</div>
            <div className="absolute bottom-0 left-0 p-4 opacity-20 text-4xl rotate-180">🌷</div>
            
            <div className="text-5xl mb-4 animate-pulse">💐🌸🌹</div>
            <h2 className="text-3xl font-black text-gray-800 mb-2">It's a YES!</h2>
            <p className="text-xl text-pink-500 font-bold italic mb-6">
              "More love, see you soon" ✨
            </p>
            
            <div className="space-y-2 border-t-2 border-pink-100 pt-4">
              <p className="text-gray-600 font-medium italic"> to my pineapple ❤️</p>
              
            </div>
          </div>
          
          <div className="mt-10 flex gap-4 animate-pulse">
            <span className="text-4xl">🌷</span>
            <span className="text-4xl">🌸</span>
            <span className="text-4xl">🌷</span>
          </div>
        </div>
      )}

      {/* Decorative Background */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-50 -z-10">
         <div className="absolute top-10 left-[5%] animate-pulse text-4xl">🌸</div>
         <div className="absolute top-[25%] right-[8%] animate-bounce text-5xl">🌷</div>
         <div className="absolute bottom-[15%] left-[12%] animate-bounce text-4xl">🌹</div>
         <div className="absolute bottom-[40%] right-[15%] animate-pulse text-4xl">💗</div>
      </div>
    </div>
  );
};

export default ValentinePage;