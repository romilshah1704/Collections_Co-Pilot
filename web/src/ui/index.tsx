import {
  type CSSProperties,
  type ReactNode,
  type ButtonHTMLAttributes,
} from "react";

/* ── Theme ─────────────────────────────────────────────────────────────────── */

const lightTheme = {
  kind: "light" as const,
  text: {
    primary: "#1B1B1B",
    secondary: "#4A4A4A",
    tertiary: "#6B6B6B",
    quaternary: "#9A9A9A",
    link: "#0066CC",
    onAccent: "#FFFFFF",
  },
  bg: {
    editor: "#FFFFFF",
    chrome: "#F7F7F7",
    elevated: "#FFFFFF",
  },
  fill: {
    primary: "#EBEBEB",
    secondary: "#F3F3F3",
    tertiary: "#F7F7F7",
    quaternary: "#FAFAFA",
  },
  stroke: {
    primary: "#C8C8C8",
    secondary: "#E0E0E0",
    tertiary: "#EBEBEB",
  },
  accent: {
    primary: "#0066CC",
    control: "#0066CC",
  },
  diff: { added: "#2DA44E", removed: "#CF222E" },
  tokens: {} as Record<string, unknown>,
  palette: {} as Record<string, string>,
};

export type HostTheme = typeof lightTheme;

export function useHostTheme(): HostTheme {
  return lightTheme;
}

/* ── Tone helpers ──────────────────────────────────────────────────────────── */

const TONE_COLORS = {
  success: "#2DA44E",
  danger: "#CF222E",
  warning: "#BF8700",
  info: "#0066CC",
  neutral: "#8B949E",
  primary: "#0066CC",
} as const;

type Tone = keyof typeof TONE_COLORS;

function toneColor(tone?: Tone): string {
  return TONE_COLORS[tone ?? "neutral"];
}

/* ── Layout ────────────────────────────────────────────────────────────────── */

export function Stack({
  children,
  gap = 0,
  style,
}: {
  children?: ReactNode;
  gap?: number;
  style?: CSSProperties;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap, ...style }}>
      {children}
    </div>
  );
}

