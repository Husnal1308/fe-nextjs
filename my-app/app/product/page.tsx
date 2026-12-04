import React from 'react';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import { products } from '../data/product';

// export default function page() {
//     return(
//         <div>
//             <ProductCard name="Product 1" price={100000} stok={10} />
//         </div>
//     ) 


export default function Home() {
    return (
      <>
        <Navbar />
        <main className="p-8">
          <div className="grid gap-4">
            {products.map((p) => (
              <ProductCard key={p.id} name={p.name}
                price={p.price} stock={p.stock}
                categories={p.categories}
                description={p?.description || ''} /> //(|| ''(fellback)) untuk menghindari undefined jika description tidak ada
          ))}
        </div>
      </main>
      </>
    );
}



    