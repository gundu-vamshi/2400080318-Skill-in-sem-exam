import React from "react";

function UserCard({ name, age, bio }) {
  const cardStyle = {
    border: "2px solid #ddd",
    borderRadius: "12px",
    padding: "16px",
    width: "250px",
    textAlign: "center",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    backgroundColor: "#f9f9f9",
    margin: "10px auto",
  };

  const nameStyle = {
    color: "#2c3e50",
    fontSize: "20px",
    fontWeight: "bold",
  };

  const ageStyle = {
    color: "#555",
    fontSize: "16px",
  };

  const bioStyle = {
    color: "#777",
    fontStyle: "italic",
  };

  return (
    <div style={cardStyle}>
      <h2 style={nameStyle}>{name}</h2>
      <p style={ageStyle}>Age: {age}</p>
      <p style={bioStyle}>{bio}</p>
    </div>
  );
}

export default UserCard;
