import { useState, useEffect, useRef } from "react"
import { ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react"
import { LeadModal } from "./LeadModal"

const projects = [
  {
    id: 1,
    title: "Район Кедровый бульвар",
    category: "Коттедж 120 м²",
    area: "120 м²",
    style: "Современный стиль",
    price: "от 2 800 000 ₽",
    duration: "60 дней",
    image: "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/e2ae5c44-64a2-4bf8-996a-c8309352e257.png",
    gallery: [
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/e2ae5c44-64a2-4bf8-996a-c8309352e257.png",
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/1557b522-ddc7-4a1b-9ace-0c8af0e0cf01.jpg",
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/c67e90f7-58f5-47d8-b12b-33e57c8cbf8c.jpg",
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/77ee936f-ab60-4dcd-b27a-47d511d6eb92.jpg",
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/5c52ac7d-039c-49b2-a903-24743c31c4df.jpg",
    ],
  },
  {
    id: 2,
    title: "Район Лесная Поляна",
    category: "Квартира 65 м²",
    area: "65 м²",
    style: "Современный стиль",
    price: "до 1 200 000 ₽",
    duration: "45 дней",
    image: "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/8c53bb01-c1d6-4050-a9d0-cbf968f02c17.png",
    gallery: [
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/8c53bb01-c1d6-4050-a9d0-cbf968f02c17.png",
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/fd7470c7-01a9-4dd8-80c2-b53426b467f8.png",
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/4f226d9a-cbea-485e-a888-5bd5ca767064.png",
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/c16a1e44-8d14-4fd0-ab27-9be9743b474d.png",
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/66ea3ca9-5979-4e19-a3ff-c4c579366e3a.png",
    ],
  },
  {
    id: 3,
    title: "Район Лесная Поляна",
    category: "Кухня по дизайн-проекту",
    area: "кухня",
    style: "Современный стиль",
    price: "500 000 ₽",
    duration: "30 дней",
    image: "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/ff0ee8cf-d257-45a5-9042-54bdb1634fc7.png",
    gallery: [
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/ff0ee8cf-d257-45a5-9042-54bdb1634fc7.png",
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/b58a1ed4-4622-4f8f-bc5d-98fbc59ddf06.jpg",
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/6f5b8539-2f19-4088-8745-26a7d96ec1c2.jpg",
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/e680138d-ddb7-4d02-a0c3-e89d868995e0.jpg",
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/a01550e1-f885-4208-92bf-59ff16fbef5a.jpg",
    ],
  },
  {
    id: 4,
    title: "Район Лесная Поляна",
    category: "Кухня по дизайн-проекту",
    area: "кухня",
    style: "Премиальный белый",
    price: "650 000 ₽",
    duration: "30 дней",
    image: "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/d43cee33-c424-4932-817d-f2829dfece27.png",
    gallery: [
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/d43cee33-c424-4932-817d-f2829dfece27.png",
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/077cd1ec-fd90-46e6-8f4f-8205c95085de.jpg",
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/1a8bb73b-5de1-42ac-9ddb-a642b7927edb.jpg",
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/502301bf-bf44-48dc-83f4-b9c61c6b575a.jpg",
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/3f3a601e-0dc6-4d82-9b28-a89fb9397596.jpg",
    ],
  },
  {
    id: 5,
    title: "ЖК Бульвар строителей",
    category: "Квартира 55 м²",
    area: "55 м²",
    style: "Современный стиль",
    price: "750 000 ₽",
    duration: "35 дней",
    image: "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/06057cfc-bd55-4854-99e8-5f6ede0ac743.png",
    gallery: [
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/06057cfc-bd55-4854-99e8-5f6ede0ac743.png",
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/c8f99672-9749-4221-9d39-8c9dffb6a983.jpg",
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/bd97fdc4-91ea-4907-9113-8d13fe7fee0f.jpg",
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/b71bec6f-72cb-4034-bcf1-dde4aedba0fd.jpg",
      "https://cdn.poehali.dev/projects/4b174f8a-7b40-422d-92f3-3d0d5ddcf97f/bucket/0027c2c8-4efe-4445-b2a9-61fbfbb47470.jpg",
    ],
  },

]

export function Projects() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const [revealedImages, setRevealedImages] = useState<Set<number>>(new Set())
  const imageRefs = useRef<(HTMLDivElement | null)[]>([])
  const [lightbox, setLightbox] = useState<{ projectId: number; index: number } | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const pressTime = useRef<number>(0)
  const recordPress = () => { pressTime.current = Date.now() }
  const handleMaxClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const elapsed = Date.now() - pressTime.current
    if (pressTime.current === 0 || elapsed > 5000) return
    pressTime.current = 0
    window.open("https://max.ru/id421714233013_bot", "_blank", "noopener,noreferrer")
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = imageRefs.current.indexOf(entry.target as HTMLDivElement)
            if (index !== -1) {
              setRevealedImages((prev) => new Set(prev).add(projects[index].id))
            }
          }
        })
      },
      { threshold: 0.2 },
    )

    imageRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!lightbox) return
      const project = projects.find((p) => p.id === lightbox.projectId)
      if (!project || !project.gallery.length) return
      if (e.key === "Escape") setLightbox(null)
      if (e.key === "ArrowRight") setLightbox((prev) => prev ? { ...prev, index: (prev.index + 1) % project.gallery.length } : null)
      if (e.key === "ArrowLeft") setLightbox((prev) => prev ? { ...prev, index: (prev.index - 1 + project.gallery.length) % project.gallery.length } : null)
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [lightbox])

  const openLightbox = (projectId: number, index: number) => setLightbox({ projectId, index })

  const lightboxProject = lightbox ? projects.find((p) => p.id === lightbox.projectId) : null

  return (
    <section id="projects" className="py-32 md:py-29 bg-secondary/50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <p className="text-muted-foreground text-sm tracking-[0.3em] uppercase mb-6">Реализованные проекты</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight">Наши работы в Кемерово</h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
          >
            Обсудить ваш проект
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => {
            const isWide = project.gallery.length > 0
            return (
              <article
                key={project.id}
                className={`group cursor-pointer ${isWide ? "md:col-span-2" : ""}`}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {isWide ? (
                  <div className="mb-6">
                    <div
                      ref={(el) => (imageRefs.current[index] = el)}
                      className="relative overflow-hidden aspect-[16/7] mb-3 cursor-zoom-in"
                      onClick={() => openLightbox(project.id, 0)}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className={`w-full h-full object-cover transition-transform duration-700 ${hoveredId === project.id ? "scale-105" : "scale-100"}`}
                      />
                      <div
                        className="absolute inset-0 bg-primary origin-top"
                        style={{
                          transform: revealedImages.has(project.id) ? "scaleY(0)" : "scaleY(1)",
                          transition: "transform 1.5s cubic-bezier(0.76, 0, 0.24, 1)",
                        }}
                      />
                      <div className={`absolute inset-0 bg-black/40 flex items-end p-6 transition-opacity duration-300 ${hoveredId === project.id ? "opacity-100" : "opacity-0"}`}>
                        <div className="text-white">
                          <p className="text-sm text-white/70 mb-1">{project.area} · {project.style}</p>
                          <p className="text-lg font-medium">{project.price}</p>
                          <p className="text-sm text-white/70">Срок: {project.duration}</p>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-3">
                      {project.gallery.slice(1).map((img, i) => (
                        <div
                          key={i}
                          className="relative overflow-hidden aspect-[4/3] cursor-zoom-in"
                          onClick={() => openLightbox(project.id, i + 1)}
                        >
                          <img src={img} alt={`${project.title} ${i + 2}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div ref={(el) => (imageRefs.current[index] = el)} className="relative overflow-hidden aspect-[4/3] mb-6">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className={`w-full h-full object-cover transition-transform duration-700 ${hoveredId === project.id ? "scale-105" : "scale-100"}`}
                    />
                    <div
                      className="absolute inset-0 bg-primary origin-top"
                      style={{
                        transform: revealedImages.has(project.id) ? "scaleY(0)" : "scaleY(1)",
                        transition: "transform 1.5s cubic-bezier(0.76, 0, 0.24, 1)",
                      }}
                    />
                    <div className={`absolute inset-0 bg-black/40 flex items-end p-6 transition-opacity duration-300 ${hoveredId === project.id ? "opacity-100" : "opacity-0"}`}>
                      <div className="text-white">
                        <p className="text-sm text-white/70 mb-1">{project.area} · {project.style}</p>
                        <p className="text-lg font-medium">{project.price}</p>
                        <p className="text-sm text-white/70">Срок: {project.duration}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-medium mb-2 group-hover:underline underline-offset-4">{project.title}</h3>
                    <p className="text-muted-foreground text-sm">Квартира-студия 32 м² </p>
                  </div>
                  <span className="text-muted-foreground/60 text-sm">{project.duration}</span>
                </div>
              </article>
            )
          })}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-16">
          <button className="inline-flex items-center justify-center gap-2 text-primary-foreground px-8 py-5 text-sm tracking-widest uppercase hover:bg-foreground/90 transition-colors duration-300 bg-[#ffa800] font-extrabold"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 bg-foreground text-primary-foreground px-8 py-5 text-sm tracking-widest uppercase font-medium hover:bg-foreground/90 transition-colors duration-300"
          >
            Рассчитать стоимость
          </button>
          <a
            href="https://max.ru/id421714233013_bot"
            onMouseDown={recordPress}
            onTouchStart={recordPress}
            onClick={handleMaxClick}
            className="inline-flex items-center justify-center gap-2 border border-border px-8 tracking-widest uppercase hover:bg-secondary transition-colors duration-300 text-sm font-extrabold rounded-0 py-1 text-[#ffa800]"
          >
            Получить концепцию в MAX
          </a>
        </div>
      </div>

      <LeadModal open={modalOpen} onClose={() => setModalOpen(false)} />

      {lightbox && lightboxProject && lightboxProject.gallery.length > 0 && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X className="w-7 h-7" />
          </button>
          <button
            className="absolute left-4 md:left-8 text-white/70 hover:text-white transition-colors"
            onClick={(e) => { e.stopPropagation(); setLightbox((prev) => prev ? { ...prev, index: (prev.index - 1 + lightboxProject.gallery.length) % lightboxProject.gallery.length } : null) }}
          >
            <ChevronLeft className="w-9 h-9" />
          </button>
          <img
            src={lightboxProject.gallery[lightbox.index]}
            alt=""
            className="max-h-[90vh] max-w-[90vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute right-4 md:right-8 text-white/70 hover:text-white transition-colors"
            onClick={(e) => { e.stopPropagation(); setLightbox((prev) => prev ? { ...prev, index: (prev.index + 1) % lightboxProject.gallery.length } : null) }}
          >
            <ChevronRight className="w-9 h-9" />
          </button>
          <div className="absolute bottom-6 flex gap-2">
            {lightboxProject.gallery.map((_, i) => (
              <button
                key={i}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${i === lightbox.index ? "bg-white" : "bg-white/30"}`}
                onClick={(e) => { e.stopPropagation(); setLightbox((prev) => prev ? { ...prev, index: i } : null) }}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}