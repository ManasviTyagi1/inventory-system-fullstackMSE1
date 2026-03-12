import React, { useState } from 'react';
import ProductForm from '../components/ProductForm';
import Alert from '../components/Alert';
import productService from '../services/productService';

export default function AddProduct({ onNavigate }) {
  const [loading, setLoading] = useState(false);
  const [alert, setAlert]     = useState({ type: '', msg: '' });

  const handleSubmit = async (formData) => {
    setLoading(true);
    setAlert({ type: '', msg: '' });
    try {
      await productService.create(formData);
      setAlert({ type: 'success', msg: `✅ Product "${formData.productName}" added successfully!` });
      // Scroll to top to show alert
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setAlert({ type: 'error', msg: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Alert
        type={alert.type}
        message={alert.msg}
        onClose={() => setAlert({ type: '', msg: '' })}
      />

      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">➕ Add New Product</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 3 }}>
              Fill in all required fields to add a product to the inventory.
            </div>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => onNavigate('products')}>
            ← View Products
          </button>
        </div>

        <div className="card-body">
          <ProductForm
            onSubmit={handleSubmit}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
}
