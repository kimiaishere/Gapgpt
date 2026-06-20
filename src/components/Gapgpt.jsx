// Gapgpt.jsx (تغییر شده)
import Header from "./Header";
import Main from "./Main";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import { ChatProvider } from "./ChatContext";

export default function Gapgpt() {
  return (
    <ChatProvider>  {/* این رو اضافه کن */}
      <div className="flex h-screen w-screen">
        <Sidebar/>
        <div className="h-full flex min-w-0 flex-1 flex-col bg-white">
          <Header />
          <Main />
          <Footer />
        </div>
      </div>
    </ChatProvider>
  );
}