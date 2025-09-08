"use client";

import React from 'react';
import Image from 'next/image';
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";


function SliderComponent() {
  return (
    <div className='max-h-[400px] overflow-hidden p-6'>
        <Carousel
        showThumbs = {false}
        autoPlay
        infiniteLoop
        interval={3000}
        showStatus ={false}
        showArrows ={true}
        >
        
     <div><Image src='/image/banner2.jpg'
                alt= 'banner 2'
                height={100}
                width={1200}
                className='rounded-xl'/>
                <div className='absolute inset-0 flex flex-col items-center justify-center text-white bg-opacity-40'>
                    <h2 className='text-5xl font-extrabold uppercase md-2'>Hot Offers</h2>
                    <span className=' text-[red] text-6xl md:text-6xl font-bold text-center'>50%</span>
                 </div>
                </div>
                <div><Image src='/image/banner3.jpg'
                alt= 'banner 3' 
                height={500}
                width={1200}
                className='rounded-xl'/>
                </div>
        </Carousel>
    </div>
   
  );
}

export default SliderComponent;

