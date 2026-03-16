import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Chapters from './pages/Chapters';
import Wings from './pages/Wings';
import Teams from './pages/Teams';
import Programs from './pages/Programs';
import Members from './pages/Members';
import MemberRegistration from './pages/MemberRegistration';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/register/:token" element={<MemberRegistration />} />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="/admin/*" element={
            <ProtectedRoute>
              <Layout>
                <Routes>
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="chapters" element={<Chapters />} />
                  <Route path="wings" element={<Wings />} />
                  <Route path="teams" element={<Teams />} />
                  <Route path="programs" element={<Programs />} />
                  <Route path="members" element={<Members />} />
                </Routes>
              </Layout>
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
      <ToastContainer 
        position="top-right" 
        autoClose={3000} 
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </AuthProvider>
  );
}

export default App;