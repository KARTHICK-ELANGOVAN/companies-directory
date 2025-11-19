import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import CssBaseline from "@mui/material/CssBaseline";
import { CompaniesProvider } from "./context/CompaniesContext";
import "./styles.css";


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <CssBaseline />
    <CompaniesProvider>
      <App />
    </CompaniesProvider>
  </React.StrictMode>
);
