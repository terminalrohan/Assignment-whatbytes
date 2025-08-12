export const categories = [
  { id: "all", name: "All" },
  { id: "electronics", name: "Electronics" },
  { id: "clothing", name: "Clothing" },
  { id: "home", name: "Home" },
];

export const products = [
  {
    id: "running-shoes",
    title: "Running Shoes",
    price: 99,
    category: "clothing",
    brand: "Cacyroy",
    rating: 4.5,
    description:
      "Lightweight running shoes designed for comfort and performance.",
    image: "/products/shoes.svg",
  },
  {
    id: "wireless-headphones",
    title: "Wireless Headphones",
    price: 129,
    category: "electronics",
    brand: "Cacyroy",
    rating: 4.6,
    description: "Noise-cancelling over-ear wireless headphones.",
    image: "/products/headphones.svg",
  },
  {
    id: "backpack",
    title: "Backpack",
    price: 59,
    category: "home",
    brand: "Cacyroy",
    rating: 4.2,
    description: "Durable everyday backpack with multiple compartments.",
    image: "/products/backpack.svg",
  },
  {
    id: "smartwatch",
    title: "Smartwatch",
    price: 249,
    category: "electronics",
    brand: "Cacyroy",
    rating: 4.1,
    description: "Feature-packed smartwatch with health tracking.",
    image: "/products/smartwatch.svg",
  },
  {
    id: "sunglasses",
    title: "Sunglasses",
    price: 149,
    category: "clothing",
    brand: "Cacyroy",
    rating: 4.3,
    description: "UV-protected polarized sunglasses.",
    image: "/products/sunglasses.svg",
  },
  {
    id: "digital-camera",
    title: "Digital Camera",
    price: 499,
    category: "electronics",
    brand: "Cacyroy",
    rating: 4.7,
    description: "Compact digital camera with 4K video.",
    image: "/products/camera.svg",
  },
  {
    id: "tshirt",
    title: "T-shirt",
    price: 29,
    category: "clothing",
    brand: "Cacyroy",
    rating: 4,
    description: "Soft cotton T-shirt in multiple colors.",
    image: "/products/tshirt.svg",
  },
  {
    id: "smartphone",
    title: "Smartphone",
    price: 699,
    category: "electronics",
    brand: "Cacyroy",
    rating: 4.8,
    description: "Latest-gen smartphone with OLED display.",
    image: "/products/phone.svg",
  },
  {
    id: "camera-bag",
    title: "Camera Bag",
    price: 89,
    category: "home",
    brand: "Cacyroy",
    rating: 4.2,
    description: "Protective camera bag with padded dividers.",
    image: "/products/bag.svg",
  },
];

export function formatCurrency(value) {
  return `$${value}`;
}


