import type { Product } from '../types/Product';

export function addProduct(products: Product[], newProduct: Product): Product[] {
  return [newProduct, ...products];
}

export function deactivateProduct(products: Product[], productId: string): Product[] {
  return products.map((product) =>
    product.id === productId
      ? { ...product, isActive: false, updatedAt: new Date().toISOString() }
      : product
  );
}
