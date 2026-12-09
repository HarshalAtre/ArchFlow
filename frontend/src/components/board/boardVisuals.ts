import {
  Activity,
  Bell,
  Boxes,
  CalendarClock,
  CloudCog,
  Cog,
  Database,
  Globe2,
  HardDrive,
  LockKeyhole,
  MonitorSmartphone,
  Network,
  Radio,
  Scale,
  Search,
  Server,
  ShieldCheck,
  StickyNote,
  Warehouse,
  Waypoints,
  Waves,
  Zap,
  type LucideIcon,
} from "lucide-react";

import type { BoardElementType } from "../../types/board";

export type BoardElementTone =
  | "amber"
  | "blue"
  | "cyan"
  | "green"
  | "magenta"
  | "red"
  | "yellow";

type BoardElementVisual = {
  icon: LucideIcon;
  tone: BoardElementTone;
};

const visuals: Record<BoardElementType, BoardElementVisual> = {
  "api-gateway": { icon: Network, tone: "amber" },
  "auth-service": { icon: LockKeyhole, tone: "green" },
  "background-worker": { icon: Cog, tone: "yellow" },
  cache: { icon: Zap, tone: "magenta" },
  cdn: { icon: Globe2, tone: "cyan" },
  client: { icon: MonitorSmartphone, tone: "cyan" },
  "data-warehouse": { icon: Warehouse, tone: "blue" },
  database: { icon: Database, tone: "green" },
  dns: { icon: Network, tone: "amber" },
  "event-bus": { icon: Radio, tone: "yellow" },
  "external-api": { icon: CloudCog, tone: "red" },
  "load-balancer": { icon: Scale, tone: "blue" },
  monitoring: { icon: Activity, tone: "green" },
  "notification-service": { icon: Bell, tone: "magenta" },
  "object-storage": { icon: HardDrive, tone: "green" },
  queue: { icon: Waypoints, tone: "yellow" },
  "reverse-proxy": { icon: Server, tone: "magenta" },
  scheduler: { icon: CalendarClock, tone: "amber" },
  "search-engine": { icon: Search, tone: "cyan" },
  service: { icon: Boxes, tone: "blue" },
  "stream-processor": { icon: Waves, tone: "cyan" },
  text: { icon: StickyNote, tone: "amber" },
  waf: { icon: ShieldCheck, tone: "red" },
};

export function visualForBoardElement(type: BoardElementType): BoardElementVisual {
  return visuals[type];
}
