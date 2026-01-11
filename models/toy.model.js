const {UUID, UUIDV4} = require("uuid")
module.exports = (sequelize, Sequelize) => {
    return sequelize.define("Toy", {
        id: {
            type: Sequelize.UUID,
            defaultValue: Sequelize.UUIDV4,
            primaryKey: true
        },
        name: {
            type: Sequelize.STRING,
            allowNull: false
        },
        imgUrl: {
            type: Sequelize.STRING,
            defaultValue: "../mine.png",
            allowNull: true
        },
        price: {
            type: Sequelize.INTEGER,
            allowNull: false
        },
        about: {
            type: Sequelize.STRING,
            allowNull: false
        }
    }, {
        tableName: "Toy"
    })

}