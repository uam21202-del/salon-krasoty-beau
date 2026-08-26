import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight, Menu, X, Star, Search, LogOut,
  Calendar, ClipboardList, Users, ChevronLeft, ChevronRight,
  CheckCircle, Clock,
} from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const SERVICE_CATEGORIES = [
  {
    category: "Маникюр / Педикюр",
    icon: "◈",
    items: [
      { id: 1, name: "Маникюр классический", price: 2500, duration: 60 },
      { id: 2, name: "Педикюр spa", price: 3200, duration: 75 },
      { id: 3, name: "Наращивание ногтей", price: 4500, duration: 120 },
    ],
  },
  {
    category: "Волосы",
    icon: "✦",
    items: [
      { id: 4, name: "Стрижка авторская", price: 4500, duration: 90 },
      { id: 5, name: "Окрашивание", price: 8000, duration: 120 },
      { id: 6, name: "Укладка", price: 2800, duration: 60 },
    ],
  },
  {
    category: "Лицо",
    icon: "✧",
    items: [
      { id: 7, name: "Косметологический уход", price: 5500, duration: 75 },
      { id: 8, name: "Биоревитализация", price: 9000, duration: 60 },
    ],
  },
  {
    category: "Брови / Макияж",
    icon: "⟡",
    items: [
      { id: 9, name: "Архитектура бровей", price: 3000, duration: 45 },
      { id: 10, name: "Вечерний макияж", price: 4000, duration: 60 },
    ],
  },
];

const SERVICE_HIGHLIGHTS = [
  { icon: "◈", name: "Маникюр", desc: "Уход за ногтями и кутикулой" },
  { icon: "✦", name: "Стрижка", desc: "Авторская техника и укладка" },
  { icon: "✧", name: "Косметология", desc: "Профессиональный уход за кожей" },
  { icon: "⟡", name: "Брови и макияж", desc: "Архитектура бровей, образ" },
  { icon: "✺", name: "Педикюр", desc: "Spa-уход и покрытие" },
  { icon: "✶", name: "Стилист", desc: "Окрашивание и восстановление" },
];

const SPECIALISTS = [
  { id: 1, name: "Аня Сорокина", role: "Мастер маникюра", rating: 4.9, reviews: 124, img: "photo-1534528741775-53994a69daeb" },
  { id: 2, name: "Мария Волкова", role: "Стилист-колорист", rating: 4.8, reviews: 98, img: "photo-1531746020798-e6953c6e8e04" },
  { id: 3, name: "Елена Карпова", role: "Косметолог", rating: 5.0, reviews: 87, img: "photo-1524504388940-b1c1722653e1" },
  { id: 4, name: "Ольга Нестерова", role: "Визажист", rating: 4.7, reviews: 156, img: "photo-1529626455594-4ff0802cfb7e" },
  { id: 5, name: "София Морозова", role: "Бровист", rating: 4.9, reviews: 203, img: "photo-1488426862026-3ee34a7d66df" },
];

const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "13:00", "13:30", "14:00", "14:30", "15:00",
  "15:30", "16:00", "16:30", "17:00", "17:30", "18:00",
];

const AVAILABLE_DAYS = [4, 5, 7, 8, 9, 10, 11, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24, 25, 28, 29, 30];

const APPOINTMENTS = [
  { time: "09:00", client: "Алина Козлова", phone: "+7 916 234-55-12", service: "Маникюр классический", specialist: "Аня Сорокина", status: "confirmed" },
  { time: "10:30", client: "Виктория Лебедева", phone: "+7 903 881-02-47", service: "Стрижка авторская", specialist: "Мария Волкова", status: "pending" },
  { time: "11:00", client: "Наталья Иванова", phone: "+7 925 667-33-90", service: "Косметологический уход", specialist: "Елена Карпова", status: "done" },
  { time: "12:30", client: "Диана Смирнова", phone: "+7 916 115-78-23", service: "Архитектура бровей", specialist: "София Морозова", status: "confirmed" },
  { time: "14:00", client: "Ксения Орлова", phone: "+7 903 442-91-56", service: "Педикюр spa", specialist: "Аня Сорокина", status: "pending" },
  { time: "15:30", client: "Анастасия Петрова", phone: "+7 925 773-44-18", service: "Окрашивание", specialist: "Мария Волкова", status: "done" },
  { time: "16:00", client: "Марина Соколова", phone: "+7 916 558-12-34", service: "Вечерний макияж", specialist: "Ольга Нестерова", status: "confirmed" },
  { time: "17:30", client: "Полина Белова", phone: "+7 903 229-67-81", service: "Биоревитализация", specialist: "Елена Карпова", status: "pending" },
];

const SCHEDULE: Record<string, { start: number; end: number; client: string; service: string }[]> = {
  "Аня Сорокина": [
    { start: 9, end: 10, client: "Алина К.", service: "Маникюр" },
    { start: 14, end: 15.25, client: "Ксения О.", service: "Педикюр" },
  ],
  "Мария Волкова": [
    { start: 10.5, end: 12, client: "Виктория Л.", service: "Стрижка" },
    { start: 15.5, end: 17.5, client: "Анастасия П.", service: "Окрашивание" },
  ],
  "Елена Карпова": [
    { start: 11, end: 12.25, client: "Наталья И.", service: "Косметология" },
    { start: 17.5, end: 18.5, client: "Полина Б.", service: "Биоревитализация" },
  ],
  "Ольга Нестерова": [
    { start: 16, end: 17, client: "Марина С.", service: "Макияж" },
  ],
  "София Морозова": [
    { start: 12.5, end: 13.25, client: "Диана С.", service: "Брови" },
  ],
};

