'use client';
import React from 'react';
import Categories from '../components/Categories';
import SliderComponent from '../components/SilderComponent';


import Link from 'next/link';

export default function Homepage() {
  return (
    <div>
       
       <SliderComponent />
      <Categories />
 
     


   
      <div> <span  > <Link href="/products" className="text-2xl font-bold mb-10">
        View All Products
      </Link></span></div>
    </div>
    
   
  );
}
