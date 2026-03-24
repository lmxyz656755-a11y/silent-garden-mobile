const paletteStops = [
  {
    minute: 0,
    state: "夜里",
    copy: "现在不需要想清楚什么，只要先安静下来。",
    colors: {
      bgTop: "#dde7e0",
      bgMid: "#d4dfd6",
      bgBottom: "#c8d6cb",
      sunCore: "rgba(241, 247, 242, 0.56)",
      sunFade: "rgba(226, 236, 229, 0.24)",
      airLeft: "rgba(180, 196, 185, 0.18)",
      airRight: "rgba(192, 205, 197, 0.16)",
      mist: "rgba(238, 244, 239, 0.22)",
      glass: "rgba(255, 255, 255, 0.14)",
      textMain: "rgba(76, 92, 79, 0.88)",
      textSoft: "rgba(96, 111, 99, 0.6)",
      lineSoft: "rgba(138, 154, 141, 0.18)",
      groundGlow: "rgba(106, 132, 112, 0.15)",
      groundFade: "rgba(106, 132, 112, 0.04)",
    },
    geometry: {
      sunX: 52,
      sunY: 18,
      sunTop: 10,
      echoX: 74,
      echoY: 18,
      mistTopX: 18,
      mistTopY: 8,
      mistMidX: 38,
      mistMidY: 34,
      mistBottomX: 54,
      mistBottomY: 70,
    },
  },
  {
    minute: 330,
    state: "将明",
    copy: "颜色还很轻，但空气已经开始慢慢泛亮。",
    colors: {
      bgTop: "#eef5ef",
      bgMid: "#e6efe7",
      bgBottom: "#dceade",
      sunCore: "rgba(248, 251, 246, 0.76)",
      sunFade: "rgba(229, 240, 231, 0.3)",
      airLeft: "rgba(196, 221, 203, 0.26)",
      airRight: "rgba(216, 232, 221, 0.22)",
      mist: "rgba(245, 251, 245, 0.3)",
      glass: "rgba(255, 255, 255, 0.18)",
      textMain: "rgba(80, 96, 82, 0.88)",
      textSoft: "rgba(99, 113, 100, 0.6)",
      lineSoft: "rgba(142, 163, 145, 0.2)",
      groundGlow: "rgba(118, 152, 126, 0.14)",
      groundFade: "rgba(118, 152, 126, 0.03)",
    },
    geometry: {
      sunX: 18,
      sunY: 24,
      sunTop: 16,
      echoX: 62,
      echoY: 20,
      mistTopX: 12,
      mistTopY: 10,
      mistMidX: 28,
      mistMidY: 36,
      mistBottomX: 52,
      mistBottomY: 72,
    },
  },
  {
    minute: 420,
    state: "晨光",
    copy: "当地的光刚刚变暖，整片绿意会显得更透明一点。",
    colors: {
      bgTop: "#fff8f2",
      bgMid: "#eef6ec",
      bgBottom: "#e0f2e5",
      sunCore: "rgba(255, 245, 228, 0.96)",
      sunFade: "rgba(255, 214, 171, 0.34)",
      airLeft: "rgba(255, 224, 190, 0.32)",
      airRight: "rgba(199, 237, 226, 0.3)",
      mist: "rgba(255, 247, 240, 0.34)",
      glass: "rgba(255, 255, 255, 0.2)",
      textMain: "rgba(87, 92, 81, 0.88)",
      textSoft: "rgba(109, 115, 104, 0.62)",
      lineSoft: "rgba(161, 161, 148, 0.18)",
      groundGlow: "rgba(139, 177, 147, 0.14)",
      groundFade: "rgba(139, 177, 147, 0.03)",
    },
    geometry: {
      sunX: 26,
      sunY: 18,
      sunTop: 12,
      echoX: 66,
      echoY: 18,
      mistTopX: 14,
      mistTopY: 8,
      mistMidX: 30,
      mistMidY: 34,
      mistBottomX: 54,
      mistBottomY: 70,
    },
  },
  {
    minute: 720,
    state: "白昼",
    copy: "天色最透的时候，空气和叶片会更像湿润的玻璃。",
    colors: {
      bgTop: "#f8fffc",
      bgMid: "#ebfbf5",
      bgBottom: "#d9f2ed",
      sunCore: "rgba(255, 255, 255, 0.98)",
      sunFade: "rgba(214, 248, 241, 0.38)",
      airLeft: "rgba(194, 241, 229, 0.28)",
      airRight: "rgba(210, 238, 240, 0.26)",
      mist: "rgba(243, 254, 250, 0.4)",
      glass: "rgba(255, 255, 255, 0.28)",
      textMain: "rgba(62, 89, 81, 0.88)",
      textSoft: "rgba(84, 110, 101, 0.6)",
      lineSoft: "rgba(137, 169, 160, 0.22)",
      groundGlow: "rgba(110, 164, 145, 0.14)",
      groundFade: "rgba(110, 164, 145, 0.03)",
    },
    geometry: {
      sunX: 52,
      sunY: 16,
      sunTop: 6,
      echoX: 68,
      echoY: 16,
      mistTopX: 18,
      mistTopY: 6,
      mistMidX: 36,
      mistMidY: 32,
      mistBottomX: 56,
      mistBottomY: 68,
    },
  },
  {
    minute: 1080,
    state: "黄昏",
    copy: "暖色慢慢回来，画面开始带一点柔软的蓝灰过渡。",
    colors: {
      bgTop: "#fff4ea",
      bgMid: "#f1efe8",
      bgBottom: "#e4ece6",
      sunCore: "rgba(255, 235, 210, 0.92)",
      sunFade: "rgba(255, 198, 165, 0.34)",
      airLeft: "rgba(250, 212, 186, 0.32)",
      airRight: "rgba(221, 223, 245, 0.24)",
      mist: "rgba(255, 244, 238, 0.3)",
      glass: "rgba(255, 255, 255, 0.18)",
      textMain: "rgba(93, 84, 75, 0.88)",
      textSoft: "rgba(116, 103, 93, 0.6)",
      lineSoft: "rgba(165, 146, 134, 0.18)",
      groundGlow: "rgba(144, 154, 146, 0.12)",
      groundFade: "rgba(144, 154, 146, 0.03)",
    },
    geometry: {
      sunX: 76,
      sunY: 20,
      sunTop: 12,
      echoX: 34,
      echoY: 22,
      mistTopX: 20,
      mistTopY: 8,
      mistMidX: 38,
      mistMidY: 34,
      mistBottomX: 54,
      mistBottomY: 68,
    },
  },
  {
    minute: 1200,
    state: "蓝调",
    copy: "天开始变冷，但还没有完全进入夜里，适合再停一会。",
    colors: {
      bgTop: "#e7ecf8",
      bgMid: "#dde8f0",
      bgBottom: "#d5e1ed",
      sunCore: "rgba(242, 247, 255, 0.74)",
      sunFade: "rgba(208, 220, 244, 0.28)",
      airLeft: "rgba(193, 212, 236, 0.28)",
      airRight: "rgba(211, 223, 240, 0.22)",
      mist: "rgba(238, 244, 252, 0.26)",
      glass: "rgba(255, 255, 255, 0.16)",
      textMain: "rgba(77, 90, 107, 0.88)",
      textSoft: "rgba(98, 109, 123, 0.6)",
      lineSoft: "rgba(142, 152, 170, 0.2)",
      groundGlow: "rgba(118, 133, 155, 0.14)",
      groundFade: "rgba(118, 133, 155, 0.04)",
    },
    geometry: {
      sunX: 82,
      sunY: 22,
      sunTop: 16,
      echoX: 28,
      echoY: 22,
      mistTopX: 22,
      mistTopY: 10,
      mistMidX: 40,
      mistMidY: 36,
      mistBottomX: 52,
      mistBottomY: 68,
    },
  },
  {
    minute: 1440,
    state: "夜里",
    copy: "现在不需要想清楚什么，只要先安静下来。",
    colors: {
      bgTop: "#dde7e0",
      bgMid: "#d4dfd6",
      bgBottom: "#c8d6cb",
      sunCore: "rgba(241, 247, 242, 0.56)",
      sunFade: "rgba(226, 236, 229, 0.24)",
      airLeft: "rgba(180, 196, 185, 0.18)",
      airRight: "rgba(192, 205, 197, 0.16)",
      mist: "rgba(238, 244, 239, 0.22)",
      glass: "rgba(255, 255, 255, 0.14)",
      textMain: "rgba(76, 92, 79, 0.88)",
      textSoft: "rgba(96, 111, 99, 0.6)",
      lineSoft: "rgba(138, 154, 141, 0.18)",
      groundGlow: "rgba(106, 132, 112, 0.15)",
      groundFade: "rgba(106, 132, 112, 0.04)",
    },
    geometry: {
      sunX: 52,
      sunY: 18,
      sunTop: 10,
      echoX: 74,
      echoY: 18,
      mistTopX: 18,
      mistTopY: 8,
      mistMidX: 38,
      mistMidY: 34,
      mistBottomX: 54,
      mistBottomY: 70,
    },
  },
];

