import mongoose, { Schema, connect } from 'mongoose'
import { config } from 'dotenv'
config()

await connect(process.env.MONGO_URI)

const UserSchema = new Schema({
  email: String,
  password: String
})

const TodoSchema = new Schema({
  todo: String,
  userId: Schema.Types.ObjectId
})

const UserModel = mongoose.model('User', UserSchema)
const TodoModel = mongoose.model('Todo', TodoSchema)

export default {
  UserModel,
  TodoModel
}
