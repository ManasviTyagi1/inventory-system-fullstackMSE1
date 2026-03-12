import React, { useState, useEffect, useCallback } from 'react';
import ProductForm from '../components/ProductForm';
import Alert from '../components/Alert';
import ConfirmDialog from '../components/ConfirmDialog';
import productService from '../services/productService';

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Food', 'Furniture', 'Sports', 'Books', 'Toys', 'Other'];

export default function ProductsList() {
  const [products, setProducts]         = useState([]);
  const [loading, setLoading]           = useState(true);
  const [alert, setAlert]               = useState({ type: '', msg: '' });

  // Search & filter
  const [searchTerm, setSearchTerm]     = useState('');
  const [selectedCat, setSelectedCat]   = useState('All');
  const [searching, setSearching]       = useState(false);

  // Edit modal
  const [editProduct, setEditProduct]   = useState(null);
  const [editLoading, setEditLoading]   = useState(false);

  // Delete confirm
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const res = await productService.getAll();
      setProducts(res.data.data || []);
    } catch (err) {
      setAlert({ type: 'error', msg: 'Failed to load products: ' + err.message });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  // ── Search ──────────────────────────────────────────────
  const handleSearch = async () => {
    if (!searchTerm.trim()) { fetchAll(); return; }
    setSearching(true);
    setSelectedCat('All');
    try {
      const res = await productService.searchByName(searchTerm.trim());
      setProducts(res.data.data || []);
    } catch (err) {
      setAlert({ type: 'error', msg: err.message });
    } finally {
      setSearching(false);
    }
  };

  const handleClearSearch = () => { setSearchTerm(''); fetchAll(); };

  const handleSearchKey = (e) => { if (e.key === 'Enter') handleSearch(); };

  // ── Category Filter ──────────────────────────────────────
  const handleCategoryChange = async (cat) => {
    setSelectedCat(cat);
    setSearchTerm('');
    if (cat === 'All') { fetchAll(); return; }
    setLoading(true);
    try {
      const res = await productService.filterByCategory(cat);
      setProducts(res.data.data || []);
    } catch (err) {
      setAlert({ type: 'error', msg: err.message });
    } finally {
      setLoading(false);
    }
  };

  // ── Edit ─────────────────────────────────────────────────
  const handleEditSubmit = async (formData) => {
    setEditLoading(true);
    try {
      await productService.update(editProduct._id, formData);
      setAlert({ type: 'success', msg: `Product "${formData.productName}" updated successfully.` });
      setEditProduct(null);
      fetchAll();
    } catch (err) {
      setAlert({ type: 'error', msg: err.message });
    } finally {
      setEditLoading(false);
    }
  };

  // ── Delete ───────────────────────────────────────────────
  const handleDeleteConfirm = async () => {
    setDeleteLoading(true);
    try {
      await productService.delete(deleteTarget._id);
      setAlert({ type: 'success', msg: `Product "${deleteTarget.productName}" deleted.` });
      setDeleteTarget(null);
      fetchAll();
    } catch (err) {
      setAlert({ type: 'error', msg: err.message });
    } finally {
      setDeleteLoading(false);
    }
  };

  const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
  const formatPrice = (p) => `₹${Number(p).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;

  return (
    <div>
      <Alert type={alert.type} message={alert.msg} onClose={() => setAlert({ type: '', msg: '' })} />

      <div className="card">
        {/* ── Header ── */}
        <div className="card-header">
          <div className="card-title">📦 Product Inventory</div>
        </div>

        {/* ── Toolbar ── */}
        <div className="card-body" style={{ paddingBottom: 0 }}>
          <div className="toolbar">
            {/* Search */}
            <div className="search-input-wrap">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search by product name…"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleSearchKey}
              />
            </div>
            <button className="btn btn-primary btn-sm" onClick={handleSearch} disabled={searching}>
              {searching ? '⏳' : '🔍'} Search
            </button>
            {searchTerm && (
              <button className="btn btn-secondary btn-sm" onClick={handleClearSearch}>
                ✕ Clear
              </button>
            )}

            {/* Category filter */}
            <select
              className="filter-select"
              value={selectedCat}
              onChange={(e) => handleCategoryChange(e.target.value)}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c === 'All' ? '📂 All Categories' : c}</option>
              ))}
            </select>

            <button className="btn btn-secondary btn-sm" onClick={fetchAll} title="Refresh">
              🔄
            </button>
          </div>
        </div>

        {/* ── Table ── */}
        <div className="card-body" style={{ padding: '16px 0 0' }}>
          {loading ? (
            <div className="loading-state">
              <div className="loading-spinner" />
              <p>Loading products…</p>
            </div>
          ) : products.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <h3>No products found</h3>
              <p>Try a different search term or category filter.</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Product Name</th>
                    <th>Code</th>
                    <th>Category</th>
                    <th>Supplier</th>
                    <th>Qty</th>
                    <th>Price</th>
                    <th>Type</th>
                    <th>Mfg. Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p, idx) => (
                    <tr key={p._id}>
                      <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{idx + 1}</td>
                      <td>
                        <div className="td-name">{p.productName}</div>
                        {p.quantityInStock <= p.reorderLevel && p.quantityInStock > 0 && (
                          <span className="reorder-warning">⚠ Low stock</span>
                        )}
                      </td>
                      <td className="td-code">{p.productCode}</td>
                      <td><span className="badge badge-cat">{p.category}</span></td>
                      <td style={{ fontSize: 13 }}>{p.supplierName}</td>
                      <td style={{ fontWeight: 600 }}>{p.quantityInStock}</td>
                      <td style={{ fontWeight: 500 }}>{formatPrice(p.unitPrice)}</td>
                      <td>
                        <span className={`badge ${p.productType === 'Perishable' ? 'badge-perishable' : 'badge-nonperishable'}`}>
                          {p.productType}
                        </span>
                      </td>
                      <td style={{ fontSize: 12 }}>{formatDate(p.manufactureDate)}</td>
                      <td>
                        <span className={`badge ${p.status === 'Available' ? 'badge-available' : 'badge-outofstock'}`}>
                          {p.status === 'Available' ? '● Available' : '○ Out of Stock'}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button
                            className="btn btn-edit btn-sm"
                            onClick={() => setEditProduct(p)}
                            title="Edit product"
                          >✏️</button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => setDeleteTarget(p)}
                            title="Delete product"
                          >🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* ── Footer count ── */}
        {!loading && products.length > 0 && (
          <div className="table-footer">
            <span>Showing {products.length} product{products.length !== 1 ? 's' : ''}</span>
            <span>{products.filter(p => p.status === 'Available').length} available · {products.filter(p => p.status === 'Out of Stock').length} out of stock</span>
          </div>
        )}
      </div>

      {/* ── Edit Modal ── */}
      {editProduct && (
        <div className="modal-overlay" onClick={() => !editLoading && setEditProduct(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h2>✏️ Edit Product</h2>
                <p>Editing: <strong>{editProduct.productName}</strong> ({editProduct.productCode})</p>
              </div>
              <button className="modal-close" onClick={() => setEditProduct(null)} disabled={editLoading}>×</button>
            </div>
            <div className="modal-body">
              {alert.msg && alert.type === 'error' && (
                <Alert type="error" message={alert.msg} onClose={() => setAlert({ type: '', msg: '' })} />
              )}
              <ProductForm
                initialData={editProduct}
                onSubmit={handleEditSubmit}
                onCancel={() => setEditProduct(null)}
                loading={editLoading}
              />
            </div>
          </div>
        </div>
      )}

      {/* ── Delete Confirm Dialog ── */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        productName={deleteTarget?.productName}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
        loading={deleteLoading}
      />
    </div>
  );
}
