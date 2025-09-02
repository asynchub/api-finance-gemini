import { GoogleGenAI } from '@google/genai'

import 'dotenv/config'

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
})

export async function generateTransaction(prompt: string) {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `
     Extraia as seguintes informações da frase: '${prompt}'.

      - name: crie um nome para a transação que faz mais sentido
      - categories (ex: Alimentação, Transporte, Lazer, Salário, Investimento, Outros)
      - type (revenue ou expense)
      - amount (número decimal, use ponto como separador, sem R$)

      Formato de saída JSON:
      {
          "name": "string",
          "categories": "string",
          "type": "string",
          "amount": float
      }

      Exemplo:
        Entrada: "Salário de 3000 em 01/07/2025"
        Saída: { "name": "Meu salário", "categories": "Salário", "type": "Entrada", "amount": 3000.00 }

        Entrada: "Comprei um café por 5.50 hoje"
        Saída: { "name": "Lanche", "categories": "Alimentação", "type": "Saída", "amount": 5.50 }

    `.trim(),
  })

  if (!response.text) {
    throw new Error('Sem resposta da IA.')
  }

  return response.text
}
