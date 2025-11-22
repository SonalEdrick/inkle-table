import React, { useState, useEffect } from "react";

export default function EditModal({ row, countries, onClose, onSave, saving }) {
  const [name, setName] = useState(row.name);
  const [country, setCountry] = useState(row.country);

  useEffect(() => {
    setName(row.name);
    setCountry(row.country);
  }, [row]);

  function handleSubmit(e) {
    e.preventDefault();

    const changes = {};

    if (name !== row.name) changes.name = name;
    if (country !== row.country) changes.country = country;

    if (Object.keys(changes).length === 0) {
      onClose();
      return;
    }

    onSave(changes);
  }

  return (
    <div style={overlay}>
      <div style={modalStyle}>
        <h2 style={title}>Edit Row</h2>

        <form onSubmit={handleSubmit}>
          <label style={label}>Name</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            style={inputStyle}
          />

          <label style={label}>Country</label>
          <select
            value={country}
            onChange={e => setCountry(e.target.value)}
            style={inputStyle}
          >
            <option value="">Select Country</option>
            {countries.map(c => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>

          <div style={buttonRow}>
            <button
              type="button"
              style={cancelBtn}
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </button>
            <button type="submit" style={saveBtn} disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}


const overlay = {
  position: "fixed",
  inset: 0,
  backdropFilter: "blur(4px)",
  background: "rgba(0,0,0,0.35)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};

const modalStyle = {
  width: "440px",
  background: "#ffffff",
  padding: "32px",
  borderRadius: "20px",
  boxShadow: "0 20px 48px rgba(0,0,0,0.12)",
};

const title = {
  marginBottom: "24px",
  fontSize: "22px",
  fontWeight: 600,
};

const label = {
  display: "block",
  marginBottom: "6px",
  fontSize: "14px",
  fontWeight: 500,
  color: "#333",
};

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  marginBottom: "18px",
  border: "1px solid #dcdcdc",
  borderRadius: "10px",
  fontSize: "15px",
  outline: "none",
};

const buttonRow = {
  marginTop: "20px",
  display: "flex",
  justifyContent: "flex-end",
  gap: "10px",
};

const cancelBtn = {
  padding: "10px 20px",
  background: "#f1f1f1",
  color: "#333",
  borderRadius: "10px",
  border: "none",
  cursor: "pointer",
  fontSize: "15px",
};

const saveBtn = {
  padding: "10px 20px",
  background: "#4b63f6",
  color: "#fff",
  borderRadius: "10px",
  border: "none",
  cursor: "pointer",
  fontSize: "15px",
  fontWeight: 500,
};
