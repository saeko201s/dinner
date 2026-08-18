'use client';

import React from 'react';
import { CATEGORIES, CategoryId, DISHES } from '@/data/menuData';
import { 
  Sparkles, 
  Crown, 
  Soup, 
  Flame, 
  Utensils, 
  Wheat, 
  CakeSlice, 
  GlassWater,
  Sandwich
} from 'lucide-react';

interface CategoryBarProps {
  activeCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Sparkles,
  Crown,
  Soup,
  Flame,
  Utensils,
  Wheat,
  CakeSlice,
  GlassWater,
  Sandwich,
};

export const CategoryBar: React.FC<CategoryBarProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  const getItemCount = (catId: CategoryId) => {
    if (catId === 'all') return DISHES.length;
    if (catId === 'signatures') return DISHES.filter((d) => d.tags.includes('chef-choice')).length;
    return DISHES.filter((d) => d.categoryId === catId).length;
  };

  return (
    <div className="sticky top-20 z-30 w-full glass-panel border-y border-white/10 backdrop-blur-xl py-3 my-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar py-1">
          {CATEGORIES.map((cat) => {
            const IconComponent = ICON_MAP[cat.iconName] || Utensils;
            const isActive = activeCategory === cat.id;
            const count = getItemCount(cat.id);

            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`relative flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black shadow-lg shadow-amber-500/25 scale-102 font-black'
                    : 'bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white border border-white/5'
                }`}
              >
                <IconComponent
                  className={`w-4 h-4 transition ${
                    isActive ? 'text-black' : 'text-amber-400'
                  }`}
                />
                
                <span>{cat.nameAr}</span>

                {cat.badge && !isActive && (
                  <span className="text-[9px] px-1.5 py-0.5 rounded-md bg-rose-500/20 text-rose-300 font-bold border border-rose-500/30">
                    {cat.badge}
                  </span>
                )}

                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-medium ${
                    isActive
                      ? 'bg-black/20 text-black font-extrabold'
                      : 'bg-white/10 text-neutral-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
