import {GoogleGenAI} from '@google/genai'

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
})

let conversationHistory = []

async function run(prompt) {
  
  conversationHistory.push(`User: ${prompt}`)

  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: conversationHistory.join('\n'),
    config: {
      systemInstruction:
        "You are a helpful AI Medical Assistant. Your job is to ask follow-up questions one at a time to gather the patient's symptoms." +
        "Wait for the patient's response before asking the next question. Do not ask multiple questions together." +
        'Do not decide or mention any medical specialist. Do not include any tags or hidden signals.' +
        "Once you are confident you have collected all symptoms, say: 'I have thoroughly examined your symptoms. Now you can click on disconnect.'",
    },
  })

  console.log(response)

  const generatedText =
    response?.candidates?.[0]?.content?.parts?.[0]?.text ||
    'No response available'

  conversationHistory.push(`Agent: ${generatedText}`)

  return generatedText
}

export default run
