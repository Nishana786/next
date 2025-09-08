'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/Slice/cartSlice';
import { RootState } from '../redux/store';

interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  rating :number;
  discription : string;

}

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const dispatch = useDispatch();


  const searchQuery = useSelector((state: RootState) => state.search.query.toLowerCase());


  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then(res => res.json())
      .then(data => setProducts(data.products));
  }, []);

  
  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchQuery)
  );

  return (
    <div className="p-10 mx-auto my-20 grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-3">
      {filteredProducts.length > 0 ? (
        filteredProducts.map((product) => (
          <div key={product.id} className="bg-white shadow-2xl rounded-2xl overflow-hidden text-center p-4">
            <img src={product.thumbnail} alt={product.title} className="h-60 w-full object-cover mb-4" />
            <h2 className="font-bold text-lg">{product.title}</h2>
            <p className="mb-2">${product.price}</p>
           <p className="text-yellow-500 mb-2">
  {"⭐".repeat(Math.floor(product.rating))} ({product.rating})
</p>
<p className=' text-lg'>{product.discription}</p>



            <Link href={`/products/${product.id}`}>
              <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800 mb-2 w-full">
                View Details
              </button>
            </Link>
          </div>
        ))
      ) : (
        <p className="col-span-3 text-center text-gray-500 text-lg">Loading.......</p>
      )}
    </div>
  );
};

export default ProductList;
