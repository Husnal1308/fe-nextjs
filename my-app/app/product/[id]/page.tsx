import React from 'react';
import { products } from '../../data/product';

export default async function DetailPRoduct({
    params,
}: {
    params: Promise<{ id: string }>;
}) {


    const { id } = await params;
    const produk = products.find(
      (p) => p.id === Number(id));

if (!produk) return <p className="p-8">Tidak ditemukan.</p>;

return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">{produk.name}</h1>
      <p>Rp {produk.price.toLocaleString('id-ID')}</p>
      <p>Stok: {produk.stock}</p>
</main>);
}