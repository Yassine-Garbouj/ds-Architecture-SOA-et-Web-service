import { Outlet, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

// Accessible seulement si l'utilisateur est connecté
const PrivateRoute = () => {
  const { userInfo } = useSelector((state) => state.auth);
  return userInfo ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;
