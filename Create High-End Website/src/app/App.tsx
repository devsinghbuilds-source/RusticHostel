import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { Menu, X, ArrowRight, Calendar, Users, BedDouble, ChevronDown, ChevronLeft, ChevronRight, Plus, Minus } from "lucide-react";

// Image imports from design
import imgHero from "@/imports/MacBookAir5/1069a363d0b05438129bbfe32fd31023a328e9b0.png";
import imgLogo from "@/imports/MacBookAir5/48c4a1315496699c79d04b06478caecedebe1dfd.png";
import imgImage25 from "@/imports/MacBookAir5/28753fce792ca8217e17128624dfb38663dd4bd5.png";
import imgImage26 from "@/imports/MacBookAir5/0ce325846ec99c5b3a310af73b56f25f072b5a86.png";
import imgImage27 from "@/imports/MacBookAir5/d6221d19957d4fd4779ef9feef780ddcab0a031a.png";
import imgImage28 from "@/imports/MacBookAir5/7d61f68cb986e027f6894567072c5f9c6ffc88d1.png";
import imgImage29 from "@/imports/MacBookAir5/585b00f035f25fb2e012a89e2c1df1d31a879377.png";
import imgRectangle31 from "@/imports/MacBookAir5/7152f8bfab920038677d15620ef48bd778f8957a.png";
import imgRectangle29 from "@/imports/MacBookAir5/dea008ddac03642a68967a1c042459e0696f7d47.png";
import imgRectangle32 from "@/imports/MacBookAir5/9cd41111db29a017619164fe44769e0d452289b1.png";
import imgImage30 from "@/imports/MacBookAir5/b87ec74a0b264fb8230421a8c76b6f9a22a5d944.png";
import imgImage31 from "@/imports/MacBookAir5/29ad00f3fabffe902e8b9441617252c6180983a6.png";
import imgImage32 from "@/imports/MacBookAir5/57aea1a9128860c1bcd567bb720f86dc8f0aaa40.png";
import imgRectangle33 from "@/imports/MacBookAir5/32392a4b5f4cadaf412a10be16de491ddb9591c0.png";
import imgRectangle30 from "@/imports/MacBookAir5/e5a1ec1bfe39d6a242737a86353b7347585d747a.png";
import imgRectangle34 from "@/imports/MacBookAir5/78e8fb225637ab02c2020b145f3c52c278b2c06a.png";
import imgImage33 from "@/imports/MacBookAir5/86e54c14d0ac80c3194968da46e05dfa611344d2.png";
import imgImage34 from "@/imports/MacBookAir5/0715f8665bf7ef0159e5193ba294c617488aa42c.png";
import imgImage35 from "@/imports/MacBookAir5/35679f91233b33200f73757b65cc987472174dce.png";
import imgImage7 from "@/imports/MacBookAir5/b634c71275fbf8d76efdc938c13dac7b173339d7.png";
import imgImage8 from "@/imports/MacBookAir5/a13c626898de8f6a544259c66f2241b9e46368ff.png";
import imgImage9 from "@/imports/MacBookAir5/3e538801d6ca4e8f907db2fa43273fefe70e45aa.png";
import imgImage10 from "@/imports/MacBookAir5/ab3da5082e1eba49e593def71fed7efe80c661d7.png";
import imgAboutBg from "@/imports/MacBookAir5/145e6fb2a0e4b79fe7865dbe64311a5cc2c715fb.png";
import imgCtaBg from "@/imports/MacBookAir5/a45b582784a6e37abdae6cc10dc1cc8d49468465.png";
import imgFooterLogo from "@/imports/MacBookAir5/063330654b918ac78ffc6d8ef33c8f1ac517a9dd.png";

// ─── Animation helpers ────────────────────────────────────────────────────────

