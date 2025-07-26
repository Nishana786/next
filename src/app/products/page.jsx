import { log } from 'console';
import React from 'react'


    async function getProducts() {
var productsResp =await fetch ('https://fakestoreapi.com/products');
var products = await productsResp.json();
return products;
    }

    export default async function products(){
console.log('products page exucute');
var products= await getProducts();
  return (
    <div>
        <h1>Products LisT</h1>
   <div>
  {products.map((p, index) => (
    <div key={index}>
        
      {p.title}
   
    </div>
    ))}
    </div>
    </div>
  );
}