// ─── Hooks ────────────────────────────────────────────────────────────────────

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Shared primitives ────────────────────────────────────────────────────────

function Reveal({ children, delay = 0, className = "" }: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView();
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

function GoldButton({ children, onClick, className = "", type = "button" }: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
}) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center justify-center gap-2 h-[52px] px-8 rounded-2xl bg-[#C8A873] text-white font-medium text-[15px] tracking-wide shadow-[0px_8px_24px_rgba(200,168,115,0.25)] hover:shadow-[0px_12px_32px_rgba(200,168,115,0.38)] transition-shadow duration-300 cursor-pointer ${className}`}
    >
      {children}
    </motion.button>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={11}
          className={i <= Math.round(rating) ? "fill-[#C8A873] text-[#C8A873]" : "fill-[#E5E5E5] text-[#E5E5E5]"}
        />
      ))}
    </div>
  );
}

// ─── CLIENT: Nav ──────────────────────────────────────────────────────────────

function Nav({ onBook, mobileOpen, setMobileOpen }: {
  onBook: () => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/80 backdrop-blur-2xl border-b border-black/[0.04] shadow-[0_1px_24px_rgba(0,0,0,0.04)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1120px] mx-auto px-8 flex items-center justify-between h-[68px]">
          <div className="text-[22px] font-light tracking-[0.14em] text-[#1A1A1A]">BEAU</div>
          <div />
          <div className="flex items-center gap-4">
            <AnimatePresence>
              {scrolled && (
                <motion.button
                  key="nav-cta"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  onClick={onBook}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="hidden md:inline-flex items-center gap-2 h-10 px-6 rounded-xl bg-[#C8A873] text-white text-[13px] font-medium tracking-wide shadow-[0px_4px_16px_rgba(200,168,115,0.28)] hover:shadow-[0px_8px_24px_rgba(200,168,115,0.4)] transition-shadow duration-300 cursor-pointer"
                >
                  Записаться
                </motion.button>
              )}
            </AnimatePresence>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden w-9 h-9 flex items-center justify-center text-[#1A1A1A] cursor-pointer"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", mass: 1, stiffness: 200, damping: 26 }}
            className="fixed inset-0 z-40 bg-white/96 backdrop-blur-2xl flex flex-col pt-24 px-8 pb-12"
          >
            {["О салоне", "Услуги", "Специалисты"].map((item, i) => (
              <motion.a
                key={item}
                href="#"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 + 0.1, duration: 0.4 }}
                className="text-[32px] font-light text-[#1A1A1A] py-5 border-b border-[#E5E5E5]"
                onClick={() => setMobileOpen(false)}
              >
                {item}
              </motion.a>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.4 }}
              className="mt-10"
            >
              <GoldButton
                onClick={() => { setMobileOpen(false); onBook(); }}
                className="w-full"
              >
                Записаться <ArrowRight size={16} />
              </GoldButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── CLIENT: Hero ─────────────────────────────────────────────────────────────

function HeroSection({ onBook }: { onBook: () => void }) {
  const [pulse, setPulse] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPulse(true);
      setTimeout(() => setPulse(false), 900);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const handler = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-[#EDE9E3]"
        style={{ transform: `translateY(${scrollY * 0.32}px)`, willChange: "transform" }}
      >
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1440&h=1080&fit=crop&auto=format"
          alt="Интерьер салона красоты BEAU"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAFA]/30 via-[#FAFAFA]/10 to-[#FAFAFA]/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAFAFA]/20 to-transparent" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-3xl">
        <div className="absolute inset-0 -mx-10 -my-8 rounded-[32px] bg-black/55 backdrop-blur-md" />
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-white/60 mb-8 font-medium">
            Москва · Патриаршие пруды
          </p>
          <h1
            className="font-light text-white mb-5 leading-[1.04]"
            style={{ fontSize: "clamp(52px, 8vw, 80px)", letterSpacing: "-0.018em" }}
          >
            BEAU
          </h1>
          <p className="text-[20px] font-light text-white/80 mb-14 tracking-[0.04em]">
            эстетика тишины и мастерства
          </p>

          <motion.button
            onClick={onBook}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            animate={
              pulse
                ? {
                    boxShadow: [
                      "0px 8px 24px rgba(200,168,115,0.28)",
                      "0px 8px 48px rgba(200,168,115,0.55)",
                      "0px 8px 24px rgba(200,168,115,0.28)",
                    ],
                  }
                : {}
            }
            transition={{ duration: 0.85 }}
            className="inline-flex items-center gap-3 h-[52px] px-10 rounded-2xl bg-[#C8A873] text-white font-medium text-[15px] tracking-wide shadow-[0px_8px_24px_rgba(200,168,115,0.28)] transition-shadow duration-300 cursor-pointer"
          >
            Записаться <ArrowRight size={16} />
          </motion.button>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-px h-14 bg-gradient-to-b from-[#C8A873]/80 to-transparent mx-auto" />
      </motion.div>
    </section>
  );
}

// ─── CLIENT: About ────────────────────────────────────────────────────────────

function AboutSection() {
  return (
    <section className="py-36 max-w-[1120px] mx-auto px-8">
      <div className="grid md:grid-cols-2 gap-16 lg:gap-28 items-center">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A873] mb-7 font-medium">О нас</p>
          <h2
            className="text-[40px] font-light leading-[1.14] text-[#1A1A1A] mb-9"
            style={{ letterSpacing: "-0.012em" }}
          >
            Место, где<br />время замедляется
          </h2>
          <div className="space-y-5">
            <p className="text-[17px] text-[#6E6E6E] leading-[1.72]">
              BEAU — это не просто салон. Это пространство, спроектированное вокруг вашего комфорта. Каждая деталь интерьера, каждый аромат и звук выбраны так, чтобы вы почувствовали себя дома.
            </p>
            <p className="text-[17px] text-[#6E6E6E] leading-[1.72]">
              Наши мастера — художники, которые относятся к своему делу как к искусству. Многолетний опыт, постоянное обучение, безграничная любовь к профессии.
            </p>
            <p className="text-[17px] text-[#6E6E6E] leading-[1.72]">
              Мы используем только проверенные материалы премиум-класса, бережно относясь к вашей коже и волосам.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative">
            <div className="aspect-[4/5] rounded-[28px] overflow-hidden bg-[#EDE9E3]">
              <img
                src="https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=700&h=900&fit=crop&auto=format"
                alt="Детали мастерства"
                className="w-full h-full object-cover"
                style={{ filter: "saturate(0.85)" }}
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-white/85 backdrop-blur-xl rounded-[20px] p-6 border border-black/[0.04] shadow-[0_8px_32px_rgba(0,0,0,0.06)]">
              <p className="text-[42px] font-light text-[#1A1A1A] leading-none mb-1">8+</p>
              <p className="text-[12px] text-[#6E6E6E] font-medium tracking-[0.12em] uppercase">лет мастерства</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── CLIENT: Services ─────────────────────────────────────────────────────────

function ServicesSection({ onBook }: { onBook: () => void }) {
  return (
    <section className="py-36 bg-white/40">
      <div className="max-w-[1120px] mx-auto px-8">
        <Reveal>
          <div className="text-center mb-16">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A873] mb-5 font-medium">Услуги</p>
            <h2
              className="text-[40px] font-light text-[#1A1A1A]"
              style={{ letterSpacing: "-0.012em" }}
            >
              Всё для вашей красоты
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICE_HIGHLIGHTS.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.07}>
              <motion.div
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ type: "spring", mass: 1, stiffness: 260, damping: 22 }}
                onClick={onBook}
                className="group relative bg-white/60 backdrop-blur-xl rounded-[28px] p-8 border border-black/[0.04] cursor-pointer"
                style={{ boxShadow: "0 2px 20px rgba(0,0,0,0.04)" }}
              >
                <div className="text-[28px] mb-6 text-[#1A1A1A] group-hover:text-[#C8A873] transition-colors duration-400">
                  {s.icon}
                </div>
                <h3 className="text-[20px] font-medium text-[#1A1A1A] mb-2">{s.name}</h3>
                <p className="text-[15px] text-[#6E6E6E] mb-7 leading-relaxed">{s.desc}</p>
                <div className="flex items-center gap-2 text-[#C8A873]">
                  <span className="text-[12px] font-medium tracking-[0.1em] uppercase">Подробнее</span>
                  <motion.span
                    className="inline-block"
                    initial={{ x: 0 }}
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  >
                    <ArrowRight size={13} />
                  </motion.span>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CLIENT: Specialists ──────────────────────────────────────────────────────

function SpecialistsSection({ onBook }: { onBook: () => void }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-36">
      <div className="max-w-[1120px] mx-auto px-8 mb-14">
        <Reveal>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A873] mb-5 font-medium">Команда</p>
              <h2
                className="text-[40px] font-light text-[#1A1A1A]"
                style={{ letterSpacing: "-0.012em" }}
              >
                Наши мастера
              </h2>
            </div>
          </div>
        </Reveal>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-8 overflow-x-auto pl-8 pb-4"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {SPECIALISTS.map((spec, i) => (
          <motion.div
            key={spec.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 + 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="group flex-none w-[220px] cursor-pointer text-center"
            onClick={onBook}
          >
            <div className="relative mb-5 flex justify-center">
              <div className="w-[120px] h-[120px] rounded-full overflow-hidden bg-[#EDE9E3] ring-[1.5px] ring-transparent group-hover:ring-[#C8A873] transition-all duration-400">
                <img
                  src={`https://images.unsplash.com/${spec.img}?w=240&h=240&fit=crop&crop=face&auto=format`}
                  alt={spec.name}
                  className="w-full h-full object-cover grayscale-[25%] group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
            <p className="text-[17px] font-medium text-[#1A1A1A] mb-1">{spec.name}</p>
            <p className="text-[13px] text-[#6E6E6E] mb-3 tracking-wide">{spec.role}</p>
            <div className="flex items-center justify-center gap-2">
              <Stars rating={spec.rating} />
              <span className="text-[12px] text-[#6E6E6E]">{spec.rating}</span>
            </div>
          </motion.div>
        ))}
        <div className="flex-none w-8" />
      </div>
    </section>
  );
}

