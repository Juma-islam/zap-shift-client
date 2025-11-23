import React from "react";
import useAuth from "../hooks/useAuth";
import { Navigate } from "react-router";
import { useLocation } from "react-router";

const PrivateRouter = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation()
  if (loading) {
    return (
      <div className="text-center text-indigo-600">
        <button className="btn">
          <span className="loading loading-spinner"></span>
          loading
        </button>
      </div>
    );
  };

  if(!user){
    return <Navigate state={location.pathName} to='/login'></Navigate>
  }
  return children
};

export default PrivateRouter;
