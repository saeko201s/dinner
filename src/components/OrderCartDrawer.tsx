'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import confetti from 'canvas-confetti';
import { useMenu } from '@/context/MenuContext';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  CheckCircle2, 
  Sparkles, 
  Receipt,
  UtensilsCrossed
} from 'lucide-react';

export const OrderCartDrawer: React.FC = () => {
  const {
    formatPrice,
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalCartPrice,
    totalCartItemsCount,
    isCartOpen,
    setIsCartOpen,
  } = useMenu();

  const [orderSent, setOrderSent] = useState<boolean>(false);

  if (!isCartOpen) return null;

  const handleSendOrder = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#fbbf24', '#ffffff', '#10b981'],
      });
    } catch {}

    setOrderSent(true);
  };

  const handleClose = () => {
    setIsCartOpen(false);
    if (orderSent) {
      setTimeout(() => {
        clearCart();
        setOrderSent(false);
      }, 400);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity animate-in fade-in duration-300"
      />

      <div className="fixed inset-y-0 left-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-md bg-[#090c15] border-r border-white/10 shadow-2xl flex flex-col justify-between animate-in slide-in-from-left duration-300">
          
          {/* Header */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between bg-black/40">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-black text-white font-display">
                  قائمة اختيارك
                </h3>
                <span className="text-xs text-neutral-400">
                  {totalCartItemsCount} {totalCartItemsCount === 1 ? 'طبق' : 'أطباق'} مختارة
                </span>
              </div>
            </div>

            <button
              onClick={handleClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white transition"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {orderSent ? (
              /* Success State */
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 animate-bounce">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div>
                  <h4 className="text-lg font-black text-white font-display mb-1">
                    تم تأكيد اختيارك بنجاح! 🎉
                  </h4>
                  <p className="text-xs text-neutral-400 max-w-xs leading-relaxed">
                    شكراً لاختيارك مطعم لوميير. يسعدنا تقديم أشهى الأطباق لك بأعلى معايير الجودة.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-amber-300 font-semibold w-full">
                  المجموع الكلي: {formatPrice(totalCartPrice)}
                </div>
                <button
                  onClick={handleClose}
                  className="py-3 px-6 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs transition"
                >
                  العودة للقائمة
                </button>
              </div>
            ) : cart.length > 0 ? (
              /* Items List */
              <>
                <div className="flex items-center justify-between pb-2 border-b border-white/5">
                  <span className="text-xs font-bold text-neutral-300">الأطباق المحددة:</span>
                  <button
                    onClick={clearCart}
                    className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>إفراغ القائمة</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.cartItemId}
                      className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex gap-3 items-center justify-between"
                    >
                      {/* Image */}
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-black">
                        <Image
                          src={item.dish.image}
                          alt={item.dish.nameAr}
                          fill
                          className="object-cover"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0 pr-1">
                        <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                          {item.dish.nameAr}
                        </h4>
                        
                        {item.cookingLevel && (
                          <span className="text-[10px] text-amber-400 block">
                            • الاستواء: {item.cookingLevel}
                          </span>
                        )}

                        {item.selectedExtras.length > 0 && (
                          <span className="text-[10px] text-neutral-400 block truncate">
                            • إضافات: {item.selectedExtras.map((e) => e.name).join('، ')}
                          </span>
                        )}

                        {item.specialInstructions && (
                          <span className="text-[10px] text-neutral-400 italic block truncate">
                            • ملاحظة: {item.specialInstructions}
                          </span>
                        )}

                        <div className="text-xs font-black text-amber-400 font-display mt-1">
                          {formatPrice(item.itemTotalPrice)}
                        </div>
                      </div>

                      {/* Quantity Stepper */}
                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <button
                          onClick={() => removeFromCart(item.cartItemId)}
                          className="text-neutral-500 hover:text-rose-400 p-1 transition"
                          title="حذف الطبق"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>

                        <div className="flex items-center gap-1.5 bg-black/40 border border-white/10 rounded-xl p-1">
                          <button
                            onClick={() => updateQuantity(item.cartItemId, -1)}
                            className="w-5 h-5 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-4 text-center font-bold text-xs text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.cartItemId, 1)}
                            className="w-5 h-5 rounded-lg bg-amber-500 text-black flex items-center justify-center font-bold hover:bg-amber-400 transition"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              /* Empty State */
              <div className="py-20 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400">
                  <UtensilsCrossed className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white mb-1">
                    قائمة طلبك فارغة حالياً
                  </h4>
                  <p className="text-xs text-neutral-400 max-w-xs leading-relaxed">
                    تصفح القائمة واختر أطباقك ومشروباتك المفضلة لتظهر هنا.
                  </p>
                </div>
                <button
                  onClick={handleClose}
                  className="py-2.5 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs transition"
                >
                  تصفح الأطباق
                </button>
              </div>
            )}
          </div>

          {/* Footer / Checkout */}
          {!orderSent && cart.length > 0 && (
            <div className="p-5 border-t border-white/10 bg-black/60 space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-sm font-bold text-white">
                  <span>المجموع النهائي:</span>
                  <span className="text-xl font-black text-amber-400 font-display">
                    {formatPrice(totalCartPrice)}
                  </span>
                </div>
                <p className="text-[11px] text-neutral-400">
                  * الأسعار شاملة لجميع الضرائب والخدمة بالدينار العراقي (د.ع).
                </p>
              </div>

              <button
                onClick={handleSendOrder}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-black text-sm shadow-xl shadow-amber-500/25 flex items-center justify-center gap-2 transition hover:scale-101 active:scale-98"
              >
                <Sparkles className="w-4 h-4" />
                <span>تأكيد ومراجعة الطلب</span>
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
