import React, { useState } from "react";
import SchemaDropdown from "./SchemaDropdown.js";
import "./SegmentPopup.css";

const schemaOptions = [
  { label: "First Name", value: "first_name", type: "user" },
  { label: "Last Name", value: "last_name", type: "user" },
  { label: "Gender", value: "gender", type: "user" },
  { label: "Age", value: "age", type: "user" },
  { label: "Account Name", value: "account_name", type: "group" },
  { label: "City", value: "city", type: "group" },
  { label: "State", value: "state", type: "group" },
];

export default function SegmentPopup({ onClose }) {
  const [segmentName, setSegmentName] = useState("");
  const [selectedSchemas, setSelectedSchemas] = useState([]);
  const [dropdownValue, setDropdownValue] = useState("");

  const handleAddSchema = () => {
    if (!dropdownValue) return;
    setSelectedSchemas([...selectedSchemas, dropdownValue]);
    setDropdownValue("");
  };

  const handleSchemaChange = (index, newValue) => {
    const updated = [...selectedSchemas];
    updated[index] = newValue;
    setSelectedSchemas(updated);
  };

  const handleRemoveSchema = (index) => {
    setSelectedSchemas(selectedSchemas.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    const data = {
      segment_name: segmentName,
      schema: selectedSchemas.map((value) => {
        const label = schemaOptions.find((s) => s.value === value)?.label;
        return { [value]: label };
      }),
    };

    try {
      const res = await fetch("http://localhost:5000/api/send-segment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Network response was not ok");
      alert("✅ Segment saved successfully!");
      onClose();
    } catch (err) {
      console.error("Error sending data:", err);
      alert(
        "❌ Failed to send data. Please check your internet or webhook URL."
      );
    }
  };

  const remainingOptions = schemaOptions.filter(
    (opt) => !selectedSchemas.includes(opt.value)
  );

  return (
    <div className="popup-overlay">
      <div className="popup-card">
        <div className="popup-header-bar">
          <span className="back-arrow" onClick={onClose}>
            &#x3C;
          </span>
          <h3 className="popup-header">Saving Segment</h3>
        </div>
        <div className="popup-content">
          <label className="segment-label">Enter the Name of the Segment</label>
          <input
            type="text"
            placeholder="Name of the segment"
            className="segment-input"
            value={segmentName}
            onChange={(e) => setSegmentName(e.target.value)}
          />

          <p className="segment-info">
            To save your segment, you need to add the schemas to build the query
          </p>

          <div className="legend">
            <span className="dot user"></span> User Traits &nbsp;
            <span className="dot group"></span> Group Traits
          </div>

          <div className="schema-box">
            {selectedSchemas.map((schema, index) => {
              const type = schemaOptions.find((s) => s.value === schema)?.type;
              return (
                <div key={index} className="schema-row">
                  <span className={`dot ${type}`}></span>
                  <SchemaDropdown
                    value={schema}
                    options={schemaOptions.filter(
                      (opt) =>
                        opt.value === schema ||
                        !selectedSchemas.includes(opt.value)
                    )}
                    onChange={(val) => handleSchemaChange(index, val)}
                  />
                  <button
                    className="remove-btn"
                    onClick={() => handleRemoveSchema(index)}
                  >
                    −
                  </button>
                </div>
              );
            })}
          </div>

          <div className="add-schema-section">
            <span className="dot gray"></span>
            <select
              value={dropdownValue}
              onChange={(e) => setDropdownValue(e.target.value)}
              className="schema-select"
            >
              <option value="">Add schema to segment</option>
              {remainingOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <p className="add-link" onClick={handleAddSchema}>
            + Add new schema
          </p>

          <div className="action-btns">
            <button className="save-btn" onClick={handleSave}>
              Save the Segment
            </button>
            <button className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
