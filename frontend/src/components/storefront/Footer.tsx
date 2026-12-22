'use client';

import Link from 'next/link';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-10 bg-white border-t border-stone-200 text-[#666666]">
      {/* Top 5-Column Grid */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 text-sm">
        {/* Column 1: Brand & Contact (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <img
            src="/ghorerbazar/brand/logo.png"
            alt="Ghorer Bazar"
            className="h-11 w-auto object-contain"
          />

          <p className="text-xs leading-relaxed text-[#666666] max-w-sm">
            Ghorer Bazar is an e-commerce platform dedicated to providing safe
            and reliable food to every home.
          </p>

          <ul className="space-y-2 text-xs text-[#252a34]">
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#f48721] shrink-0" />
              <span>Rampura, Dhaka, Bangladesh</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#f48721] shrink-0" />
              <a href="tel:+8809642922922" className="hover:text-[#f48721]">
                +8809642922922
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#f48721] shrink-0" />
              <a
                href="mailto:contact@ghorerbazar.com"
                className="hover:text-[#f48721]"
              >
                contact@ghorerbazar.com
              </a>
            </li>
          </ul>

          {/* Social Circular Icons (#fdf4ea circle + #f48721 glyph) */}
          <div className="flex items-center gap-2.5 pt-1">
            {[
              { label: 'Facebook', text: 'f' },
              { label: 'X', text: '𝕏' },
              { label: 'Instagram', text: 'IG' },
            ].map((social) => (
              <span
                key={social.label}
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fdf4ea] text-[#f48721] text-xs font-extrabold"
              >
                {social.text}
              </span>
            ))}
          </div>

          {/* App Store Badges */}
          <div className="pt-1">
            <p className="text-xs font-semibold text-[#222831] mb-2">
              Download App on Mobile :
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-md bg-[#222831] px-3 py-1.5 text-white">
                <span className="text-[9px] leading-tight">
                  GET IT ON
                  <strong className="block text-xs font-bold">
                    Google Play
                  </strong>
                </span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-md bg-[#222831] px-3 py-1.5 text-white">
                <span className="text-[9px] leading-tight">
                  Download on the
                  <strong className="block text-xs font-bold">App Store</strong>
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Column 2: Information */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-sm font-bold text-[#222831]">Information</h3>
          <ul className="space-y-2 text-xs">
            {[
              'About us',
              'Contact us',
              'Company Information',
              'Ghorer Bazar Stories',
              'Terms & Conditions',
              'Privacy Policy',
              'Careers',
            ].map((item) => (
              <li key={item} className="hover:text-[#f48721] cursor-pointer">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Shop By */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-sm font-bold text-[#222831]">Shop By</h3>
          <ul className="space-y-2 text-xs">
            {[
              'Oil & Ghee',
              'Honey',
              'Dates',
              'Spices',
              'Nuts & Seeds',
              'Beverage',
              'Functional Foods',
            ].map((item) => (
              <li key={item} className="hover:text-[#f48721] cursor-pointer">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Support */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-sm font-bold text-[#222831]">Support</h3>
          <ul className="space-y-2 text-xs">
            {[
              'Support Center',
              'How to Order',
              'Order Tracking',
              'Payment',
              'Shipping',
              'FAQ',
            ].map((item) => (
              <li key={item} className="hover:text-[#f48721] cursor-pointer">
                {item}
              </li>
            ))}
            <li>
              <Link
                href="/admin"
                className="font-bold text-[#f48721] hover:underline"
              >
                Admin Panel
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 5: Consumer Policy */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-sm font-bold text-[#222831]">Consumer Policy</h3>
          <ul className="space-y-2 text-xs">
            {[
              'Happy Return',
              'Refund Policy',
              'Exchange',
              'Cancellation',
              'Pre-Order',
              'Extra Discount',
            ].map((item) => (
              <li key={item} className="hover:text-[#f48721] cursor-pointer">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Copyright & Payment Strip */}
      <div className="border-t border-[#e5e7eb]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          <p className="text-[#666666]">Copyright © 2026 GhorerBazar</p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="font-semibold text-[#222831]">Pay With</span>
            {['Cash on Delivery', 'bKash', 'Nagad', 'Rocket', 'Visa', 'Mastercard'].map(
              (gateway) => (
                <span
                  key={gateway}
                  className="rounded border border-stone-200 bg-[#fbf9f5] px-2.5 py-1 text-[11px] font-bold text-[#222831]"
                >
                  {gateway}
                </span>
              ),
            )}
            <span className="inline-flex items-center gap-1 rounded bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
              <ShieldCheck className="h-3.5 w-3.5" />
              Verified by SSLCOMMERZ
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
