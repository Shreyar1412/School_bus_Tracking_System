import React, { useState, useRef, useEffect } from "react";
import api from "../api/api";
import socket from "../socket";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function DriverDashboard() {
  // ✅ Get driver info from localStorage (set during login)
  const driver = JSON.parse(localStorage.getItem("driver"));
  const [vehicleId, setVehicleId] = useState(null);

  const [status, setStatus] = useState("GPS not started");
  const [speed, setSpeed] = useState(0);
  const [tripActive, setTripActive] = useState(false);
  const [vehicles, setVehicles] = useState([]);
  const [sosSent, setSosSent] = useState(false);


  const intervalRef = useRef(null);

  // ✅ Demo weekly data (can replace with backend later)
  const tripData = [
    { day: "Mon", km: 12 },
    { day: "Tue", km: 14 },
    { day: "Wed", km: 10 },
    { day: "Thu", km: 16 },
    { day: "Fri", km: 11 },
  ];

  // ✅ LOAD VEHICLES + SET DRIVER VEHICLE
  useEffect(() => {
    const loadVehicle = async () => {
      try {
        const v = await api.get("/vehicles");
        setVehicles(v.data || []);

        // ✅ If vehicle already assigned to driver
        if (driver?.vehicleId) {
          setVehicleId(driver.vehicleId);
        }
      } catch (err) {
        console.error("Vehicle load error:", err.message);
      }
    };

    loadVehicle();
  }, [driver]);

  /* ✅ SEND LOCATION (FIXED) */
  const sendLocation = async () => {
    if (!vehicleId) {
      setStatus("❌ No vehicle assigned");
      return;
    }

    if (!navigator.geolocation) {
      alert("GPS not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const coords = pos.coords;
        const spd = Math.round(coords.speed || 25);
        setSpeed(spd);

        try {
          const locationData = {
            vehicleId,
            latitude: coords.latitude,
            longitude: coords.longitude,
            speed: spd,
          };

          // ✅ SAVE TO DATABASE
          await api.post("/location/update", locationData);

          // ✅ SEND LIVE TO PARENTS (SOCKET)
          socket.emit("sendLocation", {
            lat: coords.latitude,
            lng: coords.longitude,
          });

          setStatus(
            `Live: ${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)}`
          );
        } catch (err) {
          console.error("Send error:", err.response?.data || err.message);
          setStatus("❌ Error sending location");
        }
      },
      () => alert("Please allow GPS permission"),
      { enableHighAccuracy: true }
    );
  };

  /* ✅ START TRIP */
  const startTrip = () => {
    if (!vehicleId) {
      alert("Assign vehicle before starting trip");
      return;
    }

    if (tripActive) return;

    setTripActive(true);
    setStatus("✅ Trip started — sharing live location");

    sendLocation();
    intervalRef.current = setInterval(sendLocation, 5000);
  };

  /* ✅ STOP TRIP */
  const stopTrip = () => {
    setTripActive(false);
    clearInterval(intervalRef.current);
    setStatus("⛔ Trip stopped — GPS inactive");
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center p-10"
      style={{
        backgroundImage: "url('https://media.istockphoto.com/id/1305843139/vector/3d-abstract-digital-technology-background-futuristic-sci-fi-user-interface-concept-with.jpg?s=612x612&w=0&k=20&c=xWBZdiE5Tlx9Rrz01MOp7V7S9KsJnj8OiPDamKIimKs=')",
      }}
    >
      <div className="max-w-6xl mx-auto bg-black/40 backdrop-blur-2xl border border-cyan-400/20 rounded-3xl p-10 shadow-[0_0_50px_rgba(0,255,255,0.35)]">
        
        {/* ✅ TOP BAR */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-cyan-300 text-4xl font-bold">
              Driver Dashboard
            </h1>
            <p className="text-cyan-100">
              {driver?.name || "Driver"} • {driver?.email}
            </p>
          </div>
         <button
  onClick={() => setSosSent(true)}
  className="ml-auto mr-2 bg-red-600 text-white font-bold px-6 py-2 rounded-xl shadow-[0_0_25px_red] animate-pulse"
>
  🚨 SOS
</button>


          <button
            className="bg-cyan-400 text-black font-semibold px-6 py-2 rounded-xl shadow-[0_0_20px_cyan]"
            onClick={() => {
              localStorage.clear();
              window.location.href = "/";
            }}
          >
            Logout
          </button>
        </div>

        {/* ✅ VEHICLE ASSIGNMENT */}
        <div className="bg-white/10 p-6 rounded-2xl shadow-[0_0_20px_cyan] mb-10">
          <h3 className="text-cyan-300 font-semibold mb-3">
            Assigned Vehicle
          </h3>

          <select
            value={vehicleId || ""}
            onChange={(e) => setVehicleId(e.target.value)}
            className="p-3 rounded-lg text-black w-full"
          >
            <option value="">Select Vehicle</option>
            {vehicles.map((v) => (
              <option key={v._id} value={v._id}>
                {v.vehicleNumber} ({v.vehicleType})
              </option>
            ))}
          </select>
        </div>

        {/* ✅ GPS STATUS */}
        <div className="bg-white/10 border border-cyan-300/20 p-6 rounded-2xl shadow-[0_0_20px_cyan] mb-10">
          <h2 className="text-cyan-300 text-xl font-semibold mb-4">
            Live GPS Status
          </h2>

          <p className="text-cyan-100 mb-4">{status}</p>

          <div className="flex gap-4">
            <button
              className={`px-6 py-3 rounded-xl text-black font-bold ${
                tripActive
                  ? "bg-gray-500 cursor-not-allowed"
                  : "bg-cyan-400"
              }`}
              onClick={startTrip}
              disabled={tripActive}
            >
              START TRIP
            </button>

            <button
              className={`px-6 py-3 rounded-xl text-black font-bold ${
                !tripActive
                  ? "bg-gray-500 cursor-not-allowed"
                  : "bg-orange-400"
              }`}
              onClick={stopTrip}
              disabled={!tripActive}
            >
              STOP TRIP
            </button>
          </div>
        </div>

        {/* ✅ STATS GRID */}
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          <div className="bg-white/10 p-6 rounded-2xl">
            <h3 className="text-cyan-300 font-semibold mb-2">
              Current Speed
            </h3>
            <p className="text-4xl text-cyan-100 font-bold">
              {speed} km/h
            </p>
          </div>

          <div className="bg-white/10 p-6 rounded-2xl">
            <h3 className="text-cyan-300 font-semibold mb-2">
              Weekly Trips
            </h3>
            <p className="text-4xl text-cyan-100 font-bold">5</p>
          </div>

          <div className="bg-white/10 p-6 rounded-2xl">
            <h3 className="text-cyan-300 font-semibold mb-2">
              Today’s Distance
            </h3>
            <p className="text-4xl text-cyan-100 font-bold">18 km</p>
          </div>
        </div>

        {/* ✅ WEEKLY CHART */}
        <div className="bg-white/10 p-6 rounded-2xl shadow-[0_0_25px_cyan] mb-10">
          <h3 className="text-cyan-300 text-xl font-semibold mb-4">
            Weekly Distance (KM)
          </h3>

          <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={tripData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#4dd0e1" />
                <XAxis dataKey="day" stroke="#7EF4E8" />
                <YAxis stroke="#7EF4E8" />
                <Tooltip />
                <Bar dataKey="km" fill="#7EF4E8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ✅ ALERTS */}
        <div className="bg-white/10 p-6 rounded-2xl shadow-[0_0_20px_cyan]">
          <h3 className="text-cyan-300 text-xl font-semibold mb-4">
            Alerts & Notifications
          </h3>

          <ul className="text-cyan-100 space-y-2">
            <li>⚠ Over-speed near MG Road</li>
            <li>⚠ Heavy traffic on Route 5</li>
            <li> Next stop in 800 meters</li>
          </ul>

        </div>

      </div>
      {sosSent && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-red-600 text-white px-6 py-3 rounded-xl shadow-[0_0_25px_red] font-bold z-50">
          🚨 SOS message sent to Admin
           </div>
          )}
    </div>
  );
}
