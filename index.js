import express, { json } from 'express'
import { config } from 'dotenv'
import userRouter from './routes/user.js'
import todoRouter from './routes/todo.js'

config()

const app = express()

app.use(json())

app.use('/v1', userRouter)
app.use('/v1', todoRouter)

app.use((err, req, res, next) => {
  console.log(err.stack)

  res.status(500).json({ message: 'Internal Server Error' })
})

app.listen(process.env.PORT, () => {
  console.log(`Server running on ${process.env.PORT}`)
})

export default app

// TODO: How to make a common wrapper for 500 Internal Server Error Try Catch Part as it is repetitive
// TODO: Write test cases
// Check if the code is in proper standards
// push to GitHub
