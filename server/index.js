import express from 'express'

import './config/database.js'

import { apiRoutes } from './routes/apiRoutes.js'

const app = express()
const port = Number(process.env.PORT ?? 3001)

app.use(express.json())

app.use((request, response, next) => {
  response.setHeader('Access-Control-Allow-Origin', process.env.CLIENT_ORIGIN ?? 'http://localhost:5173')
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  response.setHeader('Access-Control-Allow-Methods', 'GET,POST,PATCH,OPTIONS')

  if (request.method === 'OPTIONS') {
    response.sendStatus(204)
    return
  }

  next()
})

app.use('/api', apiRoutes)

app.use((error, request, response, next) => {
  void request
  void next

  console.error(error)
  response.status(500).json({ error: 'Unexpected server error.' })
})

app.listen(port, () => {
  console.log(`Mystery Sort API listening on http://localhost:${port}`)
})
