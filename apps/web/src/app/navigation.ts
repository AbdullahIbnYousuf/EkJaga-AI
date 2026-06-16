import {
  Bell,
  BookOpen,
  Gauge,
  Inbox,
  Radio,
  Settings,
  SlidersHorizontal
} from "lucide-react";

export const adminNavItems = [
  { to: "/admin/dashboard", label: "Dashboard", icon: Gauge },
  { to: "/admin/inbox", label: "Inbox", icon: Inbox },
  { to: "/admin/knowledge", label: "Knowledge", icon: BookOpen },
  { to: "/admin/channels", label: "Channels", icon: Radio },
  { to: "/admin/simulator", label: "Simulator", icon: SlidersHorizontal },
  { to: "/admin/notifications", label: "Notifications", icon: Bell },
  { to: "/admin/settings", label: "Settings", icon: Settings }
] as const;
