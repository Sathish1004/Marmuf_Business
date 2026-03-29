import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Modal from './components/Modal';
import Home from './pages/Home';
import BusinessPage from './pages/BusinessPage';
import Dashboard from './pages/Dashboard';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);

  const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('admin_token');
    if (!token) return <Navigate to="/" />;
    return children;
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Routes>
          {/* Main Layout routes */}
          <Route path="/" element={
            <>
              <Navbar onLoginClick={() => setLoginModalOpen(true)} />
              <main className="flex-grow">
                <Home />
              </main>
              <Footer />
            </>
          } />
          
          <Route path="/business/:type" element={
            <>
              <Navbar onLoginClick={() => setLoginModalOpen(true)} />
              <main className="flex-grow">
                <BusinessPage />
              </main>
              <Footer />
            </>
          } />

          {/* Admin routes (no navbar/footer by default) */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />

          {/* Redirect all unknown to home */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>

        <Modal isOpen={isLoginModalOpen} onClose={() => setLoginModalOpen(false)} />
        <ToastContainer 
          position="bottom-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </div>
    </Router>
  );
}

export default App;
