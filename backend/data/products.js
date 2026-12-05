// data/products.js
// Sample products for the seeder. Names, descriptions and images come from DummyJSON (https://dummyjson.com),
// a free fake-data API for testing. Prices are in USD.
const products = [
  {
    "name": "iPhone 5s",
    "brand": "Apple",
    "category": "Phones",
    "price": 199.99,
    "countInStock": 25,
    "image": "https://cdn.dummyjson.com/product-images/smartphones/iphone-5s/thumbnail.webp",
    "description": "The iPhone 5s is a classic smartphone known for its compact design and advanced features during its release. While it's an older model, it still provides a reliable user experience."
  },
  {
    "name": "iPhone 6",
    "brand": "Apple",
    "category": "Phones",
    "price": 299.99,
    "countInStock": 60,
    "image": "https://cdn.dummyjson.com/product-images/smartphones/iphone-6/thumbnail.webp",
    "description": "The iPhone 6 is a stylish and capable smartphone with a larger display and improved performance. It introduced new features and design elements, making it a popular choice in its time."
  },
  {
    "name": "Apple MacBook Pro 14 Inch Space Grey",
    "brand": "Apple",
    "category": "Laptops",
    "price": 1999.99,
    "countInStock": 24,
    "image": "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/thumbnail.webp",
    "description": "The MacBook Pro 14 Inch in Space Grey is a powerful and sleek laptop, featuring Apple's M1 Pro chip for exceptional performance and a stunning Retina display."
  },
  {
    "name": "Asus Zenbook Pro Dual Screen Laptop",
    "brand": "Asus",
    "category": "Laptops",
    "price": 1799.99,
    "countInStock": 45,
    "image": "https://cdn.dummyjson.com/product-images/laptops/asus-zenbook-pro-dual-screen-laptop/thumbnail.webp",
    "description": "The Asus Zenbook Pro Dual Screen Laptop is a high-performance device with dual screens, providing productivity and versatility for creative professionals."
  },
  {
    "name": "Blue & Black Check Shirt",
    "brand": "Fashion Trends",
    "category": "Clothing",
    "price": 29.99,
    "countInStock": 38,
    "image": "https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/thumbnail.webp",
    "description": "The Blue & Black Check Shirt is a stylish and comfortable men's shirt featuring a classic check pattern. Made from high-quality fabric, it's suitable for both casual and semi-formal occasions."
  },
  {
    "name": "Gigabyte Aorus Men Tshirt",
    "brand": "Gigabyte",
    "category": "Clothing",
    "price": 24.99,
    "countInStock": 90,
    "image": "https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/thumbnail.webp",
    "description": "The Gigabyte Aorus Men Tshirt is a cool and casual shirt for gaming enthusiasts. With the Aorus logo and sleek design, it's perfect for expressing your gaming style."
  },
  {
    "name": "Black Sun Glasses",
    "brand": "Fashion Shades",
    "category": "Accessories",
    "price": 29.99,
    "countInStock": 60,
    "image": "https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/thumbnail.webp",
    "description": "The Black Sun Glasses are a classic and stylish choice, featuring a sleek black frame and tinted lenses. They provide both UV protection and a fashionable look."
  },
  {
    "name": "Classic Sun Glasses",
    "brand": "Fashion Shades",
    "category": "Accessories",
    "price": 24.99,
    "countInStock": 1,
    "image": "https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/thumbnail.webp",
    "description": "The Classic Sun Glasses offer a timeless design with a neutral frame and UV-protected lenses. These sunglasses are versatile and suitable for various occasions."
  },
  {
    "name": "Brown Leather Belt Watch",
    "brand": "Fashion Timepieces",
    "category": "Watches",
    "price": 89.99,
    "countInStock": 32,
    "image": "https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/thumbnail.webp",
    "description": "The Brown Leather Belt Watch is a stylish timepiece with a classic design. Featuring a genuine leather strap and a sleek dial, it adds a touch of sophistication to your look."
  },
  {
    "name": "Longines Master Collection",
    "brand": "Longines",
    "category": "Watches",
    "price": 1499.99,
    "countInStock": 100,
    "image": "https://cdn.dummyjson.com/product-images/mens-watches/longines-master-collection/thumbnail.webp",
    "description": "The Longines Master Collection is an elegant and refined watch known for its precision and craftsmanship. With a timeless design, it's a symbol of luxury and sophistication."
  },
  {
    "name": "Calvin Klein CK One",
    "brand": "Calvin Klein",
    "category": "Fragrances",
    "price": 49.99,
    "countInStock": 29,
    "image": "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp",
    "description": "CK One by Calvin Klein is a classic unisex fragrance, known for its fresh and clean scent. It's a versatile fragrance suitable for everyday wear."
  },
  {
    "name": "Chanel Coco Noir Eau De",
    "brand": "Chanel",
    "category": "Fragrances",
    "price": 129.99,
    "countInStock": 58,
    "image": "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/thumbnail.webp",
    "description": "Coco Noir by Chanel is an elegant and mysterious fragrance, featuring notes of grapefruit, rose, and sandalwood. Perfect for evening occasions."
  },
  {
    "name": "iPad Mini 2021 Starlight",
    "brand": "Apple",
    "category": "Tablets",
    "price": 499.99,
    "countInStock": 47,
    "image": "https://cdn.dummyjson.com/product-images/tablets/ipad-mini-2021-starlight/thumbnail.webp",
    "description": "The iPad Mini 2021 in Starlight is a compact and powerful tablet from Apple. Featuring a stunning Retina display, powerful A-series chip, and a sleek design, it offers a premium tablet experience."
  },
  {
    "name": "Samsung Galaxy Tab S8 Plus Grey",
    "brand": "Samsung",
    "category": "Tablets",
    "price": 599.99,
    "countInStock": 62,
    "image": "https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-s8-plus-grey/thumbnail.webp",
    "description": "The Samsung Galaxy Tab S8 Plus in Grey is a high-performance Android tablet by Samsung. With a large AMOLED display, powerful processor, and S Pen support, it's ideal for productivity and entertainment."
  },
  {
    "name": "Amazon Echo Plus",
    "brand": "Amazon",
    "category": "Audio & Smart Home",
    "price": 99.99,
    "countInStock": 61,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/thumbnail.webp",
    "description": "The Amazon Echo Plus is a smart speaker with built-in Alexa voice control. It features premium sound quality and serves as a hub for controlling smart home devices."
  },
  {
    "name": "Apple Airpods",
    "brand": "Apple",
    "category": "Audio & Smart Home",
    "price": 129.99,
    "countInStock": 67,
    "image": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/thumbnail.webp",
    "description": "The Apple Airpods offer a seamless wireless audio experience. With easy pairing, high-quality sound, and Siri integration, they are perfect for on-the-go listening."
  }
];

module.exports = products;
