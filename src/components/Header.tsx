'use client';

import React from 'react';
import { useMenu } from '@/context/MenuContext';
import { 
  UtensilsCrossed, 
  ShoppingBag, 
  Heart,
  Sparkles
} from 'lucide-react';

interface HeaderProps {
  onShowFavorites?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onShowFavorites }) => {
  const {
    totalCartItemsCount,
    setIsCartOpen,
    favorites,
  } = useMenu();

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/10 backdrop-blur-2xl transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* Logo & Brand */}
        <div className="flex items-center gap-3.5">
          <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-600 to-amber-900 p-[1px] shadow-lg shadow-amber-500/20">
            <div className="w-full h-full bg-[#0b0e17] rounded-2xl flex items-center justify-center">
              <UtensilsCrossed className="w-5 h-5 text-amber-400" />
            </div>
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black tracking-wider text-white font-display">
                LUMIÈRE
              </h1>
              <span className="text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20">
                منيو طعام
              </span>
            </div>
            <p className="text-xs text-neutral-400 hidden sm:block font-medium">
              مطعم ومأكولات فاخرة • الأسعار بالدينار العراقي (د.ع)
            </p>
          </div>
        </div>

        {/* Header Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          
          {/* Currency / IQD Badge */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs font-bold text-amber-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>الدينار العراقي</span>
          </div>

          {/* Cart / Order Tray Button */}
          {totalCartItemsCount > 0 && (
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-xs shadow-lg shadow-amber-500/25 transition hover:scale-105 active:scale-95"
            >
              <ShoppingBag className="w-4 h-4 text-black" />
              <span>الطلب المختصر</span>
              <span className="flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-black text-amber-400 text-[11px] font-extrabold">
                {totalCartItemsCount}
              </span>
            </button>
          )}

        </div>
      </div>
    </header>
  );
};
