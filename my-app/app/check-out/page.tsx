'use client';

import React from 'react';
import ProductCard from '../components/ProductCard';
import NavBar from '../components/NavBar';
import BackButton from '../components/BackButton';
import QtyCounter from '../components/QtyCounter';

export default function page(){
    return (
        <div>
            <NavBar/>
            <ProductCard name="Kopi Arabika" price={45000} stock={20} />
            <QtyCounter />        
            <BackButton className="mt-6"/>
        </div>
    );
}