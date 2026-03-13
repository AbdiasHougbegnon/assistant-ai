import OpenAI from "openai"

const client = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true
})

export async function askAI(messages, onChunk) {

  const stream = await client.chat.completions.create({
    model: "gpt-4.1-mini",
    stream: true,
    messages: [
      {
        role: "system",
        content:
          "You are a multilingual AI assistant. Detect the language of the user and answer in the same language."
      },
      ...messages
    ]
  })

  let fullText = ""

  for await (const part of stream) {

    const chunk = part.choices[0]?.delta?.content || ""

    if (chunk) {

      fullText += chunk

      onChunk(chunk)

    }

  }

  return fullText
}



export async function detectIntentAI(text){

 const completion = await client.chat.completions.create({

  model:"gpt-4.1-mini",

  messages:[
   {
    role:"system",
    content:`You are a command detection system.

Available commands:

create_user
delete_user
show_users

Return ONLY JSON.

Examples:

User: create user John
Response:
{"intent":"create_user","name":"John"}

User: delete user John
Response:
{"intent":"delete_user","name":"John"}

User: show users
Response:
{"intent":"show_users"}`
   },
   {
    role:"user",
    content:text
   }
  ]

 })

 return completion.choices[0].message.content
}