import connectDB from "../lib/mongodb";
import Product from "../lib/models/Product";

const sampleProducts = [
  {
    name: "Classic White T-Shirt",
    price: 1299,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop",
    category: "T-Shirts",
    description: "Premium quality 100% cotton white t-shirt. Soft, breathable, and perfect for everyday wear. Features a classic crew neck and relaxed fit.",
    stock: 50,
  },
  {
    name: "Black Graphic Tee",
    price: 1499,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=600&fit=crop",
    category: "T-Shirts",
    description: "Trendy black t-shirt with unique graphic design. Made from premium cotton blend for comfort and durability. Perfect for casual outings.",
    stock: 35,
  },
  {
    name: "Striped Navy T-Shirt",
    price: 1199,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=600&fit=crop",
    category: "T-Shirts",
    description: "Classic navy and white striped t-shirt. Timeless style that never goes out of fashion. 100% organic cotton for ultimate comfort.",
    stock: 42,
  },
  {
    name: "Formal White Shirt",
    price: 2499,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop",
    category: "Shirts",
    description: "Crisp white formal shirt perfect for office or special occasions. Tailored fit with premium cotton fabric. Features button-down collar and cuffs.",
    stock: 28,
  },
  {
    name: "Checkered Casual Shirt",
    price: 1899,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=600&fit=crop",
    category: "Shirts",
    description: "Stylish checkered pattern casual shirt in blue and white. Relaxed fit for weekend wear. Breathable cotton fabric with button-front closure.",
    stock: 30,
  },
  {
    name: "Floral Print Shirt",
    price: 2199,
    image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=600&h=600&fit=crop",
    category: "Shirts",
    description: "Vibrant floral print shirt for a fresh summer look. Light-weight fabric perfect for warm weather. Short sleeves with camp collar style.",
    stock: 22,
  },
  {
    name: "Slim Fit Blue Jeans",
    price: 3499,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=600&fit=crop",
    category: "Jeans",
    description: "Modern slim fit jeans in classic blue denim. Stretch fabric for comfort and mobility. Five-pocket styling with button fly closure.",
    stock: 40,
  },
  {
    name: "Distressed Black Jeans",
    price: 3799,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&h=600&fit=crop",
    category: "Jeans",
    description: "Edgy distressed black jeans with ripped details. Comfortable stretch denim with tapered fit. Perfect for a modern street style look.",
    stock: 25,
  },
  {
    name: "High Waisted Mom Jeans",
    price: 3299,
    image: "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=600&h=600&fit=crop",
    category: "Jeans",
    description: "Vintage-inspired high waisted mom jeans in light wash. Relaxed fit through hip and thigh. 100% cotton denim with authentic detailing.",
    stock: 18,
  },
  {
    name: "Floral Summer Dress",
    price: 2899,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=600&fit=crop",
    category: "Dresses",
    description: "Beautiful floral print summer dress with flowing silhouette. Light chiffon fabric perfect for warm days. Features V-neck and tiered skirt.",
    stock: 20,
  },
  {
    name: "Little Black Dress",
    price: 3499,
    image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=600&h=600&fit=crop",
    category: "Dresses",
    description: "Classic little black dress - a wardrobe essential. Fitted bodice with A-line skirt. Perfect for parties, dinners, or special occasions.",
    stock: 15,
  },
  {
    name: "Maxi Boho Dress",
    price: 2999,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=600&fit=crop",
    category: "Dresses",
    description: "Flowing maxi dress with bohemian print. Empire waist with adjustable straps. Lightweight fabric ideal for summer festivals and beach days.",
    stock: 12,
  },
  {
    name: "Denim Jacket",
    price: 3999,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=600&fit=crop",
    category: "Jackets",
    description: "Classic denim jacket with vintage wash. Button-front closure with chest pockets. Timeless piece that pairs with everything in your wardrobe.",
    stock: 22,
  },
  {
    name: "Bomber Jacket",
    price: 4299,
    image: "https://images.unsplash.com/photo-1551488893-1b4469d0001c?w=600&h=600&fit=crop",
    category: "Jackets",
    description: "Modern bomber jacket in olive green. Ribbed cuffs and hem with zip-front closure. Lightweight yet warm - perfect for transitional weather.",
    stock: 18,
  },
  {
    name: "Leather Moto Jacket",
    price: 7999,
    image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&h=600&fit=crop",
    category: "Jackets",
    description: "Premium faux leather moto jacket with asymmetric zip. Quilted shoulder details and snap collar. Edgy style for a bold fashion statement.",
    stock: 10,
  },
  {
    name: "Silver Hoop Earrings",
    price: 899,
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a53?w=600&h=600&fit=crop",
    category: "Accessories",
    description: "Elegant silver hoop earrings - a timeless accessory. Lightweight and comfortable for all-day wear. Hypoallergenic stainless steel.",
    stock: 60,
  },
  {
    name: "Canvas Tote Bag",
    price: 1299,
    image: "https://images.unsplash.com/photo-1590874103328-ec3bd680c356?w=600&h=600&fit=crop",
    category: "Accessories",
    description: "Eco-friendly canvas tote bag with leather handles. Spacious interior for daily essentials. Minimalist design in natural beige color.",
    stock: 45,
  },
  {
    name: "Printed Silk Scarf",
    price: 1599,
    image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&h=600&fit=crop",
    category: "Accessories",
    description: "Luxurious silk scarf with artistic print. Soft and lightweight with hand-rolled edges. Versatile accessory for multiple styling options.",
    stock: 30,
  },
];

async function seedDatabase() {
  try {
    await connectDB();
    
    // Clear existing products
    await Product.deleteMany({});
    console.log("Cleared existing products");
    
    // Insert sample products
    const result = await Product.insertMany(sampleProducts);
    console.log(`Successfully seeded ${result.length} products`);
    
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();