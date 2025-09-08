"use client";

import Link from 'next/link';
import React, { useState } from 'react';
import {  FaTruck, FaShoppingCart, FaUser } from "react-icons/fa";
import { useSelector, useDispatch } from 'react-redux';
import { login } from '../redux/Slice/authSlice';
import { setSearchQuery } from '../redux/Slice/searchSlice';
import { useRouter } from 'next/navigation';
import type { RootState } from '../redux/store';


export default function Navbar() {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const router = useRouter();

  const cartCount = useSelector((state: RootState) => state.cart.items.length);

  const toggleMenu = () => setMenuOpen(!isMenuOpen);

  const handleLogin = () => {
    if (email && password) {
      dispatch(login({ email, password }));
      setShowLogin(false); 
      setEmail('');
      setPassword('');
    } else {
      alert("Email and Password required");
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(e.target.value));
  };

  const handleSearchEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      router.push('/products');
    }
  };

  return (
    <>
      <nav className='sticky top-0 z-50 bg-slate-50 px-6 py-4 flex items-center justify-between'>
        <div className='flex flex-col leading-tight'>
          <span className='text-lg md:text-2xl font-bold text-[#a91f64]'>QuickBuyz</span>
          <span className='text-sm text-gray-500 tracking-widest self-center'> store</span>
        </div>

        <ul className='hidden md:flex gap-10 text-gray-700 font-medium'>
          <li><Link href="/" className='hover:text-[#a91f64]'>Home</Link></li>
          <li><Link href="/products" className='hover:text-[#a91f64]'>Products</Link></li>
          <li><Link href="/Abouts" className='hover:text-[#a91f64]'>Abouts</Link></li>
          <li><Link href="/Contacts" className='hover:text-[#a91f64]'>Contacts</Link></li>
        </ul>

        <div className='hidden md:flex items-center gap-4'>
          <input
            type="text"
            placeholder="Search products..."
            className="border border-gray-300 rounded px-3 py-1 text-sm"
            onChange={handleSearch}
            onKeyDown={handleSearchEnter}
          />
        </div>

        <div className='flex items-center gap-6 text-gray-700 text-xl'>
          <div className='flex gap-6'>
            <FaUser className="hover:text-[#a91f64] cursor-pointer" onClick={() => setShowLogin(true)} />
            <Link href="/wishlist">
              <FaTruck className="hover:text-[#a91f64]" />
            </Link>
            <Link href="/cart" className="relative">
              <FaShoppingCart className="hover:text-[#a91f64]" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

        </div>

        {/* {isMenuOpen && (
          <ul className='absolute top-full left-0 w-full bg-white flex flex-col items-center gap-4 py-4 text-gray-700 font-medium md:hidden shadow-md'>
            <li><Link href="/" className='hover:text-[#a91f64]' onClick={toggleMenu}>Home</Link></li>
            <li><Link href="/products" className='hover:text-[#a91f64]' onClick={toggleMenu}>Products</Link></li>
            <li><Link href="/Abouts" className='hover:text-[#a91f64]' onClick={toggleMenu}>Abouts</Link></li>
            <li><Link href="/Contacts" className='hover:text-[#a91f64]' onClick={toggleMenu}>Contacts</Link></li>
          </ul>
        )} */}
      </nav>

      {showLogin && (
        <div className="fixed inset-0 bg-white bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-lg w-[300px]">
            <h2 className="text-xl font-semibold mb-4">Login</h2>
            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 w-full mb-3"
            />
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 w-full mb-4"
            />
            <button
              onClick={handleLogin}
              className="bg-blue-600 text-white px-4 py-2 rounded w-full"
            >
              Login
            </button>
            <button
              onClick={() => setShowLogin(false)}
              className="mt-2 text-sm text-gray-500 w-full text-center"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
}
