'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useMenu } from '@/context/MenuContext';
import { Dish, ExtraOption } from '@/data/menuData';
import { 
  X, 
  Plus, 
  Minus, 
  Heart, 
  Star, 
  Clock, 
  Flame, 
  ShieldAlert, 
  Check, 
  ShoppingBag,
  Users,
  MessageSquare
} from 'lucide-react';

interface DishModalProps {
  dish: Dish | null;
  onClose: () => void;
}

export const DishModal: React.FC<DishModalProps> = ({ dish, onClose }) => {
  const { formatPrice, addToCart, toggleFavorite, isFavorite } = useMenu();

  const [quantity, setQuantity] = useState<number>(1);
  const [cookingLevel, setCookingLevel] = useState<string>('ميديوم (متوسط الاستواء)');
  const [selectedExtras, setSelectedExtras] = useState<ExtraOption[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState<string>('');

  if (!dish) return null;

  const isFav = isFavorite(dish.id);

  const toggleExtra = (extra: ExtraOption) => {
    setSelectedExtras((prev) => {
      const exists = prev.some((e) => e.id === extra.id);
      if (exists) {
        return prev.filter((e) => e.id !== extra.id);
      } else {
        return [...prev, extra];
      }
    });
  };

  const extrasTotalPrice = selectedExtras.reduce((sum, e) => sum + e.price, 0);
  const extrasTotalCalories = selectedExtras.reduce((sum, e) => sum + e.calories, 0);
  const unitPrice = dish.price + extrasTotalPrice;
  const totalPrice = unitPrice * quantity;
  const totalCalories = dish.calories + extrasTotalCalories;

  const handleAddToCart = () => {
    addToCart(
      dish,
      quantity,
      dish.allowsCookingLevel ? cookingLevel : undefined,
      selectedExtras,
      specialInstructions
    );
    onClose();
  };

  const COOKING_LEVELS = [
    { id: 'medium-rare', label: 'ميديوم راير (وردي وطري)' },
    { id: 'medium', label: 'ميديوم (متوسط الاستواء - موصى به)' },
    { id: 'well-done', label: 'ويل دن (ناضج تماماً ومحمر)' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xl p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl my-auto rounded-3xl overflow-hidden glass-panel border border-amber-500/30 shadow-2xl flex flex-col max-h-[92vh]">
        
        {/* Modal Top Bar / Image */}
        <div className="relative w-full h-64 sm:h-80 flex-shrink-0 bg-black">
          <Image
            src={dish.image}
            alt={dish.nameAr}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d111d] via-transparent to-black/50" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 left-4 z-20 p-2.5 rounded-2xl bg-black/60 hover:bg-black/90 text-white border border-white/10 backdrop-blur-md transition hover:scale-105"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Favorite Button */}
          <button
            onClick={() => toggleFavorite(dish.id)}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-2xl bg-black/60 hover:bg-black/90 text-white border border-white/10 backdrop-blur-md transition hover:scale-105"
            aria-label="Favorite"
          >
            <Heart
              className={`w-5 h-5 transition ${
                isFav ? 'fill-rose-500 text-rose-500' : 'text-neutral-300'
              }`}
            />
          </button>

          {/* Badge & Quick Stats on image bottom */}
          <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between text-xs text-neutral-200">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 px-3 py-1 rounded-xl bg-amber-500 text-black font-extrabold shadow-lg">
                <Star className="w-3.5 h-3.5 fill-black text-black" />
                {dish.rating}
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-black/60 backdrop-blur-md border border-white/10">
                ⏱️ {dish.prepTimeMinutes} دقيقة تحضير
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-amber-300 font-semibold">
                🔥 {totalCalories} سعرة
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 flex items-center gap-1">
                <Users className="w-3 h-3 text-neutral-400" />
                {dish.portions}
              </span>
            </div>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          
          {/* Header Title & Price */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-display mb-1.5">
                {dish.nameAr}
              </h2>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
                {dish.descriptionAr}
              </p>
            </div>
            <div className="text-left flex-shrink-0">
              <div className="text-2xl font-black text-amber-400 font-display">
                {formatPrice(dish.price)}
              </div>
              {dish.oldPrice && (
                <div className="text-xs text-neutral-500 line-through text-left">
                  {formatPrice(dish.oldPrice)}
                </div>
              )}
            </div>
          </div>

          {/* Ingredients Section */}
          {dish.ingredientsAr && dish.ingredientsAr.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                المكونات الرئيسية:
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {dish.ingredientsAr.map((ingredient, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-xs text-neutral-200"
                  >
                    • {ingredient}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Allergens Warning */}
          {dish.allergensAr && dish.allergensAr.length > 0 && (
            <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center gap-2.5 text-xs text-amber-300">
              <ShieldAlert className="w-4 h-4 flex-shrink-0 text-amber-400" />
              <span>
                <strong>تنبيه الحساسية:</strong> يحتوي هذا الطبق على ({dish.allergensAr.join('، ')}).
              </span>
            </div>
          )}

          {/* Meat Cooking Level Selector */}
          {dish.allowsCookingLevel && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-neutral-200">
                  درجة استواء اللحم / الشواء:
                </label>
                <span className="text-[11px] text-amber-400 font-medium">مطلوب</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {COOKING_LEVELS.map((level) => (
                  <button
                    key={level.id}
                    onClick={() => setCookingLevel(level.label)}
                    className={`p-3 rounded-2xl border text-xs text-right font-medium transition flex items-center justify-between ${
                      cookingLevel === level.label
                        ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold'
                        : 'bg-white/5 border-white/10 text-neutral-300 hover:bg-white/10'
                    }`}
                  >
                    <span>{level.label}</span>
                    {cookingLevel === level.label && (
                      <Check className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Extra Addons Options */}
          {dish.availableExtras && dish.availableExtras.length > 0 && (
            <div className="space-y-2.5">
              <label className="text-xs font-bold text-neutral-200">
                إضافات وترقيات خاصة (اختياري):
              </label>
              <div className="space-y-2">
                {dish.availableExtras.map((extra) => {
                  const isChecked = selectedExtras.some((e) => e.id === extra.id);
                  return (
                    <button
                      key={extra.id}
                      onClick={() => toggleExtra(extra)}
                      className={`w-full p-3 rounded-2xl border text-xs flex items-center justify-between transition ${
                        isChecked
                          ? 'bg-amber-500/15 border-amber-400/60 text-white'
                          : 'bg-white/5 border-white/10 text-neutral-300 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-lg border flex items-center justify-center transition ${
                            isChecked
                              ? 'bg-amber-500 border-amber-400 text-black'
                              : 'border-white/20 bg-black/40'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <span className="font-medium text-right">{extra.name}</span>
                      </div>
                      <span className="font-bold text-amber-400 font-display">
                        + {formatPrice(extra.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Special Kitchen Notes */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-neutral-200 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
              <span>ملاحظات خاصة للمطبخ والشيف (اختياري):</span>
            </label>
            <textarea
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="مثال: بدون بصل، صوص إضافي جانبي، زيادة تحمير..."
              rows={2}
              className="w-full bg-[#121624]/80 border border-white/10 focus:border-amber-400/60 rounded-2xl p-3 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            />
          </div>

        </div>

        {/* Modal Bottom Actions Bar */}
        <div className="p-4 sm:p-5 border-t border-white/10 glass-panel flex flex-col sm:flex-row items-center justify-between gap-3 flex-shrink-0 bg-[#090c15]">
          
          {/* Quantity Stepper */}
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-1.5 w-full sm:w-auto justify-between">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-30 text-white flex items-center justify-center transition"
            >
              <Minus className="w-4 h-4" />
            </button>

            <span className="text-sm font-black text-amber-300 w-8 text-center">
              {quantity}
            </span>

            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="w-9 h-9 rounded-xl bg-amber-500 text-black font-bold hover:bg-amber-400 flex items-center justify-center transition"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add to Cart Submit Button */}
          <button
            onClick={handleAddToCart}
            className="w-full sm:flex-1 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-black text-sm shadow-xl shadow-amber-500/25 flex items-center justify-between transition hover:scale-101 active:scale-98"
          >
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-black" />
              <span>إضافة إلى الطلب</span>
            </div>
            <span className="font-extrabold font-display bg-black/10 px-3 py-1 rounded-xl">
              {formatPrice(totalPrice)}
            </span>
          </button>

        </div>

      </div>
    </div>
  );
};
