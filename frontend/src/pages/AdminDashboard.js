import React, { useEffect, useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
export default function AdminDashboard() {
  const navigate = useNavigate();           // ✅ ADD (≈ line 22)

  const [activeTab, setActiveTab] = useState("students");
  const [students, setStudents] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);

  const [studentForm, setStudentForm] = useState({
    name: "",
    class: "",
    rollNo: "",
    parentName: "",
    parentEmail: "",
  });

  const [driverForm, setDriverForm] = useState({
    name: "",
    email: "",
    vehicleId: "",
  });

  const [vehicleForm, setVehicleForm] = useState({
    registrationNo: "",
    model: "",
    capacity: "",
    driverId: "",
  });

  const [feedbackForm, setFeedbackForm] = useState({
    parentEmail: "",
    rating: "",
    message: "",
  });

  const [editStudentId, setEditStudentId] = useState(null);
  const [editDriverId, setEditDriverId] = useState(null);
  const [editVehicleId, setEditVehicleId] = useState(null);
    const logout = () => {
    localStorage.removeItem("token");   // ✅ line ~75
    localStorage.removeItem("role");    // ✅ line ~76
    navigate("/");                      // ✅ line ~77  (or "/login")
  };


  // ================= LOAD =================
  useEffect(() => {
    const loadAll = async () => {
      try {
        const s = await api.get("/students");
        const d = await api.get("/drivers");
        const v = await api.get("/vehicles");
        const f = await api.get("/feedback");

        setStudents(s.data || []);
        setDrivers(d.data || []);
        setVehicles(v.data || []);
        setFeedback(
          f.data?.length
            ? f.data
            : [
                {
                  _id: "1",
                  parentEmail: "anitha@gmail.com",
                  rating: 5,
                  message: "Excellent safety and punctuality.",
                },
              ]
        );
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };

    loadAll();
  }, []);

  // ================= SAVE =================
  const saveStudent = async () => {
    if (!studentForm.name) return alert("Enter student name");

    editStudentId
      ? await api.put(`/students/${editStudentId}`, studentForm)
      : await api.post("/students", studentForm);

    const s = await api.get("/students");
    setStudents(s.data);
    setStudentForm({
      name: "",
      class: "",
      rollNo: "",
      parentName: "",
      parentEmail: "",
    });
    setEditStudentId(null);
  };

  const saveDriver = async () => {
    if (!driverForm.name) return;

    editDriverId
      ? await api.put(`/drivers/${editDriverId}`, driverForm)
      : await api.post("/drivers", driverForm);

    const d = await api.get("/drivers");
    setDrivers(d.data);
    setDriverForm({ name: "", email: "", vehicleId: "" });
    setEditDriverId(null);
  };

  const saveVehicle = async () => {
    if (!vehicleForm.registrationNo)
      return alert("Enter registration number");

    const payload = {
      registrationNo: vehicleForm.registrationNo,
      model: vehicleForm.model,
      capacity: Number(vehicleForm.capacity),
      driverId: vehicleForm.driverId || null,
    };

    editVehicleId
      ? await api.put(`/vehicles/${editVehicleId}`, payload)
      : await api.post("/vehicles", payload);

    const v = await api.get("/vehicles");
    setVehicles(v.data);

    setVehicleForm({
      registrationNo: "",
      model: "",
      capacity: "",
      driverId: "",
    });
    setEditVehicleId(null);
  };

  const saveFeedback = () => {
    if (!feedbackForm.parentEmail || !feedbackForm.message) return;

    setFeedback([
      ...feedback,
      {
        _id: Date.now(),
        parentEmail: feedbackForm.parentEmail,
        rating: feedbackForm.rating || 5,
        message: feedbackForm.message,
      },
    ]);

    setFeedbackForm({ parentEmail: "", rating: "", message: "" });
  };

  // ================= DELETE =================
  const deleteStudent = async (id) => {
    await api.delete(`/students/${id}`);
    setStudents(students.filter((s) => s._id !== id));
  };

  const deleteDriver = async (id) => {
    await api.delete(`/drivers/${id}`);
    setDrivers(drivers.filter((d) => d._id !== id));
  };

  const deleteVehicle = async (id) => {
    await api.delete(`/vehicles/${id}`);
    setVehicles(vehicles.filter((v) => v._id !== id));
  };

  // ================= PERFORMANCE =================
  const performanceData =
    drivers.length > 0
      ? drivers.map((d) => ({
          name: d.name,
          trips: Math.floor(Math.random() * 25) + 10,
        }))
      : [
          { name: "Ramesh", trips: 22 },
          { name: "Suresh", trips: 18 },
          { name: "Kiran", trips: 26 },
        ];

  if (loading)
    return (
      <div className="text-cyan-300 text-4xl text-center p-20">
        Loading Admin Dashboard...
      </div>
    );

  return (
    <div
      className="min-h-screen bg-cover bg-center p-10"
      style={{ backgroundImage: "url('https://media.istockphoto.com/id/1305843139/vector/3d-abstract-digital-technology-background-futuristic-sci-fi-user-interface-concept-with.jpg?s=612x612&w=0&k=20&c=xWBZdiE5Tlx9Rrz01MOp7V7S9KsJnj8OiPDamKIimKs=')" }}
    >
      <div className="flex justify-end mb-6">
    <button
      onClick={logout}
      className="bg-red-500 text-white px-6 py-2 rounded-xl font-bold hover:bg-red-600 transition"
    >
      Logout
    </button>
  </div>
      <div className="max-w-7xl mx-auto bg-white/40 backdrop-blur-2xl rounded-3xl p-10 border border-cyan-300">

        {/* NAVIGATION */}
        <div className="flex flex-wrap gap-4 justify-center mb-10">
          {["students", "drivers", "vehicles", "feedback", "performance"].map(
            (t) => (
              <button
                key={t}
                onClick={() => setActiveTab(t)}
                className={`px-6 py-2 rounded-xl font-semibold ${
                  activeTab === t
                    ? "bg-cyan-400 text-white"
                    : "bg-white text-cyan-300 border border-cyan-300"
                }`}
              >
                {t.toUpperCase()}
              </button>
            )
          )}
        </div>

        {/* ================= STUDENTS ================= */}
        {activeTab === "students" && (
          <>
            <div className="grid md:grid-cols-6 gap-4 mb-8">
              {["name", "class", "rollNo", "parentName", "parentEmail"].map(
                (f) => (
                  <input
                    key={f}
                    placeholder={f}
                    value={studentForm[f]}
                    onChange={(e) =>
                      setStudentForm({
                        ...studentForm,
                        [f]: e.target.value,
                      })
                    }
                    className="p-3 rounded-lg"
                  />
                )
              )}
              <button onClick={saveStudent} className="bg-cyan-400 rounded-lg">
                {editStudentId ? "Update" : "Add"}
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {students.map((s) => (
                <div
                  key={s._id}
                  className="bg-white/10 p-6 rounded-xl border border-cyan-300"
                >
                  <h3 className="text-cyan-200 font-bold">{s.name}</h3>
                  <p>Class: {s.class}</p>
                  <p>Roll: {s.rollNo}</p>
                  <button
                    onClick={() => deleteStudent(s._id)}
                    className="mt-3 bg-red-500 px-4 py-1 text-white rounded"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ================= DRIVERS ================= */}
        {activeTab === "drivers" && (
          <>
            <div className="grid md:grid-cols-4 gap-4 mb-8">
              {["name", "email", "vehicleId"].map((f) => (
                <input
                  key={f}
                  placeholder={f}
                  value={driverForm[f]}
                  onChange={(e) =>
                    setDriverForm({ ...driverForm, [f]: e.target.value })
                  }
                  className="p-3 rounded-lg"
                />
              ))}
              <button onClick={saveDriver} className="bg-cyan-400 rounded-lg">
                {editDriverId ? "Update" : "Add"}
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {drivers.map((d) => (
                <div
                  key={d._id}
                  className="bg-white/10 p-6 rounded-xl border border-cyan-300"
                >
                  <h3 className="text-cyan-200 font-bold">{d.name}</h3>
                  <p>{d.email}</p>
                  <button
                    onClick={() => deleteDriver(d._id)}
                    className="mt-3 bg-red-500 px-4 py-1 text-white rounded"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ================= VEHICLES ================= */}
        {activeTab === "vehicles" && (
          <>
            <div className="grid md:grid-cols-5 gap-4 mb-8">
              {["registrationNo", "model", "capacity"].map((f) => (
                <input
                  key={f}
                  placeholder={f}
                  value={vehicleForm[f]}
                  onChange={(e) =>
                    setVehicleForm({
                      ...vehicleForm,
                      [f]: e.target.value,
                    })
                  }
                  className="p-3 rounded-lg"
                />
              ))}

              <button onClick={saveVehicle} className="bg-cyan-400 rounded-lg">
                {editVehicleId ? "Update" : "Add"}
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {vehicles.map((v) => (
                <div
                  key={v._id}
                  className="bg-white/10 p-6 rounded-xl border border-cyan-300"
                >
                  <h3 className="text-cyan-200 font-bold">
                    {v.registrationNo}
                  </h3>
                  <p>Model: {v.model}</p>
                  <p>Capacity: {v.capacity}</p>
                  <button
                    onClick={() => deleteVehicle(v._id)}
                    className="mt-3 bg-red-500 px-4 py-1 text-white rounded"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ================= FEEDBACK ================= */}
        {activeTab === "feedback" && (
          <>
            <div className="grid md:grid-cols-4 gap-4 mb-8">
              {["parentEmail", "rating", "message"].map((f) => (
                <input
                  key={f}
                  placeholder={f}
                  value={feedbackForm[f]}
                  onChange={(e) =>
                    setFeedbackForm({
                      ...feedbackForm,
                      [f]: e.target.value,
                    })
                  }
                  className="p-3 rounded-lg"
                />
              ))}
              <button onClick={saveFeedback} className="bg-cyan-400 rounded-lg">
                Add
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {feedback.map((f) => (
                <div
                  key={f._id}
                  className="bg-white/10 p-5 rounded-xl border border-cyan-300"
                >
                  <p className="text-cyan-200 font-semibold">
                    {f.parentEmail}
                  </p>
                  <p>⭐ {f.rating}/5</p>
                  <p>{f.message}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ================= PERFORMANCE ================= */}
        {activeTab === "performance" && (
          <>
            <h2 className="text-cyan-300 text-2xl mb-8 font-bold text-center">
              Driver Performance Overview
            </h2>

            <div className="bg-white/10 p-8 rounded-2xl border border-cyan-400 shadow-lg">
              <div style={{ width: "100%", height: 380 }}>
                <ResponsiveContainer>
                  <BarChart data={performanceData} barSize={50}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar
                      dataKey="trips"
                      radius={[12, 12, 0, 0]}
                      fill="#22ffff"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
