import React, { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Clock, Sparkles, TrendingUp, TrendingDown, ArrowRightLeft, Telescope, LayoutGrid, Briefcase, Sun, Moon } from "lucide-react";

// ---------- UTILITIES ----------
const istNow = () => {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const ist = new Date(utc + 5.5 * 3600000);
  return ist;
};

const dateKeyIST = (d) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const fmtTime = (h, m) => `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;

const sentimentInfo = (v) => {
  if (v >= 2) return { label: "जोरदार बुलिश", icon: <TrendingUp className="w-4 h-4" />, tone: "bull" };
  if (v === 1) return { label: "बुलिश", icon: <TrendingUp className="w-4 h-4" />, tone: "bull" };
  if (v === 0) return { label: "न्यूट्रल", icon: <ArrowRightLeft className="w-4 h-4" />, tone: "neutral" };
  if (v === -1) return { label: "बेअरिश", icon: <TrendingDown className="w-4 h-4" />, tone: "bear" };
  return { label: "जोरदार बेअरिश", icon: <TrendingDown className="w-4 h-4" />, tone: "bear" };
};

const toneClasses = {
  bull: "bg-emerald-50 border-emerald-200",
  bear: "bg-rose-50 border-rose-200",
  neutral: "bg-zinc-50 border-zinc-200",
};

// ---------- DATA (SAMPLE FOR TODAY) ----------
const dailyData = {
  "2025-08-20": {
    guidance: {
      nifty: { bias: "BUY", confidence: 68, note: "प्रातःकालीन ग्रहयोग अनुकूल. उघडीनंतर pullback वर खरेदी." },
      banknifty: { bias: "SELL", confidence: 61, note: "दुपारपूर्वी कमकुवतता; रॅलीवर विक्रीचा विचार." },
    },
    choghadiya: [
      { from: "09:15", to: "10:00", type: "लाभ", action: "BUY", weight: 0.7, remark: "Gap adjust नंतर ट्रेंड जुळवा" },
      { from: "10:00", to: "10:45", type: "चर", action: "NEUTRAL", weight: 0.5, remark: "रेंज-बाउंड; ब्रेकआउट ची वाट पाहा" },
      { from: "10:45", to: "11:30", type: "अमृत", action: "BUY", weight: 0.8, remark: "मजबूत मोमेंटम शक्यता" },
      { from: "11:30", to: "12:15", type: "काल", action: "SELL", weight: 0.6, remark: "रिव्हर्सल/पुलबॅक वर शॉर्ट" },
      { from: "12:15", to: "13:00", type: "रोग", action: "SELL", weight: 0.55, remark: "पोजिशन साइज कमी ठेवा" },
      { from: "13:00", to: "13:45", type: "उद्वेग", action: "NEUTRAL", weight: 0.4, remark: "व्हिपसॉ धोका" },
      { from: "13:45", to: "14:30", type: "शुभ", action: "BUY", weight: 0.75, remark: "दुसऱ्या सत्रात ट्रेंड कंटिन्युएशन" },
      { from: "14:30", to: "15:15", type: "लाभ", action: "BUY", weight: 0.7, remark: "क्लोजिंग जवळ स्केलआउट" },
    ],
    reversals: [
      { time: "09:30", strength: 0.6, hint: "ओपनिंग रेंज ब्रेक" },
      { time: "11:00", strength: 0.7, hint: "मिड-मॉर्निंग टर्न" },
      { time: "14:05", strength: 0.65, hint: "दुपारचा U-turn" },
    ],
    sectors: {
      NIFTY: { score: 1, note: "मध्यम बुलिश; dips वर खरेदी" },
      BANKNIFTY: { score: -1, note: "कमकुवत; रॅलीवर विक्री" },
      IT: { score: 1, note: "डॉलर ट्रेंड अनुकूल" },
      AUTO: { score: 0, note: "परफॉर्मन्स मिश्र" },
      FMCG: { score: -1, note: "डिफेन्सिव्ह शिफ्ट; कमकुवत" },
      PHARMA: { score: 1, note: "स्टेडी पॉझिटिव्ह" },
      METALS: { score: 2, note: "जोरदार मोमेंटम" },
      ENERGY: { score: 0, note: "रेंज ट्रेड" },
      REALTY: { score: -2, note: "प्रॉफिट-बुकिंग" },
    },
  },
};

export default function DevendraStockstrologyDashboard() {
  const todayIST = useMemo(() => istNow(), []);
  const [dateKey, setDateKey] = useState(dateKeyIST(todayIST));
  const [tab, setTab] = useState("today"); // today | sectors

  const data = dailyData[dateKey];

  useEffect(() => {
    if (!dailyData[dateKey]) {
      // keep date but show message in UI
    }
  }, [dateKey]);

  const currentTime = useMemo(() => fmtTime(todayIST.getHours(), todayIST.getMinutes()), [todayIST]);

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-zinc-50 text-zinc-900 selection:bg-amber-200/60">
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
          <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="flex items-center gap-2">
            <Sparkles className="w-6 h-6" />
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">DEVENDRA <span className="text-amber-600">Stockstrology</span></h1>
          </motion.div>
          <div className="ml-auto flex items-center gap-2 text-sm">
            <CalendarDays className="w-4 h-4" />
            <span>{dateKey}</span>
            <Clock className="w-4 h-4 ml-3" />
            <span>IST {currentTime}</span>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium">तारीख निवडा:</label>
            <input
              type="date"
              className="rounded-xl border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
              value={dateKey}
              onChange={(e) => setDateKey(e.target.value)}
            />
          </div>

          <div className="ml-0 sm:ml-auto grid grid-cols-2 sm:flex gap-2">
            <button onClick={() => setTab("today")} className={`px-4 py-2 rounded-2xl border text-sm shadow-sm transition ${tab === "today" ? "bg-amber-600 text-white border-amber-700" : "bg-white hover:bg-zinc-50 border-zinc-300"}`}>
              <LayoutGrid className="inline w-4 h-4 mr-2" /> आजचा आढावा
            </button>
            <button onClick={() => setTab("sectors")} className={`px-4 py-2 rounded-2xl border text-sm shadow-sm transition ${tab === "sectors" ? "bg-amber-600 text-white border-amber-700" : "bg-white hover:bg-zinc-50 border-zinc-300"}`}>
              <Briefcase className="inline w-4 h-4 mr-2" /> सेक्टर-वाइज Outlook
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 pb-10">
        {!data ? (
          <div className="p-6 mt-6 rounded-2xl border border-zinc-200 bg-white shadow-sm">
            <h2 className="text-lg font-semibold mb-2">डेटा उपलब्ध नाही</h2>
            <p className="text-sm text-zinc-600">या तारखेचा डेटा अजून भरायचा आहे. src/Dashboard.jsx मधील dailyData मध्ये तारीख घाला.</p>
          </div>
        ) : (
          <>
            {tab === "today" ? <TodayView data={data} /> : <SectorsView sectors={data.sectors} />}
          </>
        )}
      </main>

      <footer className="border-t border-zinc-200 py-6 text-center text-xs text-zinc-500">
        <div className="max-w-7xl mx-auto px-4">
          <p>🔭 वैयक्तिक ग्रहस्थिती + चोघडिया यावर आधारित ट्रेडिंग सहाय्य. जोखीम व्यवस्थापन आणि स्वतःची पुष्टी अत्यावश्यक.</p>
          <p className="mt-1">© {new Date().getFullYear()} Devendra Stockstrology — Personalized Intraday Timing</p>
        </div>
      </footer>
    </div>
  );
}

function TodayView({ data }) {
  const { guidance, choghadiya, reversals } = data;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="lg:col-span-1 space-y-4">
        <BiasCard title="NIFTY" info={guidance.nifty} />
        <BiasCard title="BANKNIFTY" info={guidance.banknifty} />
        <div className="p-4 rounded-2xl border border-zinc-200 bg-white shadow-sm">
          <div className="flex items-center gap-2 mb-1"><Telescope className="w-4 h-4" /><h3 className="font-semibold">आजचे reversal संकेत</h3></div>
          <ul className="mt-2 space-y-2 text-sm">
            {reversals.map((r, i) => (
              <li key={i} className="flex items-center justify-between p-2 rounded-xl bg-zinc-50 border border-zinc-200">
                <span className="font-medium">{r.time}</span>
                <span className="text-zinc-600">{Math.round(r.strength * 100)}% • {r.hint}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.05 }} className="lg:col-span-2">
        <div className="p-4 rounded-2xl border border-zinc-200 bg-white shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-4 h-4" />
            <h3 className="font-semibold">आजची शुभ/अशुभ ट्रेडिंग वेळा (चोघडिया)</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {choghadiya.map((b, i) => (
              <TimeBlock key={i} block={b} />
            ))}
          </div>
          <p className="text-xs text-zinc-500 mt-3">सूचना: *BUY/SELL* हे ऊर्जा-बायस दर्शवतात; एंट्रीसाठी किंमतॲक्शन/सिग्नलची पुष्टी घ्या.</p>
        </div>
      </motion.div>
    </div>
  );
}

function SectorsView({ sectors }) {
  const entries = Object.entries(sectors || {});
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {entries.map(([name, { score, note }]) => {
        const s = sentimentInfo(score);
        return (
          <div key={name} className={`p-4 rounded-2xl border shadow-sm ${toneClasses[s.tone]}`}>
            <div className="flex items-center justify-between">
              <div className="font-semibold">{name}</div>
              <div className="flex items-center gap-1 text-sm">{s.icon}<span>{s.label}</span></div>
            </div>
            <p className="text-sm text-zinc-700 mt-2">{note}</p>
          </div>
        );
      })}
    </motion.div>
  );
}

function BiasCard({ title, info }) {
  const biasTone = info?.bias === "BUY" ? "bull" : info?.bias === "SELL" ? "bear" : "neutral";
  const Icon = info?.bias === "BUY" ? Sun : info?.bias === "SELL" ? Moon : ArrowRightLeft;
  return (
    <div className={`p-4 rounded-2xl border shadow-sm ${toneClasses[biasTone]}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs px-2 py-1 rounded-full bg-zinc-900 text-white">{title}</span>
        </div>
        <div className="text-sm flex items-center gap-1">
          <Icon className="w-4 h-4" />
          <span className="font-medium">{info?.bias || "NEUTRAL"}</span>
        </div>
      </div>
      <div className="mt-2 text-sm text-zinc-700">
        <div>विश्वास: <span className="font-medium">{info?.confidence ?? 0}%</span></div>
        <div className="mt-1">टीप: {info?.note}</div>
      </div>
    </div>
  );
}

function TimeBlock({ block }) {
  const { from, to, type, action, weight, remark } = block;
  const tone = action === "BUY" ? "bull" : action === "SELL" ? "bear" : "neutral";
  const Icon = action === "BUY" ? TrendingUp : action === "SELL" ? TrendingDown : ArrowRightLeft;
  return (
    <div className={`p-3 rounded-xl border ${toneClasses[tone]} shadow-sm`}> 
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold">{from} – {to}</div>
        <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-900 text-white">{type}</span>
      </div>
      <div className="mt-2 flex items-center gap-2 text-sm">
        <Icon className="w-4 h-4" />
        <span className="font-medium">{action}</span>
        <span className="ml-auto text-zinc-600">विश्वास {Math.round((weight || 0) * 100)}%</span>
      </div>
      {remark && <p className="text-xs text-zinc-700 mt-1">{remark}</p>}
    </div>
  );
}
