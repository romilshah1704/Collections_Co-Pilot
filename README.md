# Collections Co-Pilot Demo

An interactive demo of **Collections Co-Pilot** — an AI collections assistant that delivers personalized portfolio insights to collections managers via WhatsApp each morning.

This project is a **Cursor Canvas** (React/TypeScript) walkthrough of the solution: how data is processed, what managers see on their phones, how adoption is monitored, and the expected business outcomes.

## Prerequisites

- [Cursor IDE](https://cursor.com) with **Canvas** support (open a `.canvas.tsx` file beside chat to preview)

No separate web server, npm install, or GitHub account is required to run the demo locally.

## How to Open

1. Open this folder in Cursor.
2. Open `canvases/daily-portfolio-insight-demo.canvas.tsx` in the editor.
3. Use **Open in Canvas** (or open the file beside chat) to launch the interactive preview.

## Scene Guide (5 Tabs)

| Tab | Scene | What it shows |
|-----|-------|---------------|
| 1 | **Solution Overview** | End-to-end flow: data aggregation → AI insight engine → WhatsApp delivery → manager action. Manager roles covered (ACM, ZCM, NCM, etc.). |
| 2 | **AI Processing** | Animated agent steps that pull portfolio data, analyze buckets, compute scores, and generate personalized WhatsApp messages for 24 managers. |
| 3 | **Co-Pilot Insights** | WhatsApp conversation simulation plus bucket performance tables, drill-downs, RCM tracking, and charts. **Best scene for video recording.** |
| 4 | **Monitoring** | Operations dashboard: insight request rates, delivery status, and manager engagement filters by role and product. |
| 5 | **Expected Outcomes** | Before/after metrics and headline stats from a pilot cohort (adoption, coverage, same-day action rate). |

Use the tab bar at the top to switch scenes, or enable **Auto-play** to cycle through all five.

## Recording a Video Demo

1. Open the canvas and go to **Scene 3 — Co-Pilot Insights**.
2. Click **Play Demo** to run the WhatsApp conversation simulation.
3. Start your screen recorder (e.g. Windows Game Bar, OBS, or QuickTime).
4. Let the chat play through; optionally scroll the performance panels on the right.
5. Stop recording when the conversation completes (or click **Replay Demo** for another take).

## Runtime Note

This demo runs **inside Cursor Canvas**, not as standalone HTML in a browser. The canvas imports `cursor/canvas` components and is rendered by Cursor's preview runtime.

A future **static HTML export** (single-file or Vite build) is possible but is not included in this repository yet.

## File Structure

```
.
├── README.md
├── LICENSE
├── .gitignore
└── canvases/
    ├── daily-portfolio-insight-demo.canvas.tsx   # Main 5-scene demo
    ├── copilot-bot-avatar.png                    # Bot avatar reference asset
    ├── tsconfig.json                             # TypeScript config for canvas files
    ├── collections-dashboard.canvas.tsx          # Related collections dashboard canvas
    └── collections-dashboard.canvas.data.json    # Data for dashboard canvas
```

## License

MIT — see [LICENSE](LICENSE).
