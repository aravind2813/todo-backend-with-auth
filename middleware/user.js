import jwt from 'jsonwebtoken'
import { config } from 'dotenv'
config()

const userAuthMiddleWare = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')?.[1]
    if (!token) {
      return res.status(401).json({
        message: 'Provide an Authorization Token'
      })
    }

    const decodedJson = jwt.verify(token, process.env.JWT_SECRET)
    const id = decodedJson.id

    if (id) {
      req.id = id
      next()
    } else {
      res.status(401).json({
        message: 'Unauthorized Access - Id not present'
      })
    }
  } catch (e) {
    console.debug(e)
    res.status(500).json({
      message: 'Internal Server Error'
    })
  }
}

export default userAuthMiddleWare
