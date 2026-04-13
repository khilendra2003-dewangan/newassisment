import React, { useState } from "react";

const App = () => {
  const [details, setDetails] = useState({
    name: "",
    email: "",
    age: "",
  });

  const handleOnSubmit = (e) => {
    e.preventDefault();
    console.log(details);
  };

  const containerStyle = {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f6f8",
  };

  const formStyle = {
    background: "#fff",
    padding: "25px 30px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    width: "300px",
  };

  const inputStyle = {
    marginBottom: "15px",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    fontSize: "14px",
    outline: "none",
  };

  const buttonStyle = {
    padding: "10px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "15px",
  };

  return (
    <div style={containerStyle}>
      <form style={formStyle} onSubmit={handleOnSubmit}>
        <input
          style={inputStyle}
          type="text"
          name="name"
          value={details.name}
          placeholder="enter your name"
        />
        <input
          style={inputStyle}
          type="text"
          name="email"
          value={details.email}
          placeholder="enter your email"
        />
        <input
          style={inputStyle}
          type="number"
          name="age"
          value={details.age}
          placeholder="enter your age"
        />
        <button style={buttonStyle}>submit</button>
      </form>
    </div>
  );
};

export default App;
