import { useContext } from "react";
import "./styles.css";
import { LanguageContext } from "@/context/LanguageContext";
import { Heading, Text } from "rsuite";
import { Fade } from "react-awesome-reveal";
import Icon from "@/components/icon";
import lImage from "@/assets/landing/features.png";

function HowWorks() {
  const { translation } = useContext(LanguageContext);
  const list = [
    {
      title: "Start the Application Process",
      description:
        "Start the application process at Irembo. Choose your desired notarial service as well as the date and time you would like to receive the service.",
      direction: "up",
      delay: 100,
      icon: "badge",
    },
    {
      title: translation.validate_your_information,
      description:
        "Join the video call with the notary or visit the notary's office and validate your information. You will need to show your ID card or passport to the notary to verify your identity.",
      direction: "up",
      delay: 300,
      icon: "id_card",
    },
    {
      title: "Notarize Document",
      description:
        "Upon confirmation of your identity, the notary will notarize your document. You will receive a digital copy of the notarized document.",
      direction: "up",
      delay: 500,
      icon: "demography",
    },
  ];
  const renderItem = (el: any, i: number) => {
    return (
      <Fade direction={el.direction} delay={el.delay}>
        <div className="mb-5" key={i}>
          <div className="hcard-item ">
            <div className="icon-container">
              <Icon name={el.icon} />
            </div>
            <div style={{ flex: 1 }}>
              <Heading className="mb-3" level={5}>
                {el.title}
              </Heading>
              <Text muted>{el.description}</Text>
            </div>
          </div>
        </div>
      </Fade>
    );
  };
  return (
    <div
      className="row lsection"
      data-testid="how-it-works-section"
      style={{ backgroundColor: "var(--rs-gray-5)" }}
    >
      <div className="col-12  mx-auto">
        <div className="row">
            <div className="col-md-4 img-container d-none d-md-block">
            <img src={lImage} />
            </div>
          <div className="col-md-6">
            {list.map((el, i) => {
              return renderItem(el, i);
            })}
          </div>
        </div>
      </div>
      {/* add padding */}

    </div>
  );
}

export default HowWorks;
