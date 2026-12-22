'use client';

import { useEffect, useMemo, useState } from 'react';
import { Package } from 'lucide-react';
import { CartDrawer } from '@/components/CartDrawer';
import { CheckoutModal } from '@/components/CheckoutModal';
import { BrandsSection } from '@/components/storefront/BrandsSection';
import type { CategoryFilterKey } from '@/components/storefront/catalog';
import { ComboDealsSection } from '@/components/storefront/ComboDealsSection';
import { FeaturedCategories } from '@/components/storefront/FeaturedCategories';
import { FloatingWidgets } from '@/components/storefront/FloatingWidgets';
import { Footer } from '@/components/storefront/Footer';
import { Header } from '@/components/storefront/Header';
import { HeroSection } from '@/components/storefront/HeroSection';
import { ProductSliderSection } from '@/components/storefront/ProductSliderSection';
import { PromoBannerSection } from '@/components/storefront/PromoBannerSection';
import { TestimonialsSection } from '@/components/storefront/TestimonialsSection';
import { TopSellingSection } from '@/components/storefront/TopSellingSection';
import { api, type CartItem, type Order, type Product } from '@/lib/api';

function matchesCategoryFilter(
  product: Product,
  key: CategoryFilterKey,
): boolean {
  if (key === 'all') return true;
  const text = `${product.name} ${product.slug} ${product.description ?? ''}`.toLowerCase();
  if (key === 'combos') return product.isCombo || text.includes('combo');
  if (key === 'oil-ghee') {
    return text.includes('ghee') || text.includes('mustard') || text.includes('olive');
  }
  if (key === 'honey') return text.includes('honey');
  if (key === 'dates') return text.includes('date') || text.includes('medjool') || text.includes('ajwa');
  if (key === 'gurr') return text.includes('gurr') || text.includes('patali') || text.includes('jhola');
  if (key === 'spices') return text.includes('masala') || text.includes('cumin') || text.includes('spice');
  if (key === 'nuts-seeds') return text.includes('nut') || text.includes('almond') || text.includes('cashew');
  if (key === 'rice') return text.includes('rice') || text.includes('chal');
  if (key === 'organic' || key === 'functional-food') {
    return text.includes('organic') || text.includes('ashwagandha') || text.includes('olive');
  }
  return true;
}

