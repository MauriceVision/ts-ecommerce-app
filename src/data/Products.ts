import { Product } from "../types/index";
import tshirtImg from '../assets/T-Shirt.webp';
import jeansImg from '../assets/Jeans.webp';
import sneakersImg from '../assets/Sneakers.webp';
import sweatshirtImg from '../assets/Sweatshirts.webp';
import baseballCapImg from '../assets/Baseball Cap.webp';
import swimShortsImg from '../assets/swim shorts.webp';
import sunglassesImg from '../assets/sunglasses.webp';
import leatherJacketImg from '../assets/leather jacket.webp';

const products : Product[] = [
    {
        id: 1,
        name: 'T-shirt',
        price: 19.99,
        image: tshirtImg
    },
    {
        id: 2,
        name: 'Jeans',
        price: 25.99,
        image: jeansImg
    },
    {
        id: 3,
        name: 'Sneakers',
        price: 69.99,
        image: sneakersImg
    },
    {
        id: 4,
        name: 'Sweatshirt',
        price: 22.99,
        image: sweatshirtImg
    },

    {
        id: 5,
        name: 'Baseball Cap',
        price: 75.99,
        image: baseballCapImg
    },

    {
        id: 6,
        name: 'Swim Shorts',
        price: 50.99,
        image: swimShortsImg
    },

    {
        id: 7,
        name: 'Sunglasses',
        price: 30.99,
        image: sunglassesImg
    },

    {
        id: 8,
        name: 'Leather Jacket',
        price: 150.99,
        image: leatherJacketImg
    },
]

export default products;