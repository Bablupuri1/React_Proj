import { Routes, Route } from 'react-router-dom';
// import LoginAdmin from './pages/LoginAdmin';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';
import ViewProduct from './pages/ViewProduct';

function App() {
  return (
    <Routes>
      {/* <Route path="/" element={<LoginAdmin />} /> */}
        <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/add-product" element={<AddProduct />} />
      <Route path="/edit-product/:id" element={<EditProduct />} />
      <Route path="/view-product" element={<ViewProduct />} />
    </Routes>
  );
}

export default App;
