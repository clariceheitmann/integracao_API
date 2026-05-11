const { DataTypes } = require('sequelize')

const db = require('../db/conn')

const Produtos = db.define('produtos',{
    codProduto: {
        type: DataTypes.INTEGER,
        primaryKey: true,
    },
    titulo: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    preco: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    desconto: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    estoque: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    quantidade: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
},{
    timestamps: false
})

module.exports = Produtos