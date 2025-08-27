// src/StoreShell.tsx
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./screens/Home";
import Products from "./screens/Products";
import SecretPage from "./screens/Secret";
import About from "./screens/About";
import Contact from "./screens/Contact";
import FAQ from "./screens/FAQ";
import Blog from "./screens/Blog";
import Arcade from "./screens/Arcade";
import Payment from "./screens/Payment";
import Pricing from "./screens/Pricing";
import Testimonials from "./screens/Testimonials";
import Gallery from "./screens/Gallery";

export default function StoreShell() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/secret" element={<SecretPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/arcade" element={<Arcade />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
