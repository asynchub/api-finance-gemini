import fastify from 'fastify'
import { createTransaction } from './routes/create-transaction'

export const app = fastify()

app.post('/create-transaction', createTransaction)
