'use client';

import Link from 'next/link';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { ProductGallery } from '@/components/product/ProductGallery';
import { PurchaseBlock } from '@/components/product/PurchaseBlock';
import { ProductTabs } from '@/components/product/ProductTabs';
import { ProductCard } from '@/components/catalog/ProductCard';

export default function ProductDetailPage() {
  const productImages = [
    '/images/product-mitsubishi-msz-ln25vg.jpg',
    '/images/product-daikin-ftxb35c.jpg',
    '/images/product-hisense-as09uw.jpg',
    '/images/product-ballu-igreen.jpg',
    '/images/product-energolux-sas07.jpg',
  ];

  const similarProducts = [
    {
      id: 1,
      image: '/images/product-daikin-ftxb35c.jpg',
      brand: 'Mitsubishi Electric',
      name: 'MSZ-LN35VG',
      area: 'до 35 м²',
      priceWithInstall: 'с монтажом 74 500 ₽',
      badges: ['hit' as const],
    },
    {
      id: 2,
      image: '/images/product-hisense-as09uw.jpg',
      brand: 'Daikin',
      name: 'FTXB25C',
      area: 'до 25 м²',
      priceWithInstall: 'с монтажом 65 000 ₽',
      badges: ['winter' as const],
    },
    {
      id: 3,
      image: '/images/product-ballu-igreen.jpg',
      brand: 'Panasonic',
      name: 'CS-TZ25WKEW',
      area: 'до 25 м²',
      priceWithInstall: 'с монтажом 61 000 ₽',
      badges: ['quiet' as const],
    },
    {
      id: 4,
      image: '/images/product-energolux-sas07.jpg',
      brand: 'LG',
      name: 'Standart Plus PC09SQ',
      area: 'до 25 м²',
      priceWithInstall: 'с монтажом 59 900 ₽',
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
            { label: 'Настенные', href: '/catalog/split' },
            { label: 'Mitsubishi Electric MSZ-LN25VG' },
          ]}
          className="mb-6"
        />

        {/* Page Title */}
        <h1 className="text-[24px] md:text-[28px] font-bold text-[var(--text-primary)] mb-8">
          Mitsubishi Electric MSZ-LN25VG — инверторный кондиционер 2.5 кВт
        </h1>

        {/* Main Layout */}
        <div className="grid md:grid-cols-[55%_45%] gap-8 mb-12">
          {/* Left: Gallery */}
          <div>
            <ProductGallery images={productImages} hasVideo />
          </div>

          {/* Right: Purchase Block */}
          <div>
            <PurchaseBlock
              brand="Mitsubishi Electric"
              productName="MSZ-LN25VG"
              article="MSZ-LN25VG"
              rating={4.9}
              reviewsCount={47}
              inStock={true}
              equipmentPrice="48 000 ₽"
              installationPrice="67 500 ₽"
              monthlyPrice="или от 5 625 ₽/мес × 12 без переплат"
              nextSlot="завтра, 14:00–17:00"
              specs={{
                area: '25 м²',
                btu: '9 000 BTU',
                inverter: true,
                noise: '19 дБ',
                winterTemp: 'до -25°C',
                warranty: '2 года',
              }}
            />
          </div>
        </div>

        {/* Tabs */}
        <ProductTabs reviewsCount={47} />

        {/* Similar Products */}
        <section className="mt-16">
          <h2 className="text-[28px] md:text-[32px] font-bold text-[var(--text-primary)] mb-8">
            Похожие модели
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {similarProducts.map((product) => (
              <Link key={product.id} href="/catalog/split/mitsubishi-electric-msz-ln35vg">
                <ProductCard
                  image={product.image}
                  brand={product.brand}
                  name={product.name}
                  area={product.area}
                  priceWithInstall={product.priceWithInstall}
                  badges={product.badges}
                  onAddToCart={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
