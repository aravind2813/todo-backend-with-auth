import { Router } from 'express'
import userAuthMiddleWare from '../middleware/user.js'
import dataModels from '../db/index.js'
import * as z from 'zod'

const todoRouter = Router()
const { TodoModel } = dataModels

const Todo = z.object({
  todo: z.string()
})

todoRouter.post('/todo', userAuthMiddleWare, async (req, res) => {
  const { todo } = Todo.parse(req.body)

  await TodoModel.create({
    todo,
    userId: req.id
  })

  res.status(201).json({
    message: 'Successfully Created a Todo'
  })
})

todoRouter.get('/todo', userAuthMiddleWare, async (req, res) => {
  const todoList = await TodoModel.find({
    userId: req.id
  })

  const todos = todoList.map((todo) => ({
    todo: todo.todo,
    todoId: todo._id
  }))

  res.status(200).json({
    todos
  })
})

todoRouter.patch('/todo/:id', userAuthMiddleWare, async (req, res) => {
  const { todo } = Todo.parse(req.body)

  const existingTodo = await TodoModel.findById(req.params.id)

  existingTodo.todo = todo

  await existingTodo.save()

  res.status(200).json({
    message: 'Todo Updated Successfully'
  })
})

todoRouter.delete('/todo/:id', userAuthMiddleWare, async (req, res) => {
  await TodoModel.findByIdAndDelete(req.params.id)

  res.status(200).json({
    message: 'Todo Deleted Successfully'
  })
})

export default todoRouter
