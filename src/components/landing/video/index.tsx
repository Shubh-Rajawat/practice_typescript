import { useContext } from "react";
import "./styles.css";
import { LanguageContext } from "@/context/LanguageContext";
import lImage from "@/assets/videoConference.png";
import { Heading, Text } from "rsuite";
import useScreenSize from "@/hooks/useScreenSize";
import { Fade } from "react-awesome-reveal";

function Video() {
  const { translation } = useContext(LanguageContext);
  const { isPhone, isTablet } = useScreenSize();

  return (
    <div className="row lsection" data-testid="schedule-section">
      <div className="col-md-8 mx-auto">
        <div className="row">
          <div className="col-md-6">
            <Fade direction="up" delay={100}>
              <Heading level={4} className="mb-3">
                {translation.video_landing_title}
              </Heading>
            </Fade>
            <Fade direction="up" delay={200}>
              <Text
                style={!isTablet || !isPhone ? { paddingRight: "4rem" } : {}}
              >
                {translation.video_landing_description}
              </Text>
            </Fade>
          </div>
          <div className="col-md-6">
            <img src={lImage} alt="Video conference" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Video;
