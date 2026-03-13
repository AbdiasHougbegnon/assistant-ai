 import { detectIntentAI } from "./api/openai"
import { createUser, getUsers, deleteUser } from "./api/backend"
import { useState, useEffect } from "react"
import { askAI } from "./api/openai"

import ChatWindow from "./components/ChatWindow"
import ChatInput from "./components/ChatInput"
import VoiceAssistant from "./components/VoiceAssistant"

function App() {

  const [chat, setChat] = useState(() => {

    const savedChat = localStorage.getItem("chat_history")

    return savedChat
      ? JSON.parse(savedChat)
      : [{ text: "Hello 👋 I am your AI assistant.", sender: "assistant" }]

  })

  const [messages, setMessages] = useState(() => {

    const savedMessages = localStorage.getItem("messages_history")

    return savedMessages
      ? JSON.parse(savedMessages)
      : []

  })

  const [users, setUsers] = useState([])


  useEffect(() => {

    localStorage.setItem("chat_history", JSON.stringify(chat))

  }, [chat])


  useEffect(() => {

    localStorage.setItem("messages_history", JSON.stringify(messages))

  }, [messages])



  const speak = (text) => {

    const speech = new SpeechSynthesisUtterance(text)

    const voices = window.speechSynthesis.getVoices()

    const frenchVoice = voices.find(v => v.lang === "fr-FR")
    const englishVoice = voices.find(v => v.lang === "en-US")

    if (text.match(/[àâçéèêëîïôûùüÿñæœ]/)) {

      speech.lang = "fr-FR"

      if (frenchVoice) speech.voice = frenchVoice

    } else {

      speech.lang = "en-US"

      if (englishVoice) speech.voice = englishVoice

    }

    window.speechSynthesis.cancel()

    window.speechSynthesis.speak(speech)

  }



 

const detectIntent = async (text) => {

 try {

  const response = await detectIntentAI(text)

  return JSON.parse(response)

 } catch {

  return null

 }

}



  const sendMessage = async (text) => {

    text = text.toLowerCase().trim()

    const intent = await detectIntent(text)

    if (intent) {

      if (intent.intent === "create_user" && intent.name) {

        const user = await createUser(intent.name)

        const response = `User ${user.name} created with id ${user.id}`

        setChat(prev => [
          ...prev,
          { text: text, sender: "user" },
          { text: response, sender: "assistant" }
        ])

        speak(response)

        return
      }



      if (intent.intent === "show_users") {

        const usersList = await getUsers()

        setUsers(usersList)

        let response = ""

        if (usersList.length === 0) {

          response = "There are no users in the database."

        } else {

          const names = usersList.map(u => u.name).join(", ")

          response = `There are ${usersList.length} users: ${names}`

        }

        setChat(prev => [
          ...prev,
          { text: text, sender: "user" },
          { text: response, sender: "assistant" }
        ])

        speak(response)

        return
      }



      if (intent.intent === "delete_user") {

        const usersList = await getUsers()

        const user = usersList.find(
          u => u.name.toLowerCase() === intent.name?.toLowerCase()
        )

        let response = ""

        if (!user) {

          response = "User not found."

        } else {

          await deleteUser(user.id)

          response = `User ${user.name} deleted.`

        }

        setChat(prev => [
          ...prev,
          { text: text, sender: "user" },
          { text: response, sender: "assistant" }
        ])

        speak(response)

        return
      }

    }



    const userMessage = {
      role: "user",
      content: text
    }

    const updatedMessages = [...messages, userMessage]

    setMessages(updatedMessages)

    setChat(prev => [
      ...prev,
      { text: text, sender: "user" }
    ])

    let aiText = ""

    setChat(prev => [
      ...prev,
      { text: "", sender: "assistant" }
    ])

    await askAI(updatedMessages, (chunk) => {

      aiText += chunk

      setChat(prev => {

        const updated = [...prev]

        updated[updated.length - 1].text = aiText

        return updated

      })

    })

    speak(aiText)

    const assistantMessage = {
      role: "assistant",
      content: aiText
    }

    setMessages(prev => [...prev, assistantMessage])

  }



  const stopVoice = () => {

    window.speechSynthesis.cancel()

  }



  const resetMemory = () => {

    localStorage.clear()

    window.location.reload()

  }



  return (

    <div className="min-h-screen bg-black text-white flex items-center justify-center">

      <div className="w-full max-w-xl bg-gray-900 rounded-xl shadow-xl">

        <h1 className="text-xl p-4 border-b border-gray-700">
          AI Multilang Assistant
        </h1>

        <ChatWindow messages={chat} />

        <VoiceAssistant onSpeech={sendMessage} />

        <ChatInput sendMessage={sendMessage} />



        {users.length > 0 && (

          <div className="p-4">

            <h2 className="text-lg mb-2">Users</h2>

            <table className="w-full text-left border border-gray-700">

              <thead className="bg-gray-800">

                <tr>
                  <th className="p-2">ID</th>
                  <th className="p-2">Name</th>
                </tr>

              </thead>

              <tbody>

                {users.map(user => (

                  <tr key={user.id} className="border-t border-gray-700">

                    <td className="p-2">{user.id}</td>
                    <td className="p-2">{user.name}</td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}



        <div className="p-4 flex gap-3 justify-center">

          <button
            onClick={stopVoice}
            className="bg-red-600 px-4 py-1 rounded"
          >
            Stop Voice
          </button>

          <button
            onClick={resetMemory}
            className="bg-yellow-600 px-4 py-1 rounded"
          >
            Reset Memory
          </button>

        </div>

      </div>

    </div>

  )

}

export default App