export default function StorefrontPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilterKey>('all');

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [lastOrderBanner, setLastOrderBanner] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    api
      .get<Product[]>('/products')
      .then(({ data }) => {
        if (active) {
          setProducts(data);
          setFetchError(null);
        }
      })
      .catch(() => {
        if (active) {
          setFetchError(
            'Backend API (http://localhost:4000) is unreachable. Start the NestJS server to load live inventory and place orders.',
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const cartItemCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart],
  );

  // Live DB-backed slices for every single Ghorer Bazar section
  const topSellingProducts = useMemo(() => {
    const preferred = [
      'black-seed-honey-1kg',
      'deshi-mustard-oil-5l',
      'khati-gawa-ghee-1kg',
      'sundarban-honey-1kg',
    ];
    const picked = preferred
      .map((slug) => products.find((p) => p.slug === slug))
      .filter((p): p is Product => Boolean(p));
    return picked.length >= 2 ? picked : products.slice(0, 4);
  }, [products]);

  const honeyProducts = useMemo(
    () => products.filter((p) => !p.isCombo && matchesCategoryFilter(p, 'honey')),
    [products],
  );

  const comboProducts = useMemo(
    () => products.filter((p) => p.isCombo),
    [products],
  );

  const datesProducts = useMemo(
    () => products.filter((p) => !p.isCombo && matchesCategoryFilter(p, 'dates')),
    [products],
  );

  const cookingProducts = useMemo(
    () =>
      products.filter(
        (p) =>
          !p.isCombo &&
          (matchesCategoryFilter(p, 'oil-ghee') ||
            matchesCategoryFilter(p, 'spices') ||
            matchesCategoryFilter(p, 'rice')),
      ),
    [products],
  );

  const organicProducts = useMemo(
    () =>
      products.filter(
        (p) =>
          !p.isCombo &&
          (matchesCategoryFilter(p, 'organic') ||
            matchesCategoryFilter(p, 'nuts-seeds') ||
            matchesCategoryFilter(p, 'gurr')),
      ),
    [products],
  );

  const justForYouProducts = useMemo(
    () => products.filter((p) => !p.isCombo).slice(0, 10),
    [products],
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const catOk = matchesCategoryFilter(p, selectedCategory);
      const searchOk =
        q.length === 0 ||
        p.name.toLowerCase().includes(q) ||
        (p.description ?? '').toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [products, selectedCategory, searchQuery]);

  function addToCart(product: Product) {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }

  function buyNow(product: Product) {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) return prev;
      return [...prev, { product, quantity: 1 }];
    });
    setCartDrawerOpen(false);
    setCheckoutOpen(true);
  }

  function updateQuantity(productId: string, delta: number) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function removeFromCart(productId: string) {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  }

  function handleSelectCategory(key: CategoryFilterKey, query?: string) {
    setSelectedCategory(key);
    if (typeof query === 'string') {
      setSearchQuery(query);
    } else if (key === 'all') {
      setSearchQuery('');
    }
    if (key !== 'all' || (query && query.length > 0)) {
      setTimeout(() => {
        document
          .getElementById('live-inventory')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    }
  }

  function handleOrderSuccess(order: Order) {
    setCart([]);
    setLastOrderBanner(
      `Order ${order.orderNumber} placed successfully! Our AI assistant will call ${order.customerPhone} shortly.`,
    );
  }

  const isFiltering =
    selectedCategory !== 'all' || searchQuery.trim().length > 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf9f5] text-[#222831]">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartItemCount}
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
        onOpenCart={() => setCartDrawerOpen(true)}
        onOpenCheckout={() => setCheckoutOpen(true)}
      />

      {lastOrderBanner && (
        <div className="bg-emerald-50 border-b border-emerald-200 px-4 py-2.5 text-center text-xs sm:text-sm font-semibold text-emerald-900">
          {lastOrderBanner}
        </div>
      )}

      {fetchError && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-center text-xs font-medium text-amber-900">
          {fetchError}
        </div>
      )}

      <main className="flex-1">
        {/* Section 0: Hero Split Slider */}
        <HeroSection
          onSelectCategory={handleSelectCategory}
          onOpenCheckout={() => setCheckoutOpen(true)}
        />

        {/* Section 1: Featured Categories */}
        <FeaturedCategories
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
        />

        {/* Active Search / Category Filter Results */}
        {isFiltering && (
          <div id="live-inventory" className="scroll-mt-16">
            {filteredProducts.length > 0 ? (
              <ProductSliderSection
                title={
                  searchQuery
                    ? `Search Results for "${searchQuery}" (${filteredProducts.length})`
                    : `${selectedCategory.replace('-', ' & ').toUpperCase()} (${filteredProducts.length})`
                }
                ctaLabel="CLEAR FILTER"
                products={filteredProducts}
                cart={cart}
                onAddToCart={addToCart}
                onUpdateQty={updateQuantity}
                onBuyNow={buyNow}
                onViewAll={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
              />
            ) : (
              <div className="max-w-[1440px] mx-auto px-4 sm:px-5 pt-8">
                <div className="rounded-lg bg-white border border-stone-200 p-8 text-center text-sm text-[#666666]">
                  <Package className="h-8 w-8 mx-auto text-stone-300 mb-2" />
                  No matching products found.{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('all');
                      setSearchQuery('');
                    }}
                    className="font-bold text-[#f48721] underline cursor-pointer"
                  >
                    Show all products
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Section 2: Top Selling Products (Live DB) */}
        {!loading && (
          <TopSellingSection
            products={topSellingProducts}
            cart={cart}
            onAddToCart={addToCart}
            onUpdateQty={updateQuantity}
            onBuyNow={buyNow}
          />
        )}

        {/* Section 3: Our Brands */}
        <BrandsSection />

        {/* Section 4: All Natural Honey (Live DB) */}
        <ProductSliderSection
          id="honey-section"
          title="All Natural Honey"
          products={honeyProducts}
          cart={cart}
          onAddToCart={addToCart}
          onUpdateQty={updateQuantity}
          onBuyNow={buyNow}
          onViewAll={() => handleSelectCategory('honey')}
        />

        {/* Section 5: Exclusive Combo Deals (Live DB) */}
        <ComboDealsSection
          combos={comboProducts}
          onBuyNow={buyNow}
          onViewAllCombos={() => handleSelectCategory('combos')}
        />

        {/* Section 6: Premium Dates (Live DB) */}
        <ProductSliderSection
          id="dates-section"
          title="Premium Dates"
          products={datesProducts}
          cart={cart}
          onAddToCart={addToCart}
          onUpdateQty={updateQuantity}
          onBuyNow={buyNow}
          onViewAll={() => handleSelectCategory('dates')}
        />

        {/* Section 7: Full-Width Promotional Banner */}
        <PromoBannerSection onSelectCategory={handleSelectCategory} />

        {/* Section 8: Cooking Essentials (Live DB) */}
        <ProductSliderSection
          id="cooking-section"
          title="Cooking Essentials"
          products={cookingProducts}
          cart={cart}
          onAddToCart={addToCart}
          onUpdateQty={updateQuantity}
          onBuyNow={buyNow}
          onViewAll={() => handleSelectCategory('oil-ghee')}
        />

        {/* Section 9: Organic Certified & Gurr (Live DB) */}
        <ProductSliderSection
          id="organic-section"
          title="Organic Certified & Winter Gurr"
          products={organicProducts}
          cart={cart}
          onAddToCart={addToCart}
          onUpdateQty={updateQuantity}
          onBuyNow={buyNow}
          onViewAll={() => handleSelectCategory('organic')}
        />

        {/* Section 10: Just For You (Live DB 10-product 5x2 grid) */}
        <ProductSliderSection
          id="all-products"
          title="Just For You"
          ctaLabel="VIEW ALL PRODUCTS"
          products={justForYouProducts}
          cart={cart}
          onAddToCart={addToCart}
          onUpdateQty={updateQuantity}
          onBuyNow={buyNow}
          onViewAll={() => setSelectedCategory('all')}
          gridMode
        />

        {/* Section 11: Customer Testimonials */}
        <TestimonialsSection />
      </main>

      <Footer />

      <FloatingWidgets
        cartCount={cartItemCount}
        cartSubtotal={cartSubtotal}
        onOpenCart={() => setCartDrawerOpen(true)}
      />

      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        cart={cart}
        products={products}
        onUpdateQty={updateQuantity}
        onRemove={removeFromCart}
        onAddProduct={addToCart}
        onProceedToCheckout={() => {
          setCartDrawerOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cart={cart}
        onUpdateQty={updateQuantity}
        onRemove={removeFromCart}
        onOrderSuccess={handleOrderSuccess}
      />
    </div>
  );
}
