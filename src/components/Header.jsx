import React from "react";
import Button from "./Button";

function Header({cartItems}) {
  return (
    <>
      <header>
        <div className="title-container">
          <h1>
            Shop<span >Today</span>
          </h1>
        </div>
        <div className="search-container">
          <form onSubmit={(event)=>{
              event.preventDefault()
              
          }}>
            <input type="text" className="search-bar" placeholder="Search Here..." />
            <Button type="submit" className="submit-btn" name='Search' />
          </form>
        </div>
        <div className="btns-container">
            <Button className='cart-btn' name={`Cart (${cartItems.length})`}  />
            <Button className="signin-btn" name='Signin'  onClick={()=>{
              console.log("signin-btn")
            }} />
        </div>
      </header>
    </>
  );
}

export default Header;
