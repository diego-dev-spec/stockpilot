import type { Product } from '../../types/Product';
import { ProductCard } from '../ProductCard/ProductCard';
import './ProductsList.scss';

interface ProductsListProps {
  products: Product[];
  onDeactivateProduct: (productId: string) => void;
  onRegisterMovement: (productId: string) => void;
}

export const ProductsList = ({ products, onDeactivateProduct, onRegisterMovement }: ProductsListProps) => {
  const activeProducts = products.filter((product) => product.isActive);

  return (
    <section className="products-list">
      <div className="products-list__grid">
        {activeProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onDeactivate={onDeactivateProduct}
            onRegisterMovement={onRegisterMovement}
          />
        ))}
      </div>
    </section>
  );
};