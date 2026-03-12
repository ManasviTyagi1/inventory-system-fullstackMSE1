import React, { useState, useEffect } from 'react';

const CATEGORIES = ['Electronics', 'Clothing', 'Food', 'Furniture', 'Sports', 'Books', 'Toys', 'Other'];

const EMPTY_FORM = {
  productName: '',
  productCode: '',
  category: '',
  supplierName: '',
  quantityInStock: '',
  reorderLevel: '',
  unitPrice: '',
  manufactureDate: '',
  productType: '',
  status: 'Available'
};

export default function ProductForm({ initialData, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({
        productName:     initialData.productName     || '',
        productCode:     initialData.productCode     || '',
        category:        initialData.category        || '',
        supplierName:    initialData.supplierName    || '',
        quantityInStock: initialData.quantityInStock !== undefined ? initialData.quantityInStock : '',
        reorderLevel:    initialData.reorderLevel    !== undefined ? initialData.reorderLevel    : '',
        unitPrice:       initialData.unitPrice       !== undefined ? initialData.unitPrice       : '',
        manufactureDate: initialData.manufactureDate
          ? new Date(initialData.manufactureDate).toISOString().split('T')[0]
          : '',
        productType: initialData.productType || '',
        status:      initialData.status      || 'Available'
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [initialData]);

  const validate = () => {
    const e = {};
    if (!form.productName.trim())          e.productName = 'Product name is required';
    if (!form.productCode.trim())          e.productCode = 'Product code is required';
    if (!form.category)                    e.category = 'Please select a category';
    if (!form.supplierName.trim())         e.supplierName = 'Supplier name is required';
    if (form.quantityInStock === '')       e.quantityInStock = 'Quantity is required';
    else if (Number(form.quantityInStock) < 0) e.quantityInStock = 'Quantity cannot be negative';
    if (form.reorderLevel === '')          e.reorderLevel = 'Reorder level is required';
    else if (Number(form.reorderLevel) < 1)    e.reorderLevel = 'Reorder level must be > 0';
    if (form.unitPrice === '')             e.unitPrice = 'Unit price is required';
    else if (Number(form.unitPrice) <= 0)       e.unitPrice = 'Unit price must be positive';
    if (!form.manufactureDate)             e.manufactureDate = 'Manufacture date is required';
    if (!form.productType)                 e.productType = 'Please select a product type';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit({
      ...form,
      quantityInStock: Number(form.quantityInStock),
      reorderLevel:    Number(form.reorderLevel),
      unitPrice:       Number(form.unitPrice)
    });
  };

  const F = ({ name, label, required, children }) => (
    <div className="form-group">
      <label>
        {label}{required && <span className="required-star">*</span>}
      </label>
      {children}
      {errors[name] && <span className="field-error">⚠ {errors[name]}</span>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <F name="productName" label="Product Name" required>
          <input
            name="productName" value={form.productName}
            onChange={handleChange} placeholder="e.g. Samsung Galaxy S24"
            className={errors.productName ? 'error' : ''}
          />
        </F>

        <F name="productCode" label="Product Code" required>
          <input
            name="productCode" value={form.productCode}
            onChange={handleChange} placeholder="e.g. ELEC-001"
            className={errors.productCode ? 'error' : ''}
            style={{ textTransform: 'uppercase' }}
          />
        </F>

        <F name="category" label="Category" required>
          <select
            name="category" value={form.category}
            onChange={handleChange}
            className={errors.category ? 'error' : ''}
          >
            <option value="">— Select Category —</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </F>

        <F name="supplierName" label="Supplier Name" required>
          <input
            name="supplierName" value={form.supplierName}
            onChange={handleChange} placeholder="e.g. ABC Distributors"
            className={errors.supplierName ? 'error' : ''}
          />
        </F>

        <F name="quantityInStock" label="Quantity in Stock" required>
          <input
            type="number" name="quantityInStock" value={form.quantityInStock}
            onChange={handleChange} placeholder="0" min="0"
            className={errors.quantityInStock ? 'error' : ''}
          />
        </F>

        <F name="reorderLevel" label="Reorder Level" required>
          <input
            type="number" name="reorderLevel" value={form.reorderLevel}
            onChange={handleChange} placeholder="10" min="1"
            className={errors.reorderLevel ? 'error' : ''}
          />
        </F>

        <F name="unitPrice" label="Unit Price (₹)" required>
          <input
            type="number" name="unitPrice" value={form.unitPrice}
            onChange={handleChange} placeholder="0.00" min="0.01" step="0.01"
            className={errors.unitPrice ? 'error' : ''}
          />
        </F>

        <F name="manufactureDate" label="Manufacture Date" required>
          <input
            type="date" name="manufactureDate" value={form.manufactureDate}
            onChange={handleChange}
            className={errors.manufactureDate ? 'error' : ''}
          />
        </F>

        <F name="productType" label="Product Type" required>
          <select
            name="productType" value={form.productType}
            onChange={handleChange}
            className={errors.productType ? 'error' : ''}
          >
            <option value="">— Select Type —</option>
            <option value="Perishable">Perishable</option>
            <option value="Non-Perishable">Non-Perishable</option>
          </select>
        </F>

        <F name="status" label="Status">
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="Available">Available</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
        </F>
      </div>

      <div className="form-actions" style={{ marginTop: 24 }}>
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={loading}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading
            ? '⏳ Saving…'
            : initialData
            ? '✏️  Update Product'
            : '➕ Add Product'}
        </button>
      </div>
    </form>
  );
}
