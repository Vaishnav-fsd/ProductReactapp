import React, { useState, useEffect } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import { useNavigate } from 'react-router-dom';

const Addproduct = () => {
  const [form, setForm] = useState({
    productTitle: "",
    productPrice: "",
    rating: "",
    imageUrl: ""
  });

  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  // Load products from localStorage on component mount
  useEffect(() => {
    const savedProducts = JSON.parse(localStorage.getItem('products')) || [];
    setProducts(savedProducts);
  }, []);

  // Save products to localStorage whenever products change
  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProduct = {
      id: Date.now(),
      ...form
    };

    setProducts([...products, newProduct]);

    setForm({
      productTitle: "",
      productPrice: "",
      rating: "",
      imageUrl: ""
    });

    // Optional: navigate back to homepage
    navigate('/', { replace: true });

    console.log("Product added:", newProduct);
  };

  return (
    <Box sx={{ pl: 80, pt: 10 }}>
      <h2>Add Product</h2>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Product Title"
          name="productTitle"
          value={form.productTitle}
          onChange={handleChange}
        /><br /><br />

        <TextField
          label="Product Price"
          name="productPrice"
          value={form.productPrice}
          onChange={handleChange}
        /><br /><br />

        <TextField
          label="Rating"
          name="rating"
          value={form.rating}
          onChange={handleChange}
        /><br /><br />

        <TextField
          label="Image URL"
          name="imageUrl"
          value={form.imageUrl}
          onChange={handleChange}
        /><br /><br />

        <Button variant="contained" type="submit">
          Submit
        </Button>
      </form>

      <br /><br />
      <h3>🛍️ Product List</h3>
      {products.length === 0 ? (
        <p>No products added yet.</p>
      ) : (
        products.map((p) => (
          <Box key={p.id} sx={{ border: '1px solid #ccc', p: 2, m: 1, width: 300 }}>
            {p.imageUrl && <img src={p.imageUrl} alt={p.productTitle} width="100%" />}
            <h4>{p.productTitle}</h4>
            <p>💰 Price: ₹{p.productPrice}</p>
            <p>⭐ Rating: {p.rating}</p>
          </Box>
        ))
      )}
    </Box>
  );
};

export default Addproduct;
