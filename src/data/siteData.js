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
    title: "Computer Diagnostics",
    description:
      "Advanced vehicle scanning, fault detection, sensor analysis, and electronic troubleshooting.",
    icon: Activity,
  },
  {
    title: "Mechanical Repairs",
    description:
      "Complete repair solutions for engines, brakes, suspension, clutch, transmission, and more.",
    icon: Wrench,
  },
  {
    title: "ECU Programming",
    description:
      "Module coding, software updates, adaptation resets, and modern vehicle system programming.",
    icon: Cpu,
  },
  {
    title: "Regular Maintenance",
    description:
      "Oil changes, filters, inspections, and preventive care to keep your car reliable.",
    icon: CircleGauge,
  },
  {
    title: "Electrical Systems",
    description:
      "Wiring, sensors, lights, batteries, alternators, and complex electrical fault diagnosis.",
    icon: Zap,
  },
  {
    title: "Performance Support",
    description:
      "Optimization, tuning support, and technical improvements for better vehicle performance.",
    icon: Trophy,
  },
];

export const teamMembers = [
  {
    name: "Specialist 1",
    specialty: "Mechanical Expert",
    description:
      "Focused on precise mechanical repair, drivetrain work, suspension systems, brakes, and reliable maintenance.",
    experience: "Mechanical systems",
    icon: Wrench,
  },
  {
    name: "Specialist 2",
    specialty: "Diagnostics Expert",
    description:
      "Specialized in reading deeper vehicle data, tracing faults, analyzing sensors, and identifying the real cause.",
    experience: "Advanced scanning",
    icon: RadioTower,
  },
  {
    name: "Specialist 3",
    specialty: "Programming Expert",
    description:
      "Handles ECU coding, module adaptation, software resets, and modern electronic vehicle systems.",
    experience: "ECU programming",
    icon: DatabaseZap,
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
