import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

const ProtectedRoute = ({ children }) => {
  const { isAuth, showBlog } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuth || !showBlog) {
      navigate(-1);
    }
  }, [isAuth, showBlog, navigate]);

  if (!isAuth || !showBlog) return null;

  return children;
};

export default ProtectedRoute;
