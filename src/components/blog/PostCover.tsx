import type { Icon } from "@phosphor-icons/react";
import type { PostSummary } from "@/lib/posts";
import {
  ArrowsCounterClockwiseIcon,
  BoneIcon,
  BrainIcon,
  CalendarIcon,
  ChartLineUpIcon,
  CodeIcon,
  FileTextIcon,
  FlaskIcon,
  HeartbeatIcon,
  HourglassHighIcon,
  ReceiptIcon,
  ScalesIcon,
  SealCheckIcon,
  ShieldCheckIcon,
  StethoscopeIcon,
  WheelchairIcon,
} from "@phosphor-icons/react/dist/ssr";

type CoverPost = Pick<PostSummary, "title" | "coverLine" | "coverIcon"> & {
  category?: PostSummary["category"];
};
type Theme = { from: string; to: string; accent: string; icon: string };
const THEMES: Record<string, Theme> = {
  "medical-billing": {
    from: "var(--ink)",
    to: "var(--brand)",
    accent: "#b9d5ca",
    icon: "receipt",
  },
  "medical-coding": {
    from: "var(--brand)",
    to: "#4d6c62",
    accent: "#dcebe5",
    icon: "code",
  },
  "denials-and-ar": {
    from: "var(--ink)",
    to: "var(--brand)",
    accent: "#e3a698",
    icon: "denial",
  },
  credentialing: {
    from: "var(--ink)",
    to: "#4d6c62",
    accent: "#cfe2da",
    icon: "seal",
  },
  compliance: {
    from: "var(--brand)",
    to: "var(--ink)",
    accent: "#b9d5ca",
    icon: "shield",
  },
  "specialty-billing": {
    from: "var(--ink)",
    to: "#4d6c62",
    accent: "#dcebe5",
    icon: "stethoscope",
  },
};
const DEFAULT_THEME = THEMES["medical-billing"];
const ICONS: Record<string, Icon> = {
  receipt: ReceiptIcon,
  file: FileTextIcon,
  code: CodeIcon,
  denial: ArrowsCounterClockwiseIcon,
  hourglass: HourglassHighIcon,
  seal: SealCheckIcon,
  shield: ShieldCheckIcon,
  stethoscope: StethoscopeIcon,
  brain: BrainIcon,
  bone: BoneIcon,
  wheelchair: WheelchairIcon,
  heartbeat: HeartbeatIcon,
  flask: FlaskIcon,
  chart: ChartLineUpIcon,
  scales: ScalesIcon,
  calendar: CalendarIcon,
};
/** Shorter cover lines are set larger. */
const lineSize = (length: number) =>
  length <= 6 ? 15 : length <= 10 ? 12 : length <= 16 ? 9.5 : length <= 24 ? 8 : 6.6;
export function PostCover({
  post,
  className = "",
  labelled = false,
}: {
  post: CoverPost;
  className?: string;
  labelled?: boolean;
}) {
  const theme = (post.category && THEMES[post.category.slug]) || DEFAULT_THEME;
  const line = post.coverLine?.trim() || post.title.split(/[:?|]/)[0].trim() || post.title.trim();
  const CoverIcon = ICONS[post.coverIcon && post.coverIcon in ICONS ? post.coverIcon : theme.icon];
  return (
    <div
      {...(labelled
        ? {
            role: "img",
            "aria-label": `${line}: ${post.category?.name ?? "Veloline MD blog"}`,
          }
        : {
            "aria-hidden": true,
          })}
      className={`post-cover relative isolate aspect-[16/9] w-full overflow-hidden rounded-panel ${className}`}
      style={{
        background: `radial-gradient(circle at 1px 1px, rgb(255 255 255 / 0.09) 1px, transparent 0) 0 0 / 14px 14px, linear-gradient(125deg, ${theme.from} 0%, ${theme.from} 38%, ${theme.to} 100%)`,
      }}
    >
      <svg
        viewBox="0 0 400 225"
        className="absolute inset-0 -z-10 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle
          cx="330"
          cy="112"
          r="118"
          fill="none"
          stroke={theme.accent}
          strokeOpacity="0.28"
          strokeWidth="16"
          strokeDasharray="520 222"
          strokeLinecap="round"
          transform="rotate(-30 330 112)"
        />
        <circle
          cx="330"
          cy="112"
          r="80"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.1"
          strokeWidth="2"
        />
      </svg>
      <span
        className="absolute right-[13%] top-1/2 grid aspect-square w-[17%] -translate-y-1/2 place-items-center rounded-[22%] border border-white/25 bg-white/10 shadow-[0_8px_30px_rgb(0_0_0/0.18)] backdrop-blur-sm"
        style={{
          color: theme.accent,
        }}
      >
        <CoverIcon weight="duotone" className="h-[58%] w-[58%]" />
      </span>
      <span className="absolute inset-y-0 left-0 flex w-[66%] flex-col justify-between p-[6%]">
        <span
          className="font-sans text-[3.1cqi] font-semibold uppercase tracking-[0.14em]"
          style={{
            color: theme.accent,
          }}
        >
          {post.category?.name ?? "Veloline MD"}
        </span>
        <span
          className="font-display font-extrabold leading-[1.02] tracking-[-0.03em] text-white [text-wrap:balance]"
          style={{
            fontSize: `${lineSize(line.length)}cqi`,
          }}
        >
          {line}
        </span>
        <span className="flex items-center gap-[1.6cqi] font-sans text-[2.6cqi] font-semibold text-white/75">
          <svg viewBox="0 0 24 24" className="h-[3.4cqi] w-[3.4cqi]" aria-hidden="true">
            <circle
              cx="12"
              cy="12"
              r="9"
              fill="none"
              stroke={theme.accent}
              strokeWidth="3.2"
              strokeDasharray="44 13"
              strokeLinecap="round"
            />
          </svg>
          Veloline MD
        </span>
      </span>
    </div>
  );
}
