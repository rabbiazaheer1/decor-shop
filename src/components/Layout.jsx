import { Outlet } from "react-router-dom";
import { Check } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import QuickViewModal from "./QuickViewModal";
import { useAppContext } from "../context/AppContext";

export default function Layout() {
  const { toasts } = useAppContext();

  return (
    <div className="w-full bg-white text-[#1a2130] font-sans relative">
      {/* toasts (bottom-left) */}
      <div className="fixed bottom-6 left-6 z-[100] flex flex-col gap-3 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto flex items-center gap-3 bg-white shadow-lg border border-gray-200 rounded-lg px-4 py-3 min-w-[260px]"
          >
            <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center shrink-0">
              <Check size={14} className="text-white" />
            </div>
            <p className="text-sm font-medium">{t.message}</p>
          </div>
        ))}
      </div>

      <Header />
      <Outlet />
      <Footer />
      <QuickViewModal />
    </div>
  );
}
