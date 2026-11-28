import { useEffect, useRef, useState } from "react"

import { sendMessage } from "../api/aiApi"

import {
  Bot,
  Send,
  Dumbbell,
  Apple,
  Droplets,
  Moon,
  Sparkles,
  User,
  Brain,
  Trash2
} from "lucide-react"

function ChatBot() {

  const [message, setMessage] =
    useState("")

  const [chat, setChat] =
    useState([])

  const [typing, setTyping] =
    useState(false)

  const [loadedChatKey, setLoadedChatKey] =
    useState(null)

  const currentUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null")
    } catch {
      return null
    }
  })()

  const chatStorageKey = currentUser?._id
    ? `aiChatHistory_${currentUser._id}`
    : currentUser?.email
      ? `aiChatHistory_${currentUser.email.trim().toLowerCase()}`
      : "aiChatHistory_guest"

  const chatEndRef =
    useRef(null)

  // LOAD THIS USER'S CHAT ONLY. The old unscoped key was shared by all accounts.
  useEffect(() => {

    let savedChat = []
    try {
      const parsed = JSON.parse(localStorage.getItem(chatStorageKey) || "[]")
      savedChat = Array.isArray(parsed) ? parsed : []
    } catch {
      savedChat = []
    }

    // Discard the legacy global history instead of assigning it to an account.
    localStorage.removeItem("aiChatHistory")
    setChat(savedChat)
    setLoadedChatKey(chatStorageKey)

  }, [chatStorageKey])

  // SAVE CHAT
  useEffect(() => {

    // Avoid saving the previous account's messages while the next account loads.
    if (loadedChatKey !== chatStorageKey) return

    localStorage.setItem(

      chatStorageKey,

      JSON.stringify(chat)
    )

    scrollToBottom()

  }, [chat, chatStorageKey, loadedChatKey])

  // AUTO SCROLL
  const scrollToBottom =
    () => {

      chatEndRef.current?.scrollIntoView({

        behavior: "smooth"
      })
    }

  // QUICK PROMPTS
  const quickPrompts = [

    {
      text:
        "Give me chest workout",

      icon:
        <Dumbbell
          size={18}
        />
    },

    {
      text:
        "Suggest healthy diet",

      icon:
        <Apple
          size={18}
        />
    },

    {
      text:
        "How much water should I drink?",

      icon:
        <Droplets
          size={18}
        />
    },

    {
      text:
        "Sleep recovery tips",

      icon:
        <Moon
          size={18}
        />
    }
  ]

  // SEND MESSAGE
  const handleSend =
    async (
      customMessage
    ) => {

      const finalMessage =
        customMessage ||
        message

      if (!finalMessage)
        return

      const userMessage = {

        sender: "You",

        text: finalMessage,

        time:
          new Date().toLocaleTimeString()
      }

      setChat((prev) => [

        ...prev,

        userMessage
      ])

      setMessage("")

      setTyping(true)

      try {

        // AI API
        const data =
          await sendMessage(
            finalMessage
          )

        // FALLBACK REPLIES
        let aiReply =
          data?.reply

        if (!aiReply) {

          const lower =
            finalMessage.toLowerCase()

          // WORKOUT
          if (
            lower.includes(
              "workout"
            )
          ) {

            aiReply =
              "🏋️ Focus on progressive overload, proper form and recovery. Combine compound movements like bench press, squats and pull-ups for best results."
          }

          // DIET
          else if (
            lower.includes(
              "diet"
            ) ||
            lower.includes(
              "nutrition"
            )
          ) {

            aiReply =
              "🥗 Maintain high protein intake, balanced carbs and healthy fats. Drink enough water and avoid excessive processed food."
          }

          // WATER
          else if (
            lower.includes(
              "water"
            )
          ) {

            aiReply =
              "💧 Most active people should aim for 3-4L water daily depending on activity and weather."
          }

          // SLEEP
          else if (
            lower.includes(
              "sleep"
            )
          ) {

            aiReply =
              "😴 Aim for 7-9 hours sleep daily. Proper recovery improves muscle growth, focus and performance."
          }

          // DEFAULT
          else {

            aiReply =
              "🤖 Stay consistent with workouts, sleep, hydration and nutrition for long-term progress."
          }
        }

        // TYPING DELAY
        setTimeout(() => {

          const aiMessage = {

            sender:
              "AI Coach",

            text: aiReply,

            time:
              new Date().toLocaleTimeString()
          }

          setChat((prev) => [

            ...prev,

            aiMessage
          ])

          setTyping(false)

        }, 1200)

      }

      catch (error) {

        console.log(error)

        setTyping(false)
      }
    }

  // ENTER KEY
  const handleKeyDown =
    (e) => {

      if (
        e.key === "Enter"
      ) {

        handleSend()
      }
    }

  // CLEAR CHAT
  const clearChat = () => {

    const confirmDelete =
      window.confirm(

        "Clear AI chat history?"
      )

    if (!confirmDelete)
      return

    localStorage.removeItem(chatStorageKey)

    setChat([])
  }

  return (

    <div className="bg-black text-white">

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-8">

        <div className="flex items-center gap-4">

          <div className="bg-green-500/10 p-4 rounded-2xl shadow-[0_0_25px_rgba(34,197,94,0.2)]">

            <Bot
              size={36}
              className="text-green-400"
            />

          </div>

          <div>

            <h1 className="text-4xl font-bold text-green-400">

              AI Fitness Coach

            </h1>

            <p className="text-zinc-400 mt-1">

              Smart AI workout,
              nutrition and recovery assistant

            </p>

          </div>

        </div>

        {/* CLEAR */}
        <button
          onClick={clearChat}
          className="bg-red-500 hover:bg-red-600 px-5 py-3 rounded-2xl font-semibold flex items-center gap-2 transition"
        >

          <Trash2 size={20} />

          Clear Chat

        </button>

      </div>

      {/* QUICK BUTTONS */}
      <div className="flex flex-wrap gap-4 mb-8">

        {quickPrompts.map(
          (
            item,
            index
          ) => (

            <button
              key={index}
              onClick={() =>
                handleSend(
                  item.text
                )
              }
              className="bg-zinc-900 hover:bg-zinc-800 border border-green-500/10 px-5 py-3 rounded-2xl flex items-center gap-3 transition hover:scale-[1.02]"
            >

              {item.icon}

              {item.text}

            </button>
          )
        )}

      </div>

      {/* CHAT BOX */}
      <div className="bg-zinc-900/90 border border-green-500/20 rounded-3xl p-6 h-[650px] overflow-y-auto shadow-2xl backdrop-blur-lg">

        {chat.length === 0 ? (

          <div className="h-full flex flex-col items-center justify-center text-center">

            <Brain
              size={70}
              className="text-green-400 mb-6"
            />

            <h2 className="text-4xl font-bold text-green-400 mb-4">

              Your AI Coach Is Ready

            </h2>

            <p className="text-zinc-400 text-xl max-w-2xl leading-relaxed">

              Ask about workouts,
              diet plans, hydration,
              sleep recovery or fitness goals.

            </p>

          </div>

        ) : (

          <div className="space-y-5">

            {chat.map(
              (
                msg,
                index
              ) => (

                <div
                  key={index}
                  className={`flex ${
                    msg.sender ===
                    "You"

                      ? "justify-end"

                      : "justify-start"
                  }`}
                >

                  <div
                    className={`max-w-[85%] rounded-3xl p-5 shadow-lg ${
                      msg.sender ===
                      "You"

                        ? "bg-green-500 text-black"

                        : "bg-black border border-zinc-800"
                    }`}
                  >

                    {/* TOP */}
                    <div className="flex items-center gap-3 mb-3">

                      {msg.sender ===
                      "You" ? (

                        <User
                          size={22}
                        />

                      ) : (

                        <Sparkles
                          size={22}
                          className="text-green-400"
                        />

                      )}

                      <h2 className="font-bold text-lg">

                        {msg.sender}

                      </h2>

                    </div>

                    {/* TEXT */}
                    <p className="whitespace-pre-wrap leading-relaxed text-lg">

                      {msg.text}

                    </p>

                    {/* TIME */}
                    <p className="text-xs opacity-70 mt-4">

                      {msg.time}

                    </p>

                  </div>

                </div>
              )
            )}

            {/* TYPING */}
            {typing && (

              <div className="flex justify-start">

                <div className="bg-black border border-zinc-800 rounded-3xl px-6 py-5 flex items-center gap-3">

                  <Bot
                    size={22}
                    className="text-green-400"
                  />

                  <div className="flex gap-2">

                    <div className="w-3 h-3 bg-green-400 rounded-full animate-bounce"></div>

                    <div className="w-3 h-3 bg-green-400 rounded-full animate-bounce delay-100"></div>

                    <div className="w-3 h-3 bg-green-400 rounded-full animate-bounce delay-200"></div>

                  </div>

                </div>

              </div>

            )}

            <div ref={chatEndRef}></div>

          </div>

        )}

      </div>

      {/* INPUT */}
      <div className="flex gap-4 mt-8">

        <input
          type="text"
          placeholder="Ask AI about workouts, diet, recovery..."
          value={message}
          onChange={(e) =>
            setMessage(
              e.target.value
            )
          }
          onKeyDown={
            handleKeyDown
          }
          className="flex-1 p-5 rounded-3xl bg-zinc-900 border border-zinc-700 focus:border-green-400 outline-none text-lg transition"
        />

        <button
          onClick={() =>
            handleSend()
          }
          className="bg-green-500 hover:bg-green-600 px-8 rounded-3xl font-bold flex items-center gap-3 transition hover:scale-[1.02]"
        >

          <Send size={24} />

          Send

        </button>

      </div>

    </div>
  )
}

export default ChatBot
