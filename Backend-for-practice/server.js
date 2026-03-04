
const express = require("express");
const app = express();

const products = require("./data/products");

app.use(express.json());

const cors = require('cors');
app.use(cors({
    origin: "http://127.0.0.1:5500"
}));

app.get('/', (req, res) => {
    res.send({message : 'Hello Express'});
})

app.get('/products', (req, res) => {
    res.json(products);
})

app.get('/products/:id', (req, res) => {

    const id = Number(req.params.id);
    const reqProduct = products.find((p) => p.id === id);

    if (!reqProduct) {
        res.status(404).json({ message: "No product match" });
    }
    res.json(reqProduct);

})

app.post('/details', (req, res)=>{
    const {id, name} = req.body;
    console.log(id , name);
    res.json({message: 'thanks for details'});
})

app.listen(8080, () => {

    console.log("server is running");

})