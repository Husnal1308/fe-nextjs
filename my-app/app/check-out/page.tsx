import React from 'react';
import ProductCard from '../components/ProductCard';

export default function page(){
    return (
        <div>
            <ProductCard name="Kopi Arabika" price={45000} stock={20} />
        </div>
    );
}