import { describe, test, expect, vi, beforeEach } from 'vitest'
import request from 'supertest'
import mongoose from 'mongoose'
import 'express-async-errors'

const { mockTodoModel } = vi.hoisted(() => {
  return {
    mockTodoModel: {
      find: vi.fn(),
      create: vi.fn(),
      findById: vi.fn(),
      findByIdAndDelete: vi.fn(),
    },
  }
})

vi.mock('../../middleware/user.js', () => ({
  default: (req, res, next) => {
    req.id = new mongoose.Types.ObjectId('507f1f77bcf86cd799439011')
    next()
  }
}))

vi.mock('../../db/index.js', () => ({
  default: {
    TodoModel: mockTodoModel
  }
}))

import app from '../../index.js'

describe('GET /v1/todo', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  test('returns todos associated with the authenticated user', async () => {
    mockTodoModel.find.mockResolvedValue([
      {
        _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439011'),
        todo: 'Eat',
        userId: new mongoose.Types.ObjectId('507f1f77bcf86cd799439011')
      }
    ])

    const response = await request(app).get('/v1/todo')

    expect(response.status).toBe(200)
    expect(response.body).toEqual({
      todos: [
        {
          todoId: '507f1f77bcf86cd799439011',
          todo: 'Eat'
        }
      ]
    })
  })

  test('throws error when when mongoDB call throws an exception', async () => {
    mockTodoModel.find.mockRejectedValue(new Error("Database Error"))

    const response = await request(app).get('/v1/todo')

    expect(response.status).toBe(500)
    expect(response.body).toEqual({
      message: "Internal Server Error"
    })
  })
})
