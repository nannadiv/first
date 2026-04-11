import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './pages/home';
import Login from './pages/login';
import Register from './pages/register';
import Service from './pages/service';
import Services from './pages/services';
import Contact from './pages/contact';
import Search from './pages/search';
import { BackendDataProvider } from './context/BackendDataContext';

function App() {
  return (
    <BackendDataProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:serviceId" element={<Service />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/search" element={<Search />} />
          <Route path="/support/documents" element={<Search />} />
        </Routes>
      </Router>
    </BackendDataProvider>
  );
}

export default App;
