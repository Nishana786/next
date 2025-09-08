'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Categories = () => {
  const CategoriesData = [
  
    { name: 'home-decoration', image: '/categories/image2.jpg' },
    { name: 'fragrances', image: '/categories/image3.webp' },
    { name: 'laptop', image: '/categories/image4.webp' },
    { name: 'groceries', image: '/categories/image5.webp' },
    { name: 'skincare', image: '/categories/image6.webp' },
  ];

  return (
    <div className="py-10 px-4 ">
      <h2 className="text-2xl font-bold mb-10">Categories</h2>

      {/* Horizontal scroll container without visible scrollbar */}
      <div className="flex overflow-x-auto gap-4 px-4 hide-scrollbar ">
        {CategoriesData.map((cat, index) => (
          <div
            key={index}
            className="min-w-[200px] flex-shrink-0 bg-white rounded-xl shadow-md hover:scale-105 transition-transform duration-300"
          >
            <Image
              src={cat.image}
              alt={cat.name}
              width={300}
              height={200}
              className="rounded-t-xl h-40 object-cover w-full"
            />
            <div className="p-4 text-center">
              <h3 className="font-semibold capitalize mb-2">{cat.name}</h3>
              <Link href="/products">
                <button className="bg-gray-300 px-4 py-1 text-sm font-semibold text-black hover:bg-amber-50 rounded">
                  Offer
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
