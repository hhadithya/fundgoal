'use client';

import { useState, useEffect } from 'react';
import { database } from '../lib/firebase';
import { ref, onValue } from 'firebase/database';
import { motion } from 'framer-motion';
import FloatingCircles from '../components/FloatingCircles';
import LoadingAnimation from '../components/LoadingAnimation';

interface FundData {
  currentAmount: number;
  lastUpdated?: number;
}

export default function Home() {
  const BATCH_FUND = 45000;
  const PHASE_1_GOAL = 100000;
  const ULTIMATE_GOAL = 120000;
  const EXTREME_ADDITIONAL = 20000;

  const [currentAmount, setCurrentAmount] = useState(BATCH_FUND);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const fundRef = ref(database, 'fundGoal/currentAmount');
      console.log('Listening to Firebase path: fundGoal/currentAmount');
      
      const unsubscribe = onValue(
        fundRef,
        (snapshot) => {
          console.log('Firebase snapshot exists:', snapshot.exists());
          console.log('Firebase raw value:', snapshot.val());
          console.log('Firebase value type:', typeof snapshot.val());
          
          if (snapshot.exists()) {
            const amount = snapshot.val();
            console.log('Firebase value received:', amount);
            setCurrentAmount(amount || BATCH_FUND);
            setIsLoading(false);
          } else {
            console.log('No data found, using default');
            setCurrentAmount(BATCH_FUND);
            setIsLoading(false);
          }
        },
        (error) => {
          console.error('Firebase error:', error);
          setError('Unable to connect to database. Showing offline data.');
          setCurrentAmount(BATCH_FUND);
          setIsLoading(false);
        }
      );

      return () => unsubscribe();
    } catch (err) {
      console.error('Setup error:', err);
      setError('Firebase not configured. Please check .env.local');
      setCurrentAmount(BATCH_FUND);
      setIsLoading(false);
    }
  }, [BATCH_FUND]);

  const calculatePercentage = (amount: number, goal: number) => {
    return Math.min((amount / goal) * 100, 100);
  };

  const phase1Percentage = calculatePercentage(currentAmount, PHASE_1_GOAL);
  const ultimatePercentage = calculatePercentage(currentAmount, ULTIMATE_GOAL);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-LK', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const milestones = [
    { amount: BATCH_FUND, label: 'Batch Fund', color: 'text-green-400' },
    { amount: PHASE_1_GOAL, label: 'Phase 1 Goal', color: 'text-blue-400' },
    { amount: ULTIMATE_GOAL, label: 'Ultimate Goal', color: 'text-purple-400' },
  ];

  return (
    <div className="min-h-screen h-screen bg-[#0a0a0a] text-white relative overflow-hidden flex items-center justify-center">
      <LoadingAnimation />
      <FloatingCircles />

      {/* Logo - Fixed bottom center */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20">
        <img 
          src="/logo.png" 
          alt="Batch Logo" 
          className="w-16 h-16 md:w-18 md:h-18 object-contain opacity-65 hover:opacity-85 transition-opacity"
        />
      </div>

      <main className="relative z-10 w-full px-4 py-8">
        <div className="max-w-6xl w-full mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8"
          >
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-3 bg-gradient-to-r from-sky-300 via-blue-200 to-indigo-300 bg-clip-text text-transparent tracking-tight">
              Disaster Relief Fund
            </h1>
            <p className="text-base md:text-lg text-gray-400">
              Supporting Affected Students Together
            </p>
            {error && (
              <p className="text-sm text-yellow-400 mt-2">⚠️ {error}</p>
            )}
          </motion.div>

          {/* Main Progress Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-dark-strong rounded-3xl p-6 md:p-8 mb-6 shadow-2xl"
          >
            {/* Current Amount Display */}
            <div className="text-center mb-6">
              <p className="text-gray-400 text-sm mb-2">
                Current Amount Raised
              </p>
              <motion.div
                key={currentAmount}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent"
              >
                Rs. {formatCurrency(currentAmount)}
              </motion.div>
            </div>

            {/* Single Progress Bar with Breakpoints */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm text-gray-300">
                  Progress to Ultimate Goal
                </span>
                <span className="text-sm font-semibold text-purple-400">
                  {ultimatePercentage.toFixed(1)}%
                </span>
              </div>
              
              {/* Progress Bar */}
              <div className="relative h-8 bg-white/5 rounded-full overflow-hidden backdrop-blur-sm border border-white/10">
                {/* Combined animated layer from 0 to current amount */}
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${ultimatePercentage}%` }}
                  transition={{ duration: 2, ease: 'easeOut' }}
                  className="absolute h-full rounded-full overflow-hidden"
                >
                  {/* Dynamic gradient based on progress - green (0-45k), blue (45k-100k), purple (100k-120k) */}
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/70 via-blue-500/70 to-purple-500/70" 
                       style={{
                         backgroundSize: `${(ULTIMATE_GOAL / Math.max(currentAmount, 1)) * 100}% 100%`,
                         backgroundPosition: 'left center'
                       }}
                  />
                  
                  {/* Enhanced shimmer effect - more visible */}
                  <div className="absolute inset-0">
                    <div 
                      className="absolute inset-0 h-full w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                      style={{
                        animation: 'slideRight 3.5s ease-in-out infinite'
                      }}
                    />
                  </div>
                  
                  {/* Additional subtle pulse overlay */}
                  <div className="absolute inset-0 bg-white/5 animate-pulse-glow" />
                </motion.div>

                {/* Breakpoint Markers */}
                {/* 45k - Batch Fund (Already filled) */}
                <div 
                  className="absolute top-0 bottom-0 w-1 bg-green-300 z-10"
                  style={{ left: `${(BATCH_FUND / ULTIMATE_GOAL) * 100}%` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs text-green-400 font-medium whitespace-nowrap">
                    Rs. {formatCurrency(BATCH_FUND)}
                  </div>
                </div>

                {/* 100k - Phase 1 Goal */}
                <div 
                  className="absolute top-0 bottom-0 w-1 bg-blue-300 z-10"
                  style={{ left: `${(PHASE_1_GOAL / ULTIMATE_GOAL) * 100}%` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs text-blue-400 font-medium whitespace-nowrap">
                    Rs. {formatCurrency(PHASE_1_GOAL)}
                  </div>
                </div>

                {/* 120k - Ultimate Goal (End) */}
                <div className="absolute -top-8 right-0 text-xs text-purple-400 font-medium whitespace-nowrap">
                  Rs. {formatCurrency(ULTIMATE_GOAL)}
                </div>
              </div>

              {/* Labels below progress bar */}
              <div className="relative mt-3 text-xs">
                <div className="absolute left-0 text-gray-500">Rs. 0</div>
                <div 
                  className="absolute -translate-x-1/2 text-green-400 font-medium"
                  style={{ left: `${(BATCH_FUND / ULTIMATE_GOAL) * 100}%` }}
                >
                  Batch Fund
                </div>
                <div 
                  className="absolute -translate-x-1/2 text-blue-400 font-medium"
                  style={{ left: `${(PHASE_1_GOAL / ULTIMATE_GOAL) * 100}%` }}
                >
                  Phase 1
                </div>
                <div className="absolute right-0 text-purple-400 font-medium">
                  Ultimate Goal
                </div>
              </div>
            </div>
          </motion.div>

          {/* Compact Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3"
          >
            <div className="glass-dark rounded-2xl p-4 text-center">
              <p className="text-xs text-gray-400 mb-1">Batch Fund</p>
              <p className="text-lg font-bold text-green-400">
                Rs. {formatCurrency(BATCH_FUND)}
              </p>
            </div>
            <div className="glass-dark rounded-2xl p-4 text-center">
              <p className="text-xs text-gray-400 mb-1">Phase 1 Goal</p>
              <p className="text-lg font-bold text-blue-400">
                Rs. {formatCurrency(PHASE_1_GOAL)}
              </p>
            </div>
            <div className="glass-dark rounded-2xl p-4 text-center">
              <p className="text-xs text-gray-400 mb-1">Ultimate Goal</p>
              <p className="text-lg font-bold text-purple-400">
                Rs. {formatCurrency(ULTIMATE_GOAL)}
              </p>
            </div>
            <div className="glass-dark rounded-2xl p-4 text-center">
              <p className="text-xs text-gray-400 mb-1">Remaining</p>
              <p className="text-lg font-bold text-orange-400">
                Rs. {formatCurrency(Math.max(0, ULTIMATE_GOAL - currentAmount))}
              </p>
            </div>
          </motion.div>

          {/* Footer Note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center text-gray-500 text-sm mt-6"
          >
            Semi real-time updates • Making miracles happen 🤍
          </motion.p>
        </div>
      </main>
    </div>
  );
}
