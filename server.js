const express = require("express")
const dotenv = require("dotenv")
dotenv.config()
const db = require("./models")
const path = require('express')
const cors = require("cors")

const app = express()

const swaggerUi = require("swagger-ui-express")
const swaggerJsdoc = require("swagger-jsdoc")

app.use(express.json())
app.use(express.urlencoded({extend: true}))
app.use(cors())

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "TOY API",
            version: "1.0.0",
            description: "O'yinchoqlar uchun Api loyhasi" ,
        }
    },
    apis: ['./routes/*.js'],
}

const swaggerSpec = swaggerJsdoc(options)
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))

app.use("/api/toy", require("./routes/toy.routes"))

const PORT = process.env.PORT || 4500 
const start = async () => {
  try {
    await db.sequelize.sync({ force: false })

    app.listen(PORT, () => {
      console.log(`Server running: http://localhost:${PORT}`)
      console.log(`Server running: http://localhost:${PORT}/docs`)
    })
  } catch (error) {
    console.error(error)
  }
}
start()