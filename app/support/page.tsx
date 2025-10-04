"use client"

import { useState } from "react"
import { ArrowLeft, MessageSquare, Send, User, Bot } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useRouter } from "next/navigation"

export default function SupportPage() {
  const router = useRouter()
  const [chatStarted, setChatStarted] = useState(false)
  const [issue, setIssue] = useState("")
  const [messages, setMessages] = useState<Array<{ id: number; text: string; sender: "user" | "agent"; time: string }>>(
    [],
  )
  const [newMessage, setNewMessage] = useState("")
  const [agentJoined, setAgentJoined] = useState(false)

  const handleStartChat = () => {
    if (!issue.trim()) return

    setChatStarted(true)
    const userMessage = {
      id: 1,
      text: issue,
      sender: "user" as const,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }
    setMessages([userMessage])

    // Simulate agent joining after 2 seconds
    setTimeout(() => {
      setAgentJoined(true)
      const agentMessage = {
        id: 2,
        text: "Hello! I'm Sarah from MYPEAKPATH support. I've received your message and I'm here to help you with your issue. How can I assist you further?",
        sender: "agent" as const,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }
      setMessages((prev) => [...prev, agentMessage])
    }, 2000)
  }

  const handleSendMessage = () => {
    if (!newMessage.trim()) return

    const message = {
      id: messages.length + 1,
      text: newMessage,
      sender: "user" as const,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }
    setMessages((prev) => [...prev, message])
    setNewMessage("")

    // Simulate agent response
    setTimeout(() => {
      const agentResponse = {
        id: messages.length + 2,
        text: "Thank you for the additional information. I'm looking into this for you and will provide a solution shortly.",
        sender: "agent" as const,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }
      setMessages((prev) => [...prev, agentResponse])
    }, 1500)
  }

  if (chatStarted) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b bg-white">
          <Button variant="ghost" size="icon" onClick={() => router.push("/")} className="hover:bg-gray-100">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="text-center">
            <h1 className="text-lg font-semibold text-gray-900">Support Chat</h1>
            {agentJoined && <p className="text-sm text-green-600">Sarah is online</p>}
          </div>
          <Button variant="ghost" className="text-green-600 hover:bg-green-50" onClick={() => router.push("/")}>
            Close
          </Button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.sender === "user" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-900"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  {message.sender === "agent" ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  <span className="text-xs opacity-75">
                    {message.sender === "agent" ? "Sarah" : "You"} • {message.time}
                  </span>
                </div>
                <p className="text-sm">{message.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="border-t p-4 bg-white">
          <div className="flex gap-2">
            <Input
              placeholder="Type your message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              className="flex-1"
            />
            <Button onClick={handleSendMessage} className="bg-blue-600 hover:bg-blue-700">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <Button variant="ghost" size="icon" onClick={() => router.push("/")} className="hover:bg-gray-100">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <Button variant="ghost" className="text-green-600 hover:bg-green-50" onClick={() => router.push("/")}>
          Close
        </Button>
      </div>

      {/* Content */}
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-16">Support</h1>

        {/* Chat Icon */}
        <div className="mb-8">
          <div className="relative">
            <div className="w-24 h-20 bg-gray-200 rounded-2xl flex items-center justify-center">
              <div className="w-8 h-1 bg-gray-400 rounded mb-2"></div>
            </div>
            <div className="absolute -right-4 -bottom-2">
              <div className="w-16 h-14 bg-gray-300 rounded-xl flex items-center justify-center">
                <div className="space-y-1">
                  <div className="w-6 h-1 bg-gray-500 rounded"></div>
                  <div className="w-4 h-1 bg-gray-500 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Issue Input */}
        <div className="w-full max-w-md mb-8">
          <label htmlFor="issue" className="block text-sm font-medium text-gray-700 mb-2">
            Describe your issue
          </label>
          <Textarea
            id="issue"
            placeholder="Please describe the issue you're experiencing..."
            value={issue}
            onChange={(e) => setIssue(e.target.value)}
            className="w-full h-24 resize-none"
          />
        </div>

        {/* Start Chat Button */}
        <Button
          onClick={handleStartChat}
          disabled={!issue.trim()}
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg"
        >
          <MessageSquare className="w-5 h-5 mr-2" />
          Start Chat
        </Button>

        <p className="text-sm text-gray-500 mt-4 text-center">
          An agent will join the chat to help you with your issue
        </p>
      </div>
    </div>
  )
}
