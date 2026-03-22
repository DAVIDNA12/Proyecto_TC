const express = require("express");
const bodyParser = require("body-parser");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
app.use(bodyParser.json());
app.use(express.static("public"));

const url = "mongodb://mongo:27017";
const client = new MongoClient(url);
let db;

client.connect().then(() => {
    db = client.db("panaderia");
    console.log("Conectado a MongoDB");
});

app.get("/pan", async (req, res) => {
    const productos = await db.collection("productos").find().toArray();
    res.json(productos);
});

app.post("/pan", async (req, res) => {
    const pan = req.body;
    const result = await db.collection("productos").insertOne(pan);
    res.json(result);
});

app.put("/pan/:id", async (req, res) => {
    const id = req.params.id;
    const datos = req.body;

    await db.collection("productos").updateOne(
        {_id: new ObjectId(id)},
        {$set: datos}
    );

    res.send("Producto actualizado");
});

app.delete("/pan/:id", async (req, res) => {
    const id = req.params.id;

    await db.collection("productos").deleteOne(
        {_id: new ObjectId(id)}
    );

    res.send("Producto eliminado");
});

app.listen(3000, () => {
    console.log("Servidor en puerto 3000");
});

app.post("/pan", async (req, res) => {
    const { nombre, precio } = req.body;

    if(!nombre || !precio){
        return res.status(400).send("Datos incompletos");
    }

    const result = await db.collection("productos").insertOne({
        nombre,
        precio: parseFloat(precio)
    });

    res.json(result);
});