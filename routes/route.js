import express from 'express'
import getUsers from "../controllers/controller.js";


const route = express.Router()

route.get("/renderHTML", getUsers)



export default route


