import { useState, useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from "react";
import {
  BarChart,
  Button,
  Callout,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Grid,
  H1,
  H2,
  H3,
  Pill,
  Row,
  Select,
  Spacer,
  Stack,
  Stat,
  Table,
  Text,
  useHostTheme,
} from "cursor/canvas";

const TOTAL_SCENES = 5;

const SCENE_LABELS = [
  "1. Solution Overview",
  "2. AI Processing",
  "3. Co-Pilot Insights",
  "4. Monitoring",
  "5. Expected Outcomes",
];

const AGENT_STEPS = [
  "Pulling yesterday's portfolio data (14 Jun 2026)",
  "Resolving manager-to-region mappings",
  "Analyzing BX bucket performance vs. last month",
  "Analyzing B1 and B2 buckets across regions",
  "Scanning POT_NPA and NPA normalization trends",
  "Computing intensity scores and targets per manager",
  "Identifying positive-disposition accounts",
  "Generating gap commentary and action items",
  "Rendering personalized WhatsApp message per manager",
  "Dispatching to 24 managers across 4 zones",
];

/* ── Authentic WhatsApp palette (phone mockup only) ── */
const WA = {
  header: "#008069",
  headerDeep: "#075E54",
  chatBg: "#EFEAE2",
  incoming: "#FFFFFF",
  outgoing: "#D9FDD3",
  text: "#111B21",
  textMuted: "#667781",
  link: "#027EB5",
  accent: "#25D366",
  verified: "#53BDEB",
  quickReply: "#008069",
  inputBar: "#F0F2F5",
  statusBar: "#008069",
  phoneBezel: "#1A1A1A",
  phoneScreen: "#000000",
  red: "#EA0038",
  green: "#00A884",
  yellow: "#FFBC38",
} as const;

const SOLUTION_NAME = "Collections Co-Pilot";
const BOT_NAME = "Collections Co-Pilot";
const BOT_AVATAR_SRC = "data:image/png;base64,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";

function CopilotBotAvatar({ size = 32 }: { size?: number }) {
  return (
    <img
      src={BOT_AVATAR_SRC}
      alt=""
      width={size}
      height={size}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        objectFit: "cover",
        flexShrink: 0,
        background: "#DFE5E7",
        display: "block",
      }}
    />
  );
}

function ChatRow({ side, children }: { side: "left" | "right"; children: ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        justifyContent: side === "right" ? "flex-end" : "flex-start",
      }}
    >
      {children}
    </div>
  );
}

function WaIcon({
  d,
  size = 20,
  color = "#FFFFFF",
}: {
  d: string;
  size?: number;
  color?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d={d} fill={color} />
    </svg>
  );
}

function StatusDot({ color }: { color: string }) {
  return (
    <span
      style={{
        display: "inline-block",
        width: 10,
        height: 10,
        borderRadius: "50%",
        background: color,
        verticalAlign: "middle",
        marginRight: 2,
      }}
    />
  );
}

function WhatsAppHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div style={{ background: WA.header, color: "#FFFFFF", width: "100%", flexShrink: 0 }}>
      <div
        style={{
          height: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 16px",
          fontSize: 10,
          fontWeight: 600,
        }}
      >
        <span>7:00</span>
        <span style={{ fontSize: 9 }}>5G · 100%</span>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "6px 8px 8px",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <div style={{ flexShrink: 0, display: "flex", alignItems: "center" }}>
          <WaIcon
            d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"
            size={20}
            color="#FFFFFF"
          />
        </div>
        <CopilotBotAvatar size={32} />
        <div style={{ flex: 1, minWidth: 0, overflow: "hidden" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 3,
              overflow: "hidden",
            }}
          >
            <span
              style={{
                fontSize: 14,
                fontWeight: 500,
                color: "#FFFFFF",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {title}
            </span>
            <svg width={12} height={12} viewBox="0 0 24 24" style={{ flexShrink: 0 }} aria-hidden>
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
                fill={WA.verified}
              />
            </svg>
          </div>
          <span
            style={{
              fontSize: 11,
              color: "rgba(255,255,255,0.75)",
              display: "block",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {subtitle}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, flexShrink: 0 }}>
          <WaIcon
            d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"
            size={18}
          />
          <WaIcon
            d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
            size={16}
          />
        </div>
      </div>
    </div>
  );
}

function BubbleTail({ side }: { side: "left" | "right" }) {
  const fill = side === "left" ? WA.incoming : WA.outgoing;
  return (
    <svg
      width={8}
      height={13}
      viewBox="0 0 8 13"
      style={{
        position: "absolute",
        bottom: 0,
        [side === "left" ? "left" : "right"]: -6,
      }}
      aria-hidden
    >
      <path
        d={
          side === "left"
            ? "M0 0 C0 8 0 13 0 13 C3 13 6 10 8 6 C6 4 3 0 0 0 Z"
            : "M8 0 C8 8 8 13 8 13 C5 13 2 10 0 6 C2 4 5 0 8 0 Z"
        }
        fill={fill}
      />
    </svg>
  );
}

function IncomingBubble({
  children,
  time = "7:00 AM",
  sender,
}: {
  children: ReactNode;
  time?: string;
  sender?: string;
}) {
  return (
    <div style={{ maxWidth: "88%", position: "relative" }}>
      {sender && (
        <span
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: WA.link,
            marginLeft: 4,
            display: "block",
            marginBottom: 2,
          }}
        >
          {sender}
        </span>
      )}
      <div style={{ position: "relative" }}>
        <div
          style={{
            background: WA.incoming,
            borderRadius: "0 8px 8px 8px",
            padding: "6px 8px 4px",
            color: WA.text,
            fontSize: 14.2,
            lineHeight: "19px",
          }}
        >
          {children}
          <div style={{ textAlign: "right", marginTop: 2 }}>
            <span style={{ fontSize: 11, color: WA.textMuted }}>{time}</span>
          </div>
        </div>
        <BubbleTail side="left" />
      </div>
    </div>
  );
}

function OutgoingBubble({
  children,
  time = "7:03 AM",
  read = true,
}: {
  children: ReactNode;
  time?: string;
  read?: boolean;
}) {
  return (
    <div style={{ maxWidth: "78%", position: "relative" }}>
      <div style={{ position: "relative" }}>
        <div
          style={{
            background: WA.outgoing,
            borderRadius: "8px 0 8px 8px",
            padding: "6px 8px 4px",
            color: WA.text,
            fontSize: 14.2,
            lineHeight: "19px",
          }}
        >
          {children}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: 3,
              marginTop: 2,
            }}
          >
            <span style={{ fontSize: 11, color: WA.textMuted }}>{time}</span>
            {read && (
              <svg width={16} height={11} viewBox="0 0 16 11" aria-hidden>
                <path
                  d="M11.071.653a.457.457 0 0 0-.304-.102.493.493 0 0 0-.381.178l-6.19 7.636-2.405-2.272a.463.463 0 0 0-.336-.146.47.47 0 0 0-.343.146l-.311.31a.445.445 0 0 0-.14.337c0 .136.047.25.14.343l2.996 2.996a.724.724 0 0 0 .501.203.697.697 0 0 0 .501-.21l6.826-8.11a.444.444 0 0 0 .102-.31.42.42 0 0 0-.14-.308l-.31-.31zm3.762 0a.457.457 0 0 0-.304-.102.493.493 0 0 0-.381.178l-8.19 9.636-1.405-1.272a.463.463 0 0 0-.336-.146.47.47 0 0 0-.343.146l-.311.31a.445.445 0 0 0-.14.337c0 .136.047.25.14.343l2.096 2.096a.724.724 0 0 0 .501.203.697.697 0 0 0 .501-.21l9.326-10.11a.444.444 0 0 0 .102-.31.42.42 0 0 0-.14-.308l-.31-.31z"
                  fill="#53BDEB"
                />
              </svg>
            )}
          </div>
        </div>
        <BubbleTail side="right" />
      </div>
    </div>
  );
}

