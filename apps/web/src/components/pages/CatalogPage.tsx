'use client';

import { useState } from 'react';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { FilterSidebar } from '@/components/catalog/FilterSidebar';
import { MobileFilterButton } from '@/components/catalog/MobileFilterButton';
import { SortBar } from '@/components/catalog/SortBar';
import { SEOIntro } from '@/components/catalog/SEOIntro';
import { ProductCard } from '@/components/catalog/ProductCard';
import { Pagination } from '@/components/ui/primitives/Pagination';
import { CatalogEmptyState } from '@/components/catalog/CatalogEmptyState';
import { Modal } from '@/components/ui/primitives/Modal';

export default function CatalogPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [showFiltersModal, setShowFiltersModal] = useState(false);
  const [showEmptyState, setShowEmptyState] = useState(false);

  const products = [
    {
      id: 1,
      image: '/images/product-mitsubishi-msz-ln25vg.jpg',
      brand: 'Mitsubishi Electric',
      name: 'MSZ-LN25VG',
      area: 'до 25 м²',
      priceFrom: 'Оборудование: 48 000 ₽',
      priceWithInstall: 'с монтажом 63 500 ₽',
      rating: 4.9,
      reviews: 47,
      badges: ['hit' as const],
    },
    {
      id: 2,
      image: '/images/product-daikin-ftxb35c.jpg',
      brand: 'Daikin',
      name: 'FTXB35C',
      area: 'до 35 м²',
      priceWithInstall: 'с монтажом 67 200 ₽',
      rating: 4.8,
      reviews: 32,
      badges: ['winter' as const],
    },
    {
      id: 3,
      image: '/images/product-hisense-as09uw.jpg',
      brand: 'Hisense',
      name: 'AS-09UW',
      area: 'до 28 м²',
      priceWithInstall: 'с монтажом 41 500 ₽',
      badges: ['quiet' as const],
    },
    {
      id: 4,
      image: '/images/product-ballu-igreen.jpg',
      brand: 'Ballu',
      name: 'BSW-09 iGreen Pro',
      area: 'до 25 м²',
      priceWithInstall: 'с монтажом 38 000 ₽',
      badges: ['new' as const],
    },
    {
      id: 5,
      image: '/images/product-energolux-sas07.jpg',
      brand: 'Energolux',
      name: 'SAS07',
      area: 'до 20 м²',
      priceWithInstall: 'с монтажом 34 500 ₽',
    },
    {
      id: 6,
      image: '/images/product-outdoor-unit.jpg',
      brand: 'Royal Clima',
      name: 'RCI-SA25HN',
      area: 'до 25 м²',
      priceFrom: 'Было: 45 000 ₽',
      priceWithInstall: 'с монтажом 40 500 ₽',
      badges: ['discount' as const],
      discount: '-10%',
    },
    {
      id: 7,
      image: '/images/product-mitsubishi-msz-ln25vg.jpg',
      brand: 'Mitsubishi Heavy',
      name: 'SRK25ZSX-S',
      area: 'до 25 м²',
      priceWithInstall: 'с монтажом 72 000 ₽',
      badges: ['winter' as const],
    },
    {
      id: 8,
      image: '/images/product-ballu-igreen.jpg',
      brand: 'Haier',
      name: 'AS09NS4ERA',
      area: 'до 28 м²',
      priceWithInstall: 'с монтажом 39 000 ₽',
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-base)]">
      <div className="max-w-[1240px] mx-auto px-6 py-8">
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { label: 'Главная', href: '/' },
            { label: 'Каталог', href: '/catalog' },
            { label: 'Настенные сплит-системы' },
          ]}
          className="mb-6"
        />

        {/* Page Title */}
        <h1 className="text-[32px] md:text-[40px] font-bold text-[var(--text-primary)] mb-6">
          Настенные сплит-системы в Тюмени
        </h1>

        {/* Mobile Filter Buttons */}
        <MobileFilterButton
          activeFiltersCount={2}
          onOpenFilters={() => setShowFiltersModal(true)}
          onOpenSort={() => {}}
        />

        {/* Layout */}
        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden md:block flex-shrink-0">
            <FilterSidebar
              resultsCount={47}
              hasActiveFilters={true}
              onResetFilters={() => {}}
            />
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* SEO Intro */}
            <SEOIntro text="Настенные сплит-системы — самый популярный тип кондиционеров для квартир и домов в Тюмени. Все модели в каталоге уже с ценой монтажа. Выбирайте по площади помещения, бренду или особенностям. Доставка бесплатная, рассрочка 0% на 12 месяцев." />

            {/* Sort Bar */}
            <SortBar viewMode={viewMode} onViewModeChange={setViewMode} />

            {/* Product Grid */}
            {showEmptyState ? (
              <CatalogEmptyState
                onResetFilters={() => setShowEmptyState(false)}
                onOpenQuiz={() => {}}
              />
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
                  {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      image={product.image}
                      brand={product.brand}
                      name={product.name}
                      area={product.area}
                      priceFrom={product.priceFrom}
                      priceWithInstall={product.priceWithInstall}
                      badges={product.badges}
                      discount={product.discount}
                      onAddToCart={() => {}}
                    />
                  ))}
                </div>

                {/* Pagination Info */}
                <div className="text-center mb-4">
                  <p className="text-[14px] text-[var(--text-muted)]">
                    Показаны 1–8 из 47 моделей
                  </p>
                </div>

                {/* Pagination */}
                <Pagination
                  currentPage={currentPage}
                  totalPages={6}
                  onPageChange={setCurrentPage}
                />
              </>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      <Modal
        isOpen={showFiltersModal}
        onClose={() => setShowFiltersModal(false)}
        title="Фильтры"
      >
        <FilterSidebar
          resultsCount={47}
          hasActiveFilters={true}
          onResetFilters={() => {}}
        />
      </Modal>
    </div>
  );
}
