import B1 from "./B1.webp";
import bg2 from "./bg2.jpg";
import bg3 from "./bg3.jpg";
import bg4 from "./bg4.jpg";
import bg5 from "./bg5.jpg";
import bg6 from "./bg6.jpg";
import bg7 from "./bg7.jpg";
import cart from "./cart.gif";
import dropdown from "./dropdown.png";
import favicon from "./favicon.ico";
import HD1 from "./HD1.jpg";
import HD2 from "./HD2.webp";
import HD3 from "./HD3.webp";
import HD4 from "./HD4.webp";
import LOGO from "./LOGO.png";
import menu from "./menu.png";
import profile from "./profile.png";
import search_icon from "./search_icon.png";
import exchange_icon from "./exchange_icon.png";
import cross_icon from "./cross_icon.png";

export const assets = {
  B1,
  bg2,
  bg3,
  bg4,
  bg5,
  bg6,
  bg7,
  cart,
  dropdown,
  favicon,
  HD1,
  HD2,
  HD3,
  HD4,
  LOGO,
  menu,
  profile,
  search_icon,
  exchange_icon,
  cross_icon,
};

export const products = [
  {
    _id: "aaaaa",
    name: "Classic White Cotton T-Shirt",
    description:
      "Comfortable and breathable cotton t-shirt designed for everyday casual wear.",
    price: 100,
    image: [B1],
    category: "Men",
    subCategory: "Handbags",
    sizes: ["S", "M", "L", "XL"],
    date: 1716634345448,
    bestSeller: true,
  },
  {
    _id: "aaaab",
    name: "Women's Casual Summer Dress",
    description:
      "Lightweight and stylish summer dress made from soft premium fabric.",
    price: 180,
    image: [bg2],
    category: "Women",
    subCategory: "Handbags",
    sizes: ["S", "M", "L"],
    date: 1716634345450,
    bestSeller: true,
  },
  {
    _id: "aaaac",
    name: "Men's Slim Fit Jeans",
    description:
      "Modern slim fit jeans with durable material and a comfortable feel.",
    price: 250,
    image: [bg3],
    category: "Men",
    subCategory: "Home-decor",
    sizes: ["M", "L", "XL"],
    date: 1716634345455,
    bestSeller: false,
  },
  {
    _id: "aaaad",
    name: "Kids Printed Hoodie",
    description:
      "Warm and cozy hoodie featuring a trendy print for everyday use.",
    price: 150,
    image: [bg4],
    category: "Kids",
    subCategory: "Accessory",
    sizes: ["S", "M", "L"],
    date: 1716634345460,
    bestSeller: true,
  },
  {
    _id: "aaaae",
    name: "Women's Fashion Jacket",
    description:
      "Elegant jacket with a modern cut suitable for casual and outdoor wear.",
    price: 350,
    image: [bg5],
    category: "Women",
    subCategory: "Handbags",
    sizes: ["S", "M", "L", "XL"],
    date: 1716634345470,
    bestSeller: false,
  },
  {
    _id: "aaaaf",
    name: "Men's Sports T-Shirt",
    description:
      "Quick-dry sports t-shirt designed for workouts and active lifestyles.",
    price: 120,
    image: [bg6],
    category: "Men",
    subCategory: "Handbags",
    sizes: ["M", "L", "XL"],
    date: 1716634345480,
    bestSeller: true,
  },
  {
    _id: "aaaag",
    name: "Girls Floral Top",
    description:
      "Cute floral patterned top made with soft and skin-friendly material.",
    price: 110,
    image: [bg7],
    category: "Kids",
    subCategory: "Accessory",
    sizes: ["S", "M", "L"],
    date: 1716634345490,
    bestSeller: false,
  },
  {
    _id: "aaaah",
    name: "Premium Cotton Shirt",
    description:
      "Formal and casual cotton shirt offering a clean and sophisticated look.",
    price: 220,
    image: [HD1],
    category: "Men",
    subCategory: "Home-decor",
    sizes: ["M", "L", "XL"],
    date: 1716634345500,
    bestSeller: true,
  },
  {
    _id: "aaaai",
    name: "Women's Elegant Kurti",
    description:
      "Traditional and stylish kurti suitable for both casual and festive occasions.",
    price: 270,
    image: [HD2],
    category: "Women",
    subCategory: "Accessory",
    sizes: ["S", "M", "L", "XL"],
    date: 1716634345510,
    bestSeller: false,
  },
  {
    _id: "aaaaj",
    name: "Kids Casual Outfit Set",
    description:
      "Comfortable outfit set designed for kids with soft and durable fabric.",
    price: 190,
    image: [HD3, HD4],
    category: "Kids",
    subCategory: "Handbags",
    sizes: ["S", "M", "L"],
    date: 1716634345520,
    bestSeller: true,
  },
];
