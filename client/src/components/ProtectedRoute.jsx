import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = () => {
  const { user, loading } = useContext(AuthContext);

  // Wait for the AuthContext to finish checking localStorage
  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20vh' }}>
        Loading authentication...
      </div>
    );
  }

  // If there's a user, render the protected page. Otherwise, kick them to login.
  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;