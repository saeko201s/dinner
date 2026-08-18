'use client';

import React from 'react';
import { 
  UtensilsCrossed, 
  MapPin, 
  Clock, 
  Phone, 
  Sparkles, 
  ShieldCheck
} from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full mt-16 border-t border-white/10 glass-panel bg-[#05070c] relative overflow-hidden">
      {/* Decorative Aurora glow in background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-amber-500/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Brand Col */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-wider text-white font-display">
                LUMIÈRE
              </span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              تجربة طهي استثنائية تمزج بين المذاق العراقي الأصيل وأرقى أطباق الشواء والطهي العالمية في أجواء فاخرة.
            </p>
            <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold pt-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>أجود المكونات الطازجة 100%</span>
            </div>
          </div>

          {/* Working Hours */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>أوقات العمل واستقبال الزبائن</span>
            </h4>
            <ul className="text-xs text-neutral-400 space-y-1.5">
              <li className="flex justify-between">
                <span>طيلة أيام الأسبوع:</span>
                <span className="text-neutral-200">12:00 ظهراً - 1:00 بعد منتصف الليل</span>
              </li>
              <li className="flex justify-between">
                <span>عطلة نهاية الأسبوع (الخميس والجمعة):</span>
                <span className="text-amber-300 font-medium">12:00 ظهراً - 2:00 فجراً</span>
              </li>
              <li className="flex justify-between text-[11px] text-neutral-500 pt-1">
                <span>جميع الأطباق تحضر طازجة فور طلبها</span>
              </li>
            </ul>
          </div>

          {/* Location & Contact */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>الموقع والحجوزات</span>
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              الناصرية
            </p>
            <div className="flex items-center gap-2 text-xs text-neutral-300">
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span dir="ltr">+964 773 165 0096</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-emerald-400 pt-1">
              <ShieldCheck className="w-4 h-4" />
              <span>ضمان الجودة والنظافة العالية</span>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <div className="flex items-center gap-1.5">
            <span>© 2026 مطعم لوميير | LUMIÈRE. جميع الحقوق محفوظة.</span>
          </div>
          <div className="flex items-center gap-1">
            <span>المنيو الإلكتروني الذكي • الأسعار بالدينار العراقي (د.ع)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
