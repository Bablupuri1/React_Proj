// src/components/Layout.jsx
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children, isLoggedIn, onLogout }) {
  return (
    <>
      <Navbar isLoggedIn={isLoggedIn} onLogout={onLogout} />
      <main style={{ minHeight: '85vh' }}>
        {children}
      </main>
      <Footer />
    </>
  );
}
