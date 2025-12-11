// src/components/ProductCard.tsx (Conceptual)
import React from 'react';
import { Product } from '../types'; // Assuming Product type is imported

interface ProductCardProps {
    product: Product;
    onAddToCart: (productId: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
    return (
        <div className="product-card">
            <img
                src={product.image}
                alt={product.name}
                className="product-image"
                // Consider srcset and sizes for true responsiveness
            />
            <div className="product-details">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">${product.price.toFixed(2)}</p>
                <button
                    className="add-to-cart-button"
                    onClick={() => onAddToCart(product.id)}
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
