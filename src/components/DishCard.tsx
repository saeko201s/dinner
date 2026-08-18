'use client';

import React from 'react';
import Image from 'next/image';
import { useMenu } from '@/context/MenuContext';
import { Dish, DietaryTag } from '@/data/menuData';
import { 
  Plus, 
  Minus, 
  Heart, 
  Star, 
  Clock, 
  Flame, 
  Leaf, 
  Crown, 
  Wheat, 
  Sparkles,
  Layers
} from 'lucide-react';

interface DishCardProps {
  dish: Dish;
  onOpenDetails: (dish: Dish) => void;
}

const TAG_CONFIG: Record<DietaryTag, { labelAr: string; icon: React.ElementType; color: string }> = {
  'chef-choice': { labelAr: 'توقيع الشيف', icon: Crown, color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
  'bestseller': { labelAr: 'الأكثر طلباً', icon: Star, color: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' },
  'spicy': { labelAr: 'حار', icon: Flame, color: 'bg-rose-500/20 text-rose-300 border-rose-500/30' },
  'vegetarian': { labelAr: 'نباتي', icon: Leaf, color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' },
  'gluten-free': { labelAr: 'خالي غلوتين', icon: Wheat, color: 'bg-teal-500/20 text-teal-300 border-teal-500/30' },
  'organic': { labelAr: 'عضوي', icon: Sparkles, color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' },
  'new': { labelAr: 'جديد', icon: Sparkles, color: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
};

export const DishCard: React.FC<DishCardProps> = ({ dish, onOpenDetails }) => {
  const { formatPrice, addToCart, cart, updateQuantity, toggleFavorite, isFavorite } = useMenu();
  const isFav = isFavorite(dish.id);

  // Check how many items of this dish are in cart
  const cartMatches = cart.filter((item) => item.dish.id === dish.id);
  const totalCountInCart = cartMatches.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      onClick={() => onOpenDetails(dish)}
      className="group relative rounded-3xl overflow-hidden glass-card border border-white/10 hover:border-amber-500/40 p-3.5 sm:p-4 flex flex-col justify-between cursor-pointer transition-all duration-300"
    >
      {/* Top Image Container */}
      <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-3.5 bg-black/40">
        <Image
          src={dish.image}
          alt={dish.nameAr}
          fill
          className="object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e17] via-transparent to-black/30 group-hover:from-[#0b0e17]/80 transition" />

        {/* Favorite Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(dish.id);
          }}
          className="absolute top-2.5 right-2.5 z-10 p-2 rounded-xl bg-black/50 hover:bg-black/80 text-white border border-white/10 backdrop-blur-md transition group-hover:scale-105"
          aria-label="Favorite"
        >
          <Heart
            className={`w-3.5 h-3.5 transition ${
              isFav ? 'fill-rose-500 text-rose-500' : 'text-neutral-300'
            }`}
          />
        </button>

        {/* Dietary Tag Pill */}
        {dish.tags.length > 0 && (
          <div className="absolute top-2.5 left-2.5 z-10 flex flex-wrap gap-1">
            {dish.tags.slice(0, 2).map((tag) => {
              const config = TAG_CONFIG[tag];
              if (!config) return null;
              const Icon = config.icon;
              return (
                <span
                  key={tag}
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border backdrop-blur-md flex items-center gap-1 shadow-sm ${config.color}`}
                >
                  <Icon className="w-2.5 h-2.5" />
                  <span>{config.labelAr}</span>
                </span>
              );
            })}
          </div>
        )}

        {/* Bottom Time & Calories Overlay */}
        <div className="absolute bottom-2 left-2 right-2 z-10 flex items-center justify-between text-[11px] text-neutral-300 px-2.5 py-1 rounded-xl bg-black/60 backdrop-blur-md border border-white/10">
          <span className="flex items-center gap-1 text-amber-300 font-medium">
            <Clock className="w-3 h-3" />
            {dish.prepTimeMinutes} دقيقة
          </span>
          <span className="text-neutral-400">
            🔥 {dish.calories} سعرة
          </span>
        </div>
      </div>

      {/* Dish Information */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-1 text-xs">
            <div className="flex items-center gap-0.5 text-amber-400 font-semibold">
              <Star className="w-3 h-3 fill-amber-400" />
              <span>{dish.rating}</span>
            </div>
            <span className="text-[11px] text-neutral-500">({dish.reviewCount} تقييم)</span>
            {dish.availableExtras && dish.availableExtras.length > 0 && (
              <span className="mr-auto text-[10px] text-amber-400/80 font-medium flex items-center gap-0.5 bg-amber-500/10 px-1.5 py-0.5 rounded-md">
                <Layers className="w-2.5 h-2.5" />
                خيارات إضافية
              </span>
            )}
          </div>

          {/* Dish Name */}
          <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-amber-300 transition-colors font-display line-clamp-1 mb-1">
            {dish.nameAr}
          </h3>

          {/* Description */}
          <p className="text-xs text-neutral-400 line-clamp-2 mb-3 leading-relaxed font-light">
            {dish.descriptionAr}
          </p>
        </div>

        {/* Price & Action Area */}
        <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2 mt-auto">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-black text-amber-400 font-display">
                {formatPrice(dish.price)}
              </span>
              {dish.oldPrice && (
                <span className="text-xs text-neutral-500 line-through">
                  {formatPrice(dish.oldPrice)}
                </span>
              )}
            </div>
          </div>

          {/* Add / Quantity Controls */}
          {totalCountInCart > 0 ? (
            <div
              className="flex items-center gap-1.5 bg-amber-500/20 border border-amber-500/40 rounded-2xl p-1"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => {
                  if (cartMatches[0]) {
                    updateQuantity(cartMatches[0].cartItemId, -1);
                  }
                }}
                className="w-7 h-7 rounded-xl bg-amber-500 text-black flex items-center justify-center font-bold hover:bg-amber-400 transition"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>

              <span className="w-5 text-center font-black text-xs text-amber-300">
                {totalCountInCart}
              </span>

              <button
                onClick={() => {
                  if (dish.availableExtras && dish.availableExtras.length > 0) {
                    onOpenDetails(dish);
                  } else {
                    addToCart(dish, 1);
                  }
                }}
                className="w-7 h-7 rounded-xl bg-amber-500 text-black flex items-center justify-center font-bold hover:bg-amber-400 transition"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (dish.availableExtras && dish.availableExtras.length > 0) {
                  onOpenDetails(dish);
                } else {
                  addToCart(dish, 1);
                }
              }}
              className="flex items-center gap-1 px-3 py-2 rounded-2xl bg-white/5 hover:bg-gradient-to-r hover:from-amber-500 hover:to-amber-600 hover:text-black border border-white/10 hover:border-amber-400 text-neutral-200 text-xs font-bold transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/20 active:scale-95"
            >
              <Plus className="w-3.5 h-3.5 text-amber-400 group-hover:text-black" />
              <span>إضافة</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
