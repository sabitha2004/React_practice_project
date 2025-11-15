import { createContext, useState } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState({
    bgColor: "pink",
    textColor: "black",
    textSize: "16px",
  });

  // const changeBackground = () => {
  //   setTheme((prev) => ({ ...prev, bgColor: "gold" }));
  // };

  //   const changeBackground = () => {
  //   setTheme((prev) => ({
  //     ...prev,
  //     bgColor:
  //       prev.bgColor === "pink"
  //         ? "gold"
  //         : prev.bgColor === "gold"
  //         ? "palegreen"
  //         : "pink",
  //   }));
  // };

  const changeBackground = () => {
    setTheme((prev) => ({
      ...prev,
      bgColor: prev.bgColor === "pink" ? "gold" : "pink",
    }));
  };

  const changeTextColor = () => {
    setTheme((prev) => ({
      ...prev,
      textColor: prev.textColor === "black" ? "red" : "black",
    }));
  };

  const changeTextSize = () => {
    setTheme((prev) => ({
      ...prev,
      textSize: prev.textSize === "18px" ? "12px" : "18px",
    }));
  };

  return (
    <ThemeContext.Provider
      value={{ theme, changeBackground, changeTextColor, changeTextSize }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
