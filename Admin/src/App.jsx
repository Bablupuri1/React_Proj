// File: App.jsx
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import HomeSection from './components/HomeSection';
import LoginForm from './components/LoginForm';
import AddProduct from './components/AddProduct';
import ViewProducts from './components/ViewProducts';
import EditProduct from './components/EditProduct';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [editProductData, setEditProductData] = useState(null);

  const [products, setProducts] = useState([
    { id: 1, name: 'iPhone 15', price: 80000 },
    { id: 2, name: 'Samsung S24', price: 75000 },
  ]);

  const handleLoginClick = () => setCurrentPage('login');

  const handleLoginSubmit = (username, password) => {
    if (username === 'admin' && password === 'admin') {
      setIsLoggedIn(true);
      setCurrentPage('dashboard');
    } else {
      alert('Invalid credentials');
    }
  };

  const handleSidebarNav = (page) => {
    setCurrentPage(page);
  };

  const handleAddProduct = (newProduct) => {
    setProducts([...products, { ...newProduct, id: Date.now() }]);
    setCurrentPage('view');
  };

  const handleEditClick = (product) => {
    setEditProductData(product);
    setCurrentPage('edit');
  };

  const handleUpdateProduct = (updatedProduct) => {
    const updatedList = products.map((p) =>
      p.id === updatedProduct.id ? updatedProduct : p
    );
    setProducts(updatedList);
    setTimeout(() => {
      setCurrentPage('view');
    }, 1000);
  };

  const handleDelete = (id) => {
    const filtered = products.filter((p) => p.id !== id);
    setProducts(filtered);
  };

  const renderSection = () => {
    if (!isLoggedIn && currentPage === 'login') {
      return <LoginForm onLogin={handleLoginSubmit} />;
    }

    if (!isLoggedIn) {
      return <HomeSection />;
    }

    switch (currentPage) {
      case 'dashboard':
        return <h2>Welcome to Dashboard</h2>;
      case 'add':
        return <AddProduct onAdd={handleAddProduct} />;
      case 'view':
        return (
          <ViewProducts
            products={products}
            onEdit={handleEditClick}
            onDelete={handleDelete}
          />
        );
      case 'edit':
        return (
          <EditProduct
            product={editProductData}
            onUpdate={handleUpdateProduct}
          />
        );
      default:
        return <HomeSection />;
    }
  };

  return (
    <div>
      <Navbar onLoginClick={handleLoginClick} />
      <div style={{ display: 'flex', minHeight: '80vh' }}>
        {isLoggedIn && <Sidebar onNavigate={handleSidebarNav} />}
        <main style={{ flex: 1, padding: '20px' }}>{renderSection()}</main>
      </div>
      <Footer />
    </div>
  );
};

export default App;
