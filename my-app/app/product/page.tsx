import React from 'react';
import NavBar from '../components/NavBar';
import ProductCard from '../components/ProductCard';
import { products } from '../data/product';
import ProductManager from './_views/ProductManager';

// export default function page() {
//     return(
//         <div>
//             <ProductCard name="Product 1" price={100000} stok={10} />
//         </div>
//     ) 


export default function Home() {
    return (
      <>
        <main className="p-8">
          <NavBar />
          < ProductManager initial={products} />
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



    