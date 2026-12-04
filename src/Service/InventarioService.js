import { Router } from "express";

const inventarioRouter = Router();

const tiposValidos = ["ARMA", "ARMADURA", "CONSUMIBLE"]

let inventario = [
    {id: 1, nombre: "Pocion de vida", tipo: "CONSUMIBLE", cantidad: 5, valor: 50},
    {id: 2, nombre: "Espada de hierro", tipo: "ARMA", cantidad: 1, valor: 250},
    {id: 3, nombre: "Escudo de madera", tipo: "ARMADURA", cantidad: 1, valor: 100}
]

let siguienteId = 4

inventarioRouter.get("/", (req, res) =>{
    res.status(200).json(inventario)
})

inventarioRouter.post("/", (req, res) =>{
    const {nombre, tipo, cantidad, valor} = req.body || {}

    if(typeof nombre !== "string" || nombre.trim() === ""){
        res.status(400).json({error: "El nombre es requerido y debe ser texto"})
        return
    }

    if(!tiposValidos.includes(tipo)){
        res.status(400).json({error: "El tipo debe ser ARMA, ARMADURA o CONSUMIBLE"})
        return
    }

    if(!Number.isInteger(cantidad) || cantidad <= 0){
        res.status(400).json({error: "La cantidad debe ser un numero entero mayor a cero"})
        return
    }

    if(typeof valor !== "number" || valor < 0){
        res.status(400).json({error: "El valor debe ser un numero y no puede ser negativo"})
        return
    }

    const nuevoObjeto = {
        id: siguienteId,
        nombre: nombre.trim(),
        tipo: tipo,
        cantidad: cantidad,
        valor: valor
    }
    siguienteId++

    inventario.push(nuevoObjeto)
    res.status(201).json(nuevoObjeto)
})

inventarioRouter.patch("/:id/usar", (req, res) =>{
    const id = req.params.id

    if(!/^\d+$/.test(id)){
        res.status(400).json({error: "El id debe ser un numero"})
        return
    }

    const objeto = inventario.find(objeto => objeto.id === parseInt(id))
    if(!objeto){
        res.status(404).json({error: "Objeto no encontrado"})
        return
    }

    if(objeto.cantidad === 0){
        res.status(400).json({error: "No quedan unidades de este objeto"})
        return
    }

    objeto.cantidad--

    if(objeto.cantidad === 0){
        inventario = inventario.filter(item => item.id !== objeto.id)
        res.status(200).json({mensaje: "Se uso la ultima unidad, el objeto fue eliminado", objeto: objeto})
        return
    }

    res.status(200).json(objeto)
})

export default inventarioRouter;
