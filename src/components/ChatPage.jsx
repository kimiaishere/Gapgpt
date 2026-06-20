export default function ChatPage({ messages }) {
    return (
        <div className=" p-6 pb-36 ">
            {messages.map((msg, index) => (
                <div
                    key={index}
                    className={`mb-4 flex ${msg.type === "user"
                            ? "justify-start"
                            : "justify-end"
                        }`}
                >
                    <div className="max-w-[70%] rounded-2xl bg-zinc-100 px-4 py-2 whitespace-pre-wrap break-word">
                        {msg.text}
                    </div>
                </div>
            ))}
        </div>
    );
}