import {
  Droplet,
  CircleDot,
  Disc,
  Wind,
  BatteryCharging,
  Waves,
  Snowflake,
  Wrench,
  HelpCircle,
  type LucideIcon,
} from "lucide-react";
import type { ServiceSlug } from "@/lib/site-data";

const MAP: Record<ServiceSlug, LucideIcon> = {
  "oil-change": Droplet,
  "tire-service": CircleDot,
  "brake-service": Disc,
  "air-filter": Wind,
  "battery-service": BatteryCharging,
  "fluid-flushes": Waves,
  "ac-service": Snowflake,
  "suspension-work": Wrench,
};

export function ServiceIcon({
  slug,
  size = 32,
  strokeWidth = 1.75,
  className,
}: {
  slug: ServiceSlug;
  size?: number;
  strokeWidth?: number;
  className?: string;
}) {
  const Icon = MAP[slug] ?? HelpCircle;
  return (
    <Icon
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
    />
  );
}
