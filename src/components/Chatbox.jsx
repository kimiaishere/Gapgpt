// Chatbox.jsx (تغییر شده)
import React, { useState, useEffect, useRef } from 'react';
import ChatInput from './ChatInput';
import Welcome from './Welcome';
import ChatPage from './ChatPage';
import { useChat } from './ChatContext'; // اضافه کن

function Chatbox() {
  const { messages, showWelcome, addMessage } = useChat(); // تغییر این خط
  const chatContainerRef = useRef(null);
  const inputRef = useRef(null);
  const [inputHeight, setInputHeight] = useState(0);

  const handleSend = (text) => {
    if (!text.trim()) return;

    const botResponses = [
      "سلام! چطور می‌توانم امروز کمکت کنم؟",
      "این یک پاسخ تصادفی است.",
      "در حال پردازش درخواست شما هستم...",
      "بسیار جالب بود، بیشتر توضیح می‌دهی؟",
      "من اینجا هستم تا در کدهایت کمکت کنم."
    ];
    
    const getRandomResponse = () => {
      const randomIndex = Math.floor(Math.random() * botResponses.length);
      return botResponses[randomIndex];
    };
    
    addMessage({ type: "user", text });
    addMessage({ type: "bot", text: getRandomResponse() });
  };


  useEffect(() => {
    if (!inputRef.current) return;
    const observer = new ResizeObserver(() => {
      setInputHeight(inputRef.current.offsetHeight);
    });
    observer.observe(inputRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-screen w-[calc(100vw-260px)]">
      {showWelcome && (
        <div style={{ transform: `translateY(-${inputHeight}px)` }}>
          <Welcome />
        </div>
      )}
      <div ref={chatContainerRef} className="grow px-44 pb-7 overflow-y-auto">
        <ChatPage messages={messages} />
      </div>
      <div ref={inputRef} className={`
        transition-all duration-500 ease-in-out
        ${showWelcome
          ? 'fixed left-0 right-[260px] bottom-[40%] -translate-y-1/2'
          : 'fixed bottom-7 left-0 right-[260px]'
        }
      `}>
        <div className="bg-zinc-200 rounded-4xl p-3 max-w-4xl mx-auto">
          <ChatInput onSend={handleSend} />
        </div>
      </div>
    </div>
  );
}

export default Chatbox;