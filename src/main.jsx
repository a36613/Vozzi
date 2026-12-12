// Ponto de partida: o index.html carrega este ficheiro, que desenha a <App />
// dentro de <div id="root">.
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles/index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
