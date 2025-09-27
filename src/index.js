import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css"; // wajib import biar global CSS jalan

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
