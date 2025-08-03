import { useContext } from "react";
import "./styles.css";
import { LanguageContext } from "@/context/LanguageContext";
import scheduleImage from "@/assets/schedule.png";
import { Heading, Text } from "rsuite";
import { Fade } from "react-awesome-reveal";

function Schedule() {
  const { translation } = useContext(LanguageContext);

  return (
    <div
      className="row lsection"
      data-testid="schedule-section"
      style={{ backgroundColor: "var(--rs-gray-5)" }}
    >
      <div className="col-md-8 mx-auto">
        <div className="row">
          <div className="col-md-6">
            <img src={scheduleImage} alt="Schedule" />
          </div>
          <div className="col-md-6">
            <Fade direction="up" delay={100}>
              <Heading level={4} className="mb-3">
                {translation.schedule_title}
              </Heading>
            </Fade>
            <Fade direction="up" delay={200}>
              <Text>{translation.schedule_description}</Text>
            </Fade>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Schedule;
