import React, { useContext } from 'react'
import { Auth } from '../../context/AuthContext';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
    let {user} = useContext(Auth);
  return user?.role === "admin" ? children : <Navigate to="/login" />;
}

export default PrivateRoute