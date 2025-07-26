import React from 'react'
import Link from 'next/link';

export default function Navigation() {
  return (
    <div>
      <ul className ='nav nav-underline bg-dark justify-contant-between d-flex'>
        <h3 className='text-white '> my store</h3>
        <li className='nav-item'>
        <Link href = '/' className='nav-link '  >
        Home
        </Link>
        </li>
        <li className='nav-item'>
            
            <Link  href='/products' className ="nav-link ">
                products
           </Link>
        </li>
         <li className='nav-item'>
            <Link href= '/about-us' className="nav-link" >
              Abouts us
            </Link>
        </li>
        <li className='nav-item'>
            <Link href ='/Contact' className="nav-link">
             Contact
            </Link>
        </li>
      </ul>
    </div>
  );
}
