'use client';

import React from 'react';
import Image from 'next/image';
import { useMenu } from '@/context/MenuContext';
import { DISHES, Dish } from '@/data/menuData';
import { Sparkles, Plus, Star, Heart, Flame } from 'lucide-react';

export const BentoFeatured: React.FC<{ onSelectDish: (dish: Dish) => void }> = ({ onSelectDish }) => {
  const { formatPrice, addToCart, toggleFavorite, isFavorite } = useMenu();
  const bentoDishes = DISHES.filter((d) => d.isFeaturedBento);

  return (
    <section className="w-full py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>أفخم الأطباق المختارة</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight">
              روائع قائمة لوميير الخاصة
            </h2>
          </div>
          <p className="text-xs text-neutral-400 max-w-sm">
            مجموعة مختارة بعناية من توقيع كبار طهاتنا، محضرة بأجود المكونات الطازجة.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-12 gap-4 sm:gap-6">
          {bentoDishes.map((dish) => {
            const isFav = isFavorite(dish.id);
            return (
              <div
                key={dish.id}
                className={`${
                  dish.bentoSpan || 'col-span-12 md:col-span-6'
                } group relative rounded-3xl overflow-hidden glass-card border border-white/10 hover:border-amber-500/40 p-4 sm:p-6 flex flex-col justify-between min-h-[320px] sm:min-h-[360px] cursor-pointer transition-all duration-300`}
                onClick={() => onSelectDish(dish)}
              >
                {/* Background Image with Zoom & Dark Gradient */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.nameAr}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07090e] via-[#07090e]/75 to-[#07090e]/20 group-hover:via-[#07090e]/65 transition-all duration-500" />
                </div>

                {/* Top Badges & Actions */}
                <div className="relative z-10 flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {dish.bentoBadge && (
                      <span className="px-3 py-1 rounded-xl bg-amber-500 text-black text-xs font-black shadow-lg backdrop-blur-md flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5" />
                        {dish.bentoBadge}
                      </span>
                    )}
                    <span className="px-2.5 py-1 rounded-xl bg-black/50 text-neutral-200 text-xs font-semibold border border-white/10 backdrop-blur-md flex items-center gap-1">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      {dish.rating} ({dish.reviewCount})
                    </span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(dish.id);
                    }}
                    className="p-2.5 rounded-2xl bg-black/50 hover:bg-black/80 text-white border border-white/10 transition backdrop-blur-md group-hover:scale-105"
                    aria-label="Add to favorites"
                  >
                    <Heart
                      className={`w-4 h-4 transition ${
                        isFav ? 'fill-rose-500 text-rose-500' : 'text-neutral-300'
                      }`}
                    />
                  </button>
                </div>

                {/* Bottom Content & Order Action */}
                <div className="relative z-10 mt-auto pt-6">
                  <div className="flex items-center gap-2 text-xs text-amber-400 font-medium mb-1.5">
                    <span>⏱️ {dish.prepTimeMinutes} دقيقة تحضير</span>
                    <span>•</span>
                    <span>🔥 {dish.calories} سعرة حرارية</span>
                    <span>•</span>
                    <span>👥 {dish.portions}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-amber-300 transition-colors font-display mb-1.5">
                    {dish.nameAr}
                  </h3>

                  <p className="text-xs sm:text-sm text-neutral-300 line-clamp-2 max-w-xl mb-4 leading-relaxed font-light">
                    {dish.descriptionAr}
                  </p>

                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/10">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl sm:text-2xl font-black text-amber-400 font-display">
                        {formatPrice(dish.price)}
                      </span>
                      {dish.oldPrice && (
                        <span className="text-xs text-neutral-500 line-through">
                          {formatPrice(dish.oldPrice)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(dish, 1);
                        }}
                        className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-xs shadow-lg shadow-amber-500/20 transition-all hover:scale-105 active:scale-95"
                      >
                        <Plus className="w-4 h-4" />
                        <span>إضافة سريعة</span>
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
