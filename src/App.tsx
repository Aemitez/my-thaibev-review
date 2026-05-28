import './App.css'

const metrics = [
  { value: '8+', label: 'ปีประสบการณ์', detail: 'Enterprise & Production Web Apps' },
  { value: '5+', label: 'ปีที่ ThaiBev', detail: 'ร่วมงานกับหลายทีมและหลายฝ่าย' },
  { value: '3', label: 'Release Work หลัก', detail: 'Cross PO, CrossBuy, Cross SPM' },
  { value: 'MVP', label: 'AI-Driven Chatbot', detail: 'พร้อมต่อยอดสู่ Enterprise Assistant' },
]

const releaseWorks = [
  {
    name: 'Cross PO',
    stage: 'Performance + Release Work 01',
    role: 'System Architecture Design',
    headline: 'บุกเบิกสถาปัตยกรรมระบบตั้งแต่เริ่มต้น',
    talkCue:
      'Microservices, Apache Kafka, Redis และ Firebase ถูกนำมาใช้เพื่อรองรับ scalability, caching และ real-time synchronization',
    outcome: 'ผลักดันระบบให้ Go-Live สำเร็จตาม timeline และเป้าหมายธุรกิจ',
    image: '/image/Screenshot 2026-05-27 104729.png',
    imageAlt: 'Cross PO real purchase order management webpage',
    logo: '/image/icon-CROSS PO.png',
    logoAlt: 'Cross PO icon',
    logoClass: 'h-12 max-w-48',
  },
  {
    name: 'CrossBuy',
    stage: 'Performance + Release Work 02',
    role: 'Core Developer / Agile Execution',
    headline: 'ข้าม learning curve ของเทคโนโลยีและภาษาใหม่',
    talkCue:
      'ทำงานร่วมกับทีม ptpagile และ Odd-e ภายใต้ High-Performance Agile Methodology พร้อมรักษา commitment ในทุก sprint cycle',
    outcome: 'พิสูจน์ว่าทีมพร้อมรับการเปลี่ยนแปลงทางเทคโนโลยีและส่งมอบงานได้ต่อเนื่อง',
    image: '/image/Screenshot 2026-05-27 104858.png',
    imageAlt: 'CrossBuy real product purchasing webpage',
    logo: '/image/icon-crossbuy.png',
    logoAlt: 'CrossBuy icon',
    logoClass: 'h-14 max-w-48',
  },
  {
    name: 'Cross SPM',
    stage: 'Performance + Release Work 03',
    role: 'Data Optimization / Continuous Improvement',
    headline: 'ประมวลผลข้อมูลขนาดใหญ่เพื่อประเมินคู่ค้าอย่างแม่นยำ',
    talkCue:
      'นำ best practices จาก CrossBuy มาต่อยอด เพื่อจัดการ Goods Movement และ Goods Receipt ที่มี high data volume',
    outcome: 'ส่งมอบระบบที่มีเสถียรภาพและตรงเวลา แม้มี technical complexity สูง',
    image: '/image/Screenshot 2026-05-27 105015.png',
    imageAlt: 'Cross SPM real supplier performance management webpage',
    logo: '/image/icon-crossspm.png',
    logoAlt: 'Cross SPM icon',
    logoClass: 'h-16 max-w-52',
  },
]

const capabilityCards = [
  'Enterprise Web Application',
  'System Architecture Design',
  'Microservices Architecture',
  'Event-Driven Integration',
  'Data Optimization',
  'AI Integration',
]