function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Home", "Rome", "Cafes", "Experience", "About us"];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#fefcf8]/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-8 h-20 flex items-center justify-between">
        <motion.div whileHover={{ scale: 1.03 }} className="relative size-16 shrink-0">
          <img src={imgLogo} alt="Rustic" className="size-full object-contain" />
        </motion.div>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l}
              href="#"
              className="font-['DM_Sans',sans-serif] font-medium text-[15px] text-black/80 tracking-wide transition-colors hover:text-[#2e4637]"
            >
              {l}
            </a>
          ))}
        </nav>

        <motion.button
          whileHover={{ scale: 1.04, backgroundColor: "#1e3227" }}
          whileTap={{ scale: 0.97 }}
          className="hidden md:flex items-center gap-2 bg-[#2e4637] text-white font-['DM_Sans',sans-serif] font-semibold text-[15px] px-8 py-3 rounded-full transition-colors"
        >
          Book Now
        </motion.button>

        <button className="md:hidden text-black" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-[#fefcf8] px-8 pb-6 flex flex-col gap-4"
        >
          {links.map((l) => (
            <a key={l} href="#" className="font-['DM_Sans',sans-serif] font-medium text-black/80 text-base">
              {l}
            </a>
          ))}
          <button className="bg-[#2e4637] text-white font-['DM_Sans',sans-serif] font-semibold text-base px-8 py-3 rounded-full mt-2 w-fit">
            Book Now
          </button>
        </motion.div>
      )}
    </motion.header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative w-full h-screen min-h-[640px] overflow-hidden">
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img src={imgHero} alt="Himachal mountains" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20" />
      </motion.div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="font-['Perfectly_Nineties',serif] text-[clamp(48px,6vw,76px)] leading-[1.1] text-black mb-8">
            Some trips change your plans.{" "}
            <span className="text-black">Some </span>
            <em className="text-[#325b19] not-italic font-['Perfectly_Nineties',serif]">change you</em>
            <span>.</span>
          </p>
          <p className="font-['DM_Sans',sans-serif] font-medium text-[clamp(16px,2vw,20px)] text-black/75 leading-relaxed tracking-wide max-w-[540px] mx-auto mb-10">
            Two mountain hostels and cafes in the quiet valleys of Himachal built for solo travelers, backpackers, and anyone who came here to think.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.04, backgroundColor: "#1e3227" }}
              whileTap={{ scale: 0.97 }}
              className="bg-[#2e4637] text-white font-['DM_Sans',sans-serif] font-semibold text-[17px] px-10 py-3.5 rounded-full transition-colors"
            >
              Book via Stay
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04, backgroundColor: "rgba(255,255,255,0.35)" }}
              whileTap={{ scale: 0.97 }}
              className="bg-white/20 border border-white/40 text-black font-['DM_Sans',sans-serif] font-semibold text-[17px] px-10 py-3.5 rounded-full backdrop-blur-sm transition-colors"
            >
              Watch Experience
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 flex flex-col items-center gap-2"
        >
          <span className="font-['DM_Sans',sans-serif] text-xs text-black/50 tracking-widest uppercase">Scroll</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
            <ChevronDown size={18} className="text-black/40" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Booking Widget ───────────────────────────────────────────────────────────

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS = ["Su","Mo","Tu","We","Th","Fr","Sa"];

