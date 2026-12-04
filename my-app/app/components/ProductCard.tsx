import React from 'react';

export default function ProductCard({
   name,
   price, 
   stock,
   description,
   categories
  }: {
    name: string;
    price: number;
    stock: number;
    description?: string; //(?) menunjukkan opsional
    categories?: string;
  }) {
  return (
    <div className="border rounded p-4">
      {/* Latihan 3: label kategori, tampilhanya jika kategori dikirim */}
      {categories && (
        <span className="text-xs bg-gray-200 text-gray-800 rounded px-2 py-1">
          {categories}
        </span>
      )}


      <h3 className="font-bold">{name}</h3>

      <p>Rp {price.toLocaleString('id-ID')}</p>

      {/*Latihan 2: jika stok 0 tampil "Habis", jika tidak tampil jumlah stok */ }
      {stock === 0 ? (
        <p className="text-red-600 font-bold">Habis</p>
      ) : (
      <p>Stock: {stock}</p>
      )}

      {description && <p>{description}</p>}
    </div>
  );
}