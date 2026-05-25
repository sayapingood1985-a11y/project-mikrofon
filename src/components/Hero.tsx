import { useState, useRef, useEffect } from "react"
import { LeadModal } from "./LeadModal"

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768)
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener("resize", handler)
    return () => window.removeEventListener("resize", handler)
  }, [])
  return isMobile
}

const heroImages = [
  "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/70a4c79f-9237-42be-9333-a468009639d1.png",
  "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/9cc86063-ce52-4b62-be9c-0f5283362165.jpg",
  "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/540078a5-367c-434b-b181-19c151ddf978.jpg",
]

export function Hero() {
  const isMobile = useIsMobile()
  const scaleStart = isMobile ? 1.5 : 1.08
  const scaleEnd = isMobile ? 1.0 : 1.0

  const [open, setOpen] = useState(false)
  const [currentImg, setCurrentImg] = useState(0)
  const [nextImg, setNextImg] = useState(1)
  const [transitioning, setTransitioning] = useState(false)
  const pressTime = useRef<number>(0)
  const calcPressTime = useRef<number>(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setNextImg((prev) => (currentImg + 1) % heroImages.length)
      setTransitioning(true)
      setTimeout(() => {
        setCurrentImg((prev) => (prev + 1) % heroImages.length)
        setTransitioning(false)
      }, 1500)
    }, 5000)
    return () => clearInterval(interval)
  }, [currentImg])

  const recordPress = (ref: React.MutableRefObject<number>) => () => {
    ref.current = Date.now()
  }

  const handleMaxClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const elapsed = Date.now() - pressTime.current
    if (pressTime.current === 0 || elapsed > 5000) return
    pressTime.current = 0
    window.open("https://max.ru/id421714233013_bot", "_blank", "noopener,noreferrer")
  }

  const handleCalcClick = () => {
    const elapsed = Date.now() - calcPressTime.current
    if (calcPressTime.current === 0 || elapsed > 5000) return
    calcPressTime.current = 0
    setOpen(true)
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 overflow-hidden">
        {heroImages.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-center"
            style={{
              opacity: i === currentImg ? (transitioning ? 0 : 1) : i === nextImg && transitioning ? 1 : 0,
              transform: i === currentImg
                ? `scale(${transitioning ? scaleStart : scaleEnd})`
                : i === nextImg && transitioning ? `scale(${scaleEnd})` : `scale(${scaleStart})`,
              transition: transitioning ? "opacity 1.5s ease-in-out, transform 5s ease-out" : "none",
              zIndex: i === nextImg && transitioning ? 1 : i === currentImg ? 2 : 0,
            }}
          />
        ))}
        <div className="absolute inset-0 bg-black/50 z-10" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center max-w-5xl my-0 py-[66px]">
        <p className="tracking-[0.35em] uppercase my-0 py-5 text-center font-light text-[#ffffff] text-sm">Кемерово</p>

        <h1 className="sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[1.05] tracking-tight text-balance px-0 mx-0 text-left font-light my-[15px] text-4xl">Меблировка квартир под ключ в Кемерово</h1>

        <p className="text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-light my-9 py-0 text-[#ffffff]">Делаем меблировки по готовым дизайн проектам. Проектируем, изготавливаем и монтируем — от эконома до премиума.</p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button
            onMouseDown={recordPress(calcPressTime)}
            onTouchStart={recordPress(calcPressTime)}
            onClick={handleCalcClick}
            className="inline-flex items-center justify-center gap-2 text-foreground px-8 text-sm tracking-widest uppercase font-medium hover:bg-stone-100 transition-colors duration-300 my-0 py-5 bg-[#ffa800]"
          >
            Рассчитать стоимость
          </button>

          <a
            href="https://max.ru/id421714233013_bot"
            onMouseDown={recordPress(pressTime)}
            onTouchStart={recordPress(pressTime)}
            onClick={handleMaxClick}
            className="inline-flex items-center justify-center gap-2 border border-white/40 px-8 tracking-widest uppercase hover:bg-white/10 transition-colors duration-300 text-sm py-3.5 rounded-0 font-extrabold text-[#ffa800]"
          >
            Получить концепцию в MAX
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 my-0 py-0">
          {[
            "Собственное производство",
            "Фиксированная стоимость",
            "Полная комплектация",
            "Эконом — Premium",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-white/70 text-sm lg:text-lg">
              <span className="text-stone-300">✓</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <LeadModal open={open} onClose={() => setOpen(false)} />
    </section>
  )
}