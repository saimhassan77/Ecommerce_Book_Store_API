import {Router} from "express"
import { addbooks, showbooks, showspecificbook, updatebooks, deletebooks } from "../controllers/books_controller.js"

const userRouter = Router()


userRouter.post('/', addbooks)

userRouter.get('/', showbooks)
userRouter.get('/:id', showspecificbook)
userRouter.put('/:id', updatebooks)
userRouter.delete('/:id', deletebooks)

export {userRouter}