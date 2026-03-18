import { useState } from 'react';
import type { Product } from '../../types/Product';
import './ProductForm.scss';

interface ProductFormProps {
  onAddProduct: (product: Product) => void;
  onClose: () => void;
}

export const ProductForm = ({
  onAddProduct,
  onClose,
}: ProductFormProps) => {
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [costPrice, setCostPrice] = useState('');
  const [salePrice, setSalePrice] = useState('');
  const [currentStock, setCurrentStock] = useState('');
  const [minimumStock, setMinimumStock] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const now = new Date().toISOString();

    const newProduct: Product = {
      id: crypto.randomUUID(),
      name: name.trim(),
      sku: sku.trim() || undefined,
      category: category.trim() || undefined,
      description: description.trim() || undefined,
      costPrice: costPrice ? Number(costPrice) : undefined,
      salePrice: salePrice ? Number(salePrice) : undefined,
      currentStock: Number(currentStock),
      minimumStock: Number(minimumStock),
      isActive: true,
      createdAt: now,
      updatedAt: now,
    };

    onAddProduct(newProduct);

    setName('');
    setSku('');
    setCategory('');
    setDescription('');
    setCostPrice('');
    setSalePrice('');
    setCurrentStock('');
    setMinimumStock('');
    onClose();
  };

  return (
    <div className="product-form-overlay">
      <div className="product-form-modal">
        <div className="product-form-modal__header">
          <h2>Nuevo producto</h2>
          <button type="button" onClick={onClose}>
            Cerrar
          </button>
        </div>

        <form className="product-form" onSubmit={handleSubmit}>
          <div className="product-form__field">
            <label htmlFor="name">Nombre</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className="product-form__field">
            <label htmlFor="sku">Código</label>
            <input
              id="sku"
              type="text"
              value={sku}
              onChange={(event) => setSku(event.target.value)}
            />
          </div>

          <div className="product-form__field">
            <label htmlFor="category">Categoría</label>
            <input
              id="category"
              type="text"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            />
          </div>

          <div className="product-form__field">
            <label htmlFor="description">Descripción</label>
            <input
              id="description"
              type="text"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
             />
          </div>

          <div className="product-form__field">
            <label htmlFor="costPrice">Precio de costo</label>
            <input
              id="costPrice"
              type="number"
              value={costPrice}
              onChange={(event) => setCostPrice(event.target.value)}
            />
          </div>

          <div className="product-form__field">
            <label htmlFor="salePrice">Precio de venta</label>
            <input
              id="salePrice"
              type="number"
              value={salePrice}
              onChange={(event) => setSalePrice(event.target.value)}
            />
          </div>

          <div className="product-form__field">
            <label htmlFor="currentStock">Stock actual</label>
            <input
              id="currentStock"
              type="number"
              value={currentStock}
              onChange={(event) => setCurrentStock(event.target.value)}
              required
            />
          </div>

          <div className="product-form__field">
            <label htmlFor="minimumStock">Stock mínimo</label>
            <input
              id="minimumStock"
              type="number"
              value={minimumStock}
              onChange={(event) => setMinimumStock(event.target.value)}
              required
            />
          </div>

          <div className="product-form__actions">
            <button type="button" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit">Guardar producto</button>
          </div>
        </form>
      </div>
    </div>
  );
};