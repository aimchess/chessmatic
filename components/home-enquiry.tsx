"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  Send, CheckCircle2, AlertCircle, Loader2, MessageCircle, 
  Phone, Mail, Sparkles
} from "lucide-react"
import { sendEnquiryEmail } from "@/app/actions/sendEnquiryEmail"
import { DISPLAY_PHONE_NUMBER, getWhatsAppUrl } from "@/lib/whatsapp"

export default function HomeEnquirySection() {
  const [enquiringFor, setEnquiringFor] = useState<"Adult" | "Kid">("Adult")
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [age, setAge] = useState("")
  const [program, setProgram] = useState("")
  const [lessonFormat, setLessonFormat] = useState("")
  const [message, setMessage] = useState("")

  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
  const [statusMsg, setStatusMsg] = useState("")

  // Chessmatic Brand Identity
  const navy = "#1a365d"
  const cyan = "#0ea5e9"

  const programOptions = [
    "Chess for Kids (5–12)",
    "Teen & Youth Programmes",
    "Adult & Recreational Chess",
    "Online Chess Coaching",
    "Competitive & Tournament Training",
    "School Chess & CCA Programmes",
    "Holiday Camps & Special Programmes",
    "Not sure yet, please advise"
  ]

  const formatOptions = [
    "In-Person (Woodlands Studio)",
    "In-Person (Punggol Hub)",
    "In-Person (Jurong West Hub)",
    "Online 1-on-1 Virtual Class",
    "Online Group Class",
    "Trainer to My Location (Private)",
    "Flexible / Hybrid",
    "Not sure yet, please advise"
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setStatus("idle")
    setStatusMsg("")

    const res = await sendEnquiryEmail({
      enquiringFor,
      fullName: fullName.trim(),
      email: email.trim(),
      phoneNumber: phoneNumber.trim(),
      age: age.trim(),
      program,
      lessonFormat,
      message: message.trim(),
    })

    setLoading(false)
    if (res.success) {
      setStatus("success")
      setStatusMsg("Thank you! Your enquiry has been received. Our team will contact you shortly.")
      setFullName("")
      setEmail("")
      setPhoneNumber("")
      setAge("")
      setProgram("")
      setLessonFormat("")
      setMessage("")
    } else {
      setStatus("error")
      setStatusMsg(res.error || "Unable to send your enquiry right now. Please try again or WhatsApp us directly.")
    }
  }

  return (
    <section id="enquiry" className="py-20 md:py-28 bg-[#1a365d] text-white relative overflow-hidden font-sans border-t border-white/10">
      {/* TECHNICAL DOT GRID OVERLAY */}
      <div 
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(white 1px, transparent 1px)`,
          backgroundSize: "24px 24px"
        }}
      />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-sky-500/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-sky-400/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* 2-COLUMN GRID MATCHING REFERENCE SCREENSHOT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          
          {/* LEFT COLUMN: HEADLINE, DESCRIPTION & DIRECT CONTACT CHANNELS */}
          <div className="lg:col-span-5 lg:pt-6 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md mb-2">
                <Sparkles size={13} className="text-sky-400" />
                <span className="text-sky-300 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.25em]">
                  Start Your Journey
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-[1000] tracking-tight leading-[1.08] text-white italic uppercase">
                Let&apos;s find the <br className="hidden sm:block" />
                <span style={{ color: cyan }}>right chess path</span> for you
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-normal pt-1">
                Tell us who the lessons are for and what you&apos;re hoping to achieve. Our team will recommend a coach and programme, and help you arrange an assessment.
              </p>
            </div>

            {/* DIRECT CONTACT METHODS */}
            <div className="pt-4 space-y-4">
              <p className="text-[11px] font-black uppercase tracking-[0.22em] text-sky-400">
                PREFER TO REACH US DIRECTLY
              </p>

              <div className="space-y-3.5">
                {/* WHATSAPP */}
                <a
                  href={getWhatsAppUrl("Hi Chessmatic! I'd like to enquire about chess coaching.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 group text-white hover:text-sky-400 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#25D366] group-hover:border-[#25D366] transition-all shadow-md">
                    <MessageCircle size={18} className="text-[#25D366] group-hover:text-white fill-current transition-colors" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-300 block font-medium">WhatsApp</span>
                    <span className="text-sm font-bold tracking-wide">{DISPLAY_PHONE_NUMBER}</span>
                  </div>
                </a>

                {/* PHONE CALL */}
                <a
                  href={`tel:${DISPLAY_PHONE_NUMBER.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3.5 group text-white hover:text-sky-400 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-sky-500 group-hover:border-sky-500 transition-all shadow-md">
                    <Phone size={17} className="text-sky-400 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-300 block font-medium">Call</span>
                    <span className="text-sm font-bold tracking-wide">{DISPLAY_PHONE_NUMBER}</span>
                  </div>
                </a>

                {/* EMAIL */}
                <a
                  href="mailto:info@chessmatic.com"
                  className="flex items-center gap-3.5 group text-white hover:text-sky-400 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-sky-500 group-hover:border-sky-500 transition-all shadow-md">
                    <Mail size={17} className="text-sky-400 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-300 block font-medium">Email</span>
                    <span className="text-sm font-bold tracking-wide">info@chessmatic.com</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: ENQUIRY FORM CARD (CHESSMATIC CARD STYLING) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-white text-slate-800 rounded-[32px] md:rounded-[40px] p-6 sm:p-10 shadow-2xl border border-slate-100"
          >
            {/* TOGGLE: ADULT OR KID (CHESSMATIC NAVY & CYAN ACCENT) */}
            <div className="mb-7">
              <label className="text-[11px] font-[1000] uppercase tracking-[0.2em] text-[#1a365d] block mb-3">
                I&apos;m Enquiring As A
              </label>
              <div className="grid grid-cols-2 p-1.5 rounded-2xl bg-slate-100 border border-slate-200 gap-1.5">
                <button
                  type="button"
                  onClick={() => setEnquiringFor("Adult")}
                  className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-200 ${
                    enquiringFor === "Adult"
                      ? "bg-[#1a365d] text-white shadow-md"
                      : "text-slate-600 hover:text-[#1a365d] hover:bg-white/60 font-bold"
                  }`}
                >
                  Adult Learner
                </button>
                <button
                  type="button"
                  onClick={() => setEnquiringFor("Kid")}
                  className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-200 ${
                    enquiringFor === "Kid"
                      ? "bg-[#1a365d] text-white shadow-md"
                      : "text-slate-600 hover:text-[#1a365d] hover:bg-white/60 font-bold"
                  }`}
                >
                  Kid / Junior (Parent)
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              {/* ROW 1: FULL NAME & EMAIL */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label className="text-xs font-bold text-[#1a365d] block mb-1.5">
                    Full name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. David Tan"
                    className="w-full bg-[#f8fafc] border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-[#1a365d] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all shadow-sm"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#1a365d] block mb-1.5">
                    Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-[#f8fafc] border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-[#1a365d] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all shadow-sm"
                  />
                </div>
              </div>

              {/* ROW 2: PHONE NUMBER & STUDENT'S AGE */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label className="text-xs font-bold text-[#1a365d] block mb-1.5">
                    Phone number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder={DISPLAY_PHONE_NUMBER}
                    className="w-full bg-[#f8fafc] border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-[#1a365d] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all shadow-sm"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#1a365d] block mb-1.5">
                    {enquiringFor === "Adult" ? "Age (optional)" : "Student's age"}
                  </label>
                  <input
                    type="text"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder={enquiringFor === "Adult" ? "e.g. 35 years old" : "e.g. 8 years old"}
                    className="w-full bg-[#f8fafc] border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-[#1a365d] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all shadow-sm"
                  />
                </div>
              </div>

              {/* ROW 3: PROGRAMME & PREFERRED FORMAT */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label className="text-xs font-bold text-[#1a365d] block mb-1.5">
                    Programme of interest <span className="text-rose-500">*</span>
                  </label>
                  <select
                    required
                    value={program}
                    onChange={(e) => setProgram(e.target.value)}
                    className="w-full bg-[#f8fafc] border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-[#1a365d] focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all shadow-sm cursor-pointer"
                  >
                    <option value="">Please choose...</option>
                    {programOptions.map((opt, i) => (
                      <option key={i} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#1a365d] block mb-1.5">
                    Preferred lesson format <span className="text-rose-500">*</span>
                  </label>
                  <select
                    required
                    value={lessonFormat}
                    onChange={(e) => setLessonFormat(e.target.value)}
                    className="w-full bg-[#f8fafc] border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-[#1a365d] focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all shadow-sm cursor-pointer"
                  >
                    <option value="">Please choose...</option>
                    {formatOptions.map((opt, i) => (
                      <option key={i} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* ROW 4: MESSAGE */}
              <div>
                <label className="text-xs font-bold text-[#1a365d] block mb-1.5">
                  Message <span className="text-slate-400 font-normal">(optional)</span>
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us a little about the learner, their level and what you're hoping for."
                  className="w-full bg-[#f8fafc] border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-[#1a365d] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all shadow-sm resize-none"
                />
              </div>

              {/* STATUS ALERT */}
              {status === "success" && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-900 font-medium flex items-start gap-2.5">
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span>{statusMsg}</span>
                </div>
              )}

              {status === "error" && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-900 font-medium flex items-start gap-2.5">
                  <AlertCircle size={18} className="text-rose-600 shrink-0 mt-0.5" />
                  <span>{statusMsg}</span>
                </div>
              )}

              {/* SUBMIT BUTTON - CHESSMATIC NAVY & SKY GRADIENT */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#1a365d] via-[#154275] to-sky-600 hover:from-[#132c4d] hover:to-sky-500 text-white font-[1000] text-sm uppercase tracking-wider shadow-xl shadow-sky-950/20 transition-all hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>Submitting Enquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Send Enquiry</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  )
}
