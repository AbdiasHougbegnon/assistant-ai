import { useState, useRef } from "react"

function VoiceAssistant({ onSpeech }) {

  const [listening, setListening] = useState(false)

  const recognitionRef = useRef(null)

  const WAKE_WORD = "assistant"

  const startWakeListener = () => {

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      alert("Speech recognition not supported")
      return
    }

    const recognition = new SpeechRecognition()

    recognition.lang = "en-US"
    recognition.continuous = true
    recognition.interimResults = false

    recognitionRef.current = recognition

    recognition.start()

   recognition.onresult = (event) => {

 const text = event.results[event.results.length - 1][0].transcript
   .toLowerCase()
   .trim()

 console.log("heard:", text)

 if (!listening && text.includes(WAKE_WORD)) {

   setListening(true)

 }
 else if (listening) {

   stopListening()

   onSpeech(text)

   setListening(false)

 }

}

  }

  const stopListening = () => {

    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }

  }

  return (

    <div className="flex flex-col items-center mt-6">

      <div
        onClick={startWakeListener}
        className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl cursor-pointer
        ${listening ? "bg-red-500 animate-pulse" : "bg-blue-600"}`}
      >
        🎤
      </div>

      <p className="text-gray-400 mt-2">

        {listening ? "Listening command..." : "Say 'Assistant'"}

      </p>

    </div>

  )

}

export default VoiceAssistant