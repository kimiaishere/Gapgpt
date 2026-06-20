// src/context/ChatContext.jsx
import { createContext, useContext, useState } from 'react';

const ChatContext = createContext();

export function ChatProvider({ children }) {
  const [messages, setMessages] = useState([]);
  const [showWelcome, setShowWelcome] = useState(true);

  const clearChat = () => {
    setMessages([]);
    setShowWelcome(true);
  };

  const addMessage = (message) => {
    setMessages(prev => [...prev, message]);
    setShowWelcome(false);
  };

  return (
    <ChatContext.Provider value={{ messages, showWelcome, addMessage, clearChat }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  return useContext(ChatContext);
}