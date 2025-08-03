import logoImage from "@/assets/logo.png";
import { useNavigate } from "react-router-dom";

import "./styles.css";
import { Text } from "rsuite";

export default function Logo() {
  const navigate = useNavigate();
  return (
    <div onClick={() => navigate("/landing")} className="navbarLogo">
      <img src={logoImage} alt="App Logo" />
      <Text className="appName">
        <span className="textBold">NSS</span> <span></span>
      </Text>
    </div>
  );
}
