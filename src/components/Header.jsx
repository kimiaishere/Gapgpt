import Account from "./svg/Account";
import Bubble from "./svg/Bubble";

export default function Header() {

    return (
        <header className="h-14 shrink-0 flex items-center justify-between pl-2 pr-4 pt-1">
            {/* <!-- right --> */}
            <div className="flex items-center">
                <select name="model" className="bg-transparent text-[17px] font-semibold outline-none">
                    <option value="gapgpt">GapGPT-5.4</option>
                    <option value="gemini">Gemini 3.1 pro</option>
                    <option value="claude">Claude 4.6 sonnet</option>
                    <option value="grok">grok 4</option>
                </select>
            </div>

            {/* <!-- left --> */}
            <div className="flex items-center gap-0">
                <Bubble />
                <Account />
            </div>
        </header>
    )
}