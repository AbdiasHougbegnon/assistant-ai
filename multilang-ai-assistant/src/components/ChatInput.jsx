import { useState } from "react"

function ChatInput({ sendMessage }) {

  const [input,setInput] = useState("")

  const handleSend = () => {

    if(!input) return

    sendMessage(input)

    setInput("")
  }

  return (

    <div className="flex gap-2 p-4 border-t border-gray-700">

      <input
        className="flex-1 p-2 rounded bg-gray-800 text-white"
        value={input}
        onChange={(e)=>setInput(e.target.value)}
        placeholder="Ask something..."
      />

      <button
        onClick={handleSend}
        className="bg-blue-600 px-4 rounded"
      >
        Send
      </button>

    </div>

  )

}

export default ChatInput