'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ChevronDown,
  ChevronRight,
  Heart,
  LayoutDashboard,
  MapPin,
  Menu,
  Search,
  ShoppingCart,
  X,
} from 'lucide-react';
import {
  NAV_ITEMS,
  type CategoryFilterKey,
  type NavItemConfig,
} from './catalog';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  cartCount: number;
  selectedCategory: CategoryFilterKey;
  onSelectCategory: (key: CategoryFilterKey, query?: string) => void;
  onOpenCart: () => void;
  onOpenCheckout: () => void;
}

export function Header({
  searchQuery,
  onSearchChange,
  cartCount,
  selectedCategory,
  onSelectCategory,
  onOpenCart,
  onOpenCheckout,
}: HeaderProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  function handleSelect(key: CategoryFilterKey, query?: string) {
    onSelectCategory(key, query);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }

  function handleParentClick(item: NavItemConfig) {
    if (item.children && item.children.length > 0) {
      setOpenDropdown((curr) => (curr === item.label ? null : item.label));
    } else {
      handleSelect(item.key, '');
    }
  }

  return (
    <>
      {/* Tier 1: Main White Header (.header-middle — matches ghorerbazar.com exact clean white top) */}
      <header className="bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={() => handleSelect('all', '')}
            className="flex items-center shrink-0"
          >
            <img
              src="/ghorerbazar/brand/logo.png"
              alt="Ghorer Bazar"
              className="h-11 w-auto object-contain"
            />
          </Link>

          {/* Center Search Bar */}
          <div className="order-3 lg:order-2 w-full lg:flex-1 lg:max-w-[460px]">
            <div className="relative flex items-center">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search In..."
                aria-label="Search products"
                className="w-full h-[46px] rounded-lg bg-[#f5f5f5] pl-4 pr-11 text-sm text-[#222831] placeholder:text-[#767a7a] focus:outline-none focus:ring-2 focus:ring-[#f48721]/40"
              />
              <Search className="h-4 w-4 text-[#252a34] absolute right-3.5 pointer-events-none" />
            </div>
          </div>

          {/* Right Utility Action Icons */}
          <div className="order-2 lg:order-3 flex items-center gap-4 sm:gap-6">
            <Link
              href="/track-order"
              className="hidden sm:flex flex-col items-center gap-0.5 text-[#222831] hover:text-[#f48721] transition-colors"
            >
              <MapPin className="h-5 w-5" />
              <span className="text-[11px] font-medium">Track Order</span>
            </Link>

            <Link
              href="/admin"
              className="flex flex-col items-center gap-0.5 text-[#222831] hover:text-[#f48721] transition-colors"
            >
              <LayoutDashboard className="h-5 w-5" />
              <span className="text-[11px] font-medium">Admin</span>
            </Link>

            <button
              type="button"
              onClick={() => handleSelect('all', '')}
              className="hidden sm:flex flex-col items-center gap-0.5 text-[#222831] hover:text-[#f48721] transition-colors cursor-pointer"
            >
              <Heart className="h-5 w-5" />
              <span className="text-[11px] font-medium">Wishlist</span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="relative flex flex-col items-center gap-0.5 text-[#222831] hover:text-[#f48721] transition-colors cursor-pointer"
            >
              <span className="relative">
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -top-2 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#f48721] px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              </span>
              <span className="text-[11px] font-medium">Cart</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="flex flex-col items-center gap-0.5 text-[#222831] hover:text-[#f48721] transition-colors cursor-pointer lg:hidden"
              aria-label="Toggle categories menu"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
              <span className="text-[11px] font-medium">Menu</span>
            </button>

            <button
              type="button"
              onClick={onOpenCheckout}
              className="hidden lg:flex flex-col items-center gap-0.5 text-[#222831] hover:text-[#f48721] transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5" />
              <span className="text-[11px] font-medium">More</span>
            </button>
          </div>
        </div>
      </header>

      {/* Tier 2: Sticky Category Navigation Bar with Interactive Dropdowns (.header-bottom, #041f1e) */}
      <nav
        ref={navRef}
        aria-label="Category Navigation"
        className="sticky top-0 z-30 bg-[#041f1e] text-white shadow-[0_0_10px_1px_rgba(0,0,0,0.12)]"
      >
        {/* Desktop Full Bar (Centered like ghorerbazar.com, no overflow clipping) */}
        <div className="hidden lg:flex max-w-[1280px] mx-auto px-6 min-h-[48px] items-center justify-center">
          <div className="flex items-center justify-center flex-wrap gap-1">
            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isOpen = openDropdown === item.label;
              const isActive =
                selectedCategory === item.key && item.label !== 'Offer Zone';

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => {
                    if (hasChildren) setOpenDropdown(item.label);
                  }}
                  onMouseLeave={() => {
                    if (hasChildren) setOpenDropdown(null);
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={hasChildren ? isOpen : undefined}
                    onClick={() => handleParentClick(item)}
                    className={`inline-flex items-center gap-1 px-2.5 py-3 text-[13.5px] font-normal transition-colors cursor-pointer whitespace-nowrap ${
                      isActive || isOpen
                        ? 'text-[#f48721] font-semibold'
                        : 'text-white hover:text-[#f48721]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasChildren && (
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#f48721]' : 'opacity-80'
                        }`}
                      />
                    )}
                  </button>

                  {/* Dropdown Panel */}
                  {hasChildren && isOpen && (
                    <div className="absolute left-0 top-full z-50 min-w-[230px] rounded-b-lg border border-stone-200 bg-white py-2 text-[#222831] shadow-xl">
                      {item.children!.map((sub) => (
                        <button
                          key={sub.label}
                          type="button"
                          onClick={() => handleSelect(sub.key, sub.query ?? '')}
                          className="w-full flex items-center justify-between px-4 py-2 text-left text-[13px] font-medium text-[#252a34] hover:bg-[#fff6ed] hover:text-[#f48721] transition-colors cursor-pointer"
                        >
                          <span>{sub.label}</span>
                          <ChevronRight className="h-3.5 w-3.5 opacity-50" />
                        </button>
                      ))}

                      <div className="mt-1 border-t border-stone-100 pt-1">
                        <button
                          type="button"
                          onClick={() => handleSelect(item.key, '')}
                          className="w-full px-4 py-2 text-left text-xs font-bold text-[#f48721] hover:bg-[#fff6ed] transition-colors cursor-pointer"
                        >
                          View All {item.label} →
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Quick Bar + Expandable Accordion Dropdown Drawer */}
        <div className="lg:hidden">
          <div className="px-4 h-11 flex items-center gap-2 overflow-x-auto no-scrollbar">
            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isActive =
                selectedCategory === item.key && item.label !== 'Offer Zone';
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    if (hasChildren) {
                      setMobileMenuOpen(true);
                      setMobileExpanded(item.label);
                    } else {
                      handleSelect(item.key, '');
                    }
                  }}
                  className={`shrink-0 inline-flex items-center gap-1 px-2 py-1 text-xs font-medium cursor-pointer ${
                    isActive ? 'text-[#f48721] font-bold' : 'text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {hasChildren && <ChevronDown className="h-3 w-3 opacity-80" />}
                </button>
              );
            })}
          </div>

          {mobileMenuOpen && (
            <div className="border-t border-white/10 bg-[#041f1e] px-4 py-3 max-h-[65vh] overflow-y-auto space-y-1">
              {NAV_ITEMS.map((item) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const expanded = mobileExpanded === item.label;
                return (
                  <div
                    key={item.label}
                    className="border-b border-white/10 last:border-b-0"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (hasChildren) {
                          setMobileExpanded((curr) =>
                            curr === item.label ? null : item.label,
                          );
                        } else {
                          handleSelect(item.key, '');
                        }
                      }}
                      className="w-full flex items-center justify-between py-2.5 text-left text-sm font-medium text-white hover:text-[#f48721] cursor-pointer"
                    >
                      <span>{item.label}</span>
                      {hasChildren && (
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            expanded ? 'rotate-180 text-[#f48721]' : ''
                          }`}
                        />
                      )}
                    </button>

                    {hasChildren && expanded && (
                      <div className="pb-2 pl-3 space-y-1">
                        {item.children!.map((sub) => (
                          <button
                            key={sub.label}
                            type="button"
                            onClick={() => handleSelect(sub.key, sub.query ?? '')}
                            className="block w-full py-1.5 text-left text-xs text-stone-200 hover:text-[#f48721] cursor-pointer"
                          >
                            • {sub.label}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => handleSelect(item.key, '')}
                          className="block w-full py-1.5 text-left text-xs font-bold text-[#f48721] cursor-pointer"
                        >
                          View All {item.label} →
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
