import Search from "./svg/Search";

export default function Modal({ isOpen, onClose }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <div className="bg-[rgb(232,232,232)] rtl box-border font-AzarMehr text-[14px]
            max-h-[350px] max-w-[1052px] min-h-[348px] pointer-events-auto relative w-[550px] will-change-scroll flex
            flex-col leading-[24px] border-[1px] border-solid overflow-hidden rounded-xl border-[rgba(255,255,255,.1)] p-3">
               <div className="flex flex-row items-center gap-3">
                <Search/>
                <textarea rows="1"
            className="min-h-[24px] max-h-40 flex-1 overflow-y-auto bg-transparent text-sm leading-6 outline-none placeholder:text-zinc-500"
            placeholder="جستجو در گفت و گو ها...">
                </textarea>

                </div>
                <div className="text-center pt-[125px] text-zinc-500">
                برای جستجو در گفت‌وگوها، عبارت مورد نظر خود را وارد کنید
                </div>
                <div className="pt-[100px] text-center">
                <button className="bg-zinc-300 border-[1px] rounded-xl h-10 w-20 border-zinc-400" onClick={onClose}>
                    بستن
                </button>
                </div>
            </div>
        </div>
    );
}