function formatDate(d: Date | null) {
  if (!d) return "Select date";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDay(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function isBetween(d: Date, a: Date | null, b: Date | null) {
  if (!a || !b) return false;
  const t = d.getTime();
  return t > Math.min(a.getTime(), b.getTime()) && t < Math.max(a.getTime(), b.getTime());
}

function CalendarPicker({
  checkIn, checkOut, onChange, onClose,
}: {
  checkIn: Date | null;
  checkOut: Date | null;
  onChange: (ci: Date | null, co: Date | null) => void;
  onClose: () => void;
}) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selecting, setSelecting] = useState<"in" | "out">(checkIn ? "out" : "in");

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDay(viewYear, viewMonth);

  function handleDayClick(day: number) {
    const clicked = new Date(viewYear, viewMonth, day);
    if (selecting === "in") {
      onChange(clicked, null);
      setSelecting("out");
    } else {
      if (checkIn && clicked <= checkIn) {
        onChange(clicked, null);
        setSelecting("out");
      } else {
        onChange(checkIn, clicked);
        onClose();
      }
    }
  }

  function prevMonth() {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  }
  function nextMonth() {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  }

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="bg-white rounded-2xl shadow-2xl shadow-black/15 p-5 w-[300px]">
      <div className="flex items-center justify-between mb-4">
        <button onClick={prevMonth} className="p-1.5 rounded-full hover:bg-black/5 transition-colors">
          <ChevronLeft size={16} className="text-black/60" />
        </button>
        <span className="font-['DM_Sans',sans-serif] font-semibold text-[14px] text-black">
          {MONTHS[viewMonth]} {viewYear}
        </span>
        <button onClick={nextMonth} className="p-1.5 rounded-full hover:bg-black/5 transition-colors">
          <ChevronRight size={16} className="text-black/60" />
        </button>
      </div>

      <p className="font-['DM_Sans',sans-serif] text-[11px] text-[#2e4637] font-medium mb-3 text-center">
        {selecting === "in" ? "Select check-in date" : "Select check-out date"}
      </p>

      <div className="grid grid-cols-7 gap-0.5 mb-1">
        {DAYS.map(d => (
          <div key={d} className="text-center font-['DM_Sans',sans-serif] text-[10px] text-black/40 font-medium py-1">{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-0.5">
        {cells.map((day, i) => {
          if (!day) return <div key={i} />;
          const date = new Date(viewYear, viewMonth, day);
          const isCheckIn = checkIn && isSameDay(date, checkIn);
          const isCheckOut = checkOut && isSameDay(date, checkOut);
          const inRange = isBetween(date, checkIn, checkOut);
          const isPast = date < new Date(today.getFullYear(), today.getMonth(), today.getDate());
          return (
            <button
              key={i}
              disabled={isPast}
              onClick={() => handleDayClick(day)}
              className={[
                "h-9 w-full text-[13px] font-['DM_Sans',sans-serif] rounded-lg transition-all",
                isPast ? "text-black/20 cursor-not-allowed" : "hover:bg-[#2e4637]/10 cursor-pointer",
                isCheckIn || isCheckOut ? "bg-[#2e4637] text-white font-semibold hover:bg-[#2e4637]" : "",
                inRange ? "bg-[#2e4637]/10 rounded-none" : "",
              ].join(" ")}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function CounterPopover({
  guests, rooms, onGuestsChange, onRoomsChange, onClose,
}: {
  guests: number; rooms: number;
  onGuestsChange: (v: number) => void;
  onRoomsChange: (v: number) => void;
  onClose: () => void;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-2xl shadow-black/15 p-5 w-[240px] flex flex-col gap-4">
      {[
        { label: "Guests", sublabel: "Adults & children", value: guests, min: 1, max: 20, onChange: onGuestsChange },
        { label: "Rooms", sublabel: "Dorms or private", value: rooms, min: 1, max: 10, onChange: onRoomsChange },
      ].map(({ label, sublabel, value, min, max, onChange }) => (
        <div key={label} className="flex items-center justify-between">
          <div>
            <p className="font-['DM_Sans',sans-serif] font-medium text-[14px] text-black">{label}</p>
            <p className="font-['DM_Sans',sans-serif] text-[11px] text-black/45">{sublabel}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => onChange(Math.max(min, value - 1))}
              disabled={value <= min}
              className="size-7 rounded-full border border-black/20 flex items-center justify-center hover:border-[#2e4637] hover:text-[#2e4637] disabled:opacity-30 transition-colors"
            >
              <Minus size={12} />
            </button>
            <span className="font-['DM_Sans',sans-serif] font-semibold text-[15px] text-black w-4 text-center">{value}</span>
            <button
              onClick={() => onChange(Math.min(max, value + 1))}
              disabled={value >= max}
              className="size-7 rounded-full border border-black/20 flex items-center justify-center hover:border-[#2e4637] hover:text-[#2e4637] disabled:opacity-30 transition-colors"
            >
              <Plus size={12} />
            </button>
          </div>
        </div>
      ))}
      <button
        onClick={onClose}
        className="mt-1 w-full bg-[#2e4637] text-white font-['DM_Sans',sans-serif] font-semibold text-[13px] py-2.5 rounded-xl hover:bg-[#1e3227] transition-colors"
      >
        Done
      </button>
    </div>
  );
}

function BookingWidget() {
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [openPanel, setOpenPanel] = useState<"dates" | "guests" | null>(null);

  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpenPanel(null);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const popoverVariants = {
    hidden: { opacity: 0, y: 8, scale: 0.97 },
    visible: { opacity: 1, y: 0, scale: 1 },
  };

  return (
    <FadeUp delay={0.1}>
      <div className="max-w-[1080px] mx-auto px-6 -mt-10 relative z-20" ref={ref}>
        <div className="bg-white rounded-2xl shadow-xl shadow-black/10 px-8 py-5 flex flex-wrap gap-6 items-center justify-between">
          <div className="flex flex-wrap gap-0 items-center">

            {/* Check In */}
            <button
              onClick={() => setOpenPanel(openPanel === "dates" ? null : "dates")}
              className={`flex items-center gap-2.5 px-4 py-2 rounded-xl transition-colors ${openPanel === "dates" ? "bg-[#2e4637]/8" : "hover:bg-black/4"}`}
            >
              <Calendar size={17} className="text-black/40 shrink-0" />
              <div className="text-left">
                <p className="text-[11px] font-['DM_Sans',sans-serif] text-black/50 font-medium">Check in</p>
                <p className="text-[14px] font-['DM_Sans',sans-serif] text-black font-medium">{formatDate(checkIn)}</p>
              </div>
            </button>

            <div className="w-px h-8 bg-black/10 mx-1" />

            {/* Check Out */}
            <button
              onClick={() => setOpenPanel(openPanel === "dates" ? null : "dates")}
              className={`flex items-center gap-2.5 px-4 py-2 rounded-xl transition-colors ${openPanel === "dates" ? "bg-[#2e4637]/8" : "hover:bg-black/4"}`}
            >
              <Calendar size={17} className="text-black/40 shrink-0" />
              <div className="text-left">
                <p className="text-[11px] font-['DM_Sans',sans-serif] text-black/50 font-medium">Check out</p>
                <p className="text-[14px] font-['DM_Sans',sans-serif] text-black font-medium">{formatDate(checkOut)}</p>
              </div>
            </button>

            <div className="w-px h-8 bg-black/10 mx-1" />

            {/* Guests + Rooms */}
            <button
              onClick={() => setOpenPanel(openPanel === "guests" ? null : "guests")}
              className={`flex items-center gap-4 px-4 py-2 rounded-xl transition-colors ${openPanel === "guests" ? "bg-[#2e4637]/8" : "hover:bg-black/4"}`}
            >
              <div className="flex items-center gap-2">
                <Users size={17} className="text-black/40 shrink-0" />
                <div className="text-left">
                  <p className="text-[11px] font-['DM_Sans',sans-serif] text-black/50 font-medium">Guests</p>
                  <p className="text-[14px] font-['DM_Sans',sans-serif] text-black font-medium">{guests} {guests === 1 ? "guest" : "guests"}</p>
                </div>
              </div>
              <div className="w-px h-6 bg-black/10" />
              <div className="flex items-center gap-2">
                <BedDouble size={17} className="text-black/40 shrink-0" />
                <div className="text-left">
                  <p className="text-[11px] font-['DM_Sans',sans-serif] text-black/50 font-medium">Rooms</p>
                  <p className="text-[14px] font-['DM_Sans',sans-serif] text-black font-medium">{rooms} {rooms === 1 ? "room" : "rooms"}</p>
                </div>
              </div>
            </button>
          </div>

          <motion.button
            whileHover={{ scale: 1.04, backgroundColor: "#1e3227" }}
            whileTap={{ scale: 0.97 }}
            className="bg-[#2e4637] text-white font-['DM_Sans',sans-serif] font-semibold text-[14px] px-7 py-3 rounded-[14px] whitespace-nowrap transition-colors"
          >
            Check Availability
          </motion.button>
        </div>

        {/* Popovers */}
        <AnimatePresence>
          {openPanel === "dates" && (
            <motion.div
              key="cal"
              variants={popoverVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute top-[calc(100%+8px)] left-6"
            >
              <CalendarPicker
                checkIn={checkIn}
                checkOut={checkOut}
                onChange={(ci, co) => { setCheckIn(ci); setCheckOut(co); }}
                onClose={() => setOpenPanel(null)}
              />
            </motion.div>
          )}
          {openPanel === "guests" && (
            <motion.div
              key="guests"
              variants={popoverVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute top-[calc(100%+8px)] right-6"
            >
              <CounterPopover
                guests={guests}
                rooms={rooms}
                onGuestsChange={setGuests}
                onRoomsChange={setRooms}
                onClose={() => setOpenPanel(null)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </FadeUp>
  );
}

// ─── Section Label ────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-['DM_Sans',sans-serif] font-medium text-[#e6b88c] text-[16px] tracking-wide uppercase">
      {children}
    </p>
  );
}

// ─── Where to Stay ────────────────────────────────────────────────────────────

function AmenityIcon({ img, label }: { img: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1.5 w-14">
      <div className="size-11 relative">
        <img src={img} alt={label} className="size-full object-cover" />
      </div>
      <p className="font-['DM_Sans',sans-serif] text-[10px] text-black/55 text-center leading-tight">{label}</p>
    </div>
  );
}

function PropertyCard({
  name,
  location,
  description,
  amenities,
  images,
  delay = 0,
  reversed = false,
}: {
  name: string;
  location: string;
  description: string;
  amenities: { img: string; label: string }[];
  images: [string, string, string];
  delay?: number;
  reversed?: boolean;
}) {
  const content = (
    <FadeUp delay={delay} className="flex-1 min-w-0">
      <div className="flex flex-col gap-6">
        <div>
          <h3 className="font-['Perfectly_Nineties',serif] text-[44px] leading-tight text-black">{name}</h3>
          <p className="font-['DM_Sans',sans-serif] font-medium text-[16px] text-black/55 mt-1">
            📍 {location}
          </p>
        </div>
        <div className="flex gap-4 flex-wrap">
          {amenities.map((a) => (
            <AmenityIcon key={a.label} img={a.img} label={a.label} />
          ))}
        </div>
        <p className="font-['DM_Sans',sans-serif] text-[17px] text-black/85 leading-relaxed">{description}</p>
        <div className="font-['DM_Sans',sans-serif] text-[17px] text-black">
          <p>Dorms from <strong className="font-semibold">₹399/night</strong></p>
          <p>Private Rooms from <strong className="font-semibold">₹1,200/night</strong></p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03, backgroundColor: "#1e3227" }}
          whileTap={{ scale: 0.97 }}
          className="w-fit bg-[#2e4637] text-white font-['DM_Sans',sans-serif] font-semibold text-[15px] px-8 py-3 rounded-full flex items-center gap-2 transition-colors"
        >
          View Property <ArrowRight size={16} />
        </motion.button>
      </div>
    </FadeUp>
  );

  const gallery = (
    <FadeIn delay={delay + 0.15} className="shrink-0 w-full max-w-[580px]">
      <div className="grid grid-cols-2 grid-rows-2 gap-3 h-[440px]">
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.4 }}
          className="row-span-2 relative rounded-2xl overflow-hidden"
        >
          <img src={images[0]} alt={name} className="absolute inset-0 size-full object-cover" />
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.4 }}
          className="relative rounded-2xl overflow-hidden"
        >
          <img src={images[1]} alt={name} className="absolute inset-0 size-full object-cover" />
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.4 }}
          className="relative rounded-2xl overflow-hidden"
        >
          <img src={images[2]} alt={name} className="absolute inset-0 size-full object-cover" />
        </motion.div>
      </div>
    </FadeIn>
  );

  return (
    <div className={`flex flex-col lg:flex-row gap-10 items-start ${reversed ? "lg:flex-row-reverse" : ""}`}>
      {content}
      {gallery}
    </div>
  );
}

function WhereToStay() {
  return (
    <section className="bg-[#fefcf8] py-24 px-6">
      <div className="max-w-[1100px] mx-auto flex flex-col gap-20">
        <FadeUp>
          <SectionLabel>Where to stay</SectionLabel>
          <h2 className="font-['Perfectly_Nineties',serif] text-[42px] leading-[1.2] text-black mt-3 max-w-lg">
            Two valleys.<br />Two completely different mountains.
          </h2>
          <p className="font-['DM_Sans',sans-serif] text-[18px] text-black/65 mt-3 max-w-lg">
            Same ethos, different terrain. Pick the one that matches where your head is at.
          </p>
        </FadeUp>

        <PropertyCard
          name="Rustic Jibhi"
          location="Banjar Valley · Himachal Pradesh"
          description="A cafe and hostel in the Banjar Valley, where the forest comes right up to the window. Dorms for backpackers, a wood-fired cafe for the afternoons, and forest trails you can walk in five minutes flat. The kind of place you book for two nights and leave after eight."
          amenities={[
            { img: imgImage25, label: "Forest trails" },
            { img: imgImage26, label: "Cafe workspace" },
            { img: imgImage27, label: "Live music" },
            { img: imgImage28, label: "High Speed Wifi" },
            { img: imgImage29, label: "Power Backup" },
          ]}
          images={[imgRectangle31, imgRectangle29, imgRectangle32]}
          delay={0.1}
        />

        <PropertyCard
          name="Rustic Sojha"
          location="Near Jalori Pass · Himachal Pradesh"
          description="Shoja sits just below Jalori Pass, where the snow sticks around until April and the cloud cover is near-permanent in monsoon. Quieter than Jibhi, better for work, and the kind of cold that makes you genuinely appreciate a good cup of coffee. Best for those who want fewer people and more sky."
          amenities={[
            { img: imgImage30, label: "Snowy peaks" },
            { img: imgImage26, label: "Cafe to work" },
            { img: imgImage31, label: "Jalori pass trek" },
            { img: imgImage28, label: "High Speed Wifi" },
            { img: imgImage32, label: "Pet Friendly" },
          ]}
          images={[imgRectangle33, imgRectangle30, imgRectangle34]}
          delay={0.1}
          reversed
        />
      </div>
    </section>
  );
}

// ─── Feature Cards ────────────────────────────────────────────────────────────

const features = [
  {
    img: imgImage29,
    title: "High-Speed WiFi + Power Backup",
    desc: "Reliable enough for video calls, fast enough to forget you're in the mountains. No load-shedding anxiety — backup kicks in automatically.",
  },
  {
    img: imgImage27,
    title: "Live Music Every Evening",
    desc: "Local artists, traveling musicians, and the occasional guest who just happened to bring a guitar. The cafe becomes something else after 7pm.",
  },
  {
    img: imgImage26,
    title: "Cafe Workspace",
    desc: "Mountain views, good coffee, and seats designed for the long sit. Better than any coworking space, considerably cheaper than any hotel.",
  },
  {
    img: imgImage33,
    title: "Spacious Dorms + Private Rooms",
    desc: "Thoughtfully designed beds, real mattresses, and enough space to feel like you're sleeping in the mountains not a capsule.",
  },
  {
    img: imgImage34,
    title: "Pet Friendly",
    desc: "Bring the dog. The mountains suit them as much as you — probably more.",
  },
  {
    img: imgImage35,
    title: "Real Mountain Food",
    desc: "Pizza, fresh coffee, and Himachali food made from local ingredients. The kitchen is a serious part of the stay, not an afterthought.",
  },
];

function WhatYouGet() {
  return (
    <section className="bg-[#f5f0e8] py-24 px-6">
      <div className="max-w-[1100px] mx-auto">
        <FadeUp className="mb-14">
          <SectionLabel>What you get</SectionLabel>
          <h2 className="font-['Perfectly_Nineties',serif] text-[42px] leading-[1.2] text-black mt-3 max-w-lg">
            Everything you need.<br />Nothing you don't.
          </h2>
          <p className="font-['DM_Sans',sans-serif] text-[18px] text-black/65 mt-3 max-w-md">
            Built for people who work remotely, wander freely, and travel light.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <FadeUp key={f.title} delay={0.06 * i}>
              <motion.div
                whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(0,0,0,0.12)" }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-[20px] p-7 shadow-sm shadow-black/10 h-full flex flex-col gap-4"
              >
                <div className="size-16">
                  <img src={f.img} alt={f.title} className="size-full object-cover" />
                </div>
                <h4 className="font-['Perfectly_Nineties',serif] text-[22px] text-black leading-snug">{f.title}</h4>
                <p className="font-['DM_Sans',sans-serif] text-[13px] text-black/65 leading-relaxed">{f.desc}</p>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Creative Residency ───────────────────────────────────────────────────────

const residencyItems = [
  { img: imgImage7, title: "Photo and film sprints across the valley" },
  { img: imgImage8, title: "Live music sessions at the cafe" },
  { img: imgImage9, title: "Zine-making and writing workshops" },
  { img: imgImage10, title: "Design and mural projects" },
];

function CreativeResidency() {
  return (
    <section className="bg-[#fefcf8] py-24 px-6">
      <div className="max-w-[1100px] mx-auto flex flex-col gap-12">
        <FadeUp>
          <SectionLabel>Creative Residency</SectionLabel>
          <h2 className="font-['Perfectly_Nineties',serif] text-[42px] leading-[1.2] text-black mt-3 max-w-[500px]">
            The mountains are better material than any studio.
          </h2>
          <p className="font-['DM_Sans',sans-serif] text-[17px] text-black/80 mt-5 max-w-[680px] leading-relaxed">
            <strong className="font-semibold">Rustic</strong> runs a Creative Residency and Volunteering program for photographers, filmmakers, designers, writers, and musicians. Come for the mountains, stay for the work you couldn't make anywhere else.
          </p>
        </FadeUp>

        <div className="flex flex-wrap gap-4">
          {residencyItems.map((item, i) => (
            <FadeUp key={item.title} delay={0.07 * i}>
              <motion.div
                whileHover={{ y: -4, boxShadow: "0 12px 36px rgba(0,0,0,0.12)" }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-[20px] p-5 shadow-sm shadow-black/10 w-[220px] flex flex-col gap-3"
              >
                <div className="size-14">
                  <img src={item.img} alt={item.title} className="size-full object-cover" />
                </div>
                <p className="font-['DM_Sans',sans-serif] font-medium text-[16px] text-black leading-snug">{item.title}</p>
              </motion.div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.2}>
          <motion.button
            whileHover={{ scale: 1.04, backgroundColor: "#1e3227" }}
            whileTap={{ scale: 0.97 }}
            className="bg-[#2e4637] text-white font-['DM_Sans',sans-serif] font-semibold text-[17px] px-10 py-4 rounded-full transition-colors"
          >
            Apply on WhatsApp
          </motion.button>
        </FadeUp>
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────

function About() {
  const founders = [
    { name: "Nikhil", role: "Co-founder" },
    { name: "Sid", role: "Co-founder" },
    { name: "Anurag", role: "Co-founder" },
  ];

  return (
    <section className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0">
        <img src={imgAboutBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
      </div>
      <div className="relative z-10 max-w-[900px] mx-auto text-center flex flex-col items-center gap-16">
        <FadeUp>
          <blockquote className="font-['Perfectly_Nineties',serif] text-[clamp(24px,4vw,40px)] text-white leading-[1.3] max-w-[760px]">
            "Three friends, a lockdown, and the feeling that the mountains were the only honest thing left."
          </blockquote>
          <p className="font-['DM_Sans',sans-serif] text-[18px] text-white/80 mt-8 leading-relaxed max-w-[680px] mx-auto">
            Rustic was built during the lockdown era by three travelers who wanted a place where creators and wanderers could feel genuinely at home in the mountains — not just passing through.
          </p>
        </FadeUp>

        <div className="flex flex-wrap justify-center gap-16">
          {founders.map((f, i) => (
            <FadeUp key={f.name} delay={0.1 * i} className="flex flex-col items-center gap-4">
              <div className="size-32 rounded-full bg-white/20 border-2 border-white/30 backdrop-blur-sm" />
              <div className="text-center">
                <p className="font-['Perfectly_Nineties',serif] text-[20px] text-white">{f.name}</p>
                <p className="font-['DM_Sans',sans-serif] text-[14px] text-white/65">{f.role}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA ──────────────────────────────────────────────────────────────────────

function CtaSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/2 h-full opacity-60">
        <img src={imgCtaBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#fefcf8] via-[#fefcf8]/30 to-transparent" />
      </div>
      <div className="relative z-10 max-w-[1100px] mx-auto py-28 px-6">
        <FadeUp>
          <p className="font-['Perfectly_Nineties',serif] text-[clamp(36px,5vw,60px)] text-[#c77627] leading-[1.2] max-w-[620px]">
            The mountains are not going anywhere.{" "}
            <em className="not-italic">But the dorms fill up.</em>
          </p>
          <motion.button
            whileHover={{ scale: 1.04, backgroundColor: "#1e3227" }}
            whileTap={{ scale: 0.97 }}
            className="mt-10 bg-[#2e4637] text-white font-['DM_Sans',sans-serif] font-semibold text-[18px] px-10 py-4 rounded-full transition-colors"
          >
            Check Availability Now
          </motion.button>
        </FadeUp>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  const navLinks = ["Home", "Rome", "Cafes", "Experience", "About us"];
  const bookLinks = ["Rustic Jibhi", "Rustic Shoja", "Creative Residency", "Volunteering"];

  return (
    <footer className="bg-[#663c22] px-8 py-16">
      <div className="max-w-[1100px] mx-auto flex flex-col lg:flex-row gap-16 items-start justify-between">
        <div className="flex flex-col gap-5 max-w-[340px]">
          <div className="size-20">
            <img src={imgFooterLogo} alt="Rustic" className="size-full object-cover" />
          </div>
          <p className="font-['DM_Sans',sans-serif] text-[15px] text-white/70 leading-relaxed">
            Budget hostels and cafes in Jibhi and Shoja, Himachal Pradesh. Built for solo travelers, backpackers, and digital nomads.
          </p>
        </div>

        <div className="flex flex-wrap gap-16">
          <div className="flex flex-col gap-5">
            <p className="font-['DM_Sans',sans-serif] font-bold text-[#ffecd9] text-[18px]">Navigation Links</p>
            <div className="flex flex-col gap-3">
              {navLinks.map((l) => (
                <a
                  key={l}
                  href="#"
                  className="font-['DM_Sans',sans-serif] font-medium text-[#e6b88c] text-[15px] transition-all hover:text-[#ffecd9] hover:translate-x-1 inline-block"
                >
                  {l}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <p className="font-['DM_Sans',sans-serif] font-bold text-[#ffecd9] text-[18px]">Book a stay</p>
            <div className="flex flex-col gap-3">
              {bookLinks.map((l) => (
                <a
                  key={l}
                  href="#"
                  className="font-['DM_Sans',sans-serif] font-medium text-[#e6b88c] text-[15px] transition-all hover:text-[#ffecd9] hover:translate-x-1 inline-block"
                >
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1100px] mx-auto mt-12 pt-6 border-t border-white/10">
        <p className="font-['DM_Sans',sans-serif] text-[13px] text-white/35 text-center">
          © 2026 Rustic. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="bg-[#fefcf8] min-h-screen">
      <Navbar />
      <Hero />
      <BookingWidget />
      <div className="h-16" />
      <WhereToStay />
      <WhatYouGet />
      <CreativeResidency />
      <About />
      <CtaSection />
      <Footer />
    </div>
  );
}