const cssVarMap = {
  bgTop: "--bg-top",
  bgMid: "--bg-mid",
  bgBottom: "--bg-bottom",
  sunCore: "--sun-core",
  sunFade: "--sun-fade",
  airLeft: "--air-left",
  airRight: "--air-right",
  mist: "--mist",
  glass: "--glass",
  textMain: "--text-main",
  textSoft: "--text-soft",
  lineSoft: "--line-soft",
  groundGlow: "--ground-glow",
  groundFade: "--ground-fade",
  sunX: "--sun-x",
  sunY: "--sun-y",
  sunTop: "--sun-top",
  echoX: "--echo-x",
  echoY: "--echo-y",
  mistTopX: "--mist-top-x",
  mistTopY: "--mist-top-y",
  mistMidX: "--mist-mid-x",
  mistMidY: "--mist-mid-y",
  mistBottomX: "--mist-bottom-x",
  mistBottomY: "--mist-bottom-y",
};

const timeElement = document.querySelector("[data-time]");
const stateLabelElement = document.querySelector("[data-state-label]");
const stateCopyElement = document.querySelector("[data-state-copy]");
const statusSourceElement = document.querySelector("[data-status-source]");

let activeStops = paletteStops;
let sourceLabel = "Device Time";

function pad(value) {
  return String(value).padStart(2, "0");
}

