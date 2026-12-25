import React from "react";
import Product from "./Product";
import { nanoid } from "nanoid";

function ProductList({addToCart}) {
  const products = [
    {
      id: 1,
      name: "iPhone 15",
      details: "6.1-inch Super Retina XDR display with A16 Bionic chip",
      price: 799,
    },
    {
      id: 2,
      name: "iPhone 15 Plus",
      details: "6.7-inch display with all-day battery life and Dynamic Island",
      price: 899,
    },
    {
      id: 3,
      name: "iPhone 15 Pro",
      details: "Aerospace-grade titanium design with A17 Pro chip",
      price: 999,
    },
    {
      id: 4,
      name: "iPhone 15 Pro Max",
      details: "6.7-inch ProMotion display with 5x Telephoto zoom camera",
      price: 1199,
    },
    {
      id: 5,
      name: "iPhone 16",
      details: "Equipped with Action Button, Camera Control, and A18 chip",
      price: 799,
    },
    {
      id: 6,
      name: "iPhone 16 Plus",
      details: "Larger 6.7-inch screen with dual-camera spatial video capture",
      price: 899,
    },
    {
      id: 7,
      name: "iPhone 16 Pro",
      details: "6.3-inch display with A18 Pro chip and 4K120 Dolby Vision",
      price: 999,
    },
    {
      id: 8,
      name: "iPhone 16 Pro Max",
      details: "Massive 6.9-inch display and longest iPhone battery life",
      price: 1199,
    },
    {
      id: 9,
      name: "Samsung Galaxy S24",
      details: "Compact flagship smartphone with Galaxy AI features",
      price: 799,
    },
    {
      id: 10,
      name: "Samsung Galaxy S24 Ultra",
      details: "Titanium frame, built-in S Pen, and 200MP main camera",
      price: 1299,
    },
    {
      id: 11,
      name: "Google Pixel 9",
      details: "Powered by Google Tensor G4 with advanced AI photo editing",
      price: 799,
    },
    {
      id: 12,
      name: "Google Pixel 9 Pro",
      details: "Pro-level triple rear camera system and Super Actua display",
      price: 999,
    },
    {
      id: 13,
      name: "OnePlus 12",
      details: "Snapdragon 8 Gen 3 processor with 80W fast charging",
      price: 799,
    },
    {
      id: 14,
      name: "MacBook Air 13-inch (M3)",
      details: "Ultra-thin laptop with M3 chip and up to 18 hours battery life",
      price: 1099,
    },
    {
      id: 15,
      name: "MacBook Pro 14-inch (M3 Pro)",
      details: "Liquid Retina XDR display built for intensive pro workflows",
      price: 1999,
    },
    {
      id: 16,
      name: "iPad Air 11-inch (M2)",
      details: "Lightweight tablet supporting Apple Pencil Pro",
      price: 599,
    },
    {
      id: 17,
      name: "iPad Pro 13-inch (M4)",
      details: "Ultra-thin Tandem OLED display with M4 performance",
      price: 1299,
    },
    {
      id: 18,
      name: "Apple Watch Series 10",
      details: "Thinnest Apple Watch with wide-angle OLED display",
      price: 399,
    },
    {
      id: 19,
      name: "Apple Watch Ultra 2",
      details: "Rugged titanium case designed for endurance and outdoor sports",
      price: 799,
    },
    {
      id: 20,
      name: "AirPods Pro (2nd Gen)",
      details: "Active Noise Cancellation with USB-C MagSafe charging case",
      price: 249,
    },
    {
      id: 21,
      name: "AirPods Max",
      details: "Over-ear wireless headphones with high-fidelity spatial audio",
      price: 549,
    },
    {
      id: 22,
      name: "Sony WH-1000XM5",
      details: "Industry-leading noise canceling wireless over-ear headphones",
      price: 399,
    },
    {
      id: 23,
      name: "Bose QuietComfort Ultra",
      details: "Immersive spatial audio earbuds with custom noise cancellation",
      price: 299,
    },
    {
      id: 24,
      name: "PlayStation 5 Slim",
      details: "Next-gen gaming console with 1TB ultra-high-speed SSD",
      price: 499,
    },
    {
      id: 25,
      name: "Xbox Series X",
      details: "True 4K gaming console with 12 teraflops of processing power",
      price: 499,
    },
    {
      id: 26,
      name: "Nintendo Switch OLED",
      details: "Vibrant 7-inch OLED screen for handheld and TV gaming",
      price: 349,
    },
    {
      id: 27,
      name: "Steam Deck OLED",
      details: "Portable PC gaming handheld with HDR OLED display",
      price: 549,
    },
    {
      id: 28,
      name: "Dell XPS 13",
      details: "Sleek Windows ultrabook with InfinityEdge display",
      price: 1199,
    },
    {
      id: 29,
      name: "Logitech MX Master 3S",
      details: "Ergonomic wireless performance mouse with ultra-fast scrolling",
      price: 99,
    },
    {
      id: 30,
      name: "Samsung Odyssey G9",
      details: "49-inch curved DQHD 240Hz gaming monitor",
      price: 1199,
    },
    {
      id: 31,
      name: "LG UltraGear 27-inch OLED",
      details: "240Hz QHD OLED gaming monitor with 0.03ms response time",
      price: 899,
    },
    {
      id: 32,
      name: "Keychron Q1 Pro",
      details: "Wireless custom mechanical keyboard with aluminum body",
      price: 199,
    },
    {
      id: 33,
      name: "Samsung Galaxy Tab S9+",
      details: "12.4-inch Dynamic AMOLED 2X tablet with S Pen included",
      price: 999,
    },
    {
      id: 34,
      name: "Samsung Galaxy Watch 7",
      details: "Fitness smartwatch with dual-frequency GPS and sleep tracking",
      price: 299,
    },
    {
      id: 35,
      name: "Sony WF-1000XM5",
      details: "Compact noise-canceling earbuds with high-res audio support",
      price: 299,
    },
    {
      id: 36,
      name: "Kindle Paperwhite Signature Edition",
      details: "7-inch glare-free display with auto-adjusting front light",
      price: 199,
    },
    {
      id: 37,
      name: "GoPro HERO13 Black",
      details: "5.3K60 action camera with HyperSmooth stabilization",
      price: 399,
    },
    {
      id: 38,
      name: "DJI Mini 4 Pro",
      details: "Sub-249g 4K HDR camera drone with omnidirectional sensing",
      price: 759,
    },
    {
      id: 39,
      name: "ASUS ROG Zephyrus G14",
      details: "Compact 14-inch OLED gaming laptop with Ryzen AI processor",
      price: 1599,
    },
    {
      id: 40,
      name: "Lenovo ThinkPad X1 Carbon",
      details: "Lightweight carbon-fiber business laptop with 14-inch display",
      price: 1749,
    },
    {
      id: 41,
      name: "CalDigit TS4 Dock",
      details: "Thunderbolt 4 docking station with 18 ports and 98W charging",
      price: 399,
    },
    {
      id: 42,
      name: "Samsung T9 Portable SSD 2TB",
      details: "USB 3.2 Gen 2x2 external SSD with up to 2,000MB/s speeds",
      price: 219,
    },
    {
      id: 43,
      name: "Sonos Era 300",
      details: "Spatial audio smart speaker with Dolby Atmos support",
      price: 449,
    },
    {
      id: 44,
      name: "Elgato Stream Deck MK.2",
      details: "15-key customizable LCD controller for streaming and workflows",
      price: 149,
    },
    {
      id: 45,
      name: "Razer DeathAdder V3 Pro",
      details: "Ultra-lightweight wireless esports gaming mouse",
      price: 149,
    },
    {
      id: 46,
      name: "Anker Prime 200W GaN Charger",
      details: "6-port desktop charging station for laptops and phones",
      price: 129,
    },
  ];

  return (
    <>
      {products ? (
        products.map((product) => {
          return (
            <Product
              name={product.name}
              details={product.details}
              price={product.price}
              key={product.id}
              addToCart={addToCart}
              product={product}
            />
          );
        })
      ) : (
        <div className="nodata-message">
          <center>
            <h1>No items</h1>
          </center>
        </div>
      )}
    </>
  );
}

export default ProductList;
