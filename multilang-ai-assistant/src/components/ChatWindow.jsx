import MessageBubble from "./MessageBubble"

function ChatWindow({ messages }) {

  return (

    <div className="flex flex-col gap-3 h-96 overflow-y-auto p-4">

      {messages.map((msg, index) => (

        <MessageBubble
          key={index}
          message={msg.text}
          sender={msg.sender}
        />

      ))}

    </div>

  )

}

export default ChatWindow