import { useRef } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "./styles.css";
import Loading from "../loader";
import AppMarker from "./appMarker";

type MapType = {
  loading: boolean;
  data: any[];
  isBooking?: boolean;
  handleBookAppointment?: (item: any) => void;
};

export function MapComponent({
  loading,
  data,
  isBooking,
  handleBookAppointment,
}: MapType) {
  const mapRef = useRef(null);
  const latitude = -1.9519791;
  const longitude = 30.0829905;

  return (
    <div className="mapContainer">
      <MapContainer
        center={[latitude, longitude]}
        zoom={13}
        ref={mapRef}
        style={{ height: "100vh", width: "100vw" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {/* Additional map layers or components can be added here */}
        {loading && (
          <div className="mapLoader">
            <Loading />
          </div>
        )}
        {data.map((marker, i) => {
          return (
            <AppMarker
              marker={marker}
              key={i}
              isBooking={isBooking}
              handleBookAppointment={(item: any) =>
                handleBookAppointment
                  ? handleBookAppointment(item)
                  : console.log("book an appointment")
              }
            />
          );
        })}
      </MapContainer>
    </div>
  );
}