const futureGoals = [
  {
    title: 'Scale AI Assistant',
    detail: 'ต่อยอดจาก MVP ให้ทำงานอัตโนมัติในฐานะ Autonomous AI Assistant สำหรับระดับ Enterprise',
  },
  {
    title: 'Reduce Hallucination Risk',
    detail: 'ใช้ Business Context และฐานข้อมูลจริงของธุรกิจ เพื่อให้คำตอบมีความถูกต้องและตรวจสอบได้',
  },
  {
    title: 'Elevate Team Productivity',
    detail: 'นำ AI มาเป็นเครื่องมือเพิ่ม productivity และลดงานซ้ำ โดยยังรักษาคุณภาพและ governance ของระบบ',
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
            <p className="mt-1 text-sm font-semibold text-white/70">Wachapong Juinnakorn · MM</p>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-white/85 backdrop-blur md:flex">
            <span className="h-2 w-2 rounded-full bg-[#37d399]" />
            Executive Review
          </div>
        </nav>

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-20 pt-10 lg:min-h-[calc(100vh-96px)] lg:grid-cols-[0.92fr_1.08fr] lg:px-10 lg:pt-0">
          <div className="reveal-up max-w-3xl">
            <p className="mb-5 inline-flex max-w-full rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold leading-6 text-[#f3d99d] backdrop-blur">
              นำเสนอผลลัพธ์จากการทำงานที่ผ่านมา · เป้าหมายในการยกระดับทีมในอนาคต
            </p>
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-normal md:text-6xl lg:text-7xl">
              จาก Release Work ที่ส่งมอบจริง สู่ศักยภาพใหม่ของทีมในยุค AI
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-9 text-[#d9e7f2]">
              สรุปผลงานสำคัญใน ThaiBev ตลอดกว่า 5 ปี พร้อมทิศทางการยกระดับทีมด้วย technical capability,
              continuous improvement และ AI integration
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
              <img className="aspect-[16/10] w-full rounded-2xl object-cover object-top" src="/image/Screenshot 2026-05-27 104729.png" alt="Cross PO real purchase order management webpage" />
            </div>
            <div className="executive-card delay-2 absolute bottom-8 right-0 w-[78%] rounded-[24px] border border-white/20 bg-white p-3 shadow-2xl sm:w-[72%] sm:rounded-[28px]">
              <img className="aspect-[16/10] w-full rounded-2xl object-cover object-top" src="/image/Screenshot 2026-05-26 160020.png" alt="AI-Driven Chatbot real website webpage" />
            </div>
            <div className="absolute right-6 top-0 rounded-3xl border border-[#f3d99d]/40 bg-[#f3d99d] px-6 py-5 text-[#082f57] shadow-xl">
              <span className="text-xs font-extrabold uppercase tracking-[0.18em]">Present focus</span>
              <strong className="mt-1 block text-2xl font-extrabold">AI Integrator</strong>
            </div>
            <div className="absolute bottom-0 left-8 rounded-3xl border border-white/15 bg-[#28a083] px-6 py-5 text-white shadow-xl">
              <span className="text-xs font-extrabold uppercase tracking-[0.18em]">Core value</span>
              <strong className="mt-1 block text-2xl font-extrabold">Business Impact</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-white px-6 py-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-[0.55fr_1fr]">
          <div className="reveal-up sticky top-8 h-fit">
            <p className="section-label">เกี่ยวกับผม</p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
              นักพัฒนาเว็บแอปพลิเคชันที่ทำงานบนโจทย์ระดับองค์กรและ production
            </h2>
          </div>
          <div className="reveal-up rounded-[32px] border border-slate-200 bg-[#f8fafc] p-7 shadow-sm md:p-10">
            <p className="text-xl font-semibold leading-10 text-slate-800">
              ผมชื่อวัชพรงษ์ จุ้ยนคร หรือ MM มีประสบการณ์มากกว่า 8 ปีในการพัฒนาเว็บแอปพลิเคชัน
              และทำงานร่วมกับ ThaiBev มากกว่า 5 ปี ผ่าน projects ที่ต้องอาศัยความร่วมมือจากหลายฝ่าย
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {capabilityCards.map((capability) => (
                <div className="rounded-2xl border border-slate-200 bg-white p-5" key={capability}>
                  <span className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#0a6b8f]">Capability</span>
                  <p className="mt-2 text-lg font-bold text-slate-950">{capability}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#edf3f6] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="reveal-up mb-14 grid gap-8 lg:grid-cols-[0.8fr_0.45fr] lg:items-end">
            <div>
              <p className="section-label">Performance + Release Work</p>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
                ผลงานที่ส่งมอบจริง และบทเรียนที่ต่อยอดจากโครงการสู่โครงการ
              </h2>
            </div>
            <p className="text-base font-medium leading-8 text-slate-600">
              ใช้ส่วนนี้เป็น anchor ระหว่างพูดเรื่อง Cross PO, CrossBuy และ Cross SPM โดยให้ภาพจริงของระบบช่วยยืนยันผลงาน
            </p>
          </div>

          <div className="space-y-8">
            {releaseWorks.map((project, index) => (
              <article className="project-panel reveal-up grid grid-cols-1 overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.92fr_1.08fr]" key={project.name} style={{ animationDelay: `${index * 120}ms` }}>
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
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-[0.58fr_1fr] lg:items-center">
          <div className="reveal-up">
            <p className="section-label">Potential — ศักยภาพด้านเทคนิค</p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
              จากผู้ใช้งาน AI สู่ผู้ผสานเทคโนโลยี AI เข้ากับงานจริง
            </h2>
            <p className="mt-6 text-lg leading-9 text-slate-700">
              ในยุคที่ AI มีบทบาทต่อ productivity ผมมองว่าหน้าที่ของนักพัฒนาไม่ใช่แค่ใช้เครื่องมือ
              แต่ต้องออกแบบวิธีผสาน AI ให้ตอบโจทย์ธุรกิจได้จริงและลดความเสี่ยงด้านข้อมูล
            </p>
          </div>
          <div className="reveal-scale overflow-hidden rounded-[32px] border border-slate-200 bg-slate-50 p-3 shadow-lg">
            <img className="aspect-[16/9] w-full rounded-3xl object-cover object-top" src="/image/Screenshot 2026-05-26 160020.png" alt="AI-Driven Chatbot real website webpage" />
          </div>
        </div>
      </section>

      <section className="relative bg-[#09243d] px-6 py-24 text-white lg:px-10">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="reveal-up max-w-3xl">
            <p className="text-sm font-extrabold uppercase tracking-[0.28em] text-[#f3d99d]">Continuous Learning & Future Goals</p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
              เป้าหมายถัดไปคือ Scale AI-Driven Chatbot ให้เป็น Autonomous AI Assistant
            </h2>
            <p className="mt-6 text-lg leading-9 text-[#d9e7f2]">
              ระบบผ่านการทดสอบในระดับ MVP แล้ว ก้าวต่อไปคือการทำให้ AI ทำงานอัตโนมัติบนบริบทของธุรกิจจริง
              เพื่อตอบโจทย์การทำงานระดับ Enterprise
            </p>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {futureGoals.map((goal, index) => (
              <article className="goal-card reveal-up rounded-[28px] border border-white/12 bg-white/8 p-7 backdrop-blur" key={goal.title} style={{ animationDelay: `${index * 140}ms` }}>
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f3d99d] text-xl font-extrabold text-[#09243d]">
                  0{index + 1}
                </div>
                <h3 className="text-2xl font-extrabold">{goal.title}</h3>
                <p className="mt-3 leading-8 text-[#d9e7f2]">{goal.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 lg:px-10">
        <div className="reveal-up mx-auto max-w-7xl rounded-[32px] border border-slate-200 bg-gradient-to-r from-white via-[#f7fbfc] to-[#fff8ea] p-8 shadow-sm md:p-12">
          <p className="section-label">Q&A / Feedback</p>
          <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_0.75fr] lg:items-end">
            <h2 className="text-3xl font-extrabold leading-tight md:text-5xl">
              เปิดรับคำถาม ข้อเสนอแนะ และมุมมองต่อการยกระดับทีมในระยะถัดไป
            </h2>
            <p className="text-lg leading-9 text-slate-700">
              ส่วนท้ายนี้ทำหน้าที่ปิดการนำเสนออย่างเป็นทางการ และเปิดพื้นที่ให้หัวหน้าถามคำถามหรือให้ feedback
              เกี่ยวกับผลงานที่ผ่านมาและทิศทางในอนาคต
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App