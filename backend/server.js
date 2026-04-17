require("dotenv").config();
const express = require("express");
const cors = require("cors");
const http = require("http");                 // ✅ ADD
const { Server } = require("socket.io");      // ✅ ADD
const db = require("./config/database");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ✅ CREATE HTTP SERVER (IMPORTANT FOR SOCKET.IO)
const server = http.createServer(app);

// ✅ INIT SOCKET.IO
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// ✅ MONGODB CONNECTION
db.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected!"))
  .catch(err => console.error("MongoDB connection error:", err.message));

// ✅ SOCKET CONNECTION LOGIC (LIVE TRACKING)
let liveLocation = null;

io.on("connection", (socket) => {
  console.log("User connected via socket:", socket.id);

  socket.on("sendLocation", (data) => {
    liveLocation = data;
    io.emit("receiveLocation", data); // send to all parents & admins
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// ✅ ROUTES (UNCHANGED)
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/location", require("./routes/locationRoutes"));
app.use("/api/drivers", require("./routes/driverRoutes"));
app.use("/api/students", require("./routes/studentRoutes"));
app.use("/api/vehicles", require("./routes/vehicleRoutes"));
app.use("/api/routes", require("./routes/routeRoutes"));
app.use("/api/trips", require("./routes/tripRoutes"));
app.use("/api/feedback", require("./routes/feedbackRoutes"));

// ✅ OPTIONAL: API TO GET LIVE LOCATION (FOR ETA REST)
app.get("/api/live-location", (req, res) => {
  res.json(liveLocation);
});

// Default route
app.get("/", (req, res) => {
  res.send("Bus Tracking Backend Running with WebSocket ✅");
});

// ✅ IMPORTANT: START SERVER USING `server` NOT `app`
server.listen(PORT, () => {
  console.log(`Server running with WebSocket on port ${PORT}`);
});
