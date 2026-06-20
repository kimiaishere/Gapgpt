import { useRef, useEffect } from "react";

export default function Textarea({
    value,
    onChange,
    onKeyDown,
}) {
    const textareaRef = useRef(null);

    useEffect(() => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = "auto";
            
            textarea.style.height = `${textarea.scrollHeight}px`;

        }
    }, [value]); 

    return (
        <textarea
            ref={textareaRef} 
            value={value}
            onChange={onChange}
            onKeyDown={onKeyDown}
            className="min-h-[24px] max-h-40 flex-1 resize-none overflow-y-auto bg-transparent
             text-sm leading-6 outline-none placeholder:text-zinc-500"
            placeholder="سوال خود را بپرسید..."
        />
    );
}
