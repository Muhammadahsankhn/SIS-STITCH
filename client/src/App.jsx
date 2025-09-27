import './App.css'
import { Routes, Route } from "react-router-dom";
import { CartProvider } from './components/CartProvider';
import Home from "./pages/Home";
import Items from "./pages/Items";
import Eyes from "./pages/Eyes";
import PopularPatterns from "./pages/PopularPatterns";
import VisitUs from "./pages/VisitUs";
import Footer from "./components/Footer";
import Authentication from './pages/Authentication';
import Admin from './pages/AdminDashboard';
import CheckOut from "./pages/CheckOut";
import BestSelling from './pages/BestSelling';
import NewArrivals from './pages/NewArrivals';
import Trending from './pages/Trending';
import LimitedEdition from './pages/LimitedEdition';
import AllProduct from './pages/AllProduct';
import LocomotiveScroll from 'locomotive-scroll';
import ProductDetail from './components/ProductDetail';
import FilteredProduct from './pages/FilteredProduct';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    const scroll = new LocomotiveScroll();
    return () => {
      scroll.destroy(); // cleanup
    };
  }, []);
  return (
    <CartProvider>
      <Routes>
        {/* Home page with all sections */}
        <Route
          path="/"
          element={
            <>
              <Home />
              <Items />
              <Eyes />
              <PopularPatterns />
              <VisitUs />
              <Footer />
            </>
          }
        />

        {/* Auth routes */}
        <Route path="/users/authentication" element={<Authentication />} />
        <Route path='/admin-dashboard/*' element={<Admin />} />
        <Route path='/checkOut' element={<CheckOut />} />
        <Route path='/products/BestSelling' element={<BestSelling />} />
        <Route path='/products/NewArrivals' element={<NewArrivals />} />
        <Route path='/products/Treanding' element={<Trending />} />
        <Route path='/products/LimitedEdition' element={<LimitedEdition />} />
        <Route path='/products' element={<AllProduct />} />
        <Route path='/product/detail/:_id' element={<ProductDetail />} />
        <Route path='/search' element={<FilteredProduct />} />
      </Routes>
    </CartProvider>
  );
}

export default App;
