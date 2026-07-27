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

app.get("/Mostrar", (req, res) => {
  res.send("Aquí se mostrarán todos los pedidos de la lavandería");
});

app.get("/Obtener_Datos_ID/:id", (req, res) => {
  const { id } = req.params;
  res.send(`Aquí se buscarán los datos del pedido de lavandería con ID: ${id}`);
});

app.get("/Crear", (req, res) => {
  res.send("Aquí se creará una nueva orden de servicio de lavandería");
});

app.get("/Actualizar", (req, res) => {
  res.send("Aquí se actualizará la información del pedido de lavandería");
});

app.get("/Eliminar", (req, res) => {
  res.send("Aquí se eliminará un registro de la lavandería");
});

app.listen(4000, () => {
  console.log("Escuchando al servidor correctamente");
});
