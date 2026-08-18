'use client';

import React from 'react';
import { useMenu } from '@/context/MenuContext';
import { DietaryTag } from '@/data/menuData';
import { Search, X, SlidersHorizontal, Flame, Leaf, Star, Crown, Wheat, Heart } from 'lucide-react';

interface FilterBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedTag: DietaryTag | 'favorites' | null;
  setSelectedTag: (tag: DietaryTag | 'favorites' | null) => void;
  sortBy: 'recommended' | 'price-asc' | 'price-desc' | 'calories';
  setSortBy: (sort: 'recommended' | 'price-asc' | 'price-desc' | 'calories') => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  searchQuery,
  setSearchQuery,
  selectedTag,
  setSelectedTag,
  sortBy,
  setSortBy,
}) => {
  const { favorites } = useMenu();

  const FILTER_CHIPS: Array<{
    id: DietaryTag | 'favorites';
    labelAr: string;
    icon: React.ElementType;
    color: string;
  }> = [
    { id: 'chef-choice', labelAr: 'توقيع الشيف', icon: Crown, color: 'text-amber-400' },
    { id: 'bestseller', labelAr: 'الأكثر طلباً', icon: Star, color: 'text-yellow-400' },
    { id: 'spicy', labelAr: 'حار وسبايسي', icon: Flame, color: 'text-rose-400' },
    { id: 'vegetarian', labelAr: 'أطباق نباتية', icon: Leaf, color: 'text-emerald-400' },
    { id: 'gluten-free', labelAr: 'خالي غلوتين', icon: Wheat, color: 'text-teal-400' },
    { id: 'favorites', labelAr: `المفضلة (${favorites.length})`, icon: Heart, color: 'text-rose-500' },
  ];

  return (
    <div className="w-full mb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
        
        {/* Search & Sort Row */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          
          {/* Search Input Box */}
          <div className="relative flex-1">
            <div className="absolute inset-y-0 right-3.5 flex items-center pointer-events-none text-neutral-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن طبق، كباب، ستيك، قوزي، برغر، باستا، مقبلات..."
              className="w-full bg-[#121624]/80 border border-white/10 focus:border-amber-400/60 rounded-2xl py-3 pr-10 pl-10 text-xs sm:text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 backdrop-blur-xl transition text-right"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 left-3 flex items-center text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Sort Selector Dropdown */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="flex items-center gap-1.5 px-3 py-2.5 rounded-2xl bg-[#121624]/80 border border-white/10 text-xs text-neutral-300">
              <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-neutral-400 hidden sm:inline">الترتيب:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-amber-300 font-semibold focus:outline-none cursor-pointer"
              >
                <option value="recommended" className="bg-[#121624] text-white">
                  الأكثر تميزاً (الموصى به)
                </option>
                <option value="price-asc" className="bg-[#121624] text-white">
                  السعر: من الأقل للأعلى
                </option>
                <option value="price-desc" className="bg-[#121624] text-white">
                  السعر: من الأعلى للأقل
                </option>
                <option value="calories" className="bg-[#121624] text-white">
                  السعرات: الأقل سعرات
                </option>
              </select>
            </div>
          </div>

        </div>

        {/* Dietary Tag Quick Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          <button
            onClick={() => setSelectedTag(null)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition whitespace-nowrap ${
              selectedTag === null
                ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                : 'bg-white/5 hover:bg-white/10 text-neutral-400 border border-white/5'
            }`}
          >
            جميع الأطباق
          </button>

          {FILTER_CHIPS.map((chip) => {
            const Icon = chip.icon;
            const isSelected = selectedTag === chip.id;
            return (
              <button
                key={chip.id}
                onClick={() => setSelectedTag(isSelected ? null : chip.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold shadow-md shadow-amber-500/20 scale-102'
                    : 'bg-white/5 hover:bg-white/10 text-neutral-300 border border-white/5'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-black' : chip.color}`} />
                <span>{chip.labelAr}</span>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
};