export function Row({
  children,
  gap = 0,
  align,
  justify,
  wrap,
  style,
}: {
  children?: ReactNode;
  gap?: number;
  align?: "start" | "center" | "end" | "stretch";
  justify?: "start" | "center" | "end" | "space-between";
  wrap?: boolean;
  style?: CSSProperties;
}) {
  const alignMap = { start: "flex-start", center: "center", end: "flex-end", stretch: "stretch" };
  const justifyMap = { start: "flex-start", center: "center", end: "flex-end", "space-between": "space-between" };
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        gap,
        alignItems: align ? alignMap[align] : undefined,
        justifyContent: justify ? justifyMap[justify] : undefined,
        flexWrap: wrap ? "wrap" : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Grid({
  children,
  columns,
  gap = 0,
  align,
  style,
}: {
  children?: ReactNode;
  columns: number | string;
  gap?: number;
  align?: "start" | "center" | "end" | "stretch";
  style?: CSSProperties;
}) {
  const alignMap = { start: "start", center: "center", end: "end", stretch: "stretch" };
  const cols =
    typeof columns === "number" ? `repeat(${columns}, minmax(0, 1fr))` : columns;
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: cols,
        gap,
        alignItems: align ? alignMap[align] : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Divider({ style }: { style?: CSSProperties }) {
  const theme = useHostTheme();
  return (
    <hr
      style={{
        border: "none",
        borderTop: `1px solid ${theme.stroke.tertiary}`,
        margin: 0,
        ...style,
      }}
    />
  );
}

export function Spacer() {
  return <div style={{ flex: 1 }} />;
}

/* ── Typography ──────────────────────────────────────────────────────────── */

export function H1({ children, style }: { children?: ReactNode; style?: CSSProperties }) {
  const theme = useHostTheme();
  return (
    <h1
      style={{
        fontSize: 24,
        lineHeight: "30px",
        fontWeight: 600,
        color: theme.text.primary,
        margin: "0 0 8px",
        ...style,
      }}
    >
      {children}
    </h1>
  );
}

export function H2({ children, style }: { children?: ReactNode; style?: CSSProperties }) {
  const theme = useHostTheme();
  return (
    <h2
      style={{
        fontSize: 18,
        lineHeight: "24px",
        fontWeight: 600,
        color: theme.text.primary,
        margin: "0 0 4px",
        ...style,
      }}
    >
      {children}
    </h2>
  );
}

export function H3({ children, style }: { children?: ReactNode; style?: CSSProperties }) {
  const theme = useHostTheme();
  return (
    <h3
      style={{
        fontSize: 16,
        lineHeight: "22px",
        fontWeight: 600,
        color: theme.text.primary,
        margin: "0 0 4px",
        ...style,
      }}
    >
      {children}
    </h3>
  );
}

export function Text({
  children,
  tone,
  size,
  weight,
  style,
}: {
  children?: ReactNode;
  tone?: "primary" | "secondary" | "tertiary" | "quaternary";
  size?: "small";
  weight?: "medium" | "semibold";
  style?: CSSProperties;
}) {
  const theme = useHostTheme();
  const color =
    tone === "secondary"
      ? theme.text.secondary
      : tone === "tertiary"
        ? theme.text.tertiary
        : tone === "quaternary"
          ? theme.text.quaternary
          : theme.text.primary;
  const fontWeight = weight === "semibold" ? 600 : weight === "medium" ? 500 : 400;
  const fontSize = size === "small" ? 12 : 14;
  const lineHeight = size === "small" ? "16px" : "20px";
  return (
    <span style={{ color, fontSize, lineHeight, fontWeight, ...style }}>{children}</span>
  );
}

/* ── Surfaces ──────────────────────────────────────────────────────────────── */

export function Card({ children }: { children?: ReactNode }) {
  const theme = useHostTheme();
  return (
    <div
      style={{
        border: `1px solid ${theme.stroke.secondary}`,
        borderRadius: 8,
        overflow: "hidden",
        background: theme.bg.editor,
      }}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children }: { children?: ReactNode }) {
  const theme = useHostTheme();
  return (
    <div
      style={{
        padding: "10px 14px",
        borderBottom: `1px solid ${theme.stroke.tertiary}`,
        fontSize: 13,
        fontWeight: 600,
        color: theme.text.primary,
      }}
    >
      {children}
    </div>
  );
}

export function CardBody({ children }: { children?: ReactNode }) {
  return <div style={{ padding: "12px 14px" }}>{children}</div>;
}

/* ── Actions ───────────────────────────────────────────────────────────────── */

export function Button({
  children,
  variant = "secondary",
  disabled,
  onClick,
}: {
  children?: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  disabled?: boolean;
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
}) {
  const theme = useHostTheme();
  const base: CSSProperties = {
    padding: "6px 12px",
    borderRadius: 6,
    fontSize: 13,
    fontWeight: 500,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    border: "1px solid transparent",
  };
  const styles: Record<string, CSSProperties> = {
    primary: {
      ...base,
      background: theme.accent.control,
      color: theme.text.onAccent,
      borderColor: theme.accent.control,
    },
    secondary: {
      ...base,
      background: theme.fill.secondary,
      color: theme.text.primary,
      borderColor: theme.stroke.secondary,
    },
    ghost: {
      ...base,
      background: "transparent",
      color: theme.text.secondary,
      borderColor: "transparent",
    },
  };
  return (
    <button type="button" style={styles[variant]} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}

export function Pill({
  children,
  active,
  onClick,
}: {
  children?: ReactNode;
  active?: boolean;
  onClick?: () => void;
}) {
  const theme = useHostTheme();
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        padding: "5px 12px",
        borderRadius: 9999,
        fontSize: 12,
        fontWeight: 500,
        cursor: onClick ? "pointer" : "default",
        border: `1px solid ${active ? theme.accent.primary : theme.stroke.secondary}`,
        background: active ? theme.accent.primary : theme.fill.secondary,
        color: active ? theme.text.onAccent : theme.text.secondary,
      }}
    >
      {children}
    </button>
  );
}

