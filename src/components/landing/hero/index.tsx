import Button from "@/components/button";
import "./styles.css";
import { useContext } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import { useNavigate } from "react-router-dom";
import { Fade } from "react-awesome-reveal";
import heroImage from "@/assets/landing/daschboard-screenshot.png";
import { Text } from "rsuite";

function Hero() {
  const navigate = useNavigate();

  const { translation } = useContext(LanguageContext);

  return (
    <div className="row hero-container">
      <div className="col-md-8 mx-auto">
        <center className="hero-content">
          <Fade direction="down">
            <h1 className="textSecondFontBold">
              <div>
                <Text className="textPrimary">
                  <u>{translation.notarize}</u>
                </Text>
                <Text>{translation.nssTitle}</Text>
              </div>
            </h1>
          </Fade>
          <Fade direction="up" delay={300}>
            <Text muted className="pt-3">
              {translation.nssDescription}
            </Text>
          </Fade>
          <Fade direction="up" delay={500}>
            <div className="pt-3">
              <Button
                text={translation.apply_become_notary}
                onClick={() => navigate("/authentication/createAccount")}
                size="lg"
              />
            </div>
          </Fade>
          <div className="pt-3 hero-container-img-bg ">
            <img src={heroImage} alt="NSS" />
          </div>
        </center>
      </div>
    </div>
  );
}

export default Hero;
