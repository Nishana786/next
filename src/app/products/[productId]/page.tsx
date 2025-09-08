'use client';

import { useParams, useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/Slice/cartSlice';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';

export default function ProductDetailPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState<any>(null);
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    if (productId) {
      fetch(`https://dummyjson.com/products/${productId}`)
        .then((res) => res.json())
        .then((data) => setProduct(data));
    }
  }, [productId]);

  const handleAddToCart = () => {
    if (product) {
      dispatch(
        addToCart({
          ...product,
          image: product.image || product.images?.[0] || '/fallback.jpg',
          quantity: 1,
        })
      );
      router.push('/cart');
    }
  };

  if (!product) return <div>Loading...</div>;

  return (
    <div className="p-6">
      {product.image || product.images?.[0] ? (
        <Image
          src={product.image || product.images?.[0]}
          alt={product.title}
          width={300}
          height={300}
          className="mx-auto mb-4 rounded"
        />
      ) : (
        <div className="w-[300px] h-[300px] bg-gray-100 flex items-center justify-center mx-auto mb-4">
          <span className="text-gray-400">No Image</span>
        </div>
      )}

      <h1 className="text-2xl font-bold">{product.title}</h1>
      <p className="mt-2 text-gray-700">{product.description}</p>
      <p className="font-semibold text-green-700 mt-2 text-lg ">₹ {product.price}</p>
    <button
        onClick={handleAddToCart}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2  rounded gap-2"
      >
        Add to Cart
      </button>
     
      <button
        onClick={handleAddToCart}
        className="bg-yellow-600 hover:bg-blue-700 text-white px-5 py-2 mt-5 rounded "
      >
       Buy Now
      </button>
   
    </div>
  );
}
