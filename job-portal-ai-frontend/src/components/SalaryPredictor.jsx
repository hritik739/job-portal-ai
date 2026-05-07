import React, { useState } from "react";
import { predictSalary } from "@/api/aiApi";

const SalaryPredictor = () => {
  const [form, setForm] = useState({
    role: "",
    experience: "",
    location: "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handlePredict = async () => {
    try {
      setLoading(true);
      const res = await predictSalary(form);
      setResult(res.data.salary);
    } catch (error) {
      alert("Failed to predict salary");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        background: "white",
        borderRadius: "24px",
        padding: "40px",
        boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
        border: "1px solid #eee",
      }}
    >
      <h2 style={{ fontSize: "32px", fontWeight: "900", marginBottom: "20px" }}>
        Smart Salary Predictor
      </h2>

      <div style={{ display: "grid", gap: "16px" }}>
        <input
          name="role"
          placeholder="Role (e.g. MERN Developer)"
          value={form.role}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          name="experience"
          placeholder="Experience (e.g. 2 years)"
          value={form.experience}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          name="location"
          placeholder="Location (e.g. Bangalore)"
          value={form.location}
          onChange={handleChange}
          style={inputStyle}
        />
      </div>

      <button
        onClick={handlePredict}
        style={{
          marginTop: "20px",
          background: "#20c997",
          color: "white",
          padding: "14px 24px",
          borderRadius: "12px",
          fontWeight: "800",
          fontSize: "16px",
          border: "none",
          cursor: "pointer",
        }}
      >
        {loading ? "Predicting..." : "Predict Salary"}
      </button>

      {result && (
        <div
          style={{
            marginTop: "30px",
            background: "#f0fdf4",
            padding: "20px",
            borderRadius: "16px",
            border: "1px solid #bbf7d0",
          }}
        >
          <h3 style={{ fontSize: "22px", fontWeight: "800" }}>
            💰 Salary Insight
          </h3>

          <p>Min: ₹{result.minSalary}</p>
          <p>Avg: ₹{result.averageSalary}</p>
          <p>Max: ₹{result.maxSalary}</p>

          <p style={{ marginTop: "10px", color: "#555" }}>
            {result.reason}
          </p>
        </div>
      )}
    </div>
  );
};

const inputStyle = {
  padding: "14px",
  borderRadius: "10px",
  border: "1px solid #ddd",
  fontSize: "15px",
};

export default SalaryPredictor;