function parseColor(value) {
  if (value.startsWith("#")) {
    let hex = value.slice(1);

    if (hex.length === 3) {
      hex = hex
        .split("")
        .map((char) => char + char)
        .join("");
    }

    const intValue = Number.parseInt(hex, 16);
    return [
      (intValue >> 16) & 255,
      (intValue >> 8) & 255,
      intValue & 255,
      1,
    ];
  }

  const match = value.match(/rgba?\(([^)]+)\)/i);
  if (!match) {
    return [255, 255, 255, 1];
  }

  const parts = match[1].split(",").map((part) => part.trim());
  return [
    Number(parts[0]),
    Number(parts[1]),
    Number(parts[2]),
    parts[3] === undefined ? 1 : Number(parts[3]),
  ];
}

function mixNumber(start, end, progress) {
  return start + (end - start) * progress;
}

function mixColor(start, end, progress) {
  const [r1, g1, b1, a1] = parseColor(start);
  const [r2, g2, b2, a2] = parseColor(end);

  return `rgba(${Math.round(mixNumber(r1, r2, progress))}, ${Math.round(mixNumber(g1, g2, progress))}, ${Math.round(mixNumber(b1, b2, progress))}, ${mixNumber(a1, a2, progress).toFixed(3)})`;
}

function getInterpolatedStop(totalMinutes, stops) {
  for (let index = 0; index < stops.length - 1; index += 1) {
    const start = stops[index];
    const end = stops[index + 1];

    if (totalMinutes >= start.minute && totalMinutes < end.minute) {
      const progress = (totalMinutes - start.minute) / (end.minute - start.minute);
      return { start, end, progress };
    }
  }

  return { start: stops[0], end: stops[1], progress: 0 };
}

function applyTheme(totalMinutes, stops) {
  const { start, end, progress } = getInterpolatedStop(totalMinutes, stops);

  Object.entries(start.colors).forEach(([key, value]) => {
    const mixed = mixColor(value, end.colors[key], progress);
    document.documentElement.style.setProperty(cssVarMap[key], mixed);
  });

  Object.entries(start.geometry).forEach(([key, value]) => {
    const mixed = mixNumber(value, end.geometry[key], progress);
    document.documentElement.style.setProperty(cssVarMap[key], `${mixed.toFixed(2)}%`);
  });

  stateLabelElement.textContent = start.state;
  stateCopyElement.textContent = start.copy;
}

