'use client';

import React, { useState, useMemo } from 'react';
import { MenuProvider, useMenu } from '@/context/MenuContext';
import { Header } from '@/components/Header';
import { HeroStories } from '@/components/HeroStories';
import { BentoFeatured } from '@/components/BentoFeatured';
import { CategoryBar } from '@/components/CategoryBar';
import { FilterBar } from '@/components/FilterBar';
import { DishCard } from '@/components/DishCard';
import { DishModal } from '@/components/DishModal';
import { OrderCartDrawer } from '@/components/OrderCartDrawer';
import { Footer } from '@/components/Footer';
import { DISHES, Dish, CategoryId, DietaryTag } from '@/data/menuData';
import { Search, ArrowLeft } from 'lucide-react';

function MenuContent() {
  const {
    formatPrice,
    totalCartPrice,
    totalCartItemsCount,
    setIsCartOpen,
    favorites,
  } = useMenu();

  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<DietaryTag | 'favorites' | null>(null);
  const [sortBy, setSortBy] = useState<'recommended' | 'price-asc' | 'price-desc' | 'calories'>('recommended');
  const [selectedDishForModal, setSelectedDishForModal] = useState<Dish | null>(null);

  // Filter and sort dishes
  const filteredDishes = useMemo(() => {
    return DISHES.filter((dish) => {
      // Category Match
      if (activeCategory === 'signatures') {
        if (!dish.tags.includes('chef-choice')) return false;
      } else if (activeCategory !== 'all') {
        if (dish.categoryId !== activeCategory) return false;
      }

      // Tag / Favorites Match
      if (selectedTag === 'favorites') {
        if (!favorites.includes(dish.id)) return false;
      } else if (selectedTag !== null) {
        if (!dish.tags.includes(selectedTag)) return false;
      }

      // Search Query Match
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase().trim();
        const matchName = dish.nameAr.toLowerCase().includes(query);
        const matchDesc = dish.descriptionAr.toLowerCase().includes(query);
        const matchIngredients = dish.ingredientsAr?.some((ing) =>
          ing.toLowerCase().includes(query)
        );

        if (!matchName && !matchDesc && !matchIngredients) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'calories') return a.calories - b.calories;
      return b.rating - a.rating; // Default recommended
    });
  }, [activeCategory, selectedTag, searchQuery, sortBy, favorites]);

  return (
    <div className="relative min-h-screen bg-[#07090e] text-[#f3f4f6] selection:bg-amber-500/30 selection:text-amber-300">
      
      {/* Dynamic Ambient Background Lights */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 sm:w-[550px] h-96 sm:h-[550px] rounded-full bg-amber-600/10 blur-[130px] animate-float-slow" />
        <div className="absolute top-1/3 -right-40 w-96 sm:w-[600px] h-96 sm:h-[600px] rounded-full bg-rose-600/8 blur-[150px] animate-float-slow" style={{ animationDelay: '4s' }} />
        <div className="absolute -bottom-40 left-1/3 w-96 sm:w-[500px] h-96 sm:h-[500px] rounded-full bg-emerald-600/8 blur-[140px] animate-float-slow" style={{ animationDelay: '8s' }} />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Top Header */}
        <Header />

        {/* Hero Chef Story Highlights */}
        <HeroStories onSelectDish={setSelectedDishForModal} />

        {/* Bento Featured Showcase (Shown when viewing all and no search query) */}
        {activeCategory === 'all' && !searchQuery && selectedTag === null && (
          <BentoFeatured onSelectDish={setSelectedDishForModal} />
        )}

        {/* Interactive Floating Category Nav */}
        <CategoryBar
          activeCategory={activeCategory}
          onSelectCategory={(cat) => {
            setActiveCategory(cat);
            if (searchQuery) setSearchQuery('');
          }}
        />

        {/* Search & Dietary Filters */}
        <FilterBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedTag={selectedTag}
          setSelectedTag={setSelectedTag}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        {/* Main Dishes Grid */}
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-4">
          
          {/* Section Heading & Counter */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-5 bg-gradient-to-b from-amber-400 to-amber-600 rounded-full" />
              <h2 className="text-xl sm:text-2xl font-extrabold text-white font-display">
                {searchQuery
                  ? `نتائج البحث عن "${searchQuery}"`
                  : selectedTag === 'favorites'
                  ? 'أطباقك المفضلة ❤️'
                  : activeCategory === 'all'
                  ? 'قائمة الأطباق والمشروبات'
                  : 'الأطباق المختارة'}
              </h2>
            </div>

            <span className="text-xs text-neutral-400 bg-white/5 px-3 py-1.5 rounded-xl border border-white/10">
              {filteredDishes.length} طبق متاح
            </span>
          </div>

          {/* Grid of Dish Cards */}
          {filteredDishes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {filteredDishes.map((dish) => (
                <DishCard
                  key={dish.id}
                  dish={dish}
                  onOpenDetails={setSelectedDishForModal}
                />
              ))}
            </div>
          ) : (
            /* No Results State */
            <div className="py-20 text-center flex flex-col items-center justify-center space-y-4">
              <div className="w-16 h-16 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-amber-400">
                <Search className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white mb-1 font-display">
                  لم يتم العثور على أطباق تطابق بحثك
                </h3>
                <p className="text-xs text-neutral-400 max-w-sm">
                  جرب البحث بكلمات أخرى أو قم بإلغاء الفلاتر لمشاهدة جميع الخيارات الشهية.
                </p>
              </div>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedTag(null);
                  setActiveCategory('all');
                }}
                className="py-2.5 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs transition"
              >
                عرض كل الأطباق
              </button>
            </div>
          )}

        </main>

        {/* Sticky Mobile Floating Order Tray Bar */}
        {totalCartItemsCount > 0 && (
          <div className="fixed bottom-4 left-4 right-4 z-40 max-w-lg mx-auto animate-in slide-in-from-bottom-5 duration-300">
            <button
              onClick={() => setIsCartOpen(true)}
              className="w-full p-4 rounded-3xl bg-gradient-to-r from-amber-500 via-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-black shadow-2xl shadow-amber-500/40 border border-amber-300/40 flex items-center justify-between transition transform active:scale-98"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-black text-amber-400 flex items-center justify-center font-extrabold text-sm shadow">
                  {totalCartItemsCount}
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold uppercase tracking-wider text-black/80">
                    قائمة اختيارك
                  </div>
                  <div className="text-sm font-black text-black">
                    مراجعة الأطباق المحددة
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-base font-black text-black font-display bg-black/10 px-3 py-1 rounded-xl">
                  {formatPrice(totalCartPrice)}
                </span>
                <div className="w-8 h-8 rounded-full bg-black text-amber-400 flex items-center justify-center">
                  <ArrowLeft className="w-4 h-4" />
                </div>
              </div>
            </button>
          </div>
        )}

        {/* Footer */}
        <Footer />

        {/* Dish Details Modal */}
        <DishModal
          dish={selectedDishForModal}
          onClose={() => setSelectedDishForModal(null)}
        />

        {/* Order Tray Drawer */}
        <OrderCartDrawer />

      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <MenuProvider>
      <MenuContent />
    </MenuProvider>
  );
}
