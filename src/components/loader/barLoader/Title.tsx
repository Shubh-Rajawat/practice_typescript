import { useContext } from "react";
import "./styles.css";
import { ThemeContext } from "@/context/ThemeContext";

const TitleLoader = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div
      className="title-loader-container"
      style={{ backgroundColor: theme.borderColor }}
    ></div>
  );
};

export default TitleLoader;
