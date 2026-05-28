import { useState, useRef, useEffect } from "react"
import { X, ChevronDown, Check } from "lucide-react"
import { apiSubmitLead } from "@/lib/api"

const FURNITURE_OPTIONS = ["ВСЯ МЕБЕЛЬ", "ДИЗАЙН ПРОЕКТ", "КУХНЯ", "САНУЗЕЛ", "ШКАФ-ГАРДЕРОБ", "ДЕТСКАЯ", "ДЛЯ БИЗНЕСА"]

interface LeadModalProps {
  open: boolean
  onClose: () => void
}

export function LeadModal({ open, onClose }: LeadModalProps) {
  const [form, setForm] = useState({ name: "", phone: "", comment: "" })
  const [furniture, setFurniture] = useState<string[]>([])
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const [agreed, setAgreed] = useState(false)
  const [agreedData, setAgreedData] = useState(false)
  const [showConsentError, setShowConsentError] = useState(false)
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  const toggleFurniture = (item: string) => {
    setFurniture((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await apiSubmitLead(form.name, form.phone, form.comment, furniture.join(", "))
    } catch (err) {
      console.error("Lead submit error:", err)
    }
    setLoading(false)
    setSent(true)
  }

  const handleClose = () => {
    onClose()
    setTimeout(() => setSent(false), 300)
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      onClick={(e) => { if (e.target === e.currentTarget) handleClose() }}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose} />

      <div className="relative bg-background w-full max-w-md p-8 md:p-10 shadow-2xl">
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X size={20} />
        </button>

        {!sent ? (
          <>
            <p className="text-xs tracking-[0.3em] uppercase mb-2 text-[#000000]">Предварительный расчет и консультация</p>
            <h2 className="text-2xl font-medium tracking-tight mb-2 text-[#000000]">Рассчитать проект</h2>
            <p className="text-sm leading-relaxed mb-8 text-[#000000]">Оставьте заявку — свяжемся в течение 15 минут, обсудим ваш проект.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div ref={dropdownRef} className="relative">
                <label className="text-xs tracking-widest uppercase block mb-2 text-[#000000]">Какая мебель вас интересует?</label>
                <button className="w-full border border-border bg-transparent px-4 py-3 text-sm text-left flex items-center justify-between hover:border-foreground transition-colors text-[#000000]"
                  type="button"
                  onClick={() => setDropdownOpen((v) => !v)}
                  className="w-full border border-border bg-transparent px-4 py-3 text-sm text-left flex items-center justify-between hover:border-foreground transition-colors"
                >
                  <span className={furniture.length ? "text-foreground" : "text-muted-foreground"}>
                    {furniture.length ? furniture.join(", ") : "Выберите один или несколько вариантов"}
                  </span>
                  <ChevronDown size={16} className={`shrink-0 ml-2 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
                </button>
                {dropdownOpen && (
                  <div className="absolute z-10 top-full left-0 right-0 border border-border bg-background shadow-lg">
                    {FURNITURE_OPTIONS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleFurniture(item)}
                        className="w-full flex items-center justify-between px-4 py-3 text-sm hover:bg-muted transition-colors"
                      >
                        <span>{item}</span>
                        {furniture.includes(item) && <Check size={14} className="text-foreground shrink-0" />}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setDropdownOpen(false)}
                      className="w-full px-4 py-3 text-sm font-medium bg-foreground text-primary-foreground tracking-widest uppercase hover:bg-foreground/90 transition-colors"
                    >
                      Далее
                    </button>
                  </div>
                )}
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase block mb-2 text-[#000000]">Ваше имя</label>
                <input className="w-full border border-border bg-transparent px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors text-[#000000]"
                  type="text"
                  required
                  placeholder="Иван"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-border bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors"
                />
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase block mb-2 text-[#000000]">Телефон</label>
                <input className="w-full border border-border bg-transparent px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors text-[#000000]"
                  type="tel"
                  required
                  placeholder="+7 ___-___-__-__"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full border border-border bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors"
                />
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase block mb-2 text-[#000000]">Способ связи</label>
                <div className="flex gap-2">
                  {["MAX", "Telegram"].map((channel) => (
                    <button
                      key={channel}
                      type="button"
                      onClick={() => setForm({ ...form, comment: channel })}
                      className={`flex-1 py-3 text-sm border transition-colors duration-200 ${
                        form.comment === channel
                          ? "bg-foreground text-primary-foreground border-foreground"
                          : "border-border text-foreground hover:border-foreground"
                      }`}
                    >
                      {channel}
                    </button>
                  ))}
                </div>
              </div>
              <label className={`flex items-start gap-3 cursor-pointer rounded px-1 py-0.5 transition-colors ${showConsentError && !agreed ? "bg-red-50 outline outline-1 outline-red-400" : ""}`}>
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => { setAgreed(e.target.checked); if (e.target.checked) setShowConsentError(false) }}
                  className="mt-0.5 w-4 h-4 shrink-0 accent-foreground cursor-pointer"
                />
                <span className={`text-xs leading-relaxed ${showConsentError && !agreed ? "text-red-600" : "text-[#000000]"}`}>
                  Я согласен(а) с политикой конфиденциальности
                </span>
              </label>
              <label className={`flex items-start gap-3 cursor-pointer rounded px-1 py-0.5 transition-colors ${showConsentError && !agreedData ? "bg-red-50 outline outline-1 outline-red-400" : ""}`}>
                <input
                  type="checkbox"
                  checked={agreedData}
                  onChange={(e) => { setAgreedData(e.target.checked); if (e.target.checked) setShowConsentError(false) }}
                  className="mt-0.5 w-4 h-4 shrink-0 accent-foreground cursor-pointer"
                />
                <span className={`text-xs leading-relaxed ${showConsentError && !agreedData ? "text-red-600" : "text-[#000000]"}`}>
                  Я согласен(а) на обработку персональных данных
                </span>
              </label>
              {showConsentError && (!agreed || !agreedData) && (
                <p className="text-xs text-red-600 -mt-1">Пожалуйста, заполните все обязательные поля</p>
              )}
              <button
                type="button"
                disabled={loading}
                onClick={(e) => {
                  if (!agreed || !agreedData) {
                    setShowConsentError(true)
                    return
                  }
                  setShowConsentError(false)
                  handleSubmit(e as unknown as React.FormEvent)
                }}
                className="w-full bg-foreground text-primary-foreground py-4 text-sm tracking-widest uppercase font-medium hover:bg-foreground/90 transition-colors duration-300 mt-2 disabled:opacity-60"
              >
                {loading ? "Отправляем..." : "Отправить заявку"}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-foreground flex items-center justify-center mx-auto mb-6">
              <span className="text-primary-foreground text-xl">✓</span>
            </div>
            <h2 className="text-2xl font-medium tracking-tight mb-3">Спасибо за заявку!</h2>
            <p className="text-muted-foreground leading-relaxed">Свяжемся с вами в течение 15 минут. </p>
          </div>
        )}
      </div>
    </div>
  )
}