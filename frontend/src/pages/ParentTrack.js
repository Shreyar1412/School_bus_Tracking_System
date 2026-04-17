import React, { useState, useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";  // IMPORTANT !!!
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";
import api from "../api/api";

const busIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/61/61168.png",
  iconSize: [36, 36],
});

export default function ParentTrack() {
  // 🔥 IMPORTANT: Replace this with your REAL vehicleId
  const vehicleId = "PUT_REAL_VEHICLE_ID_HERE";

  const [busPos, setBusPos] = useState({ latitude: 12.9716, longitude: 77.5946 });
  const [history, setHistory] = useState([]);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;

    const fetchLatest = async () => {
      try {
        const res = await api.get(`/location/latest?vehicleId=${vehicleId}`);

        if (res.data && res.data.latitude != null) {
          setBusPos({
            latitude: res.data.latitude,
            longitude: res.data.longitude,
          });
        }
      } catch (err) {
        console.log("fetch latest error:", err);
      }
    };

    const fetchHistory = async () => {
      try {
        const res = await api.get(
          `/location/history?vehicleId=${vehicleId}&limit=100`
        );
        if (Array.isArray(res.data)) {
          setHistory(
            res.data.map((p) => [p.latitude, p.longitude]).reverse()
          );
        }
      } catch (err) {
        console.log("fetch history error:", err);
      }
    };

    // run once
    fetchLatest();
    fetchHistory();

    // run every 3 seconds
    const id = setInterval(fetchLatest, 3000);

    return () => {
      mounted.current = false;
      clearInterval(id);
    };
  }, [vehicleId]);

  const center = [busPos.latitude, busPos.longitude];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-teal-100 text-3xl mb-4">Live Bus Tracking</h1>

      <div className="rounded overflow-hidden w-full" style={{ height: 520 }}>
        <MapContainer center={center} zoom={14} style={{ height: "100%", width: "100%" }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          <Marker position={[busPos.latitude, busPos.longitude]} icon={busIcon}>
            <Popup>School Bus</Popup>
          </Marker>

          {history.length > 1 && (
            <Polyline positions={history} weight={5} opacity={0.8} color="blue" />
          )}
        </MapContainer>
      </div>
    </div>
  );
}
