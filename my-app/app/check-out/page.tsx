import React from 'react';
import ProductCard from '../components/ProductCard';
import NavBar from '../components/NavBar';
import BackButton from '../components/BackButton';

export default function page(){
    return (
        <div>
            <NavBar/>
            <ProductCard name="Kopi Arabika" price={45000} stock={20} />
            <BackButton className="mt-6"/>
        </div>
    );
}