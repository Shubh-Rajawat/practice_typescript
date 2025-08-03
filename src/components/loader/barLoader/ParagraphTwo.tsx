import { useContext } from "react";
import "./styles.css";
import { ThemeContext } from "@/context/ThemeContext";

const ParagraphTwo = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div
      className="par-two-loader-container"
      style={{ backgroundColor: theme.borderColor }}
    ></div>
  );
};

export default ParagraphTwo;
