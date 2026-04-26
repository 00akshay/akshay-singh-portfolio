// portfolio-app/src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import AppRouter from "./AppRouter";  // Change this from App to AppRouter
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppRouter />  {/* Change this from App to AppRouter */}
  </React.StrictMode>,
);