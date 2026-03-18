import type { Product } from '../../types/Product';
import './ProductCard.scss';

interface ProductCardProps {
  product: Product;
  onDeactivate: (productId: string) => void;
  onRegisterMovement: (productId: string) => void;
}

export const ProductCard = ({ product, onDeactivate, onRegisterMovement }: ProductCardProps) => {
  const isLowStock = product.currentStock <= product.minimumStock;

  return (
    <article className="product-card">
      <div className="product-card__header">
        <h2 className="product-card__title">{product.name}</h2>
        <span
          className={`product-card__status ${
            isLowStock
              ? 'product-card__status--low'
              : 'product-card__status--ok'
          }`}
        >
          {isLowStock ? 'Stock bajo' : 'Stock OK'}
        </span>
      </div>

      <div className="product-card__content">
        <p>
          <strong>Código:</strong> {product.sku ?? 'Sin SKU'}
        </p>
        <p>
          <strong>Categoría:</strong> {product.category ?? 'Sin categoría'}
        </p>
          <p>
          <strong>Descripción:</strong> {product.description ?? 'Sin descripción'}
        </p>
        <p>
          <strong>Stock actual:</strong> {product.currentStock}
        </p>
        <p>
          <strong>Stock mínimo:</strong> {product.minimumStock}
        </p>
      </div>
      <div className="product-card__actions">
        <button
          type="button"
          className="product-card__button product-card__button--primary"
          onClick={() => onRegisterMovement(product.id)}
        >
          Registrar movimiento
        </button>
        <button
          type="button"
          className="product-card__button product-card__button--danger"
          onClick={() => onDeactivate(product.id)}
        >
          Desactivar
        </button>
      </div>
    </article>
  );
};