export function Select({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: Array<{ value: string; label: string } | string>;
}) {
  const theme = useHostTheme();
  const normalized = options.map((o) =>
    typeof o === "string" ? { value: o, label: o } : o,
  );
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        padding: "6px 10px",
        borderRadius: 6,
        border: `1px solid ${theme.stroke.secondary}`,
        background: theme.bg.editor,
        fontSize: 13,
        color: theme.text.primary,
        minWidth: 160,
      }}
    >
      {normalized.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

/* ── Feedback ──────────────────────────────────────────────────────────────── */

export function Stat({
  value,
  label,
  tone,
}: {
  value: string;
  label: string;
  tone?: Tone;
}) {
  const theme = useHostTheme();
  const color = tone ? toneColor(tone) : theme.text.primary;
  return (
    <div
      style={{
        border: `1px solid ${theme.stroke.secondary}`,
        borderRadius: 8,
        padding: "14px 16px",
        background: theme.bg.editor,
      }}
    >
      <div style={{ fontSize: 22, fontWeight: 600, color, lineHeight: 1.2 }}>{value}</div>
      <div style={{ fontSize: 12, color: theme.text.tertiary, marginTop: 4 }}>{label}</div>
    </div>
  );
}

const CALLOUT_TONES = {
  success: { bg: "#DDF4E4", border: "#2DA44E", title: "#1A7F37" },
  warning: { bg: "#FFF8C5", border: "#BF8700", title: "#9A6700" },
  danger: { bg: "#FFEBE9", border: "#CF222E", title: "#A40E26" },
  info: { bg: "#DDF4FF", border: "#0066CC", title: "#0550AE" },
};

export function Callout({
  tone = "info",
  title,
  children,
}: {
  tone?: "success" | "warning" | "danger" | "info";
  title?: string;
  children?: ReactNode;
}) {
  const c = CALLOUT_TONES[tone];
  return (
    <div
      style={{
        border: `1px solid ${c.border}`,
        borderRadius: 8,
        padding: "12px 14px",
        background: c.bg,
      }}
    >
      {title && (
        <div style={{ fontWeight: 600, fontSize: 13, color: c.title, marginBottom: 4 }}>
          {title}
        </div>
      )}
      <div style={{ fontSize: 13, color: "#1B1B1B", lineHeight: "20px" }}>{children}</div>
    </div>
  );
}

/* ── Table ─────────────────────────────────────────────────────────────────── */

type TableRowTone = "success" | "danger" | "warning" | "info" | "neutral";

export function Table({
  headers,
  rows,
  rowTone,
  striped,
  style,
}: {
  headers: ReactNode[];
  rows: ReactNode[][];
  rowTone?: Array<TableRowTone | undefined>;
  striped?: boolean;
  style?: CSSProperties;
}) {
  const theme = useHostTheme();
  return (
    <div
      style={{
        border: `1px solid ${theme.stroke.secondary}`,
        borderRadius: 8,
        overflow: "auto",
        ...style,
      }}
    >
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ background: theme.fill.tertiary }}>
            {headers.map((h, i) => (
              <th
                key={i}
                style={{
                  textAlign: "left",
                  padding: "8px 12px",
                  fontWeight: 600,
                  color: theme.text.secondary,
                  borderBottom: `1px solid ${theme.stroke.secondary}`,
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr
              key={ri}
              style={{
                background: striped && ri % 2 === 1 ? theme.fill.quaternary : theme.bg.editor,
              }}
            >
              {headers.map((_, ci) => {
                const tone = rowTone?.[ri];
                const cell = row[ci] ?? "";
                return (
                  <td
                    key={ci}
                    style={{
                      padding: "8px 12px",
                      borderBottom: `1px solid ${theme.stroke.tertiary}`,
                      color: theme.text.primary,
                      verticalAlign: "middle",
                    }}
                  >
                    {ci === 0 && tone ? (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                        <span
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            background: toneColor(tone),
                            flexShrink: 0,
                          }}
                        />
                        {cell}
                      </span>
                    ) : (
                      cell
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── BarChart ──────────────────────────────────────────────────────────────── */

const CHART_PALETTE = ["#8B949E", "#0066CC", "#2DA44E", "#BF8700", "#CF222E"];

export function BarChart({
  categories,
  series,
  valueSuffix = "",
  beginAtZero = true,
  showValues,
  height = 220,
}: {
  categories: string[];
  series: Array<{ name: string; data: number[]; tone?: TableRowTone }>;
  valueSuffix?: string;
  beginAtZero?: boolean;
  showValues?: boolean;
  height?: number;
}) {
  const theme = useHostTheme();
  const padding = { top: 16, right: 16, bottom: 48, left: 48 };
  const width = 600;
  const plotW = width - padding.left - padding.right;
  const plotH = height - padding.top - padding.bottom;

  const allValues = series.flatMap((s) => s.data);
  const dataMin = Math.min(...allValues);
  const dataMax = Math.max(...allValues);
  const yMin = beginAtZero ? 0 : dataMin;
  const yMax = dataMax === yMin ? yMin + 1 : dataMax;
  const yRange = yMax - yMin || 1;

  const groupCount = categories.length;
  const barGroupW = plotW / groupCount;
  const barW = Math.min(28, (barGroupW / series.length) * 0.7);

  return (
    <div style={{ width: "100%", overflowX: "auto" }}>
      <svg width={width} height={height} style={{ display: "block", maxWidth: "100%" }}>
        {/* Y axis grid */}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = padding.top + plotH * (1 - t);
          const val = yMin + yRange * t;
          return (
            <g key={t}>
              <line
                x1={padding.left}
                y1={y}
                x2={padding.left + plotW}
                y2={y}
                stroke={theme.stroke.tertiary}
              />
              <text
                x={padding.left - 6}
                y={y + 4}
                textAnchor="end"
                fontSize={10}
                fill={theme.text.tertiary}
              >
                {val.toFixed(val < 10 && val % 1 !== 0 ? 1 : 0)}
                {valueSuffix}
              </text>
            </g>
          );
        })}

        {categories.map((cat, ci) => {
          const groupX = padding.left + ci * barGroupW + barGroupW / 2;
          return (
            <g key={cat}>
              <text
                x={groupX}
                y={height - 8}
                textAnchor="middle"
                fontSize={10}
                fill={theme.text.tertiary}
              >
                {cat.length > 14 ? `${cat.slice(0, 12)}…` : cat}
              </text>
              {series.map((s, si) => {
                const val = s.data[ci] ?? 0;
                const barH = ((val - yMin) / yRange) * plotH;
                const x = groupX - (series.length * barW) / 2 + si * barW;
                const y = padding.top + plotH - barH;
                const color = s.tone ? toneColor(s.tone) : CHART_PALETTE[si % CHART_PALETTE.length];
                return (
                  <g key={s.name}>
                    <rect x={x} y={y} width={barW - 2} height={Math.max(0, barH)} fill={color} rx={2} />
                    {showValues && (
                      <text
                        x={x + (barW - 2) / 2}
                        y={y - 4}
                        textAnchor="middle"
                        fontSize={9}
                        fill={theme.text.secondary}
                      >
                        {val}
                        {valueSuffix}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Legend */}
        {series.map((s, si) => {
          const color = s.tone ? toneColor(s.tone) : CHART_PALETTE[si % CHART_PALETTE.length];
          const lx = padding.left + si * 140;
          return (
            <g key={`leg-${s.name}`}>
              <rect x={lx} y={4} width={10} height={10} fill={color} rx={2} />
              <text x={lx + 14} y={13} fontSize={11} fill={theme.text.secondary}>
                {s.name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
