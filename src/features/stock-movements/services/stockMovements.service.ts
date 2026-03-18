import type { Product } from '../../products/types/Product';
import type { StockMovement } from '../types/StockMovement';

export function addMovement(movements: StockMovement[], newMovement: StockMovement): StockMovement[] {
  return [newMovement, ...movements];
}

export function applyMovement(products: Product[], movement: StockMovement): Product[] {
  return products.map((product) => {
    if (product.id !== movement.productId) return product;
    const updatedStock =
      movement.type === 'entry'
        ? product.currentStock + movement.quantity
        : product.currentStock - movement.quantity;
    return { ...product, currentStock: updatedStock, updatedAt: new Date().toISOString() };
  });
}
