import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [isAuth, setIsAuth] = useState(true);
  const [showBlog, setShowBlog] = useState(false);
  const [image, setImage] = useState("/src/assets/full-stack-development.png");

  return (
    <AppContext.Provider value={{ isAuth, setIsAuth, showBlog, setShowBlog, image, setImage }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
