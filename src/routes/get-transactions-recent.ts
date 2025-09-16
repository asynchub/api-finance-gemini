import { FastifyRequest, FastifyReply } from 'fastify'
import { prisma } from '../lib/prisma'

export async function getTransactionsRecent(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    // listando as transações mais recentes
    const transactions = await prisma.transaction.findMany({
      orderBy: {
        createdAt: 'desc',
      },

      take: 4,
    })

    return reply.status(200).send({
      transactions,
    })
  } catch (error) {
    if (error) {
      console.log(error)
    }
  }
}
