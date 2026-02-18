import "./normalise.css";
import styles from "./title.module.css";

console.log("Entorno:", import.meta.env.VITE_APP_ENV);


const title = document.createElement("h1");
title.textContent = "Laboratorio bundling"; 
title.className = styles.title;
document.body.appendChild(title);
