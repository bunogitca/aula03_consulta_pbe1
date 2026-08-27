
const express = require('express')
const consulta = require('../dados.json')

const calcularIMC = () => {
        consulta.forEach(p=>{
            p.imc = p.peso / p.altura
        })
    }
const listarconsulta = (req, res) => {
     calcularIMC()
    res.send(consulta)
    }

const novaConsulta = (req, res) => {
    if(req.body){
        consulta.push(req.body)
        res.send("Consulta recebida, em processamento")
    }else{
        res.send("Erro ao receber consulta")
    }
}
const path = require('path');

const porta = 3000
const app = express()
app.use(express.urlencoded({extended:true}))

app.post("/", novaConsulta)
app.get("/", listarconsulta)

app.listen(porta, () => {
    console.log(`Servidor http://127.0.0.1:${porta}`)
    console.log(`Cliente http://127.0.0.1:5500/cliente/`)
})