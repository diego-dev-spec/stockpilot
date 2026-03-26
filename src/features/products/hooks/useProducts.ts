import { useState } from 'react';
import { products as initialProducts } from '../../../mocks/data/products';
import type { Product } from '../types/Product';
import type { StockMovement } from '../../stock-movements/types/StockMovement';
import { addProduct, deactivateProduct } from '../services/products.service';
import { applyMovement } from '../../stock-movements/services/stockMovements.service';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isProductFormOpen, setIsProductFormOpen] = useState(false);

  const handleAddProduct = (newProduct: Product) => {
    setProducts((prev) => addProduct(prev, newProduct));
  };

  const handleDeactivateProduct = (productId: string) => {
    setProducts((prev) => deactivateProduct(prev, productId));
  };

  const handleApplyMovement = (movement: StockMovement) => {
    setProducts((prev) => applyMovement(prev, movement));
  };

  const handleOpenProductForm = () => setIsProductFormOpen(true);
  const handleCloseProductForm = () => setIsProductFormOpen(false);

  return {
    products,
    handleAddProduct,
    handleDeactivateProduct,
    handleApplyMovement,
    isProductFormOpen,
    handleOpenProductForm,
    handleCloseProductForm,
  };
}
