import { LanguageContext } from "@/context/LanguageContext";
import "./styles.css";
import validationImage from "@/assets/validation.png";
import { useContext } from "react";
import { Fade } from "react-awesome-reveal";
import { Heading } from "rsuite";

function Process() {
  const { translation } = useContext(LanguageContext);

  const renderItem = ({
    title,
    description,
    delay,
    direction = "up",
  }: {
    title: string;
    description: string;
    direction: any;
    delay: number;
  }) => {
    return (
      <Fade direction={direction} delay={delay}>
        <div className="processItem">
          <div className="processRadio">
            <div className="radioActive" />
          </div>
          <div className="processItemTitle">
            <Heading
              level={2}
              className="fontSize18 textBold"
              style={{ marginBottom: "1rem" }}
            >
              {title}
            </Heading>
            {description && <p>{description}</p>}
          </div>
        </div>
      </Fade>
    );
  };

  return (
    <div className="validationContainer" data-testid="validation-section">
      <div className="processItemContainer">
        <div>
          {[
            {
              title: translation.identity_confirmation,
              description: translation.identity_confirmation_description,
              direction: "up",
              delay: 100,
            },
            {
              title: translation.information_harmonization,
              description: translation.information_harmonization_description,
              direction: "up",
              delay: 200,
            },
          ].map((item, i) => {
            return <div key={i}>{renderItem(item)}</div>;
          })}
        </div>
      </div>
      <div className="validationImage">
        <img src={validationImage} alt="Validation Process Image" />
      </div>
      <div className="processItemContainer">
        <div>
          {[
            {
              title: translation.profile_editing_verification,
              description: translation.profile_editing_verification_description,
              direction: "up",
              delay: 100,
            },
            {
              title: translation.consent_scheduling,
              description: translation.consent_scheduling_description,
              direction: "up",
              delay: 100,
            },
          ].map((item, i) => {
            return <div key={i}>{renderItem(item)}</div>;
          })}
        </div>
      </div>
    </div>
  );
}

export default Process;
