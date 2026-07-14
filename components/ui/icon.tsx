import {
  Activity,
  BarChart3,
  BellRing,
  Building2,
  CalendarClock,
  CalendarX,
  Check,
  CheckCircle2,
  ClipboardCheck,
  ClipboardX,
  Clock,
  FileSignature,
  FileStack,
  FileWarning,
  Files,
  FolderKanban,
  GraduationCap,
  HelpCircle,
  History,
  KeyRound,
  Layers,
  LayoutDashboard,
  Lock,
  MessageSquare,
  Milestone,
  MonitorSmartphone,
  Receipt,
  RefreshCcw,
  Settings,
  Share2,
  ShieldCheck,
  Smile,
  Sparkles,
  Target,
  TrendingUp,
  UserPlus,
  UserX,
  Users,
  Wallet,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/**
 * Mapa explícito nombre → componente. `lib/content.ts` referencia los iconos por
 * string; este archivo es el único punto donde se resuelven. Importarlos uno a uno
 * (en lugar de `import * as lucide`) mantiene el tree-shaking y el bundle pequeño.
 */
const ICONS = {
  Activity,
  BarChart3,
  BellRing,
  Building2,
  CalendarClock,
  CalendarX,
  Check,
  CheckCircle2,
  ClipboardCheck,
  ClipboardX,
  Clock,
  FileSignature,
  FileStack,
  FileWarning,
  Files,
  FolderKanban,
  GraduationCap,
  HelpCircle,
  History,
  KeyRound,
  Layers,
  LayoutDashboard,
  Lock,
  MessageSquare,
  Milestone,
  MonitorSmartphone,
  Receipt,
  RefreshCcw,
  Settings,
  Share2,
  ShieldCheck,
  Smile,
  Sparkles,
  Target,
  TrendingUp,
  UserPlus,
  UserX,
  Users,
  Wallet,
  Workflow,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;

export function Icon({
  name,
  className,
  strokeWidth = 1.75,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = ICONS[name as IconName] ?? Sparkles;
  return <Cmp aria-hidden="true" className={className} strokeWidth={strokeWidth} />;
}
