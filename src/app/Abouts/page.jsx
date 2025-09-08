'use client';
import React from 'react';
import Image from 'next/image';

const AboutPage = () => {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center px-4 py-12">
      <div className="flex flex-col md:flex-row items-center gap-10 max-w-6xl w-full">
        
        {/* Left Side - Image */}
        <div className="flex-1 flex justify-center">
          <Image
            src="/image1/img.jpeg" 
            alt="About Us Image"
            width={500}
            height={400}
            className="rounded-lg shadow-lg"
          />
        </div>

        {/* Right Side - Text */}
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-4 text-center md:text-left">About Us</h1>
          <p className="text-lg text-gray-700 leading-relaxed text-justify w-100">
            Welcome to our e-commerce store! We are committed to providing high-quality products at affordable prices.
            <br /><br />
            Our mission is to make online shopping easy, secure, and enjoyable for everyone. We work with reliable suppliers and ensure each product meets our quality standards.
            <br /><br />
            Thank you for visiting our store. Happy shopping!
          </p>
          <button
            onClick={() => alert("click!")}
            className="mt-6 px-6 py-2 rounded-md text-white bg-amber-500 hover:bg-amber-600 transition"
          >
            Click Me
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