function QuickReplyButtons({
  options,
  selected,
  onSelect,
  disabled,
}: {
  options: string[];
  selected?: string;
  onSelect?: (opt: string) => void;
  disabled?: boolean;
}) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 4 }}>
      {options.map((opt) => {
        const isSelected = selected === opt;
        return (
          <div
            key={opt}
            role="button"
            onClick={() => !disabled && onSelect?.(opt)}
            style={{
              border: `1.5px solid ${WA.quickReply}`,
              borderRadius: 20,
              padding: "6px 20px",
              background: isSelected ? "rgba(0,128,105,0.08)" : WA.incoming,
              cursor: disabled ? "default" : "pointer",
              opacity: disabled && !isSelected ? 0.5 : 1,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <svg width={14} height={14} viewBox="0 0 24 24" aria-hidden>
              <path
                d="M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z"
                fill={WA.quickReply}
              />
            </svg>
            <span
              style={{
                fontSize: 14,
                color: WA.quickReply,
                fontWeight: isSelected ? 600 : 400,
              }}
            >
              {opt}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function TypingIndicator({ side }: { side: "left" | "right" }) {
  const bg = side === "left" ? WA.incoming : WA.outgoing;
  return (
    <ChatRow side={side}>
      <div
        style={{
          background: bg,
          borderRadius: side === "left" ? "0 8px 8px 8px" : "8px 0 8px 8px",
          padding: "10px 14px",
          display: "flex",
          gap: 4,
        }}
      >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: WA.textMuted,
            opacity: 0.6,
            animation: `wa-bounce 1.2s ${i * 0.2}s infinite`,
          }}
        />
      ))}
      </div>
    </ChatRow>
  );
}

function WhatsAppInputBar({ text }: { text?: string }) {
  return (
    <div
      style={{
        background: WA.inputBar,
        padding: "6px 8px 10px",
        display: "flex",
        alignItems: "center",
        gap: 8,
        borderTop: `1px solid rgba(0,0,0,0.06)`,
        flexShrink: 0,
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          flex: 1,
          background: "#FFFFFF",
          borderRadius: 24,
          padding: "8px 14px",
          fontSize: 14,
          color: text ? WA.text : WA.textMuted,
          minWidth: 0,
          overflow: "hidden",
          whiteSpace: "nowrap",
          textOverflow: "ellipsis",
        }}
      >
        {text || "Message"}
      </div>
      <div
        style={{
          width: 42,
          height: 42,
          borderRadius: "50%",
          background: WA.header,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <svg width={20} height={20} viewBox="0 0 24 24" aria-hidden>
          <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" fill="#FFFFFF" />
          <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" fill="#FFFFFF" />
        </svg>
      </div>
    </div>
  );
}

function WhatsAppPhone({
  children,
  title = BOT_NAME,
  subtitle = "Business account",
  height = 520,
  width = 340,
  inputText,
  chatScrollRef,
}: {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  height?: number;
  width?: number;
  inputText?: string;
  chatScrollRef?: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      style={{
        width,
        borderRadius: 28,
        border: `3px solid ${WA.phoneBezel}`,
        overflow: "hidden",
        background: WA.phoneScreen,
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: 80,
          height: 5,
          background: WA.phoneBezel,
          borderRadius: 3,
          margin: "8px auto 0",
        }}
      />
      <div style={{ height, display: "flex", flexDirection: "column", overflow: "hidden", width: "100%" }}>
        <WhatsAppHeader title={title} subtitle={subtitle} />
        <div
          ref={chatScrollRef}
          style={{
            flex: 1,
            background: WA.chatBg,
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            minHeight: 0,
            width: "100%",
            scrollBehavior: "smooth",
          }}
        >
          {children}
        </div>
        <WhatsAppInputBar text={inputText} />
      </div>
    </div>
  );
}

function ChatDatePill({ label }: { label: string }) {
  return (
    <div style={{ alignSelf: "center", margin: "8px 0" }}>
      <span
        style={{
          background: "rgba(255,255,255,0.92)",
          borderRadius: 8,
          padding: "4px 12px",
          fontSize: 12,
          color: WA.textMuted,
          fontWeight: 500,
        }}
      >
        {label}
      </span>
    </div>
  );
}

function InsightMessageContent() {
  const line: CSSProperties = { margin: 0, fontSize: 13.5, lineHeight: "20px", color: WA.text };
  const gapLine: CSSProperties = { ...line, color: "#54656F" };
  const actionLine: CSSProperties = { ...line, color: WA.text };
  const dimLine: CSSProperties = { ...line, color: WA.textMuted, fontStyle: "italic" };

  return (
    <Stack gap={8}>
      <p style={{ ...line, fontWeight: 500 }}>
        Hello Rahul Sharma, here is a summary of yesterday's performance for Product A.
      </p>

      <div
        style={{
          background: "rgba(0,0,0,0.04)",
          borderRadius: 6,
          padding: "8px 10px",
        }}
      >
        <p style={{ margin: "0 0 4px", fontSize: 11, fontWeight: 600, color: WA.textMuted, textTransform: "uppercase", letterSpacing: 0.5 }}>
          Bucket Status
        </p>
        <p style={{ margin: 0, fontSize: 13, fontFamily: "monospace", lineHeight: "22px" }}>
          BX <StatusDot color={WA.red} /> | B1 <StatusDot color={WA.red} /> | B2 <StatusDot color={WA.green} /> | POT_NPA <StatusDot color={WA.green} /> | NPA <StatusDot color={WA.red} /> | POT_GCL <StatusDot color={WA.green} />
        </p>
      </div>

      <div>
        <p style={{ ...line, fontWeight: 600, marginBottom: 4 }}>1. BX <StatusDot color={WA.red} /></p>
        <Stack gap={3} style={{ paddingLeft: 8 }}>
          <p style={gapLine}>↘ In Zone A, BX resolution is trailing last month performance — 54.95% vs 77.24%.</p>
          <p style={gapLine}>↘ In Zone A, BX P1 resolution is less than target — 91.0% vs 88.3%.</p>
          <p style={gapLine}>↘ In Zone A, BX P2 resolution is less than target — 93.0% vs 67.11%.</p>
          <p style={actionLine}>👉 In Zone A, 6 cases paid by Field Agent are unpaid currently. Focus on converting these accounts to cover the gap.</p>
          <p style={actionLine}>👉 In Zone A, 9 BX cases have a positive disposition. Focus on converting these accounts to cover the gap.</p>
          <p style={actionLine}>👉 In Zone A, 1 BX P3 case has a positive disposition. Focus on converting this account to cover the gap.</p>
          <p style={dimLine}>Intensity in BX is 4.74. Increase intensity to 5.0+ for better resolution.</p>
        </Stack>
      </div>

      <div>
        <p style={{ ...line, fontWeight: 600, marginBottom: 4 }}>2. B1 <StatusDot color={WA.red} /></p>
        <Stack gap={3} style={{ paddingLeft: 8 }}>
          <p style={gapLine}>↘ In Zone A, B1 resolution is trailing last month performance — 63.63% vs 25.75%.</p>
          <p style={gapLine}>↘ In Zone A, B1 P3 resolution is less than target — −67.0% vs 20.63%.</p>
          <p style={gapLine}>↘ In Zone A, Agency Partner B1 resolution is trailing last month performance — −76.31% vs 38.81%.</p>
          <p style={actionLine}>👉 In Zone A, 2 B1 cases have a positive disposition. Focus on converting these accounts to cover the gap.</p>
          <p style={actionLine}>👉 In Zone A, 1 B1-P3 case has a positive disposition. Focus on converting this account to cover the gap.</p>
          <p style={dimLine}>Intensity in Agency Partner B1 is 2.0. Increase intensity to 5.0+ for improved resolution.</p>
        </Stack>
      </div>

      <div>
        <p style={{ ...line, fontWeight: 600, marginBottom: 4 }}>3. NPA <StatusDot color={WA.red} /></p>
        <Stack gap={3} style={{ paddingLeft: 8 }}>
          <p style={gapLine}>↘ In Zone A, Normalization DRR in NPA is less than target DRR: Target = 1.93% vs Current = 0.0%.</p>
          <p style={actionLine}>👉 Strive to improve current Resolution DRR to meet or exceed target of 1.85%.</p>
          <p style={dimLine}>Intensity on NPA norm focus list is 3.38. Increase intensity to 4.0+ for improved normalization.</p>
        </Stack>
      </div>
    </Stack>
  );
}

function AgencyABCResponseContent() {
  const line: CSSProperties = { margin: 0, fontSize: 13.5, lineHeight: "20px", color: WA.text };
  const gapLine: CSSProperties = { ...line, color: "#54656F" };
  const actionLine: CSSProperties = { ...line, color: WA.text };
  const dimLine: CSSProperties = { ...line, color: WA.textMuted, fontStyle: "italic" };

  return (
    <Stack gap={8}>
      <p style={{ ...line, fontWeight: 500 }}>
        Agency ABC · BX bucket · Zone A · Product A
      </p>
      <div
        style={{
          background: "rgba(0,0,0,0.04)",
          borderRadius: 6,
          padding: "8px 10px",
        }}
      >
        <p style={{ margin: "0 0 4px", fontSize: 11, fontWeight: 600, color: WA.textMuted, textTransform: "uppercase", letterSpacing: 0.5 }}>
          Performance Snapshot
        </p>
        <p style={{ margin: 0, fontSize: 13, lineHeight: "20px" }}>
          Resolution: <strong>42.3%</strong> vs target <strong>65.0%</strong> — gap of <strong>22.7 pp</strong>
        </p>
      </div>
      <Stack gap={3}>
        <p style={gapLine}>↘ Agency ABC BX resolution is trailing last month — 42.3% vs 58.1%.</p>
        <p style={gapLine}>↘ BX P2 resolution below target for Agency ABC — 38.5% vs 67.1%.</p>
        <p style={actionLine}>👉 4 BX cases with positive disposition under Agency ABC — prioritize conversion today to close the gap.</p>
        <p style={actionLine}>👉 3 cases paid last month are currently unpaid — follow up with field team immediately.</p>
        <p style={dimLine}>Intensity for Agency ABC in BX is 2.8. Increase to 5.0+ for better resolution.</p>
      </Stack>
    </Stack>
  );
}

function RCMTrackingResponseContent() {
  const line: CSSProperties = { margin: 0, fontSize: 13.5, lineHeight: "20px", color: WA.text };
  const gapLine: CSSProperties = { ...line, color: "#54656F" };
  const actionLine: CSSProperties = { ...line, color: WA.text };

  return (
    <Stack gap={8}>
      <p style={{ ...line, fontWeight: 500 }}>
        2 RCMs need your attention in Zone A · Product A
      </p>

      <div>
        <p style={{ ...line, fontWeight: 600, marginBottom: 4 }}>1. Priya Mehta <StatusDot color={WA.red} /></p>
        <Stack gap={3} style={{ paddingLeft: 8 }}>
          <p style={gapLine}>↘ BX resolution at 38.2% vs target 65.0% — largest gap in your zone.</p>
          <p style={gapLine}>↘ B1 intensity score 2.1 vs required 5.0+ — lowest among your RCMs.</p>
          <p style={actionLine}>👉 Schedule a 1:1 today. Review her top 5 BX accounts with positive disposition and set daily conversion targets.</p>
        </Stack>
      </div>

      <div>
        <p style={{ ...line, fontWeight: 600, marginBottom: 4 }}>2. Amit Verma <StatusDot color={WA.red} /></p>
        <Stack gap={3} style={{ paddingLeft: 8 }}>
          <p style={gapLine}>↘ NPA normalization DRR 0.8% vs target 1.9% — trailing for 3 consecutive days.</p>
          <p style={gapLine}>↘ Coverage at 72% vs zone average 85% — 13 pp below benchmark.</p>
          <p style={actionLine}>👉 Ask Amit to share his NPA norm focus list. Pair with a high-performing RCM for the next 48 hours.</p>
        </Stack>
      </div>
    </Stack>
  );
}

function IncentiveFocusResponseContent() {
  const line: CSSProperties = { margin: 0, fontSize: 13.5, lineHeight: "20px", color: WA.text };
  const gapLine: CSSProperties = { ...line, color: "#54656F" };
  const okLine: CSSProperties = { ...line, color: WA.textMuted };

  return (
    <Stack gap={8}>
      <p style={{ ...line, fontWeight: 500 }}>
        Product 1 · Monthly incentive focus (14% weightage)
      </p>

      <div
        style={{
          background: "rgba(0,0,0,0.04)",
          borderRadius: 6,
          padding: "8px 10px",
        }}
      >
        <p style={{ margin: "0 0 6px", fontSize: 11, fontWeight: 600, color: WA.textMuted, textTransform: "uppercase", letterSpacing: 0.5 }}>
          Priority Parameters
        </p>
        <Stack gap={4}>
          <p style={{ ...line, fontWeight: 600 }}>
            BX — Target 92% <StatusDot color={WA.red} />
          </p>
          <p style={gapLine}>↘ Current: 54.95%. Gap of 37 pp — this alone drives 8% of your incentive.</p>
          <p style={{ ...line, fontWeight: 600, marginTop: 4 }}>
            B1 — Target 80% <StatusDot color={WA.red} />
          </p>
          <p style={gapLine}>↘ Current: 63.63%. Gap of 16 pp — drives remaining 6% of incentive weightage.</p>
        </Stack>
      </div>

      <Stack gap={3}>
        <p style={okLine}>✓ B2, POT_NPA, NPA norm, and POT_GCL are on track — no action needed for incentive eligibility on these.</p>
        <p style={{ ...line, fontWeight: 500, marginTop: 4 }}>
          Focus this week: push BX to 70%+ and B1 to 75%+ to stay on path for full 14% payout.
        </p>
      </Stack>
    </Stack>
  );
}

const USER_Q1 = "How is my field agency ABC performing in BX? What is the gap?";
const USER_Q2 = "Ok thanks, now also tell me, which of my RCMs I need to track and which metrics are they not performing well in?";
const USER_Q3 = "This is helpful! Now lastly, tell what parameters do I need to focus on priority for me to make my incentives for this month?";

const INSIGHTS_STREAM =
  "Hello Rahul Sharma, here is a summary of yesterday's performance for Product A.\n\nBucket Status: BX (behind) | B1 (behind) | B2 (on track) | POT_NPA (on track) | NPA (behind) | POT_GCL (on track)\n\n1. BX — Resolution trailing last month: 54.95% vs 77.24%. 6 unpaid cases from Field Agent. 9 positive disposition cases to convert. Intensity 4.74 — increase to 5.0+.\n\n2. B1 — Agency Partner resolution trailing: −76.31% vs 38.81%. 2 positive disposition cases. Intensity 2.0 — increase to 5.0+.\n\n3. NPA — Normalization DRR 0.0% vs target 1.93%. Improve toward 1.85% target.";

const AGENCY_STREAM =
  "Agency ABC · BX bucket · Zone A · Product A\n\nResolution: 42.3% vs target 65.0% — gap of 22.7 pp\n\n↘ Agency ABC BX resolution trailing last month — 42.3% vs 58.1%.\n↘ BX P2 resolution below target — 38.5% vs 67.1%.\n👉 4 BX cases with positive disposition — prioritize conversion today.\n👉 3 cases paid last month currently unpaid — follow up immediately.\nIntensity 2.8 — increase to 5.0+ for better resolution.";

const RCM_STREAM =
  "2 RCMs need your attention in Zone A · Product A\n\n1. Priya Mehta\n↘ BX resolution 38.2% vs target 65.0%\n↘ B1 intensity 2.1 vs required 5.0+\n👉 Schedule 1:1 today. Review top 5 BX accounts with positive disposition.\n\n2. Amit Verma\n↘ NPA normalization DRR 0.8% vs target 1.9%\n↘ Coverage 72% vs zone average 85%\n👉 Review NPA norm focus list. Pair with high-performing RCM for 48 hours.";

const INCENTIVE_STREAM =
  "Product 1 · Monthly incentive focus (14% weightage)\n\nPriority Parameters:\n\nBX — Target 92%\n↘ Current: 54.95%. Gap 37 pp — drives 8% of incentive.\n\nB1 — Target 80%\n↘ Current: 63.63%. Gap 16 pp — drives 6% of incentive.\n\n✓ B2, POT_NPA, NPA norm, POT_GCL on track.\n\nFocus this week: BX to 70%+ and B1 to 75%+ for full 14% payout.";

const USER_TYPE_MS = 2000;
const BOT_PAUSE_MS = 5000;
const YES_DELAY_MS = 1000;
const BOT_CHAR_MS = 18;
const USER_CHAR_MS = 28;

type CompletedMsg =
  | { id: string; role: "user"; text: string; time: string }
  | { id: string; role: "bot"; time: string; rich: ReactNode };

type DemoPhase =
  | "idle"
  | "yes_sent"
  | "bot_typing"
  | "bot_streaming"
  | "bot_pause"
  | "user_typing"
  | "user_sent"
  | "done";

type ScriptStep =
  | { kind: "user"; text: string; time: string }
  | { kind: "bot"; streamText: string; time: string; rich: ReactNode };

const DEMO_SCRIPT: ScriptStep[] = [
  { kind: "user", text: "Yes", time: "7:03 AM" },
  {
    kind: "bot",
    streamText: INSIGHTS_STREAM,
    time: "7:04 AM",
    rich: <InsightMessageContent />,
  },
  { kind: "user", text: USER_Q1, time: "7:12 AM" },
  {
    kind: "bot",
    streamText: AGENCY_STREAM,
    time: "7:12 AM",
    rich: <AgencyABCResponseContent />,
  },
  { kind: "user", text: USER_Q2, time: "7:18 AM" },
  {
    kind: "bot",
    streamText: RCM_STREAM,
    time: "7:18 AM",
    rich: <RCMTrackingResponseContent />,
  },
  { kind: "user", text: USER_Q3, time: "7:24 AM" },
  {
    kind: "bot",
    streamText: INCENTIVE_STREAM,
    time: "7:24 AM",
    rich: <IncentiveFocusResponseContent />,
  },
];

const STATUS_LABELS: Record<string, string> = {
  idle: "Click Yes or Play Demo to start the conversation simulation.",
  yes_sent: "Manager confirms — preparing insights...",
  bot_typing: `${BOT_NAME} is typing...`,
  bot_streaming: "Bot response streaming in...",
  bot_pause: "Reading bot response — next message shortly...",
  user_typing: "Manager typing in the input bar...",
  user_sent: "Message sent.",
  done: "Demo complete — full morning workflow simulated.",
};

function StreamingTextBubble({
  text,
  side,
  time,
  sender,
}: {
  text: string;
  side: "left" | "right";
  time: string;
  sender?: string;
}) {
  const content = (
    <div style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{text}</div>
  );
  if (side === "left") {
    return (
      <ChatRow side="left">
        <IncomingBubble sender={sender ?? BOT_NAME} time={time}>
          {content}
        </IncomingBubble>
      </ChatRow>
    );
  }
  return (
    <ChatRow side="right">
      <OutgoingBubble time={time}>{content}</OutgoingBubble>
    </ChatRow>
  );
}

function InteractiveChatDemo() {
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const scriptIdxRef = useRef(-1);
  const timersRef = useRef<Array<ReturnType<typeof setInterval> | ReturnType<typeof setTimeout>>>([]);
  const [playing, setPlaying] = useState(false);
  const [scriptIdx, setScriptIdx] = useState(-1);
  const [phase, setPhase] = useState<DemoPhase>("idle");
  const [completed, setCompleted] = useState<CompletedMsg[]>([]);
  const [streamPartial, setStreamPartial] = useState("");
  const [streamMeta, setStreamMeta] = useState<{ time: string; side: "left" | "right" } | null>(null);
  const [inputDraft, setInputDraft] = useState("");
  const [showWelcome, setShowWelcome] = useState(true);
  const [showQuickReplies, setShowQuickReplies] = useState(true);

  const clearTimers = () => {
    timersRef.current.forEach((id) => {
      clearTimeout(id);
      clearInterval(id);
    });
    timersRef.current = [];
  };

  const schedule = (fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
      if (chatScrollRef.current) {
        chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
      }
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [completed, streamPartial, phase, inputDraft]);

  useEffect(() => () => clearTimers(), []);

  const reset = () => {
    clearTimers();
    scriptIdxRef.current = -1;
    setPlaying(false);
    setScriptIdx(-1);
    setPhase("idle");
    setCompleted([]);
    setStreamPartial("");
    setStreamMeta(null);
    setInputDraft("");
    setShowWelcome(true);
    setShowQuickReplies(true);
  };

  const runNextStep = () => {
    const nextIdx = scriptIdxRef.current + 1;
    if (nextIdx >= DEMO_SCRIPT.length) {
      setPhase("done");
      setPlaying(false);
      return;
    }
    scriptIdxRef.current = nextIdx;
    setScriptIdx(nextIdx);
    const step = DEMO_SCRIPT[nextIdx];

    if (step.kind === "user") {
      setPhase("user_typing");
      setInputDraft("");
      let i = 0;
      const intervalMs = Math.max(12, Math.floor(USER_TYPE_MS / step.text.length));
      const timer = setInterval(() => {
        i += 1;
        setInputDraft(step.text.slice(0, i));
        if (i >= step.text.length) {
          clearInterval(timer);
          schedule(() => {
            setInputDraft("");
            setCompleted((prev) => [
              ...prev,
              { id: `u-${nextIdx}`, role: "user", text: step.text, time: step.time },
            ]);
            setPhase("user_sent");
            schedule(runNextStep, 400);
          }, 300);
        }
      }, intervalMs);
      timersRef.current.push(timer);
    } else {
      setPhase("bot_typing");
      schedule(() => {
        setPhase("bot_streaming");
        setStreamMeta({ time: step.time, side: "left" });
        setStreamPartial("");
        let i = 0;
        const timer = setInterval(() => {
          i += 1;
          setStreamPartial(step.streamText.slice(0, i));
          if (i >= step.streamText.length) {
            clearInterval(timer);
            setStreamPartial("");
            setStreamMeta(null);
            setCompleted((prev) => [
              ...prev,
              { id: `b-${nextIdx}`, role: "bot", time: step.time, rich: step.rich },
            ]);
            setPhase("bot_pause");
            schedule(runNextStep, BOT_PAUSE_MS);
          }
        }, BOT_CHAR_MS);
        timersRef.current.push(timer);
      }, 800);
    }
  };

  const beginScript = () => {
    if (playing && phase !== "done") return;
    if (phase === "done") {
      reset();
    }
    clearTimers();
    scriptIdxRef.current = -1;
    setShowQuickReplies(false);
    setShowWelcome(true);
    setPlaying(true);
    setPhase("yes_sent");
    schedule(runNextStep, YES_DELAY_MS);
  };

  const handleYes = () => {
    if (phase !== "idle" || playing) return;
    beginScript();
  };

  const inputText =
    phase === "user_typing" ? inputDraft : phase === "bot_streaming" || phase === "bot_typing" ? "" : undefined;

  return (
    <Stack gap={12} style={{ alignItems: "center" }}>
      <Row gap={8} wrap>
        <Button variant="primary" onClick={beginScript} disabled={playing && phase !== "done"}>
          {phase === "done" ? "Replay Demo" : playing ? "Playing..." : "Play Demo"}
        </Button>
        {(playing || completed.length > 0) && (
          <Button variant="ghost" onClick={reset}>
            Reset
          </Button>
        )}
      </Row>

      <div style={{ transform: "scale(0.9)", transformOrigin: "top center" }}>
      <WhatsAppPhone height={640} width={360} inputText={inputText} chatScrollRef={chatScrollRef}>
        <div
          style={{
            padding: "10px 8px 16px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            flex: 1,
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          <ChatDatePill label="Today" />

          {showWelcome && (
            <>
              <ChatRow side="left">
                <IncomingBubble sender={BOT_NAME} time="7:00 AM">
                  <div>
                    <div>Good Morning!</div>
                    <div>Your Insights are ready!</div>
                    <div>Press YES to view</div>
                  </div>
                </IncomingBubble>
              </ChatRow>
              {showQuickReplies && (
                <QuickReplyButtons options={["Yes", "No"]} onSelect={(opt) => opt === "Yes" && handleYes()} />
              )}
            </>
          )}

          {completed.map((msg) =>
            msg.role === "user" ? (
              <div key={msg.id}>
                <ChatRow side="right">
                  <OutgoingBubble time={msg.time}>{msg.text}</OutgoingBubble>
                </ChatRow>
              </div>
            ) : (
              <div key={msg.id}>
                <ChatRow side="left">
                  <IncomingBubble sender={BOT_NAME} time={msg.time}>
                    {msg.rich}
                  </IncomingBubble>
                </ChatRow>
              </div>
            ),
          )}

          {phase === "bot_typing" && <TypingIndicator side="left" />}

          {phase === "bot_streaming" && streamMeta && (
            <div ref={bottomRef}>
              <StreamingTextBubble
                text={streamPartial}
                side="left"
                time={streamMeta.time}
                sender={BOT_NAME}
              />
            </div>
          )}

          {phase === "user_typing" && <TypingIndicator side="right" />}

          <div ref={bottomRef} style={{ height: 1 }} />
        </div>
      </WhatsAppPhone>
      </div>

      <Text tone="tertiary" size="small" style={{ margin: 0, textAlign: "center", maxWidth: 324 }}>
        {STATUS_LABELS[phase] ?? STATUS_LABELS.idle}
      </Text>
    </Stack>
  );
}

// ── Scene 1 helpers ──────────────────────────────────────────────────────────
const OVERVIEW_STEPS = [
  { id: 1, num: "01", title: "Data Aggregated" },
  { id: 2, num: "02", title: "AI Insight Engine" },
  { id: 3, num: "03", title: "WhatsApp Delivery" },
  { id: 4, num: "04", title: "Manager Acts" },
] as const;

const PORTFOLIO_PRODUCTS = [
  "Personal Loan",
  "Business Loan",
  "Auto Loan",
  "Salaried PL",
  "Loan Against Property",
  "Consumer Durables",
  "Gold Loan",
  "Education Loan",
];

const INSIGHT_METRICS = [
  "Resolution %",
  "Normalization %",
  "Coverage",
  "Intensity",
  "Money collection (ROR %)",
  "DRR to Target",
];

const INSIGHT_CUTS = ["SDLM", "Focus lists", "Priority tagging", "Dispositions"];

const GEO_COVERAGE_ROWS = [
  { segment: "City", coverage: [true, true, false, false, false] },
  { segment: "State", coverage: [false, true, true, false, false] },
  { segment: "Zone", coverage: [false, false, true, true, true] },
  { segment: "Country", coverage: [false, false, false, true, true] },
] as const;

const GEO_HIERARCHY = ["ACM", "RCM", "ZCM", "NCM", "Portfolio Head"] as const;

const MANAGER_ROLES = [
  { role: "NCM", full: "National Collections Manager", scope: "Product-level summary across all zones. National bucket health rollup." },
  { role: "ZCM", full: "Zonal Collections Manager", scope: "Regional breakdown per product bucket. Zone-level attention flags." },
  { role: "RCM", full: "Regional Collections Manager", scope: "Regional breakdown per city/state. Bucket status and gap flags at regional level." },
  { role: "ACM", full: "Area Collections Manager", scope: "Individual manager breakdown within area. Bucket status per subordinate." },
];

function GreyDisclaimerBox({ children }: { children: ReactNode }) {
  const theme = useHostTheme();
  return (
    <div
      style={{
        background: theme.fill.tertiary,
        borderRadius: 6,
        padding: "12px 14px",
        border: `1px solid ${theme.stroke.tertiary}`,
      }}
    >
      <Text size="small" tone="secondary" style={{ margin: 0, lineHeight: "20px" }}>
        {children}
      </Text>
    </div>
  );
}

function CoverageCell({ covered }: { covered: boolean }) {
  return (
    <span
      style={{
        fontSize: 12,
        fontWeight: 600,
        color: covered ? WA.green : WA.red,
      }}
    >
      {covered ? "Yes" : "—"}
    </span>
  );
}

function YesNoCell({ value }: { value: boolean }) {
  return (
    <span
      style={{
        fontSize: 12,
        fontWeight: 600,
        color: value ? WA.green : WA.red,
      }}
    >
      {value ? "Yes" : "No"}
    </span>
  );
}

type MonitoringRow = {
  name: string;
  role: "NCM" | "ZCM" | "RCM" | "ACM";
  product: "Product A" | "Product B" | "Product C";
  insightsRequested: boolean;
  delivered: boolean;
  read: boolean;
};

const MONITORING_ROWS: MonitoringRow[] = [
  { name: "Rahul Sharma", role: "ACM", product: "Product A", insightsRequested: true, delivered: true, read: true },
  { name: "Priya Nair", role: "NCM", product: "Product C", insightsRequested: true, delivered: true, read: true },
  { name: "Amit Joshi", role: "NCM", product: "Product C", insightsRequested: true, delivered: true, read: false },
  { name: "Sunita Rao", role: "NCM", product: "Product C", insightsRequested: false, delivered: false, read: false },
  { name: "Vikram Tiwari", role: "NCM", product: "Product B", insightsRequested: true, delivered: true, read: true },
  { name: "Neha Pillai", role: "ZCM", product: "Product A", insightsRequested: true, delivered: true, read: true },
  { name: "Rohan Desai", role: "ZCM", product: "Product C", insightsRequested: true, delivered: true, read: false },
  { name: "Kavita Singh", role: "ZCM", product: "Product B", insightsRequested: true, delivered: true, read: true },
  { name: "Arjun Mehta", role: "ZCM", product: "Product A", insightsRequested: true, delivered: true, read: true },
  { name: "Deepa Krishnan", role: "RCM", product: "Product A", insightsRequested: true, delivered: true, read: true },
  { name: "Sanjay Gupta", role: "RCM", product: "Product B", insightsRequested: true, delivered: true, read: true },
  { name: "Meera Iyer", role: "RCM", product: "Product C", insightsRequested: false, delivered: true, read: false },
  { name: "Rajesh Kumar", role: "RCM", product: "Product A", insightsRequested: true, delivered: true, read: true },
  { name: "Anita Deshmukh", role: "RCM", product: "Product B", insightsRequested: true, delivered: true, read: true },
  { name: "Suresh Patil", role: "ACM", product: "Product B", insightsRequested: true, delivered: true, read: true },
  { name: "Lakshmi Reddy", role: "ACM", product: "Product C", insightsRequested: true, delivered: true, read: true },
  { name: "Manoj Verma", role: "ACM", product: "Product A", insightsRequested: true, delivered: true, read: true },
  { name: "Pooja Shah", role: "ACM", product: "Product B", insightsRequested: false, delivered: true, read: false },
  { name: "Harish Nambiar", role: "ACM", product: "Product C", insightsRequested: true, delivered: true, read: false },
  { name: "Divya Menon", role: "ACM", product: "Product A", insightsRequested: true, delivered: true, read: true },
  { name: "Gaurav Bhatia", role: "ZCM", product: "Product B", insightsRequested: true, delivered: true, read: true },
  { name: "Nisha Choudhary", role: "RCM", product: "Product C", insightsRequested: true, delivered: true, read: true },
  { name: "Kiran Malhotra", role: "ACM", product: "Product B", insightsRequested: true, delivered: true, read: true },
  { name: "Vivek Saxena", role: "NCM", product: "Product A", insightsRequested: true, delivered: true, read: true },
];

const ROLE_FILTER_OPTIONS = [
  { value: "All", label: "All Roles" },
  { value: "NCM", label: "NCM" },
  { value: "ZCM", label: "ZCM" },
  { value: "RCM", label: "RCM" },
  { value: "ACM", label: "ACM" },
];

const PRODUCT_FILTER_OPTIONS = [
  { value: "All", label: "All Products" },
  { value: "Product A", label: "Product A" },
  { value: "Product B", label: "Product B" },
  { value: "Product C", label: "Product C" },
];

function StepTile({
  num,
  title,
  active,
  onClick,
}: {
  num: string;
  title: string;
  active: boolean;
  onClick: () => void;
}) {
  const theme = useHostTheme();
  return (
    <div
      role="button"
      onClick={onClick}
      style={{
        cursor: "pointer",
        borderRadius: 8,
        border: `2px solid ${active ? WA.header : theme.stroke.secondary}`,
        background: active ? "rgba(0,128,105,0.06)" : theme.bg.editor,
        overflow: "hidden",
        transition: "border-color 0.15s, background 0.15s",
      }}
    >
      <div
        style={{
          padding: "10px 12px",
          background: active ? WA.header : theme.fill.secondary,
          borderBottom: `1px solid ${active ? WA.header : theme.stroke.tertiary}`,
        }}
      >
        <Text
          weight="semibold"
          size="small"
          style={{
            margin: 0,
            color: active ? "#FFFFFF" : theme.text.primary,
          }}
        >
          {`Step ${num} · ${title}`}
        </Text>
      </div>
    </div>
  );
}

function Step1DataAggregated() {
  const theme = useHostTheme();
  return (
    <Stack gap={16}>
      <H3 style={{ margin: 0 }}>We are covering all products in the portfolio</H3>

      <Grid columns={4} gap={8}>
        {PORTFOLIO_PRODUCTS.map((product, i) => (
          <div key={product} style={{ display: "contents" }}>
            <div
              style={{
                padding: "8px 10px",
                borderRadius: 6,
                border: `1px solid ${theme.stroke.secondary}`,
                background: theme.fill.secondary,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  background: WA.header,
                  color: "#FFFFFF",
                  fontSize: 11,
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {i + 1}
              </span>
              <Text size="small" weight="medium" style={{ margin: 0 }}>
                {product}
              </Text>
            </div>
          </div>
        ))}
      </Grid>

      <Grid columns={2} gap={20}>
        <Stack gap={8}>
          <Text weight="semibold" size="small" style={{ margin: 0 }}>
            Insights across the following metrics
          </Text>
          <Stack gap={4}>
            {INSIGHT_METRICS.map((m) => (
              <div key={m} style={{ display: "contents" }}>
                <Text size="small" tone="secondary" style={{ margin: 0 }}>
                  {`· ${m}`}
                </Text>
              </div>
            ))}
          </Stack>
        </Stack>
        <Stack gap={8}>
          <Text weight="semibold" size="small" style={{ margin: 0 }}>
            Following cuts
          </Text>
          <Stack gap={4}>
            {INSIGHT_CUTS.map((c) => (
              <div key={c} style={{ display: "contents" }}>
                <Text size="small" tone="secondary" style={{ margin: 0 }}>
                  {`· ${c}`}
                </Text>
              </div>
            ))}
          </Stack>
        </Stack>
      </Grid>

      <Stack gap={8}>
        <Text weight="semibold" size="small" style={{ margin: 0 }}>
          Geographical coverage matrix
        </Text>
        <Text tone="tertiary" size="small" style={{ margin: 0 }}>
          Insights cover all geographical segments for actions across the hierarchy
        </Text>
        <Table
          headers={["Segment", ...GEO_HIERARCHY]}
          rows={GEO_COVERAGE_ROWS.map((row) => [
            row.segment,
            ...row.coverage.map((c) => <CoverageCell covered={c} />),
          ])}
          striped
        />
      </Stack>

      <GreyDisclaimerBox>
        Selected metrics will be shown basis: Each bucket assigned static weight through month; each metric weight varies through month (e.g. coverage 1st–7th, resolution 8th–15th).
      </GreyDisclaimerBox>
    </Stack>
  );
}

function Step2AIInsightEngine() {
  const theme = useHostTheme();
  const numberedCircle = (n: number) => (
    <span
      style={{
        width: 22,
        height: 22,
        borderRadius: "50%",
        background: WA.header,
        color: "#FFFFFF",
        fontSize: 11,
        fontWeight: 700,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {n}
    </span>
  );

  return (
    <Stack gap={16}>
      <Text tone="secondary" size="small" style={{ margin: 0 }}>
        Model insights structured by gap and supported with key actions needed to close gap
      </Text>

      <Grid columns={2} gap={16}>
        <div
          style={{
            border: `1px solid ${theme.stroke.secondary}`,
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          <div style={{ padding: "10px 12px", background: WA.header }}>
            <Text weight="semibold" size="small" style={{ margin: 0, color: "#FFFFFF" }}>
              Gap Identification Metrics
            </Text>
          </div>
          <Stack gap={12} style={{ padding: "14px 12px" }}>
            <Stack gap={4}>
              <Row gap={8} align="start">
                {numberedCircle(1)}
                <Text weight="semibold" size="small" style={{ margin: 0 }}>Resolution/ROR</Text>
              </Row>
              <Stack gap={2} style={{ paddingLeft: 30 }}>
                <Text size="small" tone="secondary" style={{ margin: 0 }}>· Resolution vs. SDLM</Text>
                <Text size="small" tone="secondary" style={{ margin: 0 }}>· Last X days DRR vs. DRR required to hit target</Text>
              </Stack>
            </Stack>
            <Stack gap={4}>
              <Row gap={8} align="start">
                {numberedCircle(2)}
                <Text weight="semibold" size="small" style={{ margin: 0 }}>Norm%</Text>
              </Row>
              <Stack gap={2} style={{ paddingLeft: 30 }}>
                <Text size="small" tone="secondary" style={{ margin: 0 }}>· Normalization vs. SDLM</Text>
                <Text size="small" tone="secondary" style={{ margin: 0 }}>· Last X days DRR vs. DRR required to hit target</Text>
              </Stack>
            </Stack>
            <Stack gap={4}>
              <Row gap={8} align="start">
                {numberedCircle(3)}
                <Text weight="semibold" size="small" style={{ margin: 0 }}>Coverage</Text>
              </Row>
              <Stack gap={2} style={{ paddingLeft: 30 }}>
                <Text size="small" tone="secondary" style={{ margin: 0 }}>· Daily coverage rate vs. target 100% coverage by 10th</Text>
              </Stack>
            </Stack>
            <Text tone="tertiary" size="small" style={{ margin: 0, fontStyle: "italic" }}>
              Coverage only applicable as gap identification metric in first 10 days
            </Text>
          </Stack>
        </div>

        <div
          style={{
            border: `1px solid ${theme.stroke.secondary}`,
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          <div style={{ padding: "10px 12px", background: WA.header }}>
            <Text weight="semibold" size="small" style={{ margin: 0, color: "#FFFFFF" }}>
              Insight / Action Generation Metrics
            </Text>
          </div>
          <Stack gap={12} style={{ padding: "14px 12px" }}>
            <div
              style={{
                padding: "12px",
                borderRadius: 6,
                background: "rgba(99,102,241,0.08)",
                border: `1px solid ${theme.stroke.tertiary}`,
              }}
            >
              <Text weight="semibold" size="small" style={{ margin: "0 0 8px" }}>Level 1</Text>
              <Stack gap={4}>
                <Text size="small" tone="secondary" style={{ margin: 0 }}>1. Coverage — bucket-wise milestones by D+7, D+15</Text>
                <Text size="small" tone="secondary" style={{ margin: 0 }}>2. Intensity — bucket-wise milestones by D+7, D+15</Text>
                <Text size="small" tone="secondary" style={{ margin: 0 }}>3. Focus list performance — coverage and intensity</Text>
              </Stack>
            </div>
            <div
              style={{
                padding: "12px",
                borderRadius: 6,
                background: "rgba(59,130,246,0.08)",
                border: `1px solid ${theme.stroke.tertiary}`,
              }}
            >
              <Text weight="semibold" size="small" style={{ margin: "0 0 8px" }}>Level 2</Text>
              <Stack gap={4}>
                <Text size="small" tone="secondary" style={{ margin: 0 }}>1. SDLM stock — % of total bucket stock paid by SDLM but unpaid to date</Text>
                <Text size="small" tone="secondary" style={{ margin: 0 }}>2. Disposition stock — % unpaid with positive or PTP disposition</Text>
                <Text size="small" tone="secondary" style={{ margin: 0 }}>3. Focus list stock — resolved cases targeted for norm</Text>
              </Stack>
            </div>
          </Stack>
        </div>
      </Grid>
    </Stack>
  );
}

function Step3WhatsAppDelivery() {
  return (
    <Stack gap={12} style={{ alignItems: "center" }}>
      <Text tone="secondary" size="small" style={{ margin: 0, textAlign: "center" }}>
        Morning push — manager replies Yes to receive the full portfolio brief
      </Text>
      <WhatsAppPhone height={580} width={360}>
        <div
          style={{
            padding: "10px 8px 16px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          <ChatDatePill label="Today" />
          <ChatRow side="left">
            <IncomingBubble sender={BOT_NAME} time="7:00 AM">
              <div>
                <div>Good Morning!</div>
                <div>Your Insights are ready!</div>
                <div>Press YES to view</div>
              </div>
            </IncomingBubble>
          </ChatRow>
          <ChatRow side="right">
            <OutgoingBubble time="7:03 AM">Yes</OutgoingBubble>
          </ChatRow>
          <ChatRow side="left">
            <IncomingBubble sender={BOT_NAME} time="7:04 AM">
              <InsightMessageContent />
            </IncomingBubble>
          </ChatRow>
        </div>
      </WhatsAppPhone>
    </Stack>
  );
}

function Step4ManagerActs() {
  return (
    <Stack gap={12} style={{ alignItems: "center" }}>
      <Text tone="secondary" size="small" style={{ margin: 0, textAlign: "center" }}>
        Manager drills into agency performance and RCM tracking via follow-up questions
      </Text>
      <WhatsAppPhone height={580} width={360}>
        <div
          style={{
            padding: "10px 8px 16px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          <ChatDatePill label="Today" />
          <ChatRow side="left">
            <IncomingBubble sender={BOT_NAME} time="7:04 AM">
              <div style={{ fontSize: 13, color: WA.textMuted, fontStyle: "italic" }}>
                [Portfolio brief delivered — see Step 03]
              </div>
            </IncomingBubble>
          </ChatRow>
          <ChatRow side="right">
            <OutgoingBubble time="7:12 AM">{USER_Q1}</OutgoingBubble>
          </ChatRow>
          <ChatRow side="left">
            <IncomingBubble sender={BOT_NAME} time="7:12 AM">
              <AgencyABCResponseContent />
            </IncomingBubble>
          </ChatRow>
          <ChatRow side="right">
            <OutgoingBubble time="7:18 AM">{USER_Q2}</OutgoingBubble>
          </ChatRow>
          <ChatRow side="left">
            <IncomingBubble sender={BOT_NAME} time="7:18 AM">
              <RCMTrackingResponseContent />
            </IncomingBubble>
          </ChatRow>
        </div>
      </WhatsAppPhone>
    </Stack>
  );
}

// ── Scene 1 ──────────────────────────────────────────────────────────────────
function Scene1() {
  const theme = useHostTheme();
  const [activeStep, setActiveStep] = useState(1);

  const stepContent = () => {
    switch (activeStep) {
      case 1:
        return <Step1DataAggregated />;
      case 2:
        return <Step2AIInsightEngine />;
      case 3:
        return <Step3WhatsAppDelivery />;
      case 4:
        return <Step4ManagerActs />;
      default:
        return null;
    }
  };

  return (
    <Stack gap={28}>
      <Stack gap={4}>
        <H2>How {SOLUTION_NAME} Works</H2>
        <Text tone="secondary">
          A personalized AI-generated brief delivered each morning to every Collections Manager via WhatsApp
        </Text>
      </Stack>

      <Grid columns="240px 1fr" gap={20} style={{ alignItems: "start" }}>
        <Stack gap={10}>
          {OVERVIEW_STEPS.map((step) => (
            <div key={step.id} style={{ display: "contents" }}>
              <StepTile
                num={step.num}
                title={step.title}
                active={activeStep === step.id}
                onClick={() => setActiveStep(step.id)}
              />
            </div>
          ))}
        </Stack>

        <div
          style={{
            border: `1px solid ${theme.stroke.secondary}`,
            borderRadius: 8,
            padding: "18px 16px",
            background: theme.bg.editor,
            minHeight: 420,
          }}
        >
          {stepContent()}
        </div>
      </Grid>

      <Divider />

      <Stack gap={14}>
        <H3 style={{ margin: 0 }}>Managers Covered</H3>
        <Grid columns={4} gap={14}>
          {MANAGER_ROLES.map((r) => (
            <div key={r.role} style={{ display: "contents" }}>
              <Card>
                <CardHeader>{r.role}</CardHeader>
                <CardBody>
                  <Stack gap={4}>
                    <Text weight="semibold" size="small">{r.full}</Text>
                    <Text tone="secondary" size="small" style={{ margin: 0 }}>{r.scope}</Text>
                  </Stack>
                </CardBody>
              </Card>
            </div>
          ))}
        </Grid>
      </Stack>

      <GreyDisclaimerBox>
        Insights are personalized per manager — an ACM sees subordinate performance, a ZCM sees regional breakdown, and an NCM sees national rollup. All views use the same underlying data aggregated at different granularities.
      </GreyDisclaimerBox>
    </Stack>
  );
}

// ── Scene 2 ──────────────────────────────────────────────────────────────────
function Scene2() {
  const theme = useHostTheme();
  const [step, setStep] = useState(0);

  useEffect(() => {
    setStep(0);
    let current = 0;
    const interval = setInterval(() => {
      current += 1;
      if (current > AGENT_STEPS.length) {
        clearInterval(interval);
        return;
      }
      setStep(current);
    }, 600);
    return () => clearInterval(interval);
  }, []);

  const isDone = step >= AGENT_STEPS.length;
  const progress = Math.min(100, Math.round((step / AGENT_STEPS.length) * 100));

  return (
    <Stack gap={24}>
      <Stack gap={4}>
        <H2>AI Agent Processing</H2>
        <Text tone="secondary">
          Generating insights for 14 Jun 2026 across Product A, Product B, and Product C
        </Text>
      </Stack>

      <Grid columns={3} gap={16}>
        <Stat value={isDone ? "24" : "—"} label="Managers Notified" tone={isDone ? "success" : undefined} />
        <Stat value={isDone ? "7" : "—"} label="Buckets Analyzed" tone={isDone ? "info" : undefined} />
        <Stat value={isDone ? "3" : "—"} label="Products Covered" tone={isDone ? "info" : undefined} />
      </Grid>

      <div
        style={{
          border: `1px solid ${theme.stroke.secondary}`,
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "10px 14px",
            background: WA.header,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: isDone ? WA.accent : "#FFFFFF",
              animation: isDone ? "none" : "pulse 1.2s infinite",
            }}
          />
          <span style={{ fontSize: 13, fontWeight: 500, color: "#FFFFFF" }}>
            {isDone ? `${SOLUTION_NAME} — Complete` : `${SOLUTION_NAME} — Running`}
          </span>
          <Spacer />
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.8)" }}>{progress}%</span>
        </div>

        <div style={{ padding: "12px 14px", background: theme.bg.editor }}>
          <div style={{ height: 4, background: theme.fill.tertiary, borderRadius: 2, overflow: "hidden", marginBottom: 14 }}>
            <div
              style={{
                height: "100%",
                width: `${progress}%`,
                background: WA.header,
                borderRadius: 2,
                transition: "width 0.4s ease",
              }}
            />
          </div>

          <Stack gap={2}>
            {AGENT_STEPS.map((s, i) => {
              const done = i < step;
              const active = i === step - 1 && !isDone;
              return (
                <div key={i} style={{ display: "contents" }}>
                  <Row
                    gap={10}
                    align="center"
                    style={{
                      padding: "6px 8px",
                      borderRadius: 4,
                      background: active ? theme.fill.secondary : "transparent",
                      opacity: i >= step && !isDone ? 0.35 : 1,
                      transition: "opacity 0.3s, background 0.3s",
                    }}
                  >
                    <div
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: "50%",
                        border: `2px solid ${done || isDone ? WA.header : active ? WA.header : theme.stroke.secondary}`,
                        background: done || isDone ? WA.header : "transparent",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {(done || isDone) && (
                        <svg width={10} height={10} viewBox="0 0 24 24" aria-hidden>
                          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="#FFFFFF" />
                        </svg>
                      )}
                    </div>
                    <Text size="small" tone={done || isDone ? "secondary" : active ? "primary" : "tertiary"} style={{ margin: 0 }}>
                      {s}
                    </Text>
                  </Row>
                </div>
              );
            })}
          </Stack>
        </div>
      </div>

      {isDone && (
        <Callout tone="success" title="Processing complete">
          All 24 managers have been notified via WhatsApp. Morning insights for 14 Jun 2026 are now available on their devices.
        </Callout>
      )}
    </Stack>
  );
}

// ── Scene 3: Co-Pilot Insights ───────────────────────────────────────────────
function Scene3CopilotInsights() {
  return (
    <Grid columns="auto 1fr" gap={28} style={{ alignItems: "start" }}>
      <Stack gap={8}>
        <Stack gap={4}>
          <H2>Co-Pilot Insights</H2>
          <Text tone="secondary" size="small">
            Product A · Zone A · Rahul Sharma · 14 Jun 2026
          </Text>
        </Stack>
        <InteractiveChatDemo />
      </Stack>

      <Stack gap={20}>
        <Stack gap={4}>
          <H3>Bucket Performance Summary</H3>
          <Text tone="secondary" size="small">Zone A · Product A · 14 Jun 2026</Text>
        </Stack>

        <Table
          headers={["Bucket", "Status", "Key Gap"]}
          rows={[
            ["BX", "Behind", "Resolution: 54.95% vs LM 77.24%"],
            ["B1", "Behind", "Agency Partner resolution: −76.31% vs 38.81%"],
            ["B2", "On Track", "—"],
            ["POT_NPA", "On Track", "—"],
            ["NPA", "Behind", "Norm. DRR: 0.0% vs Target 1.93%"],
            ["POT_GCL", "On Track", "—"],
          ]}
          rowTone={["danger", "danger", "success", "success", "danger", "success"]}
        />

        <Stack gap={6}>
          <H3>Agency ABC · BX Drill-down</H3>
          <Table
            headers={["Metric", "Current", "Target / LM", "Gap"]}
            rows={[
              ["BX Resolution", "42.3%", "65.0% target", "−22.7 pp"],
              ["vs Last Month", "42.3%", "58.1%", "−15.8 pp"],
              ["Positive Disposition Cases", "4", "—", "Convert today"],
              ["Intensity Score", "2.8", "5.0+", "Below target"],
            ]}
            rowTone={["danger", "danger", "warning", "warning"]}
          />
        </Stack>

        <Stack gap={6}>
          <H3>RCMs to Track</H3>
          <Table
            headers={["RCM", "Weak Metric", "Current", "Target", "Action"]}
            rows={[
              ["Priya Mehta", "BX Resolution", "38.2%", "65.0%", "1:1 + disposition review"],
              ["Amit Verma", "NPA Norm. DRR", "0.8%", "1.9%", "Focus list + peer pairing"],
            ]}
            rowTone={["danger", "danger"]}
          />
        </Stack>

        <Stack gap={6}>
          <H3>Monthly Incentive Focus (14%)</H3>
          <Table
            headers={["Parameter", "Target", "Current", "Weight", "Status"]}
            rows={[
              ["BX", "92%", "54.95%", "8%", "Priority"],
              ["B1", "80%", "63.63%", "6%", "Priority"],
              ["B2 / NPA / GCL", "—", "On track", "—", "No action"],
            ]}
            rowTone={["danger", "danger", "success"]}
          />
        </Stack>

        <Stack gap={6}>
          <H3>Resolution vs. Last Month (%)</H3>
          <BarChart
            categories={["BX Resolution", "NPA Norm. DRR"]}
            series={[
              { name: "Last Month / Target", data: [77.24, 1.93], tone: "neutral" },
              { name: "Current", data: [54.95, 0.0], tone: "danger" },
            ]}
            valueSuffix="%"
            beginAtZero
            showValues
          />
          <Text tone="tertiary" size="small" style={{ margin: 0 }}>
            {`Source: ${BOT_NAME} · 14 Jun 2026`}
          </Text>
        </Stack>

        <Callout tone="warning" title="Agency ABC — priority actions">
          Increase intensity from 2.8 to 5.0+. Convert 4 BX cases with positive disposition. Follow up on 3 unpaid cases from last month.
        </Callout>
      </Stack>
    </Grid>
  );
}

// ── Scene 4: Monitoring ────────────────────────────────────────────────────
function Scene4Monitoring() {
  const theme = useHostTheme();
  const [roleFilter, setRoleFilter] = useState("All");
  const [productFilter, setProductFilter] = useState("All");

  const filteredRows = MONITORING_ROWS.filter((row) => {
    if (roleFilter !== "All" && row.role !== roleFilter) return false;
    if (productFilter !== "All" && row.product !== productFilter) return false;
    return true;
  });

  const totalManagers = filteredRows.length;
  const insightRequestedRate =
    totalManagers === 0
      ? 0
      : Math.round((filteredRows.filter((r) => r.insightsRequested).length / totalManagers) * 100);
  const deliveryRate =
    totalManagers === 0
      ? 0
      : Math.round((filteredRows.filter((r) => r.delivered).length / totalManagers) * 100);
  const readRate =
    totalManagers === 0
      ? 0
      : Math.round((filteredRows.filter((r) => r.read).length / totalManagers) * 100);

  return (
    <Stack gap={24}>
      <Stack gap={4}>
        <H2>Daily Monitoring</H2>
        <Text tone="secondary" size="small">15 Jun 2026 — morning insight delivery status</Text>
      </Stack>

      <Row gap={20} wrap align="end">
        <Stack gap={4} style={{ minWidth: 180 }}>
          <Text size="small" tone="tertiary" style={{ margin: 0 }}>Role</Text>
          <Select value={roleFilter} onChange={setRoleFilter} options={ROLE_FILTER_OPTIONS} />
        </Stack>
        <Stack gap={4} style={{ minWidth: 180 }}>
          <Text size="small" tone="tertiary" style={{ margin: 0 }}>Product</Text>
          <Select value={productFilter} onChange={setProductFilter} options={PRODUCT_FILTER_OPTIONS} />
        </Stack>
      </Row>

      <Grid columns={4} gap={16}>
        <Stat value={String(totalManagers)} label="Total Managers Covered" tone="info" />
        <Stat value={`${insightRequestedRate}%`} label="Insight Requested Rate" tone="success" />
        <Stat value={`${deliveryRate}%`} label="Delivery Rate" tone="success" />
        <Stat value={`${readRate}%`} label="Read Rate" tone={readRate >= 70 ? "success" : "warning"} />
      </Grid>

      <div
        style={{
          border: `1px solid ${theme.stroke.secondary}`,
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <div style={{ padding: "10px 14px", background: WA.header }}>
          <Text weight="semibold" size="small" style={{ margin: 0, color: "#FFFFFF" }}>
            Daily Monitoring
          </Text>
        </div>
        <div style={{ padding: "0 0 4px", background: theme.bg.editor }}>
          <Table
            headers={["Manager", "Role", "Product", "Insights Requested", "Delivered", "Read"]}
            rows={filteredRows.map((m) => [
              m.name,
              m.role,
              m.product,
              <YesNoCell value={m.insightsRequested} />,
              <YesNoCell value={m.delivered} />,
              <YesNoCell value={m.read} />,
            ])}
            striped
          />
        </div>
      </div>
    </Stack>
  );
}

const OUTCOME_HEADLINE_STATS = [
  { value: "78%", label: "Insight adoption rate", tone: "success" as const },
  { value: "84%", label: "Manager daily engagement", tone: "success" as const },
  { value: "91%", label: "Portfolio coverage", tone: "info" as const },
  { value: "71%", label: "Time-to-action (≤2 hrs)", tone: "success" as const },
];

const BEFORE_AFTER_METRICS = [
  { metric: "Insight adoption", before: 42, after: 78 },
  { metric: "Time-to-action", before: 28, after: 71 },
  { metric: "Portfolio coverage", before: 68, after: 91 },
  { metric: "Manager engagement", before: 55, after: 84 },
  { metric: "Action item completion", before: 31, after: 67 },
] as const;

function BeforeAfterMetricCard({
  metric,
  before,
  after,
}: {
  metric: string;
  before: number;
  after: number;
}) {
  const theme = useHostTheme();
  const delta = after - before;

  return (
    <div
      style={{
        border: `1px solid ${theme.stroke.secondary}`,
        borderRadius: 8,
        padding: "16px 14px",
        background: theme.bg.editor,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        minWidth: 0,
      }}
    >
      <Text weight="semibold" size="small" style={{ margin: 0 }}>
        {metric}
      </Text>
      <Row gap={12} align="center" wrap>
        <Stack gap={2} style={{ flex: 1, minWidth: 72 }}>
          <Text size="small" tone="tertiary" style={{ margin: 0 }}>
            Before
          </Text>
          <Text weight="semibold" style={{ margin: 0, fontSize: 22, color: theme.text.secondary }}>
            {`${before}%`}
          </Text>
        </Stack>
        <Text tone="tertiary" size="small" style={{ margin: 0 }}>
          →
        </Text>
        <Stack gap={2} style={{ flex: 1, minWidth: 72 }}>
          <Text size="small" tone="tertiary" style={{ margin: 0 }}>
            After
          </Text>
          <Text weight="semibold" style={{ margin: 0, fontSize: 22, color: WA.header }}>
            {`${after}%`}
          </Text>
        </Stack>
      </Row>
      <Pill active={false}>{`+${delta} pp`}</Pill>
    </div>
  );
}

// ── Scene 5 ──────────────────────────────────────────────────────────────────
function Scene5() {
  return (
    <Stack gap={28}>
      <Stack gap={4}>
        <H2>Expected Outcomes</H2>
        <Text tone="secondary">Measurable impact on daily collections performance and manager productivity</Text>
      </Stack>

      <Grid columns={4} gap={16}>
        {OUTCOME_HEADLINE_STATS.map((stat) => (
          <div key={stat.label} style={{ display: "contents" }}>
            <Stat value={stat.value} label={stat.label} tone={stat.tone} />
          </div>
        ))}
      </Grid>

      <Stack gap={16}>
        <Stack gap={4}>
          <H3 style={{ margin: 0 }}>Before vs. After AI Co-Pilot</H3>
          <Text tone="tertiary" size="small" style={{ margin: 0 }}>
            Typical pilot cohort improvements · percentage-based adoption and performance metrics
          </Text>
        </Stack>

        <Grid columns={5} gap={16}>
          {BEFORE_AFTER_METRICS.map((item) => (
            <div key={item.metric} style={{ display: "contents" }}>
              <BeforeAfterMetricCard metric={item.metric} before={item.before} after={item.after} />
            </div>
          ))}
        </Grid>

        <BarChart
          categories={BEFORE_AFTER_METRICS.map((m) => m.metric)}
          series={[
            { name: "Before AI Co-Pilot", data: BEFORE_AFTER_METRICS.map((m) => m.before), tone: "neutral" },
            { name: "With AI Co-Pilot", data: BEFORE_AFTER_METRICS.map((m) => m.after), tone: "success" },
          ]}
          valueSuffix="%"
          beginAtZero
          showValues
        />
        <Text tone="tertiary" size="small" style={{ margin: 0 }}>
          Source: AI Co-Pilot pilot cohort · 6-week comparison · Q1 2026
        </Text>

        <Callout tone="success" title="Key wins">
          Insight adoption rose from 42% to 78%, portfolio coverage from 68% to 91%, and same-day action rate from 28% to 71%. Managers report faster morning prioritization and higher follow-through on flagged accounts.
        </Callout>
      </Stack>
    </Stack>
  );
}

// ── Root ─────────────────────────────────────────────────────────────────────
export default function DailyPortfolioInsightDemo() {
  const [scene, setScene] = useState(1);
  const [autoPlay, setAutoPlay] = useState(false);
  const [fading, setFading] = useState(false);
  const theme = useHostTheme();

  const goToScene = (n: number) => {
    if (n === scene) return;
    setFading(true);
    setTimeout(() => {
      setScene(n);
      setFading(false);
    }, 150);
  };

  useEffect(() => {
    if (!autoPlay) return;
    if (scene >= TOTAL_SCENES) {
      setAutoPlay(false);
      return;
    }
    const timer = setTimeout(() => goToScene(scene + 1), 5500);
    return () => clearTimeout(timer);
  }, [autoPlay, scene]);

  return (
    <Stack gap={0} style={{ minHeight: "100%", background: theme.bg.editor }}>
      <div
        style={{
          padding: "12px 24px 10px",
          borderBottom: `1px solid ${theme.stroke.tertiary}`,
          background: theme.bg.chrome,
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <Stack gap={8}>
          <H1 style={{ margin: 0, whiteSpace: "nowrap" }}>{SOLUTION_NAME}</H1>
          <Text
            style={{
              fontSize: 10,
              color: WA.header,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              fontWeight: 700,
              margin: 0,
              display: "block",
            }}
          >
            AI-Powered Collections Assistant · Demo
          </Text>
          <Row gap={8} align="center" wrap>
            <Text tone="tertiary" size="small" style={{ margin: 0 }}>
              {scene} / {TOTAL_SCENES}
            </Text>
            <Button
              variant="ghost"
              onClick={() => { goToScene(Math.max(1, scene - 1)); setAutoPlay(false); }}
              disabled={scene === 1}
            >
              ← Prev
            </Button>
            <Button
              variant="ghost"
              onClick={() => { goToScene(Math.min(TOTAL_SCENES, scene + 1)); setAutoPlay(false); }}
              disabled={scene === TOTAL_SCENES}
            >
              Next →
            </Button>
            <Button
              variant={autoPlay ? "primary" : "secondary"}
              onClick={() => setAutoPlay((p) => !p)}
            >
              {autoPlay ? "Stop" : "Auto Play"}
            </Button>
          </Row>
        </Stack>

        <Row gap={8} style={{ marginTop: 10 }} wrap>
          {SCENE_LABELS.map((label, i) => (
            <div key={i} style={{ display: "contents" }}>
              <Pill
                active={scene === i + 1}
                onClick={() => { goToScene(i + 1); setAutoPlay(false); }}
              >
                {label}
              </Pill>
            </div>
          ))}
        </Row>
      </div>

      <div
        style={{
          padding: "28px 24px",
          flex: 1,
          opacity: fading ? 0 : 1,
          transition: "opacity 0.15s ease",
        }}
      >
        {scene === 1 && <Scene1 />}
        {scene === 2 && <Scene2 />}
        {scene === 3 && <Scene3CopilotInsights />}
        {scene === 4 && <Scene4Monitoring />}
        {scene === 5 && <Scene5 />}
      </div>
    </Stack>
  );
}
