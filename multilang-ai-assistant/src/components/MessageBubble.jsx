function MessageBubble({ message, sender }) {

  return (

    <div
      className={`p-3 rounded-xl max-w-xs ${
        sender === "user"
          ? "bg-blue-600 ml-auto"
          : "bg-gray-700"
      }`}
    >
      {message}
    </div>

  )

}

export default MessageBubble