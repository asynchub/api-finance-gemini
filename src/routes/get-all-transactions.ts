import { FastifyRequest, FastifyReply } from 'fastify'
import { prisma } from '../lib/prisma'

interface TransactionRequestQuery {
  pageIndex: string | null
  name: string | null
  categories: string | null
}

export async function getAllTransactions(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const { pageIndex, name, categories } =
      request.query as TransactionRequestQuery

    const transactions = await prisma.transaction.findMany({
      where: {
        name: {
          contains: name!,
        },
        categories: {
          contains: categories as string,
        },
      },

      take: 3,
      skip: Number(pageIndex) * 3,

      orderBy: {
        createdAt: 'desc',
      },
    })

    const totalCount = await prisma.transaction.count()
    const perPage = 3
    const totalPages = Math.ceil(totalCount / perPage) || 1

    return reply.status(200).send({
      transactions,
      metas: {
        totalCount,
        totalPages,
      },
    })
  } catch (error) {
    if (error) {
      console.log(error)
    }
  }
}
