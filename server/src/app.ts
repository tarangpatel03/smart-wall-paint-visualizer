import express, { type ErrorRequestHandler } from 'express'

const app = express()

app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error(err)
  const status = typeof err.status === 'number' ? err.status : 500
  res.status(status).json({ message: status === 500 ? 'Internal server error' : err.message })
}

app.use(errorHandler)

export default app
