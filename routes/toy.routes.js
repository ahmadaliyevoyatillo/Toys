const { 
  addToy, 
  getAlltoys, 
  getToyByid, 
  updateToy, 
  deleteToy 
} = require("../controllers/Toy/toy.controllers")

const router = require("express").Router()

/**
 * @swagger
 * tags:
 *   name: Toy
 *   description: O'yinchoqlar bilan ishlash
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Toy:
 *       type: object
 *       required:
 *         - name
 *         - price
 *         - about
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: Teddy Bear
 *         imgUrl:
 *           type: string
 *           example: https://img.com/bear.png
 *         price:
 *           type: number
 *           example: 150
 *         about:
 *           type: string
 *           example: Soft toy
 */

/**
 * @swagger
 * /api/toy/add:
 *   post:
 *     summary: Yangi o'yinchoq qo'shish
 *     tags: [Toy]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Toy'
 *     responses:
 *       200:
 *         description: O'yinchoq muvaffaqiyatli qo'shildi
 */
router.post("/add", addToy)

/**
 * @swagger
 * /api/toy:
 *   get:
 *     summary: Barcha o'yinchoqlarni olish
 *     tags: [Toy]
 *     responses:
 *       200:
 *         description: O'yinchoqlar ro'yxati
 */
router.get("/", getAlltoys)

/**
 * @swagger
 * /api/toy/{id}:
 *   get:
 *     summary: ID bo'yicha o'yinchoqni olish
 *     tags: [Toy]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: O'yinchoq topildi
 *       400:
 *         description: O'yinchoq topilmadi
 */
router.get("/:id", getToyByid)

/**
 * @swagger
 * /api/toy/update/{id}:
 *   put:
 *     summary: O'yinchoqni yangilash
 *     tags: [Toy]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Toy'
 *     responses:
 *       200:
 *         description: O'yinchoq yangilandi
 */
router.put("/update/:id", updateToy)

/**
 * @swagger
 * /api/toy/delete/{id}:
 *   delete:
 *     summary: O'yinchoqni o'chirish
 *     tags: [Toy]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: O'yinchoq o'chirildi
 */
router.delete("/delete/:id", deleteToy)

module.exports = router
