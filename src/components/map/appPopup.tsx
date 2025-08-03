import { Popup } from "react-leaflet";
import "./styles.css";
import Button from "../button";
import { useContext } from "react";
import { LanguageContext } from "@/context/LanguageContext";

const AppPopup = ({
  data,
  loading,
  handleBookAppointment,
}: {
  data: any;
  handleBookAppointment: (item: any) => void;
  loading?: boolean;
}) => {
  const { translation } = useContext(LanguageContext);
  return (
    <Popup>
      <div className="app-map-popup">
        {Object.keys(data || {}).map((key, i) => {
          if (key === "_id") return;
          return (
            <div key={i} className="item-container">
              <div>
                <span style={{ textTransform: "capitalize" }}>{key}:</span>
              </div>
              <div className="description">
                <span className="text-bold">{data[key]}</span>
              </div>
            </div>
          );
        })}
        {data.availableSlots !== 0 && (
          <div>
            <hr />
            <Button
              startIcon="add"
              text={translation.schedule}
              onClick={() => handleBookAppointment(data)}
              loading={loading}
            />
          </div>
        )}
      </div>
    </Popup>
  );
};

export default AppPopup;
