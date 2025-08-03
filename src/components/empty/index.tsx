import React from "react";
import "./styles.css";
import { EmptyType } from "@/types/Empty";
import Icon from "../icon";
import Button from "../button";
import { Text } from "rsuite";

const Empty: React.FC<EmptyType> = ({
  styles,
  icon,
  description,
  title,
  isFullScreen,
  button,
  onClick,
}) => {
  return (
    <div
      className={`empty-activity ${isFullScreen ? "fullscreen" : ""}`}
      style={styles}
    >
      <center>
        {icon && <Icon name={icon} />}
        <center className="empty-activity-description-container">
          <p className="text-bold">{title}</p>
          {description && <Text className="mb-1">{description}</Text>}
          {button}
        </center>
      </center>
    </div>
  );
};

export default Empty;
