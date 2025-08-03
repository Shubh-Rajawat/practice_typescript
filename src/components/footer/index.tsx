import { useContext } from "react";
import "./styles.css";
import { LanguageContext } from "@/context/LanguageContext";
import LOGO from "@/assets/logo.png";
import twitterImage from "@/assets/twitter.png";
import facebook from "@/assets/facebook.png";
import instagram from "@/assets/instagram.png";
import Icon from "../icon";
import { Link } from "react-router-dom";
import { Stack } from "rsuite";
import StackItem from "rsuite/esm/Stack/StackItem";

const Footer = () => {
  const { translation } = useContext(LanguageContext);
  return (
    <div
      className="footer"
      data-testid="footer-section"
      style={{ backgroundColor: "var(--rs-primary-500)" }}
    >
      <div className="col-8 mx-auto">
        <Stack>
          <StackItem>
            <small>
              {translation.default === "English" ? (
                <>
                  {translation.all_right_reserved} &copy;{" "}
                  {new Date().getFullYear()}
                </>
              ) : (
                <>&copy; NSS {new Date().getFullYear()}</>
              )}
            </small>
          </StackItem>
          <StackItem grow={1}>
            <center>
              <div className="logoContainer">
                <img src={LOGO} />
              </div>
              <span className="textBold">NSS</span>
            </center>
          </StackItem>

          <StackItem>
            <Stack spacing={16}>
              <StackItem>
                <div className="footer-social">
                  <Link to="https://twitter.com/" target="_blank">
                    <img src={twitterImage} />
                  </Link>
                </div>
              </StackItem>
              <StackItem>
                <div className="footer-social">
                  <Link to="https://instagram.com/" target="_blank">
                    <img src={instagram} />
                  </Link>
                </div>
              </StackItem>
              <StackItem>
                <div className="footer-social">
                  <Link to="https://facebook.com/" target="_blank">
                    <img src={facebook} />
                  </Link>
                </div>
              </StackItem>
            </Stack>
          </StackItem>
        </Stack>
      </div>
    </div>
  );
};

export default Footer;
