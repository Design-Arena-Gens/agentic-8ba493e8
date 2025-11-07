'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [stage, setStage] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;

    const timings = [
      3000,  // Black screen
      4000,  // Eyes opening
      4000,  // Blurry bedroom
      4000,  // Clear bedroom view
      5000,  // Phone notification
      5000,  // Bank account
      4000,  // Window view
      5000,  // Luxury items
      0      // Final scene
    ];

    if (stage < timings.length - 1) {
      const timer = setTimeout(() => {
        setStage(stage + 1);
      }, timings[stage]);

      return () => clearTimeout(timer);
    }
  }, [stage, started]);

  const startExperience = () => {
    setStarted(true);
    setStage(1);
  };

  if (!started) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center">
        <button
          onClick={startExperience}
          className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black text-2xl font-bold rounded-lg hover:scale-105 transition-transform duration-300 shadow-2xl"
        >
          Wake Up
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 overflow-hidden">
      {/* Stage 0: Black screen (sleeping) */}
      {stage === 0 && (
        <div className="absolute inset-0 bg-black flex items-center justify-center">
          <p className="text-white text-xl opacity-50">Sleeping...</p>
        </div>
      )}

      {/* Stage 1: Eyes opening - blinking effect */}
      {stage === 1 && (
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-amber-950">
          <div className="absolute inset-0 animate-blink bg-black"></div>
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-amber-200 text-sm opacity-50">
            Opening eyes...
          </div>
        </div>
      )}

      {/* Stage 2: Blurry bedroom ceiling */}
      {stage === 2 && (
        <div className="absolute inset-0 bg-gradient-to-b from-amber-100 via-amber-50 to-white animate-fadeIn" style={{ filter: 'blur(10px)' }}>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-96 h-96 bg-white rounded-full opacity-50"></div>
            <div className="absolute w-64 h-2 bg-amber-800 opacity-30 rotate-45"></div>
            <div className="absolute w-64 h-2 bg-amber-800 opacity-30 -rotate-45"></div>
          </div>
        </div>
      )}

      {/* Stage 3: Clear bedroom ceiling with chandelier */}
      {stage === 3 && (
        <div className="absolute inset-0 bg-gradient-to-b from-amber-50 via-white to-gray-50 animate-fadeIn">
          <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2">
            <div className="w-64 h-64 relative animate-slideUp">
              {/* Crystal chandelier */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-8 bg-gradient-to-b from-yellow-400 to-yellow-200 rounded-full shadow-2xl"></div>
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute top-8 left-1/2 w-2 h-24 bg-gradient-to-b from-blue-200 to-transparent"
                  style={{
                    transform: `translateX(-50%) rotate(${i * 45}deg)`,
                    transformOrigin: 'top center',
                    opacity: 0.8,
                  }}
                ></div>
              ))}
            </div>
          </div>
          <div className="absolute bottom-10 right-10 text-gray-400 text-sm">
            Italian marble ceiling • Custom chandelier
          </div>
        </div>
      )}

      {/* Stage 4: Phone notification */}
      {stage === 4 && (
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 animate-fadeIn">
          <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="bg-white rounded-3xl shadow-2xl p-6 w-96 animate-slideUp">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center text-white text-2xl">
                  🏦
                </div>
                <div>
                  <div className="font-bold text-lg">Private Bank</div>
                  <div className="text-gray-500 text-sm">Just now</div>
                </div>
              </div>
              <div className="text-gray-800 mb-2 font-semibold">Account Alert</div>
              <div className="text-gray-600">Your dividend payment of $47,250 has been deposited.</div>
            </div>
          </div>
          <div className="absolute bottom-1/3 left-1/2 transform -translate-x-1/2 text-center">
            <div className="text-white text-6xl font-bold mb-2 animate-slideUp" style={{ animationDelay: '0.5s' }}>
              8:47 AM
            </div>
            <div className="text-gray-400 text-xl">Monday, November 7</div>
          </div>
        </div>
      )}

      {/* Stage 5: Bank account view */}
      {stage === 5 && (
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-black animate-fadeIn">
          <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 w-full max-w-2xl px-6">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl shadow-2xl p-8 border border-gray-700">
              <div className="flex items-center justify-between mb-8">
                <div className="text-gray-400 text-sm">CHECKING ACCOUNT</div>
                <div className="text-gray-400 text-sm">****4821</div>
              </div>
              <div className="mb-4">
                <div className="text-gray-400 text-sm mb-2">Available Balance</div>
                <div className="text-white text-7xl font-bold tracking-tight animate-slideUp">
                  $8,472,391.18
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="bg-gray-800 rounded-xl p-4">
                  <div className="text-gray-400 text-xs mb-1">Investments</div>
                  <div className="text-green-400 text-xl font-bold">+$124K</div>
                </div>
                <div className="bg-gray-800 rounded-xl p-4">
                  <div className="text-gray-400 text-xs mb-1">Real Estate</div>
                  <div className="text-white text-xl font-bold">$12.4M</div>
                </div>
                <div className="bg-gray-800 rounded-xl p-4">
                  <div className="text-gray-400 text-xs mb-1">Today</div>
                  <div className="text-green-400 text-xl font-bold">+$47K</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stage 6: Window view */}
      {stage === 6 && (
        <div className="absolute inset-0 bg-gradient-to-b from-sky-400 to-sky-200 animate-fadeIn">
          <div className="absolute inset-0">
            {/* Penthouse window view */}
            <div className="absolute top-0 left-0 right-0 h-2/3 bg-gradient-to-b from-blue-400 to-sky-300">
              {/* Sun */}
              <div className="absolute top-20 right-32 w-24 h-24 bg-yellow-300 rounded-full shadow-2xl animate-fadeIn"></div>
              {/* Buildings skyline */}
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-around px-12">
                <div className="w-20 h-64 bg-gray-700 opacity-60"></div>
                <div className="w-16 h-48 bg-gray-600 opacity-60"></div>
                <div className="w-24 h-80 bg-gray-800 opacity-60"></div>
                <div className="w-20 h-56 bg-gray-700 opacity-60"></div>
                <div className="w-16 h-72 bg-gray-600 opacity-60"></div>
              </div>
            </div>
            {/* Window frame */}
            <div className="absolute inset-0 grid grid-cols-3 gap-4 p-12">
              <div className="border-r-4 border-gray-800"></div>
              <div className="border-r-4 border-gray-800"></div>
              <div></div>
            </div>
          </div>
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-gray-700 text-center">
            <div className="text-2xl font-bold">Penthouse View</div>
            <div className="text-sm">65th Floor • Manhattan</div>
          </div>
        </div>
      )}

      {/* Stage 7: Luxury items around */}
      {stage === 7 && (
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-stone-100 animate-fadeIn">
          <div className="absolute inset-0 p-12">
            <div className="grid grid-cols-2 gap-8 h-full">
              {/* Watch */}
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl shadow-2xl p-8 flex flex-col items-center justify-center animate-slideUp">
                <div className="text-8xl mb-4">⌚</div>
                <div className="text-white text-2xl font-bold">Patek Philippe</div>
                <div className="text-gray-400">Nautilus 5711</div>
                <div className="text-amber-400 text-xl mt-2">$450,000</div>
              </div>

              {/* Car keys */}
              <div className="bg-gradient-to-br from-red-900 to-black rounded-3xl shadow-2xl p-8 flex flex-col items-center justify-center animate-slideUp" style={{ animationDelay: '0.2s' }}>
                <div className="text-8xl mb-4">🔑</div>
                <div className="text-white text-2xl font-bold">LaFerrari</div>
                <div className="text-gray-400">In the garage</div>
                <div className="text-amber-400 text-xl mt-2">$3.2M</div>
              </div>

              {/* Portfolio */}
              <div className="bg-gradient-to-br from-green-900 to-emerald-950 rounded-3xl shadow-2xl p-8 flex flex-col items-center justify-center animate-slideUp" style={{ animationDelay: '0.4s' }}>
                <div className="text-8xl mb-4">📊</div>
                <div className="text-white text-2xl font-bold">Stock Portfolio</div>
                <div className="text-green-400 text-3xl font-bold mt-2">+18.7%</div>
                <div className="text-gray-400 mt-1">This year</div>
              </div>

              {/* Schedule */}
              <div className="bg-gradient-to-br from-blue-900 to-indigo-950 rounded-3xl shadow-2xl p-8 flex flex-col items-center justify-center animate-slideUp" style={{ animationDelay: '0.6s' }}>
                <div className="text-8xl mb-4">📅</div>
                <div className="text-white text-2xl font-bold mb-4">Today's Schedule</div>
                <div className="text-gray-300 text-left w-full">
                  <div className="mb-2">10:00 - Private jet to Monaco</div>
                  <div className="mb-2">14:00 - Yacht club meeting</div>
                  <div>19:00 - Charity gala</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stage 8: Final message */}
      {stage === 8 && (
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-500 animate-fadeIn flex items-center justify-center">
          <div className="text-center">
            <div className="text-white text-8xl font-bold mb-8 animate-slideUp">
              Living The Dream
            </div>
            <div className="text-white text-3xl mb-12 opacity-90">
              Another day in paradise
            </div>
            <button
              onClick={() => {
                setStage(0);
                setStarted(false);
              }}
              className="px-8 py-4 bg-white text-amber-600 text-xl font-bold rounded-lg hover:scale-105 transition-transform duration-300 shadow-2xl"
            >
              Wake Up Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
