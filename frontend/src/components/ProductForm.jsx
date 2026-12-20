import { useState } from 'react';

function getToday() {
  return new Date().toISOString().split('T')[0];
}

function ProductForm({ initialData, onSubmit, loading }) {
  const [form, setForm] = useState({
    name: initialData?.name || '',
    description: initialData?.description || '',
    price: initialData?.price ?? '',
    category: initialData?.category || '',
    stock: initialData?.stock ?? 0,
    imageUrl: initialData?.imageUrl || '',
    stockEntryDate: initialData?.stockEntryDate
      ? new Date(initialData.stockEntryDate).toISOString().split('T')[0]
      : getToday(),
    lastRestockedDate: initialData?.lastRestockedDate
      ? new Date(initialData.lastRestockedDate).toISOString().split('T')[0]
      : getToday()
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      ...form,
      price: Number(form.price),
      stock: Number(form.stock)
    });
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <label>Product Name</label>
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Enter product name"
        required
      />

      <label>Description</label>
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Describe your product"
        required
      />

      <label>Price (₦)</label>
      <input
        type="number"
        name="price"
        min="0"
        value={form.price}
        onChange={handleChange}
        placeholder="Enter price"
        required
      />

      <label>Category</label>
      <input
        name="category"
        value={form.category}
        onChange={handleChange}
        placeholder="Enter category"
        required
      />

      <label>Stock Quantity</label>
      <input
        type="number"
        name="stock"
        min="0"
        value={form.stock}
        onChange={handleChange}
        required
      />

      <label>Stock Entry Date</label>
      <input
        type="date"
        name="stockEntryDate"
        value={form.stockEntryDate}
        onChange={handleChange}
        required
      />

      <label>Last Restocked Date</label>
      <input
        type="date"
        name="lastRestockedDate"
        value={form.lastRestockedDate}
        onChange={handleChange}
        required
      />

      <label>Image URL (optional)</label>
      <input
        name="imageUrl"
        value={form.imageUrl}
        onChange={handleChange}
        placeholder="Paste image URL"
      />

      <button type="submit" disabled={loading}>
        {loading ? 'Saving...' : 'Save Product'}
      </button>
    </form>
  );
}

export default ProductForm;