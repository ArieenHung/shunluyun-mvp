import React, { useMemo, useState } from "react";

function LogoMark({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 64 64" role="img" aria-label="順路運 logo">
      <rect x="5" y="12" width="54" height="40" rx="10" fill="#123047" />
      <path d="M14 38h27V23H18c-2.2 0-4 1.8-4 4v11Z" fill="#FAF4EC" />
      <path d="M41 38h9l-5.4-9H41v9Z" fill="#FAF4EC" />
      <path d="M18 25h18v11H18V25Z" fill="#D88A3D" />
      <path d="M21 30h12" stroke="#123047" strokeWidth="3" strokeLinecap="round" />
      <circle cx="22" cy="43" r="5.5" fill="#FAF4EC" stroke="#123047" strokeWidth="3" />
      <circle cx="46" cy="43" r="5.5" fill="#FAF4EC" stroke="#123047" strokeWidth="3" />
      <path d="M15 18h16" stroke="#D88A3D" strokeWidth="4" strokeLinecap="round" />
      <path d="M9 48h46" stroke="#D88A3D" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function Icon({ name, size = 20, className = "" }) {
  const icons = {
    truck: (
      <svg viewBox="0 0 24 24" fill="none"><path d="M3 7h10v9H3V7Zm10 3h4l3 4v2h-7v-6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="M6.5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10.5 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" stroke="currentColor" strokeWidth="2"/></svg>
    ),
    package: (
      <svg viewBox="0 0 24 24" fill="none"><path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5v-7Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="m4.5 9 7.5 4 7.5-4M12 13v7" stroke="currentColor" strokeWidth="2"/></svg>
    ),
    map: (
      <svg viewBox="0 0 24 24" fill="none"><path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="2"/></svg>
    ),
    clock: (
      <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2"/><path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
    ),
    money: (
      <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/><path d="M6 9v6M18 9v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
    ),
    shield: (
      <svg viewBox="0 0 24 24" fill="none"><path d="M12 3 19 6v5c0 4.8-3 8-7 10-4-2-7-5.2-7-10V6l7-3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="m9 12 2 2 4-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    ),
    phone: (
      <svg viewBox="0 0 24 24" fill="none"><rect x="7" y="3" width="10" height="18" rx="2" stroke="currentColor" strokeWidth="2"/><path d="M11 17h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
    ),
    camera: (
      <svg viewBox="0 0 24 24" fill="none"><path d="M4 8h4l1.5-2h5L16 8h4v10H4V8Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><circle cx="12" cy="13" r="3" stroke="currentColor" strokeWidth="2"/></svg>
    ),
    check: (
      <svg viewBox="0 0 24 24" fill="none"><path d="m5 12 5 5L20 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
    ),
    arrow: (
      <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
    ),
    snow: (
      <svg viewBox="0 0 24 24" fill="none"><path d="M12 3v18M5 7l14 10M19 7 5 17M8 4l4 4 4-4M8 20l4-4 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
    ),
    document: (
      <svg viewBox="0 0 24 24" fill="none"><path d="M6 3h9l3 3v15H6V3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="M9 10h6M9 14h6M9 18h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
    ),
    help: (
      <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/><path d="M9.8 9a2.3 2.3 0 0 1 4.4 1c0 2-2.2 2-2.2 4M12 17h.01" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/></svg>
    ),
  };

  return (
    <span aria-hidden="true" className={`inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      {React.cloneElement(icons[name] || icons.check, { width: size, height: size })}
    </span>
  );
}

const cityOptions = ["台北市", "新北市", "桃園市", "新竹縣市", "苗栗縣", "台中市", "彰化縣", "南投縣", "雲林縣", "嘉義縣市", "台南市", "高雄市", "屏東縣"];

const cargoTypes = [
  "蔬果 / 水果",
  "漁貨 / 低溫貨品",
  "農產周轉箱",
  "服飾 / 飾品",
  "五金材料",
  "生活雜貨",
  "包材 / 紙箱",
  "一般乾貨",
];

const returningTrucks = [
  {
    id: "CAR-061",
    departTime: "今天 13:20",
    minutesLeft: 35,
    origin: "台北市 萬華區",
    destination: "雲林縣 西螺鎮",
    pickupMode: "可依需求新增路段",
    pickupAreas: ["台北市 萬華區", "新北市 板橋區", "新北市 中和區", "新竹縣 竹北市", "苗栗縣 頭份市"],
    vehicleType: "中型廂型車",
    capacityWeight: "300kg",
    capacitySize: "長 220cm / 寬 140cm / 高 120cm",
    features: ["常溫"],
    suitableCargo: "水果、紙箱、服飾、五金小件",
  },
  {
    id: "CAR-062",
    departTime: "今天 14:10",
    minutesLeft: 85,
    origin: "台北市 大同區",
    destination: "台中市 北屯區",
    pickupMode: "僅限以下列出路段",
    pickupAreas: ["台北市 大同區", "新北市 三重區", "桃園市 中壢區", "新竹市 東區", "苗栗縣 竹南鎮"],
    vehicleType: "小貨車",
    capacityWeight: "180kg",
    capacitySize: "長 180cm / 寬 120cm / 高 100cm",
    features: ["常溫"],
    suitableCargo: "服飾、飾品、生活雜貨",
  },
  {
    id: "CAR-063",
    departTime: "今天 15:00",
    minutesLeft: 135,
    origin: "台北市 南港區",
    destination: "彰化縣 員林市",
    pickupMode: "可依需求新增路段",
    pickupAreas: ["台北市 內湖區", "台北市 南港區", "新北市 汐止區", "新竹縣 湖口鄉", "苗栗縣 公館鄉"],
    vehicleType: "冷藏廂型車",
    capacityWeight: "420kg",
    capacitySize: "長 260cm / 寬 150cm / 高 130cm",
    features: ["冷藏", "常溫"],
    suitableCargo: "蔬果、低風險漁貨、需低溫雜貨",
  },
  {
    id: "CAR-064",
    departTime: "今天 16:30",
    minutesLeft: 225,
    origin: "台北市 信義區",
    destination: "嘉義縣 民雄鄉",
    pickupMode: "僅限以下列出路段",
    pickupAreas: ["台北市 信義區", "新北市 新店區", "桃園市 龜山區", "新竹縣 新豐鄉", "苗栗縣 苗栗市"],
    vehicleType: "中型貨車",
    capacityWeight: "650kg",
    capacitySize: "長 320cm / 寬 170cm / 高 150cm",
    features: ["常溫"],
    suitableCargo: "五金材料、包材、周轉箱",
  },
  {
    id: "CAR-065",
    departTime: "今天 17:40",
    minutesLeft: 295,
    origin: "台北市 士林區",
    destination: "台南市 新營區",
    pickupMode: "可依需求新增路段",
    pickupAreas: ["台北市 士林區", "台北市 北投區", "新北市 三重區", "新竹縣 竹東鎮", "苗栗縣 通霄鎮"],
    vehicleType: "大型廂型車",
    capacityWeight: "900kg",
    capacitySize: "長 420cm / 寬 180cm / 高 180cm",
    features: ["常溫"],
    suitableCargo: "大批雜貨、紙箱、農產包材",
  },
  {
    id: "CAR-066",
    departTime: "今天 18:10",
    minutesLeft: 325,
    origin: "台北市 中山區",
    destination: "高雄市 左營區",
    pickupMode: "僅限以下列出路段",
    pickupAreas: ["台北市 中山區", "新北市 板橋區", "桃園市 桃園區", "新竹市 香山區", "苗栗縣 後龍鎮"],
    vehicleType: "冷凍車",
    capacityWeight: "500kg",
    capacitySize: "長 240cm / 寬 150cm / 高 140cm",
    features: ["冷凍", "冷藏", "常溫"],
    suitableCargo: "冷凍海鮮、冷凍食品、需冷凍保存貨品",
  },
];

const steps = [
  { title: "1. 填資料", text: "寫清楚取貨地、送達地、貨品、件數、重量、時間。", icon: "document" },
  { title: "2. 等媒合", text: "平台找路線順、時間合、車上還有空間的車。", icon: "truck" },
  { title: "3. 看價格", text: "確認費用、司機、取貨時間，再決定是否要送。", icon: "money" },
  { title: "4. 確認付款", text: "付款確認後才會通知司機取貨，流程比較安全。", icon: "shield" },
  { title: "5. 拍照簽收", text: "取貨、送達、簽收都有紀錄，日後查得到。", icon: "camera" },
];

const safeCargo = ["蔬果", "漁貨低溫品", "農產周轉箱", "服飾", "飾品", "五金", "生活雜貨", "包材", "一般乾貨"];
const restrictedCargo = ["現金", "高價珠寶", "藥品疫苗", "活體動物", "危險品", "菸酒", "易壞高價生鮮"];

function Button({ children, variant = "primary", className = "", ...props }) {
  const styles =
    variant === "secondary"
      ? "border-0 bg-white text-[#123047] hover:bg-[#FCFAF6]"
      : variant === "quiet"
      ? "border-0 bg-[#FAF4EC] text-[#123047] hover:bg-[#F0E7DC]"
      : "border-0 bg-[#123047] text-white hover:bg-[#0B2235]";

  return (
    <button
      className={`inline-flex min-h-[52px] items-center justify-center rounded-xl px-6 py-3 text-base font-bold tracking-tight transition ${styles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

function Card({ children, className = "" }) {
  return <div className={`rounded-2xl border-2 border-[#E6D8C6] bg-white p-5 shadow-[0_4px_0_#F0E7DC] ${className}`}>{children}</div>;
}

function Badge({ children, tone = "default" }) {
  const styles =
    tone === "primary" || tone === "blue"
      ? "border-[#123047] bg-[#EAF1F4] text-[#123047]"
      : tone === "green" || tone === "amber" || tone === "soft"
      ? "border-[#E6D8C6] bg-[#FFF7EA] text-[#8A4B12]"
      : "border-[#E6D8C6] bg-[#FCFAF6] text-[#4A3A2A]";

  return <span className={`inline-flex items-center rounded-full border-2 px-3 py-1.5 text-sm font-bold ${styles}`}>{children}</span>;
}

function Field({ label, help, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-base font-bold text-[#123047]">{label}</span>
      {children}
      {help ? <span className="mt-1.5 block text-sm leading-5 text-[#6B5A45]">{help}</span> : null}
    </label>
  );
}

function Input(props) {
  return <input className="min-h-[54px] w-full rounded-xl border-2 border-[#CDBEA9] bg-white px-4 py-3 text-base font-semibold text-[#123047] outline-none transition placeholder:text-[#B79B86] focus:border-[#D88A3D] focus:ring-4 focus:ring-[#F6E2D2]" {...props} />;
}

function Select({ children, ...props }) {
  return (
    <select className="min-h-[54px] w-full rounded-xl border-2 border-[#CDBEA9] bg-white px-4 py-3 text-base font-semibold text-[#123047] outline-none transition focus:border-[#D88A3D] focus:ring-4 focus:ring-[#F6E2D2]" {...props}>
      {children}
    </select>
  );
}

function SectionHeading({ tag, title, text }) {
  return (
    <div className="mb-8">
      {tag ? <Badge tone="primary">{tag}</Badge> : null}
      <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight tracking-tight text-[#123047] md:text-5xl">{title}</h1>
      {text ? <p className="mt-4 max-w-3xl text-xl leading-8 text-[#6B5A45]">{text}</p> : null}
    </div>
  );
}

function Header({ active, setActive }) {
  const nav = [
    ["home", "首頁"],
    ["ship", "我要寄貨"],
    ["drive", "我要載貨"],
    ["returns", "即將回程車"],
    ["safety", "運送保障"],
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#FCFAF6] shadow-sm shadow-[#F0E7DC]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <button onClick={() => setActive("home")} className="flex items-center gap-3 text-left">
          <LogoMark className="h-13 w-13" />
          <div>
            <div className="text-2xl font-black tracking-tight text-[#123047]">順路運</div>
            <div className="text-sm font-bold text-[#6B5A45]">回頭車貨運媒合</div>
          </div>
        </button>

        <nav className="hidden items-center gap-2 lg:flex">
          {nav.map(([id, label]) => (
            <button
              key={id}
              onClick={() => setActive(id)}
              className={`rounded-xl px-4 py-2.5 text-base font-bold transition ${active === id ? "bg-[#123047] text-white" : "text-[#123047] hover:bg-white"}`}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="hidden gap-2 md:flex">
          <Button variant="quiet" onClick={() => setActive("returns")}>即將回程車</Button>
          <Button onClick={() => setActive("ship")}>馬上詢價</Button>
        </div>

        <select className="rounded-xl border-2 border-[#CDBEA9] bg-white px-3 py-2 text-base font-bold text-[#123047] lg:hidden" value={active} onChange={(event) => setActive(event.target.value)}>
          {nav.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
      </div>
    </header>
  );
}

function TrustStrip() {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {[
        ["truck", "先看有沒有順路車", "即將出發的車次會優先顯示"],
        ["camera", "取貨送達會拍照", "貨物狀況與簽收有紀錄"],
        ["phone", "有人協助確認", "媒合、異常、付款都可由平台協助"],
      ].map(([icon, title, text]) => (
        <div key={title} className="rounded-2xl border-2 border-[#E6D8C6] bg-white p-4">
          <div className="mb-2 flex items-center gap-2 text-[#D88A3D]"><Icon name={icon} size={24} /><b className="text-lg text-[#123047]">{title}</b></div>
          <p className="text-base leading-6 text-[#6B5A45]">{text}</p>
        </div>
      ))}
    </div>
  );
}

function Hero({ setActive }) {
  return (
    <section className="overflow-hidden border-b-2 border-[#E6D8C6] bg-[#FCFAF6]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:py-16">
        <div className="flex flex-col justify-center">
          <div className="mb-5 flex flex-wrap gap-2">
            <Badge tone="primary">農漁產品可先詢問</Badge>
            <Badge tone="soft">服飾・五金・雜貨</Badge>
            <Badge>人工協助找車</Badge>
          </div>
          <h1 className="max-w-4xl text-5xl font-black leading-[1.08] tracking-tight text-[#123047] md:text-7xl">有貨要送南部？找順路回程車。</h1>
          <p className="mt-6 max-w-2xl text-2xl font-bold leading-10 text-[#6B5A45]">適合農民、漁業、水果商、服飾店、飾品批發、五金行與生活雜貨。填資料，平台幫你找合適車輛。</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button onClick={() => setActive("ship")} className="text-lg">我要寄貨 <Icon name="arrow" size={20} className="ml-2" /></Button>
            <Button variant="secondary" onClick={() => setActive("returns")} className="text-lg">看即將回程車</Button>
          </div>
          <div className="mt-8"><TrustStrip /></div>
        </div>

        <Card className="relative border-[#123047] bg-white p-6 lg:p-7">
          <div className="mb-5 border-b-2 border-[#E6D8C6] pb-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-black text-[#123047]">先看大概運費</h2>
                <p className="mt-2 text-lg font-semibold text-[#6B5A45]">不用註冊，先填基本資料。</p>
              </div>
              <div className="rounded-2xl bg-[#FAF4EC] p-3 text-[#D88A3D]"><Icon name="package" size={40} /></div>
            </div>
          </div>
          <QuickQuoteForm compact />
        </Card>
      </div>
    </section>
  );
}

function QuickQuoteForm({ compact = false }) {
  const [pickup, setPickup] = useState("台北市");
  const [dropoff, setDropoff] = useState("雲林縣");
  const [cargo, setCargo] = useState("蔬果 / 水果");
  const estimate = useMemo(() => {
    const base = pickup === dropoff ? 900 : 1700;
    const cold = cargo.includes("漁貨") || cargo.includes("低溫") ? 600 : 0;
    return `NT$${base + cold}–${base + cold + 600}`;
  }, [pickup, dropoff, cargo]);

  return (
    <div className="grid gap-5">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="從哪裡取貨">
          <Select value={pickup} onChange={(event) => setPickup(event.target.value)}>
            {cityOptions.map((city) => <option key={city}>{city}</option>)}
          </Select>
        </Field>
        <Field label="送到哪裡">
          <Select value={dropoff} onChange={(event) => setDropoff(event.target.value)}>
            {cityOptions.map((city) => <option key={city}>{city}</option>)}
          </Select>
        </Field>
      </div>
      <Field label="貨品是哪一種">
        <Select value={cargo} onChange={(event) => setCargo(event.target.value)}>
          {cargoTypes.map((type) => <option key={type}>{type}</option>)}
        </Select>
      </Field>
      {!compact && (
        <div className="grid gap-4 md:grid-cols-3">
          <Field label="幾件 / 幾箱"><Input defaultValue="12 箱" /></Field>
          <Field label="大約重量"><Input defaultValue="120 kg" /></Field>
          <Field label="希望取貨時間"><Input defaultValue="今天下午 2–4 點" /></Field>
        </div>
      )}
      <div className="rounded-2xl bg-[#FFF7EA] p-5">
        <div className="text-base font-black text-[#123047]">初步參考運費</div>
        <div className="mt-1 text-4xl font-black text-[#123047]">{estimate}</div>
        <p className="mt-3 text-base font-semibold leading-7 text-[#6B5A45]">實際金額會依件數、重量、是否低溫、司機路線與等待時間確認。</p>
      </div>
      <Button className="w-full text-lg">送出需求，請平台幫我找車</Button>
    </div>
  );
}

function ShipPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <SectionHeading tag="貨主要填這裡" title="建立寄貨需求" text="資料越清楚，越容易找到願意接的回程車。請先填取貨地、送達地、貨品、件數、重量與時間。" />

      <div className="grid gap-6 lg:grid-cols-[1fr_0.82fr]">
        <Card className="border-[#123047] p-6">
          <h2 className="mb-5 text-3xl font-black text-[#123047]">寄貨資料</h2>
          <QuickQuoteForm />
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Field label="取貨詳細地址" help="請寫到路名、門牌或市場攤位位置"><Input placeholder="例如：台北市萬華區○○路○號" /></Field>
            <Field label="送達詳細地址" help="請寫到路名、門牌、倉庫或市場位置"><Input placeholder="例如：雲林縣西螺鎮○○路○號" /></Field>
            <Field label="取貨聯絡人"><Input placeholder="姓名或店名" /></Field>
            <Field label="收件人手機"><Input placeholder="09xx-xxx-xxx" /></Field>
          </div>
          <div className="mt-6 rounded-2xl border-2 border-[#E6D8C6] bg-[#FCFAF6] p-5">
            <h3 className="text-xl font-black text-[#123047]">下一步會發生什麼？</h3>
            <p className="mt-2 text-lg font-semibold leading-8 text-[#6B5A45]">平台收到資料後，會先確認貨品與路線，再幫你找順路車。找到合適司機後，才會請你確認價格與付款。</p>
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <h2 className="mb-4 text-3xl font-black text-[#123047]">下單前請準備</h2>
            <div className="space-y-3">
              {[
                ["camera", "貨物照片", "拍整體外觀，讓司機知道大小與狀況。"],
                ["package", "包裝照片", "紙箱、籃子、袋子、棧板都請拍清楚。"],
                ["phone", "收件人手機", "送達時需要聯絡與簽收。"],
                ["clock", "可取貨時間", "時間越明確，越容易媒合。"],
              ].map(([icon, title, text]) => (
                <div key={title} className="flex gap-4 rounded-2xl border-2 border-[#E6D8C6] bg-[#FCFAF6] p-4">
                  <div className="rounded-xl bg-white p-2 text-[#D88A3D]"><Icon name={icon} size={28} /></div>
                  <div><div className="text-xl font-black text-[#123047]">{title}</div><p className="mt-1 text-base font-semibold leading-6 text-[#6B5A45]">{text}</p></div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="mb-4 text-3xl font-black text-[#123047]">目前適合寄送</h2>
            <div className="flex flex-wrap gap-2">{safeCargo.map((item) => <Badge key={item} tone="soft">{item}</Badge>)}</div>
          </Card>
        </div>
      </div>
    </main>
  );
}

function DrivePage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <SectionHeading tag="司機與車隊填這裡" title="有空車回程？把路線登記上來" text="如果你本來就要回中南部，車上還有空間，可以先建立車次。平台會幫你看有沒有順路貨。" />

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Card className="border-[#123047] p-6">
          <h2 className="mb-5 text-3xl font-black text-[#123047]">建立回程車次</h2>
          <div className="grid gap-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="從哪裡出發"><Select defaultValue="台北市">{cityOptions.map((city) => <option key={city}>{city}</option>)}</Select></Field>
              <Field label="要回哪裡"><Select defaultValue="雲林縣">{cityOptions.map((city) => <option key={city}>{city}</option>)}</Select></Field>
            </div>
            <Field label="預計出發時間"><Input defaultValue="今天下午 5:30" /></Field>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="還能載多重"><Input defaultValue="420 kg" /></Field>
              <Field label="可載長寬高"><Input defaultValue="長 260cm / 寬 150cm / 高 130cm" /></Field>
            </div>
            <Field label="車輛功能"><Select defaultValue="常溫"><option>常溫</option><option>冷藏</option><option>冷凍</option><option>冷凍 / 冷藏 / 常溫</option></Select></Field>
            <Field label="願意載什麼貨"><Input defaultValue="水果、乾貨、周轉箱、五金、生活雜貨" /></Field>
            <Field label="最低希望實收"><Input defaultValue="NT$1,200" /></Field>
            <Button className="text-lg">送出車次，等平台通知</Button>
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <h2 className="mb-4 text-3xl font-black text-[#123047]">接單前你會看到</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                ["map", "取貨與送達地", "看清楚是否順路、是否要繞。"],
                ["clock", "時間要求", "取貨、送達、等待時間。"],
                ["package", "貨品照片與件數", "確認能不能載、好不好搬。"],
                ["money", "你實收多少", "接單前先看清楚金額。"],
              ].map(([icon, title, text]) => (
                <div key={title} className="rounded-2xl border-2 border-[#E6D8C6] bg-[#FCFAF6] p-4">
                  <div className="text-[#D88A3D]"><Icon name={icon} size={32} /></div>
                  <div className="mt-3 text-xl font-black text-[#123047]">{title}</div>
                  <p className="mt-1 text-base font-semibold leading-7 text-[#6B5A45]">{text}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="border-[#123047] bg-[#FFF7EA]">
            <h2 className="mb-3 text-3xl font-black text-[#123047]">資格提醒</h2>
            <p className="text-lg font-semibold leading-8 text-[#6B5A45]">正式承接付費訂單前，平台會確認司機與車輛資料。資料未確認前，可以先登記車次，但不一定能馬上接所有訂單。</p>
          </Card>
        </div>
      </div>
    </main>
  );
}

function ReturningTrucksPage({ setActive }) {
  const [originFilter, setOriginFilter] = useState("全部");
  const [destinationFilter, setDestinationFilter] = useState("全部");
  const [sortFilter, setSortFilter] = useState("即將出發");

  const originOptions = ["全部", ...Array.from(new Set(returningTrucks.map((truck) => truck.origin)))];
  const destinationOptions = ["全部", ...Array.from(new Set(returningTrucks.map((truck) => truck.destination)))];

  const filteredTrucks = useMemo(() => {
    let result = [...returningTrucks];

    if (originFilter !== "全部") result = result.filter((truck) => truck.origin === originFilter);
    if (destinationFilter !== "全部") result = result.filter((truck) => truck.destination === destinationFilter);

    if (sortFilter === "即將出發") {
      result.sort((a, b) => a.minutesLeft - b.minutesLeft);
    } else if (sortFilter === "車種") {
      result.sort((a, b) => a.vehicleType.localeCompare(b.vehicleType, "zh-Hant"));
    } else if (sortFilter === "可冷藏") {
      result = result.filter((truck) => truck.features.includes("冷藏"));
      result.sort((a, b) => a.minutesLeft - b.minutesLeft);
    } else if (sortFilter === "可冷凍") {
      result = result.filter((truck) => truck.features.includes("冷凍"));
      result.sort((a, b) => a.minutesLeft - b.minutesLeft);
    }

    return result;
  }, [originFilter, destinationFilter, sortFilter]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <SectionHeading
        tag="6 小時內可詢問"
        title="即將從台北出發的回程空車"
        text="越快出發的車排越前面。看到合適車次，可以直接送出需求，由平台協助確認是否可順路接貨。"
      />

      <Card className="mb-6 bg-[#FCFAF6]">
        <div className="grid gap-4 md:grid-cols-3">
          <Field label="出發地">
            <Select value={originFilter} onChange={(event) => setOriginFilter(event.target.value)}>
              {originOptions.map((item) => <option key={item}>{item}</option>)}
            </Select>
          </Field>
          <Field label="目的地">
            <Select value={destinationFilter} onChange={(event) => setDestinationFilter(event.target.value)}>
              {destinationOptions.map((item) => <option key={item}>{item}</option>)}
            </Select>
          </Field>
          <Field label="排序">
            <Select value={sortFilter} onChange={(event) => setSortFilter(event.target.value)}>
              <option>即將出發</option>
              <option>車種</option>
              <option>可冷藏</option>
              <option>可冷凍</option>
            </Select>
          </Field>
        </div>
      </Card>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="text-lg font-black text-[#123047]">目前符合條件：{filteredTrucks.length} 台</div>
        <div className="text-base font-semibold text-[#6B5A45]">資訊仍需平台確認，實際接單以司機回覆為準。</div>
      </div>

      <div className="space-y-4">
        {filteredTrucks.map((truck) => (
          <Card key={truck.id} className="bg-white">
            <div className="grid gap-6 lg:grid-cols-[1.25fr_1.35fr_0.6fr] lg:items-start">
              <div>
                <div className="mb-3 flex flex-wrap gap-2">
                  <Badge tone="soft">{truck.vehicleType}</Badge>
                  {truck.features.map((feature) => <Badge key={feature} tone="soft">{feature}</Badge>)}
                </div>

                <div className="text-lg font-black text-[#123047]">即將出發</div>
                <div className="mt-1 text-3xl font-black text-[#123047]">{truck.departTime}</div>
                <div className="mt-2 inline-flex rounded-full border-2 border-[#E6D8C6] bg-[#FAF4EC] px-3 py-1 text-base font-black text-[#123047]">{truck.minutesLeft} 分鐘後出發</div>

                <div className="mt-5 text-2xl font-black leading-tight text-[#123047]">{truck.origin} → {truck.destination}</div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="text-base font-black text-[#123047]">可接單路段</div>
                    <span className={`inline-flex items-center rounded-full border-2 px-3 py-1.5 text-sm font-bold ${truck.pickupMode === "僅限以下列出路段" ? "border-[#123047] bg-[#123047] text-white" : "border-[#E6D8C6] bg-[#FFF7EA] text-[#8A4B12]"}`}>
                      {truck.pickupMode}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {truck.pickupAreas.map((area) => <Badge key={area} tone="soft">{area}</Badge>)}
                  </div>
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  <div className="rounded-2xl border-2 border-[#E6D8C6] bg-[#FCFAF6] p-4">
                    <div className="text-base font-black text-[#123047]">可載重量</div>
                    <div className="mt-1 text-xl font-black text-[#6B5A45]">{truck.capacityWeight}</div>
                  </div>
                  <div className="rounded-2xl border-2 border-[#E6D8C6] bg-[#FCFAF6] p-4">
                    <div className="text-base font-black text-[#123047]">可載長寬高</div>
                    <div className="mt-1 text-lg font-black leading-7 text-[#6B5A45]">{truck.capacitySize}</div>
                  </div>
                </div>

                <div>
                  <div className="text-base font-black text-[#123047]">功能</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {truck.features.map((feature) => <Badge key={feature} tone="soft">{feature}</Badge>)}
                  </div>
                </div>

                <div>
                  <div className="text-base font-black text-[#123047]">適合貨品</div>
                  <div className="mt-2 text-lg font-semibold leading-7 text-[#6B5A45]">{truck.suitableCargo}</div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <Button onClick={() => setActive("ship")} className="w-full text-lg">我要寄這班</Button>
                <Button variant="secondary" className="w-full">查看詳情</Button>
              </div>
            </div>
          </Card>
        ))}

        {filteredTrucks.length === 0 && (
          <Card className="text-center">
            <div className="text-2xl font-black text-[#123047]">目前沒有符合條件的回程車</div>
            <p className="mt-3 text-lg font-semibold text-[#6B5A45]">你可以先送出寄貨需求，平台會協助幫你找車。</p>
            <div className="mt-5"><Button onClick={() => setActive("ship")}>先送出寄貨需求</Button></div>
          </Card>
        )}
      </div>
    </main>
  );
}

function SafetyPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <SectionHeading tag="運送保障" title="每一步都說清楚，貨況有紀錄" text="順路車的重點不是只求便宜，而是價格、取貨、送達、簽收與異常處理都要清楚。" />

      <div className="grid gap-6 lg:grid-cols-3">
        {[
          ["shield", "付款確認後才取貨", "找到司機後，會先確認價格與付款，再通知司機前往取貨。"],
          ["camera", "貨物照片留存", "取貨與送達時，會盡量留下貨物、包裝、現場照片。"],
          ["phone", "收件人確認", "收件人會收到確認連結或確認碼，用來確認收到貨。"],
          ["snow", "低溫貨要先確認", "漁貨或低溫貨品需先說明，不承諾全程冷鏈保證。"],
          ["document", "異常有人處理", "拒收、少件、送達失敗，會由平台協助確認下一步。"],
          ["help", "高風險品不承接", "現金、高價珠寶、藥品、危險品、活體動物等不接。"],
        ].map(([icon, title, text]) => (
          <Card key={title}>
            <div className="text-[#D88A3D]"><Icon name={icon} size={38} /></div>
            <h2 className="mt-4 text-2xl font-black text-[#123047]">{title}</h2>
            <p className="mt-2 text-lg font-semibold leading-8 text-[#6B5A45]">{text}</p>
          </Card>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-3xl font-black text-[#123047]">目前適合的貨品</h2>
          <div className="flex flex-wrap gap-2">{safeCargo.map((item) => <Badge key={item} tone="soft">{item}</Badge>)}</div>
        </Card>
        <Card>
          <h2 className="mb-4 text-3xl font-black text-[#123047]">目前不承接的貨品</h2>
          <div className="flex flex-wrap gap-2">{restrictedCargo.map((item) => <Badge key={item} tone="soft">{item}</Badge>)}</div>
        </Card>
      </div>
    </main>
  );
}

function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
      <div className="mb-8 text-center">
        <Badge tone="primary">使用流程</Badge>
        <h2 className="mt-4 text-4xl font-black tracking-tight text-[#123047] md:text-5xl">五個步驟，先看清楚再寄</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-5">
        {steps.map((step) => (
          <Card key={step.title} className="relative">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FAF4EC] text-[#D88A3D]">
              <Icon name={step.icon} size={30} />
            </div>
            <h3 className="text-2xl font-black text-[#123047]">{step.title}</h3>
            <p className="mt-2 text-base font-semibold leading-7 text-[#6B5A45]">{step.text}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}

function HomePage({ setActive }) {
  return (
    <>
      <Hero setActive={setActive} />
      <HowItWorks />
      <section className="border-y-2 border-[#E6D8C6] bg-[#123047] px-4 py-14 text-white md:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <Badge>目前優先路線</Badge>
            <h2 className="mt-4 text-4xl font-black leading-tight tracking-tight md:text-5xl">北部往中部、雲林、嘉義方向先開始。</h2>
            <p className="mt-4 text-xl font-semibold leading-9 text-[#FAF4EC]">先把常見貨品、固定路線、人工確認、照片紀錄做穩，再慢慢開放更多地區。</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["北部取貨", "台北 / 新北 / 桃園"],
              ["中部送達", "台中 / 彰化 / 南投"],
              ["雲嘉方向", "雲林 / 嘉義周邊"],
            ].map(([title, text]) => (
              <div key={title} className="rounded-2xl border-2 border-[#FAF4EC] bg-[#183A55] p-5">
                <div className="text-3xl font-black">{title}</div>
                <p className="mt-2 text-lg font-semibold text-[#FAF4EC]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-[#123047] p-7">
            <h2 className="text-4xl font-black text-[#123047]">我要寄貨</h2>
            <p className="mt-4 text-xl font-semibold leading-9 text-[#6B5A45]">水果、農產、漁貨、服飾、五金、生活雜貨，有小批量南下需求，可以先填資料詢價。</p>
            <Button className="mt-6 text-lg" onClick={() => setActive("ship")}>建立寄貨需求</Button>
          </Card>
          <Card className="border-[#123047] p-7">
            <h2 className="text-4xl font-black text-[#123047]">我要載貨</h2>
            <p className="mt-4 text-xl font-semibold leading-9 text-[#6B5A45]">本來就要回中南部，車上還有空間，可以登記車次，讓平台幫你找順路貨。</p>
            <Button variant="secondary" className="mt-6 text-lg" onClick={() => setActive("drive")}>建立回程車次</Button>
          </Card>
        </div>
      </section>
    </>
  );
}

function App() {
  const [active, setActive] = useState("home");

  const page = {
    home: <HomePage setActive={setActive} />,
    ship: <ShipPage />,
    drive: <DrivePage />,
    returns: <ReturningTrucksPage setActive={setActive} />,
    safety: <SafetyPage />,
  }[active];

  return (
    <div className="min-h-screen bg-[#FCFAF6] text-[#123047]">
      <Header active={active} setActive={setActive} />
      {page}
      <footer className="border-t-2 border-[#E6D8C6] bg-white px-4 py-8 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-base font-semibold text-[#6B5A45] md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3 font-black text-[#123047]"><LogoMark className="h-10 w-10" />順路運｜回頭車貨運媒合</div>
            <div className="mt-1">目前為 Pilot 前服務頁面，實際承接路線與貨品以平台確認為準。</div>
          </div>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => setActive("safety")} className="hover:text-[#123047]">運送保障</button>
            <button onClick={() => setActive("returns")} className="hover:text-[#123047]">即將回程車</button>
            <button onClick={() => setActive("ship")} className="hover:text-[#123047]">我要寄貨</button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
