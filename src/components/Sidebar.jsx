import Modal from "./Modal";
import Assistent from "./svg/Assistent";
import Coding from "./svg/Coding";
import Edit from "./svg/Edit";
import Images from "./svg/Images";
import Menu from "./svg/Menu";
import Nav from "./svg/Nav";
import Newproj from "./svg/Newproj";
import Search from "./svg/Search";
import { useState } from "react";
import { useChat } from "./ChatContext";

export default function Sidebar() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const { clearChat } = useChat();

  const handleNewChat = () => {
    clearChat();
  };

  return (
    <>
      <aside
        className={`
          ${collapsed ? 'w-[50px] min-w-[50px]' : 'w-[260px]'}
          shrink-0 bg-[rgb(249,249,249)] flex flex-col overflow-y-scroll
          transition-all duration-200
        `}
      >
        <div className="h-14 flex items-center px-1 pt-1">
          <div
            className="hover:bg-black/5 cursor-pointer px-2 py-2 rounded-xl"
            onClick={() => setCollapsed((prev) => !prev)}
            title="باز و بسته کردن منو"
          >
            <Nav />
          </div>

          {!collapsed && (
            <>
              <div className="pt-[9.5px] hover:bg-black/5 cursor-pointer px-2 py-1 rounded-xl">
                <button onClick={() => setIsModalOpen(true)}>
                  <Search />
                </button>
              </div>
              <div 
                onClick={handleNewChat}
                className="mr-auto flex items-center gap-1 text-[15px] hover:bg-black/5 px-3 py-2 cursor-pointer rounded-xl"
              >
                گفت و گو جدید
                <Edit />
              </div>
            </>
          )}
        </div>

        <nav className="text-sm">
          <div className="flex items-center gap-1 rounded-xl px-3 py-3 hover:bg-black/5 cursor-pointer justify-start">
            <Menu />
            {!collapsed && <span>لیست مدل ها</span>}
          </div>
          <div className="flex items-center gap-1 rounded-xl px-3 py-3 hover:bg-black/5 cursor-pointer justify-start">
            <Images />
            {!collapsed && <span>تولید تصویر</span>}
          </div>
          <div className="flex items-center gap-1 rounded-xl px-3 py-3 hover:bg-black/5 cursor-pointer justify-start">
            <Assistent />
            {!collapsed && <span>دستیار ها</span>}
          </div>
          <div className="flex items-center gap-1 rounded-xl px-3 py-3 hover:bg-black/5 cursor-pointer justify-start">
            <Coding />
            {!collapsed && <span>برنامه نویسی</span>}
          </div>
          <div className="flex items-center gap-1 rounded-xl px-3 py-3 hover:bg-black/5 cursor-pointer justify-start">
            <Newproj />
            {!collapsed && <span>پروژه جدید</span>}
          </div>
          {!collapsed && (
            <div className="px-3 pt-4 text-sm text-zinc-700">
              گفت وگو ها
            </div>
          )}
        </nav>
      </aside>
      
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}