import { FastifyReply, FastifyRequest } from 'fastify'

import z from 'zod'
import { generateTransaction } from '../../services/gemini'
import { prisma } from '../lib/prisma'

const schemaBody = z.object({
  prompt: z.string(),
})

interface Transaction {
  name: string
  categories: string
  type: string
  amount: number
}

export async function createTransaction(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const { prompt } = schemaBody.parse(request.body)

    const response = await generateTransaction(prompt)

    const ai = response.replace(/```json\n|\n```/g, '')

    const { name, categories, type, amount } = JSON.parse(ai) as Transaction

    const transaction = await prisma.transaction.create({
      data: {
        name,
        categories,
        type,
        amount,
      },
    })

    return reply.status(201).send({
      transaction,
    })
  } catch (error) {
    if (error) {
      console.log(error)
    }
  }
}
