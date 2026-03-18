import { useState } from 'react';
import './styles/App.css';
import { ProductForm } from '../features/products/components/ProductForm/ProductForm';
import { ProductsList } from '../features/products/components/ProductsList/ProductsList';
import { StockMovementForm } from '../features/stock-movements/components/StockMovementForm/StockMovementForm';
import { useProducts } from '../features/products/hooks/useProducts';
import { useStockMovements } from '../features/stock-movements/hooks/useStockMovements';

const App = () => {
  const { products, handleAddProduct, handleDeactivateProduct, handleApplyMovement } = useProducts();
  const { handleAddMovement } = useStockMovements(handleApplyMovement);

  const [isProductFormOpen, setIsProductFormOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const handleOpenProductForm = () => setIsProductFormOpen(true);
  const handleCloseProductForm = () => setIsProductFormOpen(false);

  const handleOpenMovementForm = (productId: string) => {
    setSelectedProductId(productId);
  };

  const handleCloseMovementForm = () => {
    setSelectedProductId(null);
  };

  const selectedProduct = selectedProductId
    ? products.find((p) => p.id === selectedProductId) ?? null
    : null;

  return (
    <main className="app">
      <header className="app__header">
        <div>
          <h1 className="app__title">Sistema de Stock</h1>
          <p className="app__subtitle">Listado inicial de productos</p>
        </div>

        <button className="app__new-product-button" onClick={handleOpenProductForm}>
          Nuevo producto
        </button>
      </header>

      <ProductsList
        products={products}
        onDeactivateProduct={handleDeactivateProduct}
        onRegisterMovement={handleOpenMovementForm}
      />

      {isProductFormOpen && (
        <ProductForm onAddProduct={handleAddProduct} onClose={handleCloseProductForm} />
      )}

      {selectedProduct && (
        <StockMovementForm
          productId={selectedProduct.id}
          productName={selectedProduct.name}
          currentStock={selectedProduct.currentStock}
          onAddMovement={handleAddMovement}
          onClose={handleCloseMovementForm}
        />
      )}
    </main>
  );
};

export default App;
