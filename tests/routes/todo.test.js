import { describe, test, expect, vi } from 'vitest'
import request from 'supertest'
import mongoose from 'mongoose'

vi.mock('../../middleware/user.js', () => ({
  default: (req, res, next) => {
    req.id = new mongoose.Types.ObjectId('507f1f77bcf86cd799439011')
    next()
  },
}))

vi.mock('../../db/index.js', () => ({
  default: {
    TodoModel: {
      find: vi.fn().mockResolvedValue([
        {
          _id: new mongoose.Types.ObjectId('507f1f77bcf86cd799439011'),
          todo: 'Eat',
          userId: new mongoose.Types.ObjectId('507f1f77bcf86cd799439011'),
        },
      ]),
      create: vi.fn(), // for POST route safety
      findById: vi.fn(),
      findByIdAndDelete: vi.fn(),
    },
  },
}))

import app from '../../index.js'

describe('GET /v1/todo', () => {
  test('returns todos associated with the authenticated user', async () => {
    const response = await request(app).get('/v1/todo')

    expect(response.status).toBe(200)
    expect(response.body).toEqual({
      todos: [
        {
          todoId: '507f1f77bcf86cd799439011',
          todo: 'Eat',
        },
      ],
    })
  })
})
