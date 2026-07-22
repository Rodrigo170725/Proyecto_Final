import mongoose from "mongoose";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";

const app = express();

app.get("/peliculas", (req, res) => {
  res.send("Estas son las peliculas disponibles");
})

app.get("/dulceria", (req, res) => {
  res.send("Aqui se mostraran los productos de dulceria");
})

app.get("/cliente", (req, res) => {
  res.send("Aqui se mostraran los clientes");
})

app.get("/ordenes", (req, res) => {
  res.send("Aqui se mostraran las ordenes de los clientes disponibles");
})

app.get("/login", (req, res) => {
  res.send("Aqui te pedira tus credenciales para iniciar sesion");
})

app.listen(4000, () => {
  console.log("Escuchando al servidor correctamente");
});
