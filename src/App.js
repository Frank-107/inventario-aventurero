import express from "express";
import cors from "cors";
import inventarioRouter from "./Service/InventarioService.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Inventario del aventurero - Francisco Emmanuel Fuentes Perez")
});

app.use("/inventario", inventarioRouter);

export default app;
