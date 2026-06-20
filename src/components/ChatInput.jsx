import { useState } from "react";
import Textarea from "./Textarea";
import Add from "./svg/Add";
import Mic from "./svg/Mic";
import Voicechat from "./svg/Voicechat";

export default function ChatInput({ onSend }) {
    const [value, setValue] = useState("");

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();

            onSend(value);
            setValue("");
        }
    };
    

    return (
        <div className="w-screen max-w-full">
            <div className="flex items-center gap-2">
                <button className="shrink-0 rounded-full p-1 hover:bg-black/5">
                    <Add />
                </button>
                <Textarea
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <div className="flex shrink-0 pl-2.5">
                    <button className="rounded-full p-1 hover:bg-black/5">
                        <Mic />
                    </button>

                    <button className="rounded-full p-1 hover:bg-black/5">
                        <Voicechat />
                    </button>

                </div>
            </div>
        </div>
    );
}