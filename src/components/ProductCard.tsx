import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Plus } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/format';
import { EditorialImage } from './EditorialImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [hovered, setHovered] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1, true);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="product-card group flex flex-col"
    >
      <Link
        to={`/products/${product.slug}`}
        className="relative aspect-[3/4] bg-[#E9E1D4] overflow-hidden block"
      >
        <EditorialImage
          src={product.images[0]}
          alt={product.name}
          className={`w-full h-full object-cover transition-all duration-700 ease-luxury ${
            hovered && product.images[1]
              ? 'opacity-0 scale-105'
              : 'opacity-100 group-hover:scale-105'
          }`}
        />
        {product.images[1] && (
          <EditorialImage
            src={product.images[1]}
            alt={`${product.name} alternate view`}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-luxury ${
              hovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
            }`}
          />
        )}

        {/* Quick Add Overlay */}
        <button
          onClick={handleQuickAdd}
          aria-label={`Quick add ${product.name} to bag`}
          className="absolute bottom-3 left-3 right-3 py-3 bg-[#F7F4EF]/95 backdrop-blur-sm text-[#171614] editorial-label flex items-center justify-center gap-2 opacity-100 lg:opacity-0 lg:translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-luxury hover:bg-[#171614] hover:text-[#F7F4EF] cursor-pointer"
        >
          {justAdded ? (
            <>
              <Check className="w-3.5 h-3.5" /> ADDED
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" /> QUICK ADD
            </>
          )}
        </button>
      </Link>

      <div className="pt-4 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#A18B69]">
            <span>{product.category}</span>
            <span>{product.size}</span>
          </div>
          <Link to={`/products/${product.slug}`} className="block mt-1.5">
            <h3 className="font-serif text-xl sm:text-2xl font-normal group-hover:text-[#A18B69] transition-colors">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-2.5 flex items-center justify-between pt-2 border-t border-[#171614]/10">
          <span className="text-sm font-medium tabular-nums">{formatINR(product.price)}</span>
          <Link
            to={`/products/${product.slug}`}
            className="text-[10px] uppercase tracking-[0.2em] text-[#171614]/70 hover:text-[#171614] underline underline-offset-4 whitespace-nowrap"
          >
            VIEW PRODUCT
          </Link>
        </div>
      </div>
    </article>
  );
};
