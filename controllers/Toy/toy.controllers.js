const db = require("../../models")
const { ServerError } = require("../../service/validation")
const Toy = db.Toy


// Routes: /api/toy/add
// Methods: GET
// Access: private
const addToy = async (req, res) => {
    try {
        const { name, imgUrl, price, about } = req.body

        if (!name || !price || !about) {
            return res.status(400).json({
                message: "Hamma zonlarni to'ldiring",
            })
        }
        const AddToy = await Toy.create({
            name, imgUrl, price, about
        })
        res.status(200).json({
            message: "O'yinchoq muvoffaqiyatli qo'shildi",
            AddToy
        })
    } catch (error) {
        ServerError(res, error)
    }
}


// Routes: /api/toy/
// Methods: GET
// Access: public
const getAlltoys = async (req, res) => {
    try {
        const GetAlltoys = await Toy.findAll()

        if (!GetAlltoys) {
            return res.status(400).json({
                message: "O'yinchoqlar Olinmadi"
            })
        }
        res.status(200).json({
            message: "Hamma o'yinchoqlar",
            GetAlltoys
        })

        res.status(400)
    } catch (error) {
        ServerError(res, error)
    }
}


// Routes: /api/toy/:id
// Methods: GET
// Access: public
const getToyByid = async (req,res) => {
    try {
        const GetToyByid = await Toy.findOne({where: {id: req.params.id}})

        if(!GetToyByid) {
            return res.status(400).json({
                message: "O'yinchoq olinmadi"
            })
        }

        res.status(200).json({
            message: "O'yinchoq olindi",
            GetToyByid
        })

    } catch (error) {
        ServerError(res, error)
    }
}


// Routes: /api/toy/update/:id
// Methods: PUT
// Access: private
const updateToy = async (req,res) => {
    try {

        const { name, imgUrl, price, about } = req.body

        if (!name || !price || !about) {
            return res.status(400).json({
                message: "Hamma zonlarni to'ldiring",
            })
        }

        const Updatetoy = await Toy.update(
            {name,imgUrl,price,about},
            {where: {id: req.params.id}}
        )

        res.status(200).json({
            message: "O'yinchoq yangilandi",
            Updatetoy
        })

    } catch (error) {
        ServerError(res, error)
    }
}



// Routes: /api/toy/delete/:id
// Methods: DELETE
// Access: private
const deleteToy = async (req,res) => {
    try {
        const Deletetoy = await Toy.destroy({where: {id: req.params.id}})

        if(!Deletetoy) {
            return res.status(400).json({
                message: "Xato"
            })
        }

        res.status(200).json({
            message: "Muvoffaqiyatli o'chirildi",
            Deletetoy
        })

    } catch (error) {
        ServerError(res, error)
    }
}


module.exports = {
    addToy,
    getAlltoys,
    getToyByid,
    updateToy,
    deleteToy
}