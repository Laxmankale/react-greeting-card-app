import React from "react";

function Greeting() {
  const name = "Lucky🫡";
  const today = new Date().toLocaleDateString();

  return (
    <div>
      <h1>Hello, {name}!</h1>
      <p>Today is: {today}</p>
      <p>Welcome to React learning series 🎯</p>
    </div>
  );
}

export default Greeting;
