import React, { useState } from "react";
import Button from "./Button";



function Product({name,details,price,product,addToCart}) {
  
  return (
    <>
      <div className="product-container">
        <div className="product-image-container"></div>
        <div className="product-title">
          <h2>{name}</h2>
        </div>
        <div className="product-details">
          <p>{details}</p>
        </div>
        <div
          className="
        bottom-container"
        >
          <div className="price-container">
            <h2 className="price">{price}$</h2>
          </div>
          <div className="cart-btn-container">
            <Button className="cart-btn" name='Add to Cart' onClick={()=>addToCart(product)} />
          </div>
        </div>
      </div>
    </>
  );
}

export default Product;
