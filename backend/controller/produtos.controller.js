const Produtos = require('../models/Produtos')

const cadastrarLote = async (req, res) => {
    const valores = req.body
    console.log(valores)

    try {
        await Produtos.bulkCreate(valores)
        res.status(201).json({ message: "Dados dos produtos cadastrados com sucesso!" })
    } catch (err) {
        console.error(err)
        
        res.status(500).json({ message: "Não foi possível cadastrar os dados dos produtos" })
    }
}

module.exports = { cadastrarLote }