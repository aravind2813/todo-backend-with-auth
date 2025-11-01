import { Router } from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { config } from 'dotenv'
import * as z from 'zod'

config()

import dataModels from '../db/index.js'

const userRouter = Router()
const { UserModel } = dataModels

const User = z.object({
  email: z.string(),
  password: z.string()
})

userRouter.post('/signup', async (req, res) => {
  const { email, password } = User.parse(req.body)

  const existingUser = await UserModel.findOne({
    email
  })
  if (existingUser) {
    return res.status(409).json({
      message: 'Email Already Exists'
    })
  }

  const hashedPassword = await bcrypt.hash(password, 10)
  const user = await UserModel.create({
    email,
    password: hashedPassword
  })

  const token = jwt.sign(
    {
      id: user._id
    },
    process.env.JWT_SECRET,
    {
      expiresIn: '1h'
    }
  )

  res.status(201).json({
    message: 'User Created Successfully',
    token
  })
})

userRouter.post('/login', async (req, res) => {
  const { email, password } = User.parse(req.body)

  const existingUser = await UserModel.findOne({
    email
  })
  if (!existingUser) {
    return res.status(400).json({
      message: 'User Does not Exist'
    })
  }

  const isValidPassword = await bcrypt.compare(password, existingUser.password)

  if (isValidPassword) {
    const token = jwt.sign(
      {
        id: existingUser._id
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '1h'
      }
    )

    res.status(200).json({
      message: 'Logged In Successfully',
      token
    })
  } else {
    return res.status(401).json({
      message: 'Invalid Password'
    })
  }
})

export default userRouter
