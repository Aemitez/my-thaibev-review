import { useEffect, useRef, type RefObject } from 'react'
import './App.css'

function useScrollReveal(): RefObject<HTMLDivElement | null> {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('in-view')
          observer.unobserve(el)
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return ref
}

function RevealSection({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useScrollReveal()
  return (
    <div ref={ref} className={`scroll-reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

const metrics = [
  { value: '8+', label: 'ปีที่พิสูจน์แล้ว', detail: 'Enterprise & Production Web Apps' },
  { value: '5+', label: 'ปีกับ ThaiBev', detail: 'ข้ามทีม ข้ามฝ่าย ส่งมอบจริง' },
  { value: '3', label: 'ระบบที่ Go-Live', detail: 'Cross PO · CrossBuy · Cross SPM' },
    { value: '100%', label: 'On-Time Delivery', detail: 'ทุกโปรเจกต์ ทุกระบบ' },
]

const releaseWorks = [
  {
    name: 'Cross PO',
    stage: 'Performance + Release Work 01',
    role: 'System Architecture Design',
    headline: 'ออกแบบ Blueprint ระบบ ตั้งแต่ศูนย์ จนถึง Go-Live',
    talkCue:
      'เลือก Microservices + Kafka + Redis + Firebase เพื่อวางรากฐานที่พร้อม Scale ได้ตั้งแต่วันแรก',
    outcome: 'Go-Live ตรงเป้า ตรงเวลา ตอบโจทย์ธุรกิจทุกข้อที่กำหนด',
    image: '/image/Screenshot 2026-05-27 104729.png',
    imageAlt: 'Cross PO real purchase order management webpage',
    logo: '/image/icon-CROSS PO.png',
    logoAlt: 'Cross PO icon',
    logoClass: 'h-16 max-w-56',
  },
  {
    name: 'CrossBuy',
    stage: 'Performance + Release Work 02',
    role: 'Core Developer / Agile Execution',
    headline: 'เทคโนโลยีใหม่หมด แต่ส่งมอบได้ทุก Sprint',
    talkCue:
      'ร่วมทีม ptpagile × Odd-e ภายใต้ High-Performance Agile — เรียนรู้เร็ว ปรับตัวไว ไม่เคยพลาด commitment',
    outcome: 'พิสูจน์ว่าทีมพร้อมรับทุกความท้าทายทางเทคโนโลยีได้อย่างต่อเนื่อง',
    image: '/image/Screenshot 2026-05-27 104858.png',
    imageAlt: 'CrossBuy real product purchasing webpage',
    logo: '/image/icon-crossbuy.png',
    logoAlt: 'CrossBuy icon',
    logoClass: 'h-18 max-w-56',
  },
  {
    name: 'Cross SPM',
    stage: 'Performance + Release Work 03',
    role: 'Data Optimization / Continuous Improvement',
    headline: 'ข้อมูลมหาศาล → คำนวณแม่นยำ → ส่งมอบตรงเวลา',
    talkCue:
      'ต่อยอด Best Practices จาก CrossBuy มา Optimize การจัดการ Goods Movement ที่มีปริมาณนับล้านรายการ',
    outcome: 'On-time Delivery สำเร็จ แม้ Data Volume และ Complexity สูงกว่าทุกโปรเจกต์ก่อนหน้า',
    image: '/image/Screenshot 2026-05-27 105015.png',
    imageAlt: 'Cross SPM real supplier performance management webpage',
    logo: '/image/icon-crossspm.png',
    logoAlt: 'Cross SPM icon',
    logoClass: 'h-20 max-w-60',
  },
]

const capabilityCards = [
  'Enterprise Web App',
  'Architecture Design',
  'Microservices',
  'Event-Driven Systems',
  'Data Optimization',
  'AI Integration',
]

const futureGoals = [
  {
    title: 'Platform Integration',
    detail: 'รวม CrossBuy + CrossPO เป็น Unified Platform เดียว ลดความซับซ้อน เพิ่มประสิทธิภาพการจัดซื้อจัดจ้าง',
  },
  {
    title: 'AI-First Architecture',
    detail: 'ออกแบบสถาปัตยกรรมใหม่โดยมี AI เป็นแกนกลาง เพื่อเพิ่มประสิทธิภาพกระบวนการทำงานให้ก้าวทันนวัตกรรม',
  },
  {
    title: 'Data Privacy & Security',
    detail: 'วางระบบบน Enterprise Stack ที่สอดคล้องกับนโยบายความปลอดภัยขององค์กรอย่างเข้มงวด',
  },
]

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f4f7f9] text-slate-950">
      <section className="relative isolate min-h-screen bg-[#082f57] text-white">
        <div className="hero-mesh absolute inset-0" />
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#c89b3c] via-[#28a083] to-[#8fb7d2]" />

        <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-[#cddfeb]">Title & Executive Summary</p>
            <p className="mt-1 text-sm font-semibold text-white/70">Wachapong Juinakorn · MM</p>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-white/85 backdrop-blur md:flex">
            <span className="h-2 w-2 rounded-full bg-[#37d399]" />
            Executive Review
          </div>
        </nav>

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-20 pt-10 lg:min-h-[calc(100vh-96px)] lg:grid-cols-[0.92fr_1.08fr] lg:px-10 lg:pt-0">
          <div className="reveal-up max-w-3xl">
            <p className="mb-5 inline-flex max-w-full rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold leading-6 text-[#f3d99d] backdrop-blur">
              ผลงานที่พิสูจน์แล้ว · ศักยภาพที่พร้อมยกระดับ
            </p>
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-normal md:text-6xl lg:text-7xl">
              ส่งมอบจริง วัดผลได้ พร้อมนำทีมสู่ยุค AI
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-9 text-[#d9e7f2]">
              5 ปีกับ ThaiBev — 3 ระบบ Go-Live สำเร็จ, AI Chatbot MVP พร้อม Scale
              และแผนยกระดับ Productivity ของทีมด้วย AI อย่างเป็นระบบ
            </p>

            <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {metrics.map((metric, index) => (
                <div className="metric-tile rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur" key={metric.label} style={{ animationDelay: `${index * 110}ms` }}>
                  <strong className="block text-3xl font-extrabold text-white">{metric.value}</strong>
                  <span className="mt-1 block text-xs font-bold leading-5 text-[#cddfeb]">{metric.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal-scale relative min-h-[420px] sm:min-h-[520px] lg:min-h-[620px]">
            <div className="executive-card absolute left-0 top-8 w-[86%] rounded-[24px] border border-white/20 bg-white/12 p-3 shadow-2xl backdrop-blur-xl sm:w-[80%] sm:rounded-[28px]">
              <img className="aspect-[16/10] w-full rounded-2xl object-cover object-top" src="/visuals/hero-ai-integrator.svg" alt="AI Integrator concept - integrating AI with enterprise systems" />
            </div>
            <div className="executive-card delay-2 absolute bottom-8 right-0 w-[78%] rounded-[24px] border border-white/20 bg-white p-3 shadow-2xl sm:w-[72%] sm:rounded-[28px]">
              <img className="aspect-[16/10] w-full rounded-2xl object-cover object-top" src="/visuals/hero-business-impact.svg" alt="Business Impact - 100% on-time delivery across all projects" />
            </div>
            <div className="badge-float absolute right-2 top-0 flex items-center gap-3 rounded-3xl border border-[#f3d99d]/40 bg-[#f3d99d] px-4 py-3 text-[#082f57] shadow-xl sm:px-6 sm:py-5">
              <div className="hidden h-12 w-12 items-center justify-center rounded-xl bg-[#082f57] sm:flex">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="8" stroke="#F3D99D" strokeWidth="2"/><circle cx="14" cy="14" r="3" fill="#F3D99D"/><path d="M14 2V6M14 22V26M2 14H6M22 14H26M5 5L8 8M20 20L23 23M5 23L8 20M20 8L23 5" stroke="#F3D99D" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </div>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.18em]">Present focus</span>
                <strong className="mt-1 block text-xl font-extrabold sm:text-2xl">AI Integrator</strong>
              </div>
            </div>
            <div className="badge-float badge-float-alt absolute bottom-0 left-4 flex items-center gap-3 rounded-3xl border border-white/15 bg-[#28a083] px-4 py-3 text-white shadow-xl sm:left-8 sm:px-6 sm:py-5">
              <div className="hidden h-12 w-12 items-center justify-center rounded-xl bg-white/20 sm:flex">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M4 22L8 16L13 18L18 10L24 6" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="24" cy="6" r="3" fill="#FFFFFF"/><path d="M4 24H24" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/></svg>
              </div>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.18em]">Core value</span>
                <strong className="mt-1 block text-xl font-extrabold sm:text-2xl">Business Impact</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-white px-6 py-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-[0.55fr_1fr]">
          <RevealSection className="sticky top-8 h-fit">
            <p className="section-label">เกี่ยวกับผม</p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
              สร้างระบบจริง ส่งมอบจริง บนมาตรฐาน Enterprise
            </h2>
          </RevealSection>
          <RevealSection delay={150} className="rounded-[32px] border border-slate-200 bg-[#f8fafc] p-7 shadow-sm md:p-10">
            <p className="text-xl font-semibold leading-10 text-slate-800">
              วัชพงษ์ จุ้ยนคร (MM) — 8+ ปีในสนามจริงของ Enterprise Web Development
              และ 5+ ปีที่ ThaiBev กับ Projects ข้ามทีม ข้ามฝ่าย ที่ต้องการทั้งความเร็วและคุณภาพ
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {capabilityCards.map((capability, index) => (
                <RevealSection delay={index * 80} className="rounded-2xl border border-slate-200 bg-white p-5" key={capability}>
                  <span className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#0a6b8f]">Capability</span>
                  <p className="mt-2 text-lg font-bold text-slate-950">{capability}</p>
                </RevealSection>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      <section className="bg-[#edf3f6] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <RevealSection className="mb-14 grid gap-8 lg:grid-cols-[0.8fr_0.45fr] lg:items-end">
            <div>
              <p className="section-label">Performance + Release Work</p>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
                3 ระบบ · 3 ความท้าทาย · ส่งมอบสำเร็จ 100%
              </h2>
            </div>
            <p className="text-base font-medium leading-8 text-slate-600">
              ภาพจริงจากระบบที่ใช้งานอยู่ — ไม่ใช่ mockup แต่คือผลลัพธ์ที่วัดได้จริง
            </p>
          </RevealSection>

          <div className="space-y-8">
            {releaseWorks.map((project, index) => (
              <RevealSection key={project.name} delay={index * 120}>
                <article className="project-panel grid grid-cols-1 overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.92fr_1.08fr]">
                <div className="relative min-h-[300px] bg-[#0b3b68] lg:min-h-[430px]">
                  <img className="h-full w-full object-cover object-top opacity-95" src={project.image} alt={project.imageAlt} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#082f57]/72 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 rounded-2xl bg-white/92 px-5 py-4 shadow-xl backdrop-blur">
                    <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0a6b8f]">{project.stage}</span>
                    <img
                      className={`mt-3 w-auto object-contain ${project.logoClass}`}
                      src={project.logo}
                      alt={project.logoAlt}
                    />
                  </div>
                </div>
                <div className="flex flex-col justify-center p-7 md:p-10">
                  <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-[#b8822d]">{project.role}</p>
                  <h3 className="mt-4 text-3xl font-extrabold leading-tight text-slate-950 md:text-4xl">{project.headline}</h3>
                  <p className="mt-5 text-lg leading-9 text-slate-700">{project.talkCue}</p>
                  <div className="mt-7 rounded-2xl border-l-4 border-[#28a083] bg-[#ecfdf7] p-5">
                    <span className="text-sm font-extrabold uppercase tracking-[0.18em] text-[#047857]">Speaker cue / Outcome</span>
                    <p className="mt-2 text-lg font-bold text-slate-950">{project.outcome}</p>
                  </div>
                </div>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-[0.58fr_1fr] lg:items-center">
          <RevealSection>
            <p className="section-label">Potential — ศักยภาพปัจจุบัน</p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
              จากผู้ใช้ AI สู่ผู้ผสานเทคโนโลยี — AI Integrator
            </h2>
            <p className="mt-6 text-lg leading-9 text-slate-700">
              ในยุคที่ AI เพิ่ม Productivity ได้อย่างก้าวกระโดด ผมเลือกที่จะไม่หยุดนิ่ง —
              พัฒนา AI-Driven Chatbot ที่ใช้ LLM + Business Context ตอบลูกค้าได้ถูกต้อง
              ลด Hallucination และผ่าน MVP สำเร็จเรียบร้อยแล้ว
            </p>
          </RevealSection>
          <RevealSection delay={200} className="overflow-hidden rounded-[32px] border border-slate-200 bg-slate-50 p-3 shadow-lg">
            <img className="aspect-[16/9] w-full rounded-3xl object-cover object-top" src="/image/Screenshot 2026-05-26 160020.png" alt="AI-Driven Chatbot real website webpage" />
          </RevealSection>
        </div>
      </section>

      <section className="relative bg-[#09243d] px-6 py-24 text-white lg:px-10">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="relative mx-auto max-w-7xl">
          <RevealSection className="max-w-3xl">
            <p className="text-sm font-extrabold uppercase tracking-[0.28em] text-[#f3d99d]">Continuous Learning & Future Goals</p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
              Cross Procurement — รวมทุกระบบเป็น Unified Platform เดียว
            </h2>
            <p className="mt-6 text-lg leading-9 text-[#d9e7f2]">
              บูรณาการ CrossBuy + CrossPO เข้าด้วยกัน ขับเคลื่อนด้วย AI-First Architecture
              โดยวาง Data Privacy & Security เป็นอันดับหนึ่งบน Enterprise Stack
            </p>
          </RevealSection>

          <RevealSection delay={200} className="mt-12 overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-3 shadow-xl backdrop-blur">
            <img className="w-full rounded-[20px]" src="/visuals/cross-procurement-architecture.svg" alt="Cross Procurement unified platform architecture diagram" />
          </RevealSection>

          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {futureGoals.map((goal, index) => (
              <RevealSection key={goal.title} delay={index * 140}>
                <article className="goal-card rounded-[28px] border border-white/12 bg-white/8 p-7 backdrop-blur">
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f3d99d] text-xl font-extrabold text-[#09243d]">
                  0{index + 1}
                </div>
                <h3 className="text-2xl font-extrabold">{goal.title}</h3>
                <p className="mt-3 leading-8 text-[#d9e7f2]">{goal.detail}</p>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 lg:px-10">
        <RevealSection className="mx-auto max-w-7xl rounded-[32px] border border-slate-200 bg-gradient-to-r from-white via-[#f7fbfc] to-[#fff8ea] p-8 shadow-sm md:p-12">
          <p className="section-label">Q&A / Feedback</p>
          <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_0.75fr] lg:items-end">
            <h2 className="text-3xl font-extrabold leading-tight md:text-5xl">
              พร้อมรับทุกคำถาม และ Feedback เพื่อก้าวต่อไปด้วยกัน
            </h2>
            <p className="text-lg leading-9 text-slate-700">
              ผมเชื่อว่าทุก Feedback คือโอกาสในการเติบโต — เปิดรับข้อเสนอแนะ
              ทั้งในด้านผลงานที่ผ่านมาและทิศทางที่จะไปต่อครับ
            </p>
          </div>
        </RevealSection>
      </section>
    </main>
  )
}

export default App