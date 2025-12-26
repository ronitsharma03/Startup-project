import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product';

dotenv.config();

const products = [
  {
    name: 'Naruto Uzumaki Wobble Head',
    description: 'A fun wobble head toy featuring Naruto Uzumaki from the popular anime series. Perfect for any Naruto fan!',
    price: 24.99,
    image: 'https://picsum.photos/seed/naruto/400/400',
    category: 'anime',
    character: 'Naruto Uzumaki',
    inStock: true,
    stockQuantity: 50,
    rating: 4.8,
    reviews: 120,
  },
  {
    name: 'Goku Wobble Head',
    description: 'The legendary Super Saiyan Goku in wobble head form! A must-have for Dragon Ball Z fans.',
    price: 26.99,
    image: 'https://picsum.photos/seed/goku/400/400',
    category: 'anime',
    character: 'Goku',
    inStock: true,
    stockQuantity: 45,
    rating: 4.9,
    reviews: 200,
  },
  {
    name: 'Pikachu Wobble Head',
    description: 'The electric Pokemon Pikachu as an adorable wobble head toy. Catch them all!',
    price: 22.99,
    image: 'https://picsum.photos/seed/pikachu/400/400',
    category: 'anime',
    character: 'Pikachu',
    inStock: true,
    stockQuantity: 60,
    rating: 4.7,
    reviews: 150,
  },
  {
    name: 'Mickey Mouse Wobble Head',
    description: 'The classic Disney character Mickey Mouse in wobble head form. A timeless favorite!',
    price: 19.99,
    image: 'https://picsum.photos/seed/mickey/400/400',
    category: 'cartoon',
    character: 'Mickey Mouse',
    inStock: true,
    stockQuantity: 80,
    rating: 4.6,
    reviews: 180,
  },
  {
    name: 'SpongeBob Wobble Head',
    description: 'Who lives in a pineapple under the sea? SpongeBob SquarePants wobble head!',
    price: 21.99,
    image: 'https://picsum.photos/seed/spongebob/400/400',
    category: 'cartoon',
    character: 'SpongeBob SquarePants',
    inStock: true,
    stockQuantity: 55,
    rating: 4.8,
    reviews: 95,
  },
  {
    name: 'Tom and Jerry Wobble Head Set',
    description: 'The classic cat and mouse duo in a special two-pack wobble head set!',
    price: 34.99,
    image: 'https://picsum.photos/seed/tomjerry/400/400',
    category: 'cartoon',
    character: 'Tom and Jerry',
    inStock: true,
    stockQuantity: 30,
    rating: 4.9,
    reviews: 75,
  },
  {
    name: 'Luffy Wobble Head',
    description: 'Monkey D. Luffy from One Piece! The future Pirate King in wobble head form.',
    price: 25.99,
    image: 'https://picsum.photos/seed/luffy/400/400',
    category: 'anime',
    character: 'Monkey D. Luffy',
    inStock: true,
    stockQuantity: 40,
    rating: 4.7,
    reviews: 110,
  },
  {
    name: 'Bugs Bunny Wobble Head',
    description: "What's up, doc? Bugs Bunny wobble head for all Looney Tunes fans!",
    price: 20.99,
    image: 'https://picsum.photos/seed/bugsbunny/400/400',
    category: 'cartoon',
    character: 'Bugs Bunny',
    inStock: true,
    stockQuantity: 65,
    rating: 4.5,
    reviews: 140,
  },
  {
    name: 'Eren Yeager Wobble Head',
    description: 'Eren Yeager from Attack on Titan! A powerful addition to any anime collection.',
    price: 27.99,
    image: 'https://picsum.photos/seed/eren/400/400',
    category: 'anime',
    character: 'Eren Yeager',
    inStock: true,
    stockQuantity: 35,
    rating: 4.8,
    reviews: 90,
  },
  {
    name: 'Doraemon Wobble Head',
    description: 'The lovable robotic cat from the future! Doraemon wobble head for all ages.',
    price: 23.99,
    image: 'https://picsum.photos/seed/doraemon/400/400',
    category: 'anime',
    character: 'Doraemon',
    inStock: true,
    stockQuantity: 70,
    rating: 4.9,
    reviews: 165,
  },
  {
    name: 'Donald Duck Wobble Head',
    description: 'Disney\'s Donald Duck in wobble head form! Classic cartoon fun for everyone.',
    price: 20.99,
    image: 'https://picsum.photos/seed/donald/400/400',
    category: 'cartoon',
    character: 'Donald Duck',
    inStock: true,
    stockQuantity: 75,
    rating: 4.7,
    reviews: 130,
  },
  {
    name: 'Scooby-Doo Wobble Head',
    description: 'Scooby-Dooby-Doo! The mystery-solving dog in wobble head form.',
    price: 22.99,
    image: 'https://picsum.photos/seed/scooby/400/400',
    category: 'cartoon',
    character: 'Scooby-Doo',
    inStock: true,
    stockQuantity: 50,
    rating: 4.6,
    reviews: 100,
  },
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/wobble-head-toys');
    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert new products
    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products successfully!`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();

