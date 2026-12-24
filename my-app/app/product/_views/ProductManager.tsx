'use client';
import ProductForm from '@/app/components/ProductForm';
import ProductTable from '@/app/components/ProductTable';
import { Product } from '@/services/data-types/product-type';
import React, { useState } from 'react';

export default function ProductManager({ initial }: { initial: Product[] }) {
    const [items, setItems] = useState<Product[]>(initial);
    const tambah = (p: Omit<Product, 'id'>) =>
      setItems([...items, { id: Date.now(), ...p }]);
    const hapus = (id: number) => setItems(items.filter((p) => p.id !== id));
    return (<div className="flex flex-col gap-6">
      <ProductForm onAdd={tambah} />
      <ProductTable items={items} onDelete={hapus} /></div>);
}