import { Marker, useMap } from "react-leaflet";
import L from "leaflet";
import AppPopup from "./appPopup";
import { constructAbbr } from "@/utils/common/abbreviation";

export default function AppMarker({
  marker,
  isBooking,
  handleBookAppointment,
}: {
  marker: any;
  handleBookAppointment: (item: any) => void;
  isBooking?: boolean;
}) {
  const map = useMap();

  return (
    <div>
      <Marker
        icon={L.divIcon({
          className: "leaflet-data-marker",
          html: `<div class='app-marker ${
            marker.availableSlots === 0 && "red"
          }'>
          <span>${
            marker.shortName || constructAbbr(marker.name.toUpperCase())
          }</span>
              </div>`,
        })}
        position={[marker.latitude, marker.longitude]}
        eventHandlers={{
          click: (e) => {
            map.flyTo(e.latlng);
          },
        }}
      >
        <AppPopup
          data={marker}
          loading={isBooking}
          handleBookAppointment={handleBookAppointment}
        />
      </Marker>
    </div>
  );
}