function formatZoneLabel() {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  if (!timeZone) {
    return "Local";
  }

  const parts = timeZone.split("/");
  return parts[parts.length - 1].replace(/_/g, " ");
}

function dayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

function toRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

function toDegrees(radians) {
  return (radians * 180) / Math.PI;
}

function normalizeDegrees(value) {
  return (value % 360 + 360) % 360;
}

function calculateSunEvent(date, latitude, longitude, isSunrise) {
  const zenith = 90.833;
  const day = dayOfYear(date);
  const lngHour = longitude / 15;
  const estimate = day + ((isSunrise ? 6 : 18) - lngHour) / 24;
  const meanAnomaly = (0.9856 * estimate) - 3.289;
  const trueLongitude = normalizeDegrees(
    meanAnomaly +
      (1.916 * Math.sin(toRadians(meanAnomaly))) +
      (0.02 * Math.sin(toRadians(2 * meanAnomaly))) +
      282.634
  );

  let rightAscension = toDegrees(Math.atan(0.91764 * Math.tan(toRadians(trueLongitude))));
  rightAscension = normalizeDegrees(rightAscension);

  const lQuadrant = Math.floor(trueLongitude / 90) * 90;
  const raQuadrant = Math.floor(rightAscension / 90) * 90;
  rightAscension = (rightAscension + (lQuadrant - raQuadrant)) / 15;

  const sinDec = 0.39782 * Math.sin(toRadians(trueLongitude));
  const cosDec = Math.cos(Math.asin(sinDec));
  const cosH =
    (Math.cos(toRadians(zenith)) - (sinDec * Math.sin(toRadians(latitude)))) /
    (cosDec * Math.cos(toRadians(latitude)));

  if (cosH > 1 || cosH < -1) {
    return null;
  }

  let hourAngle = isSunrise
    ? 360 - toDegrees(Math.acos(cosH))
    : toDegrees(Math.acos(cosH));

  hourAngle /= 15;

  const localMeanTime = hourAngle + rightAscension - (0.06571 * estimate) - 6.622;
  let utcHour = localMeanTime - lngHour;
  utcHour = (utcHour % 24 + 24) % 24;

  const offsetHours = -date.getTimezoneOffset() / 60;
  let localTime = utcHour + offsetHours;
  localTime = (localTime % 24 + 24) % 24;

  return Math.round(localTime * 60);
}

function buildSolarStops(date, latitude, longitude) {
  const sunrise = calculateSunEvent(date, latitude, longitude, true);
  const sunset = calculateSunEvent(date, latitude, longitude, false);

  if (sunrise === null || sunset === null) {
    return paletteStops;
  }

  const preDawn = Math.max(0, sunrise - 75);
  const dawn = Math.max(0, sunrise + 20);
  const brightMorning = Math.min(720, sunrise + 160);
  const warmDusk = Math.max(brightMorning + 60, sunset - 55);
  const blueHour = Math.min(1380, sunset + 35);

  return [
    { ...paletteStops[0], minute: 0 },
    { ...paletteStops[1], minute: preDawn },
    { ...paletteStops[2], minute: dawn },
    { ...paletteStops[3], minute: Math.max(brightMorning, dawn + 80) },
    { ...paletteStops[4], minute: warmDusk },
    { ...paletteStops[5], minute: blueHour },
    { ...paletteStops[6], minute: 1440 },
  ];
}

function updateScene() {
  const now = new Date();
  const totalMinutes = now.getHours() * 60 + now.getMinutes();

  timeElement.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  statusSourceElement.textContent = `${sourceLabel} · ${formatZoneLabel()}`;
  applyTheme(totalMinutes, activeStops);
}

function startClock() {
  updateScene();

  const delayToNextMinute = (60 - new Date().getSeconds()) * 1000;

  setTimeout(() => {
    updateScene();
    setInterval(updateScene, 60000);
  }, delayToNextMinute);
}

function initLocationAwareTheme() {
  if (!("geolocation" in navigator)) {
    startClock();
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      activeStops = buildSolarStops(new Date(), latitude, longitude);
      sourceLabel = "Local Sun";
      updateScene();
    },
    () => {
      startClock();
    },
    {
      enableHighAccuracy: false,
      timeout: 6000,
      maximumAge: 1000 * 60 * 30,
    }
  );

  startClock();
}

initLocationAwareTheme();
