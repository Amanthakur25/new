export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  weight: string;
  ingredients: string[];
  isFeatured?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Khandvi",
    description: "Silken gram flour rolls seasoned with mustard seeds and fresh coriander, rolled to perfection.",
    price: 350,
    category: "Snacks",
    image: "/images/khandvi.jpg",
    weight: "250g",
    ingredients: ["Besan", "Curds", "Mustard Seeds", "Green Chilies", "Coriander"],
    isFeatured: true
  },
  {
    id: "2",
    name: "Gathiya",
    description: "Crispy spiral-shaped snacks made from chickpea flour, perfectly spiced and golden fried.",
    price: 280,
    category: "Snacks",
    image: "/images/gathiya.jpg",
    weight: "300g",
    ingredients: ["Chickpea Flour", "Sesame Seeds", "Asafoetida", "Red Chili Powder"],
    isFeatured: true
  },
  {
    id: "3",
    name: "Khakhra",
    description: "Thin, crispy flatbread topped with premium ingredients and baked to golden perfection.",
    price: 220,
    category: "Breads",
    image: "/images/khakhra.jpg",
    weight: "200g",
    ingredients: ["Wheat Flour", "Peanuts", "Sugar", "Ghee", "Cardamom"]
  },
  {
    id: "4",
    name: "Methi Muthia",
    description: "Steamed dumplings made with fenugreek leaves and besan, soft and aromatic.",
    price: 190,
    category: "Steam Snacks",
    image: "/images/methi-muthia.jpg",
    weight: "250g",
    ingredients: ["Besan", "Fenugreek Leaves", "Sesame Seeds", "Turmeric", "Ginger"]
  },
  {
    id: "5",
    name: "Sev Stick",
    description: "Golden crunchy sev sticks seasoned with premium spices, perfect for tea time.",
    price: 180,
    category: "Snacks",
    image: "/images/sev-stick.jpg",
    weight: "200g",
    ingredients: ["Chickpea Flour", "Red Chili Powder", "Turmeric", "Asafoetida"]
  },
  {
    id: "6",
    name: "Chakri",
    description: "Delicate spiral-shaped festive snack with aromatic spices, handcrafted tradition.",
    price: 320,
    category: "Festive",
    image: "/images/chakri.jpg",
    weight: "300g",
    ingredients: ["Rice Flour", "Besan", "Cumin Seeds", "Black Sesame", "Coconut"]
  },
  {
    id: "7",
    name: "Dabeli Masala",
    description: "Premium spice mix for authentic dabeli preparation, crafted with royal spices.",
    price: 150,
    category: "Masala",
    image: "/images/dabeli-masala.jpg",
    weight: "100g",
    ingredients: ["Pomegranate Seeds", "Peanuts", "Special Spice Blend", "Tamarind"]
  },
  {
    id: "8",
    name: "Farsan Mix",
    description: "Royal assortment of premium farsan varieties in one elegant box.",
    price: 450,
    category: "Combos",
    image: "/images/farsan-mix.jpg",
    weight: "500g",
    ingredients: ["Assorted Premium Snacks", "Handpicked Varieties", "Quality Assured"]
  }
];

export const categories = [
  { id: "all", name: "All Products" },
  { id: "snacks", name: "Snacks" },
  { id: "breads", name: "Breads" },
  { id: "steam-snacks", name: "Steam Snacks" },
  { id: "festive", name: "Festive" },
  { id: "masala", name: "Masala" },
  { id: "combos", name: "Combos" }
];