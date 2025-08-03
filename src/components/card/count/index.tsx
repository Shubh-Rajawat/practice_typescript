import { CardCountType } from "@/types/CardCount";
import "./styles.css";
import Icon from "@/components/icon";
import TitleLoader from "@/components/loader/barLoader/Title";
import { Heading, Text } from "rsuite";

const CardCount: React.FC<CardCountType> = ({
  color,
  count,
  onClick,
  icon,
  loading,
  name,
}) => {
  return (
    <div
      className="card card-count-container"
      style={{ borderTopColor: color, cursor: "pointer" }}
      onClick={() => (onClick ? onClick : null)}
    >
      <div className="card-body">
        {icon && (
          <div
            className="card-count-icon-container"
            style={{ backgroundColor: color }}
          >
            <Icon name={icon} />
          </div>
        )}

        <div className="card-count-content">
          <Heading level={2} className="count" style={{ color: color }}>
            {loading ? <TitleLoader /> : count}
          </Heading>
          <Text>{name}</Text>
        </div>
      </div>
    </div>
  );
};

export default CardCount;