// ─── CLIENT: Booking ──────────────────────────────────────────────────────────

type BookingItem = { id: number; name: string; price: number; duration: number };

function BookingSection({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState(false);
  const [selectedService, setSelectedService] = useState<BookingItem | null>(null);
  const [selectedSpecialist, setSelectedSpecialist] = useState<(typeof SPECIALISTS)[0] | null>(null);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen flex items-center justify-center bg-[#FAFAFA] px-6"
      >
        <div className="text-center max-w-sm">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", mass: 1, stiffness: 200, damping: 16, delay: 0.1 }}
            className="w-20 h-20 rounded-full bg-[#C8A873]/12 flex items-center justify-center mx-auto mb-9"
          >
            <CheckCircle className="text-[#C8A873]" size={36} />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
            <h2 className="text-[34px] font-light text-[#1A1A1A] mb-3" style={{ letterSpacing: "-0.012em" }}>
              Ждём вас
            </h2>
            <p className="text-[17px] text-[#6E6E6E] leading-relaxed mb-2">
              {selectedSpecialist?.name} · {selectedService?.name}
            </p>
            <p className="text-[15px] text-[#C8A873] font-medium mb-12">
              {selectedDay} июля 2026, {selectedTime}
            </p>
            <button
              onClick={onClose}
              className="text-[14px] text-[#6E6E6E] underline underline-offset-4 hover:text-[#1A1A1A] transition-colors cursor-pointer"
            >
              Вернуться на главную
            </button>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-24 pb-32 px-6">
      <div className="max-w-[640px] mx-auto">
        <button
          onClick={onClose}
          className="flex items-center gap-2 text-[14px] text-[#6E6E6E] hover:text-[#1A1A1A] transition-colors mb-10 cursor-pointer"
        >
          <ChevronLeft size={16} /> Главная
        </button>

        {/* Progress bar */}
        <div className="flex items-center gap-2 mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-medium transition-all duration-300 ${
                  step > s
                    ? "bg-[#C8A873] text-white"
                    : step === s
                    ? "bg-[#C8A873] text-white shadow-[0_0_0_4px_rgba(200,168,115,0.2)]"
                    : "bg-[#F0F0F0] text-[#6E6E6E]"
                }`}
              >
                {step > s ? <CheckCircle size={14} /> : s}
              </div>
              {s < 3 && (
                <div
                  className={`w-16 h-px transition-all duration-500 ${step > s ? "bg-[#C8A873]" : "bg-[#E5E5E5]"}`}
                />
              )}
            </div>
          ))}
          <span className="ml-3 text-[13px] text-[#6E6E6E] font-medium">
            {step === 1 ? "Выбор услуги" : step === 2 ? "Специалист" : "Дата и время"}
          </span>
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1 */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="text-[32px] font-light text-[#1A1A1A] mb-9" style={{ letterSpacing: "-0.01em" }}>
                Выберите услугу
              </h2>
              {SERVICE_CATEGORIES.map((cat) => (
                <div key={cat.category} className="mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xl">{cat.icon}</span>
                    <h3 className="text-[17px] font-medium text-[#1A1A1A]">{cat.category}</h3>
                  </div>
                  <div className="space-y-3">
                    {cat.items.map((item) => (
                      <motion.button
                        key={item.id}
                        onClick={() => setSelectedService(item)}
                        whileHover={{ scale: 1.01 }}
                        transition={{ type: "spring", stiffness: 300, damping: 22 }}
                        className={`w-full text-left p-5 rounded-2xl border transition-all duration-250 cursor-pointer ${
                          selectedService?.id === item.id
                            ? "border-[#C8A873] bg-[#C8A873]/[0.05] shadow-[0_0_0_1.5px_#C8A873]"
                            : "border-[#E8E8E8] bg-white hover:border-[#C8A873]/40"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[17px] font-medium text-[#1A1A1A]">{item.name}</span>
                          <div className="text-right">
                            <p className="text-[17px] font-medium text-[#1A1A1A]">
                              {item.price.toLocaleString("ru-RU")} ₽
                            </p>
                            <p className="text-[12px] text-[#6E6E6E] flex items-center gap-1 justify-end mt-0.5">
                              <Clock size={11} /> {item.duration} мин
                            </p>
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              ))}
              <div className="mt-8">
                <GoldButton
                  onClick={() => selectedService && setStep(2)}
                  className={`w-full ${!selectedService ? "opacity-40 pointer-events-none" : ""}`}
                >
                  Далее <ArrowRight size={16} />
                </GoldButton>
              </div>
            </motion.div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="text-[32px] font-light text-[#1A1A1A] mb-9" style={{ letterSpacing: "-0.01em" }}>
                Выберите специалиста
              </h2>
              <div className="space-y-3">
                {SPECIALISTS.map((spec) => (
                  <motion.button
                    key={spec.id}
                    onClick={() => setSelectedSpecialist(spec)}
                    whileHover={{ scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    className={`w-full text-left p-5 rounded-2xl border transition-all duration-250 cursor-pointer flex items-center gap-5 ${
                      selectedSpecialist?.id === spec.id
                        ? "border-[#C8A873] bg-[#C8A873]/[0.05] shadow-[0_0_0_1.5px_#C8A873]"
                        : "border-[#E8E8E8] bg-white hover:border-[#C8A873]/40"
                    }`}
                  >
                    <div className="w-14 h-14 rounded-full overflow-hidden flex-none bg-[#EDE9E3]">
                      <img
                        src={`https://images.unsplash.com/${spec.img}?w=112&h=112&fit=crop&crop=face&auto=format`}
                        alt={spec.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-[17px] font-medium text-[#1A1A1A]">{spec.name}</p>
                      <p className="text-[14px] text-[#6E6E6E] mb-1">{spec.role}</p>
                      <div className="flex items-center gap-2">
                        <Stars rating={spec.rating} />
                        <span className="text-[12px] text-[#6E6E6E]">{spec.rating} · {spec.reviews} отзывов</span>
                      </div>
                    </div>
                    {selectedSpecialist?.id === spec.id && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 300, damping: 16 }}
                      >
                        <CheckCircle className="text-[#C8A873]" size={20} />
                      </motion.div>
                    )}
                  </motion.button>
                ))}
              </div>
              <div className="flex gap-4 mt-8">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 h-[52px] rounded-2xl border border-[#E5E5E5] text-[#6E6E6E] font-medium text-[15px] hover:border-[#1A1A1A] hover:text-[#1A1A1A] transition-all duration-200 cursor-pointer"
                >
                  Назад
                </button>
                <GoldButton
                  onClick={() => selectedSpecialist && setStep(3)}
                  className={`flex-1 ${!selectedSpecialist ? "opacity-40 pointer-events-none" : ""}`}
                >
                  Далее <ArrowRight size={16} />
                </GoldButton>
              </div>
            </motion.div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="text-[32px] font-light text-[#1A1A1A] mb-9" style={{ letterSpacing: "-0.01em" }}>
                Дата и время
              </h2>

              {/* Calendar */}
              <div className="bg-white rounded-[24px] border border-[#E8E8E8] p-6 mb-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-[17px] font-medium text-[#1A1A1A]">Июль 2026</h3>
                </div>
                <div className="grid grid-cols-7 mb-2">
                  {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((d) => (
                    <div key={d} className="text-center text-[11px] font-medium text-[#6E6E6E] py-2 uppercase tracking-[0.08em]">
                      {d}
                    </div>
                  ))}
                </div>
                {/* July 2026 starts Wednesday = offset 2 */}
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: 2 }).map((_, i) => <div key={`pad-${i}`} />)}
                  {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
                    const available = AVAILABLE_DAYS.includes(day);
                    const selected = selectedDay === day;
                    const past = day < 4;
                    return (
                      <button
                        key={day}
                        disabled={!available || past}
                        onClick={() => { setSelectedDay(day); setSelectedTime(null); }}
                        className={`aspect-square rounded-xl text-[14px] font-medium transition-all duration-200 cursor-pointer ${
                          selected
                            ? "bg-[#C8A873] text-white shadow-[0_4px_12px_rgba(200,168,115,0.32)]"
                            : available && !past
                            ? "text-[#1A1A1A] hover:bg-[#C8A873]/12 hover:text-[#C8A873]"
                            : "text-[#D5D5D5] cursor-not-allowed"
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time slots */}
              <AnimatePresence>
                {selectedDay && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                    className="mb-6"
                  >
                    <p className="text-[12px] font-medium text-[#6E6E6E] mb-4 uppercase tracking-[0.1em]">
                      Доступное время — {selectedDay} июля
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {TIME_SLOTS.map((t) => {
                        const sel = selectedTime === t;
                        return (
                          <motion.button
                            key={t}
                            onClick={() => setSelectedTime(t)}
                            whileHover={{ scale: 1.06 }}
                            whileTap={{ scale: 0.96 }}
                            className={`px-4 py-2 rounded-full text-[14px] font-medium transition-all duration-200 cursor-pointer ${
                              sel
                                ? "bg-[#C8A873] text-white shadow-[0_4px_12px_rgba(200,168,115,0.32)]"
                                : "bg-white border border-[#E5E5E5] text-[#1A1A1A] hover:border-[#C8A873]/50"
                            }`}
                          >
                            {t}
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Summary */}
              <AnimatePresence>
                {selectedDay && selectedTime && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/80 backdrop-blur-xl rounded-[20px] border border-[#E8E8E8] p-6 mb-6"
                  >
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#C8A873] font-medium mb-5">
                      Ваша запись
                    </p>
                    <div className="space-y-3">
                      {[
                        ["Услуга", selectedService?.name ?? ""],
                        ["Мастер", selectedSpecialist?.name ?? ""],
                        ["Дата", `${selectedDay} июля 2026, ${selectedTime}`],
                      ].map(([label, value]) => (
                        <div key={label} className="flex justify-between">
                          <span className="text-[15px] text-[#6E6E6E]">{label}</span>
                          <span className="text-[15px] font-medium text-[#1A1A1A]">{value}</span>
                        </div>
                      ))}
                      <div className="h-px bg-[#E5E5E5] my-1" />
                      <div className="flex justify-between">
                        <span className="text-[15px] text-[#6E6E6E]">Стоимость</span>
                        <span className="text-[17px] font-medium text-[#1A1A1A]">
                          {(selectedService?.price ?? 0).toLocaleString("ru-RU")} ₽
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 h-[52px] rounded-2xl border border-[#E5E5E5] text-[#6E6E6E] font-medium text-[15px] hover:border-[#1A1A1A] hover:text-[#1A1A1A] transition-all duration-200 cursor-pointer"
                >
                  Назад
                </button>
                <GoldButton
                  onClick={() => selectedDay && selectedTime && setSuccess(true)}
                  className={`flex-1 ${!selectedDay || !selectedTime ? "opacity-40 pointer-events-none" : ""}`}
                >
                  Подтвердить запись
                </GoldButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ─── CLIENT: Footer ───────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-[#1A1A1A] py-16">
      <div className="max-w-[1120px] mx-auto px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="text-[22px] font-light tracking-[0.14em] text-white mb-2">BEAU</p>
            <p className="text-[14px] text-white/40">Москва, ул. Малая Бронная, 22</p>
          </div>
          <div className="flex items-center gap-8 flex-wrap">
            {["Instagram", "Telegram", "+7 495 000-00-00"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-[14px] text-white/40 hover:text-white/80 transition-colors duration-200"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
        <div className="h-px bg-white/[0.06] mt-12 mb-6" />
        <p className="text-[13px] text-white/20">© 2026 BEAU. Все права защищены.</p>
      </div>
    </footer>
  );
}

// ─── CLIENT: Site ─────────────────────────────────────────────────────────────

function ClientSite() {
  const [page, setPage] = useState<"home" | "booking">("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div>
      <Nav
        onBook={() => setPage("booking")}
        mobileOpen={mobileMenuOpen}
        setMobileOpen={setMobileMenuOpen}
      />
      <AnimatePresence mode="wait">
        {page === "home" ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <HeroSection onBook={() => setPage("booking")} />
            <AboutSection />
            <ServicesSection onBook={() => setPage("booking")} />
            <SpecialistsSection onBook={() => setPage("booking")} />
            <Footer />
          </motion.div>
        ) : (
          <motion.div
            key="booking"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <BookingSection onClose={() => setPage("home")} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── ADMIN: Login ─────────────────────────────────────────────────────────────

function AdminLogin({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState("admin@beau.ru");
  const [password, setPassword] = useState("");
  const [shake, setShake] = useState(false);
  const [focusEmail, setFocusEmail] = useState(false);
  const [focusPass, setFocusPass] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "beau2026") {
      onLogin();
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 600);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[440px]"
      >
        <div className="text-center mb-10">
          <p className="text-[26px] font-light tracking-[0.16em] text-[#1A1A1A] mb-1">BEAU</p>
          <p className="text-[13px] text-[#6E6E6E] tracking-[0.06em]">Панель управления</p>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          animate={shake ? { x: [0, -10, 10, -8, 8, -4, 4, 0] } : {}}
          transition={{ duration: 0.5, type: "tween" }}
          className="bg-white/72 backdrop-blur-2xl rounded-[28px] p-10 border border-black/[0.05]"
          style={{ boxShadow: "0 8px 48px rgba(0,0,0,0.06)" }}
        >
          <div className="space-y-5 mb-8">
            {[
              {
                label: "Email",
                type: "email",
                value: email,
                setter: setEmail,
                focused: focusEmail,
                setFocused: setFocusEmail,
                placeholder: "admin@beau.ru",
              },
              {
                label: "Пароль",
                type: "password",
                value: password,
                setter: setPassword,
                focused: focusPass,
                setFocused: setFocusPass,
                placeholder: "••••••••",
              },
            ].map((field) => (
              <div key={field.label}>
                <label className="text-[12px] font-medium text-[#6E6E6E] block mb-2 uppercase tracking-[0.1em]">
                  {field.label}
                </label>
                <div
                  className={`h-12 rounded-2xl border overflow-hidden transition-all duration-300 ${
                    field.focused
                      ? "border-[#C8A873] shadow-[0_0_0_3px_rgba(200,168,115,0.14)]"
                      : "border-[#E8E8E8]"
                  }`}
                >
                  <input
                    type={field.type}
                    value={field.value}
                    onChange={(e) => field.setter(e.target.value)}
                    onFocus={() => field.setFocused(true)}
                    onBlur={() => field.setFocused(false)}
                    placeholder={field.placeholder}
                    className="w-full h-full px-4 bg-[#F8F8F8] text-[#1A1A1A] text-[15px] outline-none"
                  />
                </div>
              </div>
            ))}
          </div>

          <GoldButton type="submit" className="w-full">
            Войти
          </GoldButton>
          <p className="text-center text-[12px] text-[#6E6E6E] mt-5">
            Подсказка: пароль — <span className="font-medium text-[#1A1A1A]">beau2026</span>
          </p>
        </motion.form>
      </motion.div>
    </div>
  );
}

// ─── ADMIN: Sidebar ────────────────────────────────────────────────────────────

function AdminSidebar({ section, setSection, onLogout }: {
  section: string;
  setSection: (s: string) => void;
  onLogout: () => void;
}) {
  const navItems = [
    { id: "dashboard", label: "Расписание", icon: Calendar },
    { id: "appointments", label: "Записи", icon: ClipboardList },
    { id: "specialists", label: "Специалисты", icon: Users },
  ];

  return (
    <aside className="w-[260px] flex-none h-screen sticky top-0 bg-white/70 backdrop-blur-2xl border-r border-black/[0.04] flex flex-col z-10">
      <div className="px-8 py-8">
        <p className="text-[20px] font-light tracking-[0.16em] text-[#1A1A1A]">BEAU</p>
        <p className="text-[11px] text-[#6E6E6E] uppercase tracking-[0.16em] mt-1">Администратор</p>
      </div>
      <div className="h-px bg-[#E8E8E8] mx-6" />
      <nav className="flex-1 p-4 pt-5 space-y-1">
        {navItems.map((item) => {
          const active = section === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setSection(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[15px] transition-all duration-200 cursor-pointer ${
                active
                  ? "bg-[#C8A873]/10 text-[#C8A873] font-medium"
                  : "text-[#6E6E6E] hover:bg-[#F5F5F5] hover:text-[#1A1A1A]"
              }`}
            >
              <div
                className={`w-1.5 h-1.5 rounded-full flex-none transition-all duration-200 ${
                  active ? "bg-[#C8A873]" : "bg-transparent"
                }`}
              />
              <Icon size={16} />
              {item.label}
            </button>
          );
        })}
      </nav>
      <div className="p-5 pt-0">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[14px] text-[#6E6E6E] hover:text-[#1A1A1A] hover:bg-[#F5F5F5] transition-colors duration-200 cursor-pointer"
        >
          <LogOut size={15} />
          Выйти
        </button>
      </div>
    </aside>
  );
}

