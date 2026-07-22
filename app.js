import mongoose from 'mongoose';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

const app = express();

//endpoints
app.get("/inventario", (req, res) => res.send("Inventario de la papeleria"))
app.get("/ventas", (req, res) => res.send("Ventas de la papeleria"))
app.get("/proveedores", (req, res) => res.send("Proveedores de la papeleria"))
app.get("/producto", (req, res) => res.send("Aquí se editarán los productos de la papeleria"))


app.use(cors());
app.listen(4000, () => { console.log('Servidor se escucha en el puerto 4000') })