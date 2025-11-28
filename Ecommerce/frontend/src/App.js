import React from 'react';
import ProductsPage from './pages/ProductsPage';

function App() {
  return (
    <div className="app-root">
      <header className="app-header">
        <div className="logo">MyStore</div>
        <nav className="nav-links">
          <span className="nav-link active">Products</span>
          {/* Later: Cart | Profile | Orders etc. */}
        </nav>
      </header>
      <main className="app-main">
        <ProductsPage />
      </main>
      <footer className="app-footer">
        <span>© {new Date().getFullYear()} MyStore. Phase-1 Ecommerce.</span>
      </footer>
    </div>
  );
}

export default App;
