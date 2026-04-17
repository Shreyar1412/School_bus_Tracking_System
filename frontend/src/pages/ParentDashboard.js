import React, { useEffect, useState, useCallback } from "react";
import socket from "../socket";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

export default function ParentDashboard() {
  const [busLocation, setBusLocation] = useState(null);
  const [eta, setEta] = useState("45 min");
  const [feedback, setFeedback] = useState("");
  const [status, setStatus] = useState("Be ready to pick your caption!");
  const [showMap, setShowMap] = useState(false);
  const [sosSent, setSosSent] = useState(false);


  // ✅ ADDED DRIVER & BUS DETAILS STATE (ONLY ADDITION)
  const [driverDetails] = useState({
    name: "Ramesh Kumar",
    phone: "9876543210",
    busNumber: "KA-05-MH-2211",
    license: "DL-0923-889977",
  });

  const navigate = useNavigate();

  const school = { lat: 12.9716, lng: 77.5946 };

  const tripProgress = [
  { name: "Trips Completed", value: 8 },
  { name: "Trips Pending", value: 2 },
];

  const COLORS = ["#00ffcc", "#1e293b"];

  const calculateETA = useCallback((lat1, lon1) => {
  const stopLat = 12.9611;
  const stopLng = 77.6387;

  const R = 6371;

  const dLat = (Number(stopLat - lat1) * Math.PI) / 180;
  const dLon = (Number(stopLng - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((stopLat * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  const speed = 25; // km/hr
  const time = (distance / speed) * 60;

  setEta(time.toFixed(1) + " mins");
}, []);


 useEffect(() => {
  const handler = (location) => {
    const lat = Number(location.lat || location.latitude);
    const lng = Number(location.lng || location.longitude);

    if (isNaN(lat) || isNaN(lng)) return;

    setBusLocation({ lat, lng });
    setStatus("Bus On The Way");
    calculateETA(lat, lng);
  };

  socket.on("receiveLocation", handler);
  return () => socket.off("receiveLocation", handler);
}, [calculateETA]);


  const submitFeedback = async () => {
    if (!feedback.trim()) return alert("Enter feedback!");
    await axios.post("http://localhost:5000/api/feedback", {
      message: feedback,
    });
    alert("✅ Feedback Sent");
    setFeedback("");
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center p-10 text-white"
      style={{ backgroundImage: "url('https://media.istockphoto.com/id/1305843139/vector/3d-abstract-digital-technology-background-futuristic-sci-fi-user-interface-concept-with.jpg?s=612x612&w=0&k=20&c=xWBZdiE5Tlx9Rrz01MOp7V7S9KsJnj8OiPDamKIimKs=')" }}
    >
      {/* 🔹 TOP BAR */}
      <div className="bg-[#051b2c]/90 backdrop-blur-2xl rounded-3xl shadow-[0_0_35px_cyan] p-5 flex justify-between items-center mb-10 border border-cyan-400">
        <div className="flex items-center gap-4">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            className="w-14 h-14 rounded-full border-2 border-cyan-300 shadow-[0_0_15px_cyan]"
            alt="child"
          />
          <div>
            <h2 className="text-xl font-bold text-cyan-300 drop-shadow-[0_0_10px_cyan]">
              Welcome, Parent 👋
            </h2>
            <p className="text-sm text-cyan-100">
              Rahul | Class 5 | Bus {driverDetails.busNumber}
            </p>
            <p className="text-xs text-green-300">
              Driver: {driverDetails.name} | 📞 {driverDetails.phone}
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => setShowMap(true)}
            className="bg-cyan-400 text-black font-bold px-6 py-2 rounded-xl shadow-[0_0_20px_cyan]"
          >
            Track Bus
          </button>
          <button
  onClick={() => setSosSent(true)}
  className="bg-red-600 text-white font-bold px-6 py-2 rounded-xl shadow-[0_0_25px_red] animate-pulse"
>
  🚨 SOS
</button>


          <button className="bg-green-400 text-black font-bold px-6 py-2 rounded-xl shadow-[0_0_20px_green]">
            Track Child
          </button>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white font-bold px-6 py-2 rounded-xl shadow-[0_0_20px_red]"
          >
            Logout
          </button>
        </div>
      </div>

      {/* 🔹 STATUS ROW */}
      <div className="grid md:grid-cols-4 gap-8 mb-10">
        <div className="bg-[#061e30]/90 p-6 rounded-2xl border border-cyan-300 shadow-[0_0_25px_cyan]">
          <h3 className="text-cyan-300 font-semibold mb-2">Status</h3>
          <p className="text-green-400 font-bold text-lg">{status}</p>
        </div>

        <div className="bg-[#061e30]/90 p-6 rounded-2xl border border-cyan-300 shadow-[0_0_25px_cyan]">
          <h3 className="text-cyan-300 font-semibold mb-2">
            Estimated Time of Arrival
          </h3>
          <p className="text-4xl text-cyan-300 font-bold">{eta}</p>
        </div>

        <div className="bg-[#061e30]/90 p-6 rounded-2xl border border-cyan-300 shadow-[0_0_25px_cyan]">
          <h3 className="text-cyan-300 font-semibold mb-2">Location Update</h3>
          {busLocation ? (
            <p className="text-white">
              Lat: {busLocation.lat} <br />
              Lng: {busLocation.lng}
            </p>
          ) : (
            <p className="text-gray-300">Kasturba Road</p>
          )}
        </div>

        {/* ✅ DRIVER & BUS INFO CARD ADDED */}
        <div className="bg-[#061e30]/90 p-6 rounded-2xl border border-cyan-300 shadow-[0_0_25px_cyan]">
          <h3 className="text-cyan-300 font-semibold mb-2">Driver & Bus Info</h3>
          <p className="text-white font-semibold">👨‍✈️ {driverDetails.name}</p>
          <p className="text-cyan-200 text-sm">📞 {driverDetails.phone}</p>
          <p className="text-green-300 font-bold mt-2">
            🚌 Bus: {driverDetails.busNumber}
          </p>
          <p className="text-gray-400 text-xs mt-1">
            License: {driverDetails.license}
          </p>
        </div>
      </div>

      {/* 🔹 MAP + PIE GRID */}
      <div className="grid md:grid-cols-3 gap-10 mb-10">
        {showMap && (
          <div className="md:col-span-2 bg-[#061e30]/90 p-6 rounded-2xl border border-cyan-300 shadow-[0_0_35px_cyan]">
            <h3 className="text-cyan-300 font-semibold mb-3">Live Bus Tracking</h3>
            <iframe
              title="map"
              width="100%"
              height="340"
              className="rounded-xl"
              src={`https://www.google.com/maps?q=${
                busLocation?.lat || school.lat
              },${busLocation?.lng || school.lng}&output=embed`}
            ></iframe>
          </div>
        )}

        <div className="bg-[#061e30]/90 p-6 rounded-2xl border border-cyan-300 shadow-[0_0_35px_cyan]">
  <h3 className="text-cyan-300 font-semibold mb-4 text-center text-lg">
    Trips Completed Today
  </h3>

  <div style={{ width: "100%", height: 280, position: "relative" }}>
    <ResponsiveContainer>
      <PieChart>
        <Pie
          data={tripProgress}
          dataKey="value"
          outerRadius={95}
          innerRadius={60}
          paddingAngle={5}
        >
          {tripProgress.map((_, i) => (
            <Cell key={i} fill={COLORS[i]} />
          ))}
        </Pie>

        <Tooltip />
      </PieChart>
    </ResponsiveContainer>

    {/* ✅ CENTER TEXT */}
    <div className="absolute inset-0 flex flex-col justify-center items-center">
      <p className="text-4xl font-bold text-cyan-300">80%</p>
      <p className="text-sm text-gray-300">Completed</p>
    </div>
  </div>

  {/* ✅ LEGEND */}
  <div className="flex justify-between mt-4 text-sm">
    <p className="text-green-300">✔ Completed: 8 Trips</p>
    <p className="text-gray-400">⏳ Pending: 2 Trips</p>
  </div>
</div>

      </div>

      {/* 🔹 FEEDBACK */}
      <div className="bg-[#061e30]/90 p-6 rounded-2xl border border-cyan-300 shadow-[0_0_35px_cyan]">
        <h3 className="text-cyan-300 font-semibold mb-3">Send Feedback</h3>
        <textarea
          className="w-full bg-black text-white p-4 rounded-xl border border-cyan-400 mb-4"
          rows="4"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Type your valuable feedback..."
        />
        <button
          onClick={submitFeedback}
          className="bg-cyan-400 text-black font-bold px-8 py-3 rounded-xl shadow-[0_0_20px_cyan]"
        >
          Submit Feedback
        </button>
      </div>
      {sosSent && (
  <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-red-600 text-white px-6 py-3 rounded-xl shadow-[0_0_25px_red] font-bold z-50">
    🚨 SOS message sent to Admin
  </div>
)}

    </div>
  );
}
