'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useMenu } from '@/context/MenuContext';
import { DISHES, Dish } from '@/data/menuData';
import { Sparkles, X, ShoppingBag, Flame, Clock, Heart } from 'lucide-react';

export const HeroStories: React.FC<{ onSelectDish: (dish: Dish) => void }> = ({ onSelectDish }) => {
  const { formatPrice, addToCart, toggleFavorite, isFavorite } = useMenu();
  const storyDishes = DISHES.filter((d) => d.isChefStory);

  const [activeStoryIndex, setActiveStoryIndex] = useState<number | null>(null);
  const [storyProgress, setStoryProgress] = useState<number>(0);

  // Auto progression for stories modal
  useEffect(() => {
    if (activeStoryIndex === null) {
      setStoryProgress(0);
      return;
    }

    const interval = setInterval(() => {
      setStoryProgress((prev) => {
        if (prev >= 100) {
          if (activeStoryIndex < storyDishes.length - 1) {
            setActiveStoryIndex((curr) => (curr !== null ? curr + 1 : null));
            return 0;
          } else {
            setActiveStoryIndex(null);
            return 0;
          }
        }
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [activeStoryIndex, storyDishes.length]);

  const openStory = (index: number) => {
    setActiveStoryIndex(index);
    setStoryProgress(0);
  };

  const nextStory = () => {
    if (activeStoryIndex !== null && activeStoryIndex < storyDishes.length - 1) {
      setActiveStoryIndex(activeStoryIndex + 1);
      setStoryProgress(0);
    } else {
      setActiveStoryIndex(null);
    }
  };

  const prevStory = () => {
    if (activeStoryIndex !== null && activeStoryIndex > 0) {
      setActiveStoryIndex(activeStoryIndex - 1);
      setStoryProgress(0);
    }
  };

  const currentDish = activeStoryIndex !== null ? storyDishes[activeStoryIndex] : null;

  return (
    <div className="w-full py-4 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title for Stories */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-ping" />
            <h2 className="text-sm font-bold tracking-wide uppercase text-neutral-300 font-display flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>قصص وإبداعات الشيف اليومية</span>
            </h2>
          </div>
          <span className="text-xs text-neutral-400">
            اضغط للمشاهدة
          </span>
        </div>

        {/* Stories Horizontal Scroller */}
        <div className="flex items-center gap-4 overflow-x-auto no-scrollbar py-2 px-1">
          {storyDishes.map((dish, idx) => (
            <button
              key={dish.id}
              onClick={() => openStory(idx)}
              className="flex flex-col items-center gap-2 flex-shrink-0 group cursor-pointer text-center focus:outline-none"
            >
              {/* Outer Glowing Gradient Ring */}
              <div className="relative p-[2.5px] rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-amber-300 group-hover:scale-108 transition duration-300 shadow-md shadow-amber-500/20">
                <div className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-[#090c15]">
                  <Image
                    src={dish.image}
                    alt={dish.nameAr}
                    fill
                    className="object-cover group-hover:scale-115 transition duration-500"
                    sizes="80px"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition" />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-amber-500 text-black p-1 rounded-full text-[10px] font-black shadow">
                  <Flame className="w-3 h-3" />
                </div>
              </div>

              {/* Story Tag / Label */}
              <span className="text-[11px] font-medium text-neutral-300 max-w-[80px] sm:max-w-[90px] truncate group-hover:text-amber-400 transition">
                {dish.storyHighlight || dish.nameAr}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Story Full Screen Modal */}
      {currentDish && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-3 sm:p-6 animate-in fade-in duration-200">
          <div className="relative w-full max-w-md h-[88vh] max-h-[780px] rounded-3xl overflow-hidden glass-panel border border-amber-500/30 flex flex-col justify-between shadow-2xl">
            
            {/* Top Progress Bars */}
            <div className="absolute top-3 left-3 right-3 z-30 flex items-center gap-1.5">
              {storyDishes.map((_, i) => (
                <div
                  key={i}
                  className="flex-1 h-1 rounded-full bg-white/20 overflow-hidden"
                >
                  <div
                    className="h-full bg-amber-400 transition-all duration-100"
                    style={{
                      width:
                        i < (activeStoryIndex ?? 0)
                          ? '100%'
                          : i === activeStoryIndex
                          ? `${storyProgress}%`
                          : '0%',
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Top Story Header */}
            <div className="absolute top-7 left-4 right-4 z-30 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full border border-amber-400 overflow-hidden relative">
                  <Image
                    src={currentDish.image}
                    alt={currentDish.nameAr}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white leading-tight">
                    {currentDish.nameAr}
                  </h4>
                  <span className="text-[10px] text-amber-300 font-semibold">
                    إبداع الشيف لليوم
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleFavorite(currentDish.id)}
                  className="p-2 rounded-full bg-black/40 text-rose-400 hover:bg-black/60 transition backdrop-blur-md"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isFavorite(currentDish.id) ? 'fill-rose-500 text-rose-500' : ''
                    }`}
                  />
                </button>
                <button
                  onClick={() => setActiveStoryIndex(null)}
                  className="p-2 rounded-full bg-black/40 text-white hover:bg-black/60 transition backdrop-blur-md"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Story Dish Image */}
            <div className="relative w-full h-full">
              <Image
                src={currentDish.image}
                alt={currentDish.nameAr}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090c15] via-transparent to-black/60" />
            </div>

            {/* Navigation Click Areas (Left / Right) */}
            <button
              onClick={prevStory}
              className="absolute left-0 top-20 bottom-32 w-1/3 z-20 focus:outline-none"
              aria-label="Previous story"
            />
            <button
              onClick={nextStory}
              className="absolute right-0 top-20 bottom-32 w-1/3 z-20 focus:outline-none"
              aria-label="Next story"
            />

            {/* Bottom Dish Info & Instant Order */}
            <div className="relative z-30 p-5 bg-gradient-to-t from-[#090c15] via-[#090c15]/90 to-transparent">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-500/30">
                  {currentDish.bentoBadge || 'طبق مميز'}
                </span>
                <span className="flex items-center gap-1 text-[11px] text-neutral-400">
                  <Clock className="w-3 h-3" />
                  {currentDish.prepTimeMinutes} دقيقة
                </span>
                <span className="text-[11px] text-neutral-400">
                  🔥 {currentDish.calories} سعرة
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-1 font-display">
                {currentDish.nameAr}
              </h3>

              <p className="text-xs text-neutral-300 line-clamp-2 mb-4 leading-relaxed font-light">
                {currentDish.descriptionAr}
              </p>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    addToCart(currentDish, 1);
                    setActiveStoryIndex(null);
                  }}
                  className="flex-1 py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-sm flex items-center justify-between gap-2 shadow-lg shadow-amber-500/30 transition active:scale-95"
                >
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4" />
                    <span>إضافة للطلب</span>
                  </div>
                  <span className="bg-black/20 px-2.5 py-0.5 rounded-lg text-xs font-display">
                    {formatPrice(currentDish.price)}
                  </span>
                </button>

                <button
                  onClick={() => {
                    setActiveStoryIndex(null);
                    onSelectDish(currentDish);
                  }}
                  className="py-3 px-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 transition"
                >
                  التفاصيل
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
