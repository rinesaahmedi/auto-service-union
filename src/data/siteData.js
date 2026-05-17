import {
  Activity,
  Binary,
  Bot,
  Car,
  CircleGauge,
  Cpu,
  DatabaseZap,
  Gauge,
  HeartHandshake,
  Lightbulb,
  Menu,
  RadioTower,
  Settings,
  ShieldCheck,
  Sparkles,
  Timer,
  Trophy,
  Wrench,
  Zap,
  Disc3,
  Droplets,
  Fan,
  FileSearch,
  Fuel,
  GitBranch,
  Shield,
  SlidersHorizontal,
} from "lucide-react";

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Team", href: "#team" },
  { label: "Diagnostics", href: "#diagnostics" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const heroBadges = [
  { label: "Advanced Diagnostics", icon: Activity },
  { label: "Mechanical Repairs", icon: Wrench },
  { label: "ECU Programming", icon: Cpu },
  { label: "German Car Specialists", icon: ShieldCheck },
];

export const heroMetrics = [
  { value: "500+", label: "Cars Diagnosed" },
  { value: "10+", label: "Years Experience" },
  { value: "3", label: "Specialists" },
];

export const diagnosticSignals = [
  { label: "ECU Link", icon: Binary, value: "98%" },
  { label: "Sensor Flow", icon: Gauge, value: "Live" },
  { label: "Module Sync", icon: Settings, value: "OK" },
  { label: "Voltage Grid", icon: Zap, value: "14.2V" },
];

export const heroVisualIcons = [Car, Cpu, Bot, Sparkles, Menu];

export const services = [
  {
    title: "Ndërrimi i Vajit dhe Filterave",
    description:
      "Servis profesional për performancë më të mirë të motorit dhe jetëgjatësi më të madhe të automjetit tuaj.",
    icon: Droplets,
  },
  {
    title: "Diagnostifikim i Avancuar Kompjuterik",
    description:
      "Zbulim i shpejtë dhe i saktë i çdo problemi me pajisje moderne diagnostikuese.",
    icon: Activity,
  },
  {
    title: "Riparime të Motorit",
    description:
      "Riparim dhe mirëmbajtje profesionale e motorit për fuqi, siguri dhe besueshmëri maksimale.",
    icon: Wrench,
  },
  {
    title: "Riparim i Ndrruesit Automatik të Shpejtësive",
    description:
      "Servis dhe adaptime profesionale për funksionim të qetë dhe efikas të transmisionit automatik.",
    icon: Settings,
  },
  {
    title: "Ndërrimi i Setit të Freksionit",
    description:
      "Zgjidhje të sigurta dhe cilësore për transmetim të qëndrueshëm dhe komoditet gjatë vozitjes.",
    icon: Disc3,
  },
  {
    title: "Riparim i Sistemit të Injektimit",
    description:
      "Optimizim i performancës së motorit dhe konsum më efikas i karburantit.",
    icon: Fuel,
  },
  {
    title: "Ndërrimi i Frenave",
    description:
      "Kontroll dhe ndërrim profesional i sistemit të frenimit për siguri maksimale në rrugë.",
    icon: Shield,
  },
  {
    title: "Riparim i Sistemit të Ftohjes së Motorit",
    description:
      "Mirëmbajtje dhe riparim i sistemit të ftohjes për të parandaluar mbinxehjen e motorit.",
    icon: Fan,
  },
  {
    title: "Ndërrimi i Vajit në Ndrruesin e Shpejtësive",
    description:
      "Mirëmbajtje e rëndësishme për jetëgjatësi dhe funksionim optimal të transmisionit.",
    icon: SlidersHorizontal,
  },
  {
    title: "Ndërrimi i Rrypit Dhembëzor dhe Zingjirit të Motorit",
    description:
      "Servis i specializuar për mbrojtjen dhe funksionimin korrekt të motorit.",
    icon: GitBranch,
  },
];

export const teamMembers = [
  {
    name: "Albin Ahmedi",
    role: "Specialist i Mekanikës",
    specialty: "Mekanikë",
    description:
      "Albin sjell eksperiencë praktike në riparime mekanike, mirëmbajtje dhe kontroll të detajuar të automjeteve. Me fokus në saktësi dhe cilësi, ai kujdeset që çdo ndërhyrje të kryhet me profesionalizëm dhe përgjegjësi.",
    photo: "albin.jpg",
    icon: Wrench,
  },
  {
    name: "Jetmir Krasniqi",
    role: "Specialist i Diagnostifikimit",
    specialty: "Diagnostifikim",
    description:
      "Jetmir fokusohet në diagnostifikim kompjuterik dhe zbulim të problemeve të fshehura në sistemet moderne të automjeteve. Ai përdor pajisje diagnostikuese për të identifikuar shkakun e problemit, jo vetëm simptomat.",
    photo: "jetmir.jpg",
    icon: Activity,
  },
  {
    name: "Faton Kamberi",
    role: "Specialist i Sistemeve Elektronike",
    specialty: "Elektronikë",
    description:
      "Faton merret me sistemet elektronike, adaptimet dhe funksionimin e moduleve moderne të automjeteve. Qasja e tij teknike ndihmon në zgjidhjen e problemeve komplekse me precizitet dhe kujdes.",
    photo: "faton.jpg",
    icon: Cpu,
  },
];

export const whyChooseUs = [
  { title: "Years of combined experience", icon: Timer },
  { title: "Modern diagnostic equipment", icon: Activity },
  { title: "Honest communication", icon: HeartHandshake },
  { title: "Fast and precise service", icon: Gauge },
  { title: "Experience with modern European cars", icon: Car },
  { title: "Passion for cars and technology", icon: Lightbulb },
];

export const stats = [
  {
    value: 10,
    suffix: "+",
    label: "Years Combined Experience",
  },
  {
    value: 500,
    suffix: "+",
    label: "Cars Diagnosed",
  },
  {
    value: 3,
    suffix: "",
    label: "Specialists",
  },
  {
    value: 100,
    suffix: "%",
    label: "Commitment",
  },
];
