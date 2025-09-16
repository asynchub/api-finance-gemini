import fastify from 'fastify'
import { createTransaction } from './routes/create-transaction'
import { getTransactionsRecent } from './routes/get-transactions-recent'
import { getAllTransactions } from './routes/get-all-transactions'

export const app = fastify()

app.post('/create-transaction', createTransaction)
app.get('/get-transactions-recent', getTransactionsRecent)
app.get('/get-all-transactions', getAllTransactions)
