import React from 'react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="flex gap-4 p-4 bg-gray-800 text-white">
      <span className="font-bold">Manajemen Produk</span>
      <Link href="/product">Produk</Link>
      {/* halaman check-out */}
      <Link href="/check-out">Checkout</Link>
    </nav>
  );
}