// ─── ADMIN: Dashboard ──────────────────────────────────────────────────────────

function DashboardView() {
  const dayStart = 8;
  const dayEnd = 20;
  const totalH = dayEnd - dayStart;
  const hours = Array.from({ length: totalH + 1 }, (_, i) => i + dayStart);

  function pct(h: number) {
    return ((h - dayStart) / totalH) * 100;
  }

  return (
    <div className="p-8 lg:p-12 flex-1 overflow-auto">
      <div className="mb-8">
        <p className="text-[11px] text-[#C8A873] uppercase tracking-[0.18em] font-medium mb-1">Сегодня</p>
        <h1 className="text-[34px] font-light text-[#1A1A1A]" style={{ letterSpacing: "-0.012em" }}>
          3 июля 2026
        </h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Записей сегодня", value: "8" },
          { label: "Свободных окон", value: "12" },
          { label: "Выручка (план)", value: "38 200 ₽" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white/60 backdrop-blur-xl rounded-[20px] border border-black/[0.04] p-5"
          >
            <p className="text-[28px] font-light text-[#1A1A1A] mb-1">{stat.value}</p>
            <p className="text-[13px] text-[#6E6E6E]">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div
        className="bg-white/60 backdrop-blur-xl rounded-[24px] border border-black/[0.04] p-6 overflow-x-auto"
      >
        <div className="min-w-[700px]">
          {/* Hour labels */}
          <div className="flex mb-3 pl-[116px]">
            {hours.map((h) => (
              <div key={h} className="flex-1 text-[11px] text-[#6E6E6E] font-medium">
                {h}:00
              </div>
            ))}
          </div>

          {/* Rows */}
          {Object.entries(SCHEDULE).map(([name, slots], idx, arr) => (
            <div
              key={name}
              className={`flex items-center gap-4 py-3 ${idx < arr.length - 1 ? "border-b border-[#F0F0F0]" : ""}`}
            >
              <div className="w-[108px] flex-none pr-2">
                <p className="text-[13px] font-medium text-[#1A1A1A] leading-tight">{name.split(" ")[0]}</p>
                <p className="text-[11px] text-[#6E6E6E]">{name.split(" ")[1]}</p>
              </div>
              <div className="flex-1 relative h-9">
                {/* Grid lines */}
                <div className="absolute inset-0 flex">
                  {hours.map((h) => (
                    <div key={h} className="flex-1 border-l border-[#F0F0F0] first:border-l-0" />
                  ))}
                </div>
                {/* Booked blocks */}
                {slots.map((slot, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ opacity: 0.85 }}
                    className="absolute top-0.5 bottom-0.5 rounded-[8px] bg-[#C8A873]/18 flex items-center px-2 overflow-hidden cursor-pointer"
                    style={{
                      left: `${pct(slot.start)}%`,
                      width: `${pct(slot.end) - pct(slot.start)}%`,
                    }}
                  >
                    <span className="text-[11px] font-medium text-[#8B6E43] truncate">{slot.client}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── ADMIN: Appointments ──────────────────────────────────────────────────────

function AppointmentsView() {
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [filter, setFilter] = useState<"all" | "pending" | "confirmed" | "done">("all");

  const STATUS_LABEL: Record<string, string> = {
    pending: "Ожидает",
    confirmed: "Подтверждена",
    done: "Выполнена",
  };
  const STATUS_STYLE: Record<string, string> = {
    pending: "bg-[#C8A873]/15 text-[#9E7A43]",
    confirmed: "bg-[#7A9E8E]/12 text-[#4A7060]",
    done: "bg-[#E8E8E8] text-[#6E6E6E]",
  };

  const filtered = APPOINTMENTS.filter((a) => {
    const q = search.toLowerCase();
    const matchSearch = !search || a.client.toLowerCase().includes(q) || a.service.toLowerCase().includes(q);
    const matchFilter = filter === "all" || a.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="p-8 lg:p-12 flex-1 overflow-auto">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-[11px] text-[#C8A873] uppercase tracking-[0.18em] font-medium mb-1">Журнал</p>
          <h1 className="text-[34px] font-light text-[#1A1A1A]" style={{ letterSpacing: "-0.012em" }}>
            Записи
          </h1>
        </div>
        <motion.button
          onClick={() => { setSearchOpen(!searchOpen); if (searchOpen) setSearch(""); }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 h-10 px-4 rounded-xl bg-white/60 backdrop-blur-xl border border-[#E5E5E5] text-[14px] text-[#6E6E6E] hover:text-[#1A1A1A] transition-colors duration-200 cursor-pointer"
        >
          <Search size={15} />
          Поиск
        </motion.button>
      </div>

      {/* Filter bar */}
      <div className="bg-white/60 backdrop-blur-xl rounded-[20px] border border-black/[0.04] p-4 mb-5 flex flex-wrap items-center gap-3">
        <AnimatePresence>
          {searchOpen && (
            <motion.input
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 210, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Клиент или услуга..."
              className="h-9 px-3 rounded-xl bg-[#F5F5F5] text-[14px] text-[#1A1A1A] outline-none border border-transparent focus:border-[#C8A873] transition-colors"
              autoFocus
            />
          )}
        </AnimatePresence>
        <div className="flex gap-2 flex-wrap">
          {(["all", "pending", "confirmed", "done"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`h-9 px-4 rounded-xl text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                filter === f
                  ? "bg-[#C8A873] text-white shadow-[0_2px_8px_rgba(200,168,115,0.28)]"
                  : "bg-[#F5F5F5] text-[#6E6E6E] hover:text-[#1A1A1A]"
              }`}
            >
              {f === "all" ? "Все" : STATUS_LABEL[f]}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div
        className="bg-white/60 backdrop-blur-xl rounded-[24px] border border-black/[0.04] overflow-hidden"
      >
        <div className="grid grid-cols-[72px_1fr_1fr_1fr_120px] border-b border-[#F0F0F0]">
          {["Время", "Клиент", "Услуга", "Специалист", "Статус"].map((col) => (
            <div key={col} className="px-5 py-4 text-[11px] font-medium text-[#6E6E6E] uppercase tracking-[0.1em]">
              {col}
            </div>
          ))}
        </div>

        {filtered.map((a, i) => (
          <div
            key={i}
            className={`grid grid-cols-[72px_1fr_1fr_1fr_120px] transition-colors duration-150 hover:bg-[#C8A873]/[0.03] ${
              i < filtered.length - 1 ? "border-b border-[#F5F5F5]" : ""
            } ${i % 2 === 1 ? "bg-black/[0.012]" : ""}`}
          >
            <div className="px-5 py-4 flex items-center">
              <span className="text-[15px] font-medium text-[#1A1A1A]">{a.time}</span>
            </div>
            <div className="px-5 py-4 flex items-center">
              <div>
                <p className="text-[15px] font-medium text-[#1A1A1A]">{a.client}</p>
                <p className="text-[12px] text-[#6E6E6E]">{a.phone}</p>
              </div>
            </div>
            <div className="px-5 py-4 flex items-center">
              <span className="text-[15px] text-[#1A1A1A]">{a.service}</span>
            </div>
            <div className="px-5 py-4 flex items-center">
              <span className="text-[15px] text-[#6E6E6E]">{a.specialist}</span>
            </div>
            <div className="px-5 py-4 flex items-center">
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-[12px] font-medium ${STATUS_STYLE[a.status]}`}>
                {STATUS_LABEL[a.status]}
              </span>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="py-16 text-center text-[15px] text-[#6E6E6E]">Записей не найдено</div>
        )}
      </div>
    </div>
  );
}

// ─── ADMIN: Specialists View ──────────────────────────────────────────────────

function SpecialistsView() {
  return (
    <div className="p-8 lg:p-12 flex-1 overflow-auto">
      <div className="mb-8">
        <p className="text-[11px] text-[#C8A873] uppercase tracking-[0.18em] font-medium mb-1">Команда</p>
        <h1 className="text-[34px] font-light text-[#1A1A1A]" style={{ letterSpacing: "-0.012em" }}>
          Специалисты
        </h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SPECIALISTS.map((spec) => (
          <motion.div
            key={spec.id}
            whileHover={{ y: -2 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="bg-white/60 backdrop-blur-xl rounded-[24px] border border-black/[0.04] p-6 flex items-center gap-5"
          >
            <div className="w-16 h-16 rounded-full overflow-hidden flex-none bg-[#EDE9E3]">
              <img
                src={`https://images.unsplash.com/${spec.img}?w=128&h=128&fit=crop&crop=face&auto=format`}
                alt={spec.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[17px] font-medium text-[#1A1A1A] truncate">{spec.name}</p>
              <p className="text-[13px] text-[#6E6E6E] mb-2">{spec.role}</p>
              <div className="flex items-center gap-2">
                <Stars rating={spec.rating} />
                <span className="text-[12px] text-[#6E6E6E]">{spec.reviews} отзывов</span>
              </div>
            </div>
            <div className="flex-none text-right">
              <p className="text-[20px] font-light text-[#C8A873]">{spec.rating}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── ADMIN: Site ──────────────────────────────────────────────────────────────

function AdminSite() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [section, setSection] = useState("dashboard");

  return (
    <AnimatePresence mode="wait">
      {!loggedIn ? (
        <motion.div
          key="login"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <AdminLogin onLogin={() => setLoggedIn(true)} />
        </motion.div>
      ) : (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="flex h-screen overflow-hidden bg-[#F5F4F2]"
        >
          <AdminSidebar
            section={section}
            setSection={setSection}
            onLogout={() => setLoggedIn(false)}
          />
          <main className="flex-1 overflow-auto">
            <AnimatePresence mode="wait">
              {section === "dashboard" && (
                <motion.div
                  key="dash"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="flex-1"
                >
                  <DashboardView />
                </motion.div>
              )}
              {section === "appointments" && (
                <motion.div
                  key="appts"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="flex-1"
                >
                  <AppointmentsView />
                </motion.div>
              )}
              {section === "specialists" && (
                <motion.div
                  key="specs"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="flex-1"
                >
                  <SpecialistsView />
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [view, setView] = useState<"client" | "admin">("client");

  return (
    <div className="min-h-screen bg-[#FAFAFA]" style={{ fontFamily: "'Inter', -apple-system, sans-serif" }}>
      {/* Mode switcher */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[200] flex gap-1 p-1 rounded-full bg-white/90 backdrop-blur-xl border border-black/[0.05] shadow-[0_2px_16px_rgba(0,0,0,0.06)]">
        <button
          onClick={() => setView("client")}
          className={`px-5 py-1.5 rounded-full text-[12px] font-medium transition-all duration-300 cursor-pointer ${
            view === "client"
              ? "bg-[#C8A873] text-white shadow-[0_2px_8px_rgba(200,168,115,0.3)]"
              : "text-[#6E6E6E] hover:text-[#1A1A1A]"
          }`}
        >
          Клиент
        </button>
        <button
          onClick={() => setView("admin")}
          className={`px-5 py-1.5 rounded-full text-[12px] font-medium transition-all duration-300 cursor-pointer ${
            view === "admin"
              ? "bg-[#C8A873] text-white shadow-[0_2px_8px_rgba(200,168,115,0.3)]"
              : "text-[#6E6E6E] hover:text-[#1A1A1A]"
          }`}
        >
          Администратор
        </button>
      </div>

      <AnimatePresence mode="wait">
        {view === "client" ? (
          <motion.div
            key="client"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ClientSite />
          </motion.div>
        ) : (
          <motion.div
            key="admin"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <AdminSite />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
