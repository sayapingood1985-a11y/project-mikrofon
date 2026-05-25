import { useState } from "react"
import { X, ChevronRight } from "lucide-react"

export function SideFixedLinks() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col items-end gap-0">
      <button
        onClick={() => setCollapsed((v) => !v)}
        className="mb-1 mr-1 w-6 h-6 flex items-center justify-center bg-black/30 hover:bg-black/50 text-white rounded-full transition-colors"
        aria-label={collapsed ? "Открыть" : "Свернуть"}
      >
        {collapsed ? <ChevronRight size={12} /> : <X size={12} />}
      </button>

      {!collapsed && (
        <>
          <a
            href="https://t.me/master_mebel_kuzbass142"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#29A8E9] hover:bg-[#1d8fc7] text-white pl-3 pr-4 py-3 transition-all duration-300 shadow-lg"
            style={{ borderRadius: "8px 0 0 8px" }}
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg"
              alt="Telegram"
              className="w-6 h-6 shrink-0"
            />
            <span className="text-xs font-medium leading-tight whitespace-nowrap hidden sm:block">
              Написать<br />в Telegram
            </span>
          </a>

          <a
            href="https://max.ru/u/f9LHodD0cOJcMATjpOoStylp0hHJ50c_vNIO9rmhHEzGDdGRBEvW9k43Ens"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#8B5CF6] hover:bg-[#7c3aed] text-white pl-3 pr-4 py-3 mt-1 transition-all duration-300 shadow-lg"
            style={{ borderRadius: "8px 0 0 8px" }}
          >
            <img
              src="https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/0af12b48-02cd-406c-b072-b4454b0dfaba.png"
              alt="MAX"
              className="w-6 h-6 shrink-0 rounded"
            />
            <span className="text-xs font-medium leading-tight whitespace-nowrap hidden sm:block">
              Написать<br />в MAX
            </span>
          </a>
        </>
      )}
    </div>
  )
}
