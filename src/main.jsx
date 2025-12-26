import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './page/home/Layout.jsx'
import Home from './page/home/Home.jsx'
import About from './page/about/About.jsx'
import Blog from './page/blog/Blog.jsx';
import Contact from './page/contact/Contact.jsx';
import Pages from './page/pages/Pages.jsx';
import Shop from './page/shop/Shop';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/pages" element={<Pages />} />
          <Route path="/shop" element={<Shop />} />
        </Route>
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)