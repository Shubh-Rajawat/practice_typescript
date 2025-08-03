import { useContext } from "react";
import "./styles.css";
import { ThemeContext } from "@/context/ThemeContext";

const ParagraphOne = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div
      className="par-one-loader-container"
      style={{ backgroundColor: theme.borderColor }}
    ></div>
  );
};

export default ParagraphOne;
