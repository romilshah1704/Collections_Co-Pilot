import {
  Stack, Row, Grid, Text, Divider, Spacer,
  Pill, Card, CardHeader, CardBody,
  Table, Stat, Select, PieChart, BarChart, LineChart, TextInput,
  useHostTheme, useCanvasState, mergeStyle,
} from "cursor/canvas";

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const TABS = [
  { id: "performance", label: "Performance"    },
  { id: "daily",       label: "Daily"          },
  { id: "analytics",   label: "Priority"       },
  { id: "recovery",    label: "Recovery"       },
  { id: "zonal",       label: "Zonal"          },
  { id: "agency",      label: "Agency Alloc."  },
  { id: "tc",          label: "TC Calling"     },
  { id: "channel",     label: "Channel"        },
  { id: "charges",     label: "Charges"        },
  { id: "lansearch",   label: "LAN Search"     },
  { id: "micromarket", label: "Micro Market"   },
];
const ALL_BUCKETS  = ["00.Current","01.1-30","02.31-60","03.61-90","04.91-120","05.121-150","06.151-180","07.181-365"];
const ALL_PRODUCTS = ["BL_New","BL_Old","CV","F_BL","LTP","ME_ML","PL","PL_Prime","POC_New","POC_Old","STPL_New","STPL_Old"];
const ALL_ZONES    = ["East","North-1","North-2","South","West"];
const MOB_OPTS  = [{value:"All",label:"All"},{value:"0-6",label:"0–6 Mo"},{value:"7-12",label:"7–12 Mo"},{value:"13-24",label:"13–24 Mo"}];
const EMI_OPTS  = [{value:"All",label:"All"},{value:"3",label:"3rd"},{value:"5",label:"5th"},{value:"7",label:"7th"},{value:"10",label:"10th"}];
const MODE_OPTS = [{value:"All",label:"All"},{value:"NACH",label:"NACH"},{value:"PDC",label:"PDC"},{value:"Manual",label:"Manual"}];

// ─── DATA ─────────────────────────────────────────────────────────────────────
const PERF_TEAMS = [
  { team:"Advance Pay",     count:907,    pos:71.46,   cumPaid:93.32, dayMove:1.62,  d1:0.00, d2:0.00, uniq:753,    cov:83.02, avgInt:3.24, tcAttempts:753,    tcCov:83.0,  tcInt:3.24, fieldAttempts:11,    fieldCov:33.88 },
  { team:"FA Adv. Alloc.",  count:31684,  pos:1151.64, cumPaid:77.44, dayMove:0.19,  d1:0.00, d2:0.00, uniq:30760,  cov:97.08, avgInt:4.69, tcAttempts:30273,  tcCov:95.5,  tcInt:4.27, fieldAttempts:10736, fieldCov:33.88 },
  { team:"FA L1",           count:184229, pos:3696.85, cumPaid:3.50,  dayMove:0.22,  d1:1.94, d2:0.60, uniq:47861,  cov:25.98, avgInt:1.89, tcAttempts:36149,  tcCov:19.6,  tcInt:1.34, fieldAttempts:22009, fieldCov:11.95 },
  { team:"HOLD",            count:343,    pos:31.11,   cumPaid:99.78, dayMove:14.00, d1:0.00, d2:0.00, uniq:298,    cov:86.88, avgInt:3.91, tcAttempts:298,    tcCov:86.9,  tcInt:3.91, fieldAttempts:24,    fieldCov:7.00  },
  { team:"SC",              count:475,    pos:34.47,   cumPaid:95.08, dayMove:15.85, d1:0.00, d2:0.00, uniq:412,    cov:86.74, avgInt:3.16, tcAttempts:412,    tcCov:86.7,  tcInt:3.16, fieldAttempts:0,     fieldCov:0.00  },
  { team:"TCWO",            count:160535, pos:751.90,  cumPaid:0.74,  dayMove:0.02,  d1:0.72, d2:0.00, uniq:10116,  cov:33.13, avgInt:2.07, tcAttempts:10092,  tcCov:33.1,  tcInt:2.06, fieldAttempts:26,    fieldCov:0.09  },
  { team:"VB/TC L1",        count:6581,   pos:578.85,  cumPaid:18.26, dayMove:2.11,  d1:0.00, d2:0.00, uniq:6578,   cov:100.0, avgInt:9.10, tcAttempts:6578,   tcCov:100.0, tcInt:5.07, fieldAttempts:170,   fieldCov:2.58  },
  { team:"VB/TC L2",        count:1955,   pos:153.89,  cumPaid:10.22, dayMove:0.00,  d1:0.00, d2:0.00, uniq:1954,   cov:99.95, avgInt:5.07, tcAttempts:1954,   tcCov:99.9,  tcInt:5.07, fieldAttempts:3,     fieldCov:0.15  },
];
const PRIORITY_SEGS = [
  { seg:"P1", count:24754,  pos:460.77,  monColl:0.28, rec:0.68, cumPaid:0.05, dayMove:0.01, d1:0.00, d2:0.01, uniq:3305,  cov:9.23,  avgInt:1.75, rpc:18.20 },
  { seg:"P2", count:40572,  pos:778.65,  monColl:0.36, rec:0.21, cumPaid:0.01, dayMove:0.01, d1:0.00, d2:0.00, uniq:5128,  cov:11.77, avgInt:2.19, rpc:12.60 },
  { seg:"P3", count:32350,  pos:1080.22, monColl:0.34, rec:0.20, cumPaid:0.00, dayMove:0.00, d1:0.00, d2:0.00, uniq:6309,  cov:12.43, avgInt:2.53, rpc:7.90  },
  { seg:"P4", count:11303,  pos:1373.07, monColl:0.36, rec:0.21, cumPaid:0.01, dayMove:0.01, d1:0.01, d2:0.00, uniq:1055,  cov:9.31,  avgInt:2.35, rpc:9.67  },
];
const COPOS = [
  { v:"V1", p1:1.50,   p2:null,   p3:null,   p4:null,   total:1.50   },
  { v:"V2", p1:139.93, p2:213.97, p3:304.10, p4:137.60, total:841.90 },
  { v:"V3", p1:179.43, p2:243.55, p3:211.29, p4:26.57,  total:660.85 },
  { v:"V4", p1:131.35, p2:235.21, p3:389.84, p4:46.57,  total:766.97 },
  { v:"V5", p1:44.05,  p2:89.91,  p3:163.00, p4:8.68,   total:296.05 },
];
const MONEY_COLL = [
  { v:"V1", p1:0.03, p2:null, p3:null, p4:null, total:0.03 },
  { v:"V2", p1:0.09, p2:0.01, p3:0.02, p4:0.00, total:0.11 },
  { v:"V3", p1:0.06, p2:0.02, p3:0.01, p4:0.01, total:0.08 },
  { v:"V4", p1:0.07, p2:0.02, p3:0.01, p4:0.00, total:0.09 },
];
const ROR_PCT = [
  { v:"V1", p1:1.75, p2:null, p3:null, p4:null, total:1.75 },
  { v:"V2", p1:0.05, p2:0.01, p3:0.01, p4:0.00, total:0.02 },
  { v:"V3", p1:0.05, p2:0.02, p3:0.02, p4:0.02, total:0.02 },
  { v:"V4", p1:0.17, p2:0.02, p3:0.00, p4:0.00, total:0.01 },
];
const RECOVERY_MONTHS = ["Apr-25","May-25","Jun-25","Jul-25","Aug-25","Sep-25","Oct-25","Nov-25","Dec-25","Feb-26","Mar-26","Apr-26"];
const RECOVERY_BANDS = [
  { band:"V1: 0–3 Mo",  data:[0.24,0.01,0.01,0.60,0.60,1.24,0.00,0.00,0.00,0.00,0.00,0.00] },
  { band:"V1: 3–6 Mo",  data:[0.85,0.91,0.87,1.09,0.98,0.77,0.92,1.03,1.03,1.25,0.71,0.83] },
  { band:"V2: 1–12 Mo", data:[0.73,0.92,0.72,0.72,0.70,0.51,0.78,0.63,0.42,0.55,0.41,0.46] },
  { band:"V2: 1–24 Mo", data:[0.62,1.05,1.08,0.58,0.62,0.76,0.61,0.81,0.53,0.63,0.52,0.28] },
  { band:"V4: 24+ Mo",  data:[0.25,0.16,0.16,0.08,0.18,0.12,0.16,0.28,0.47,0.34,0.32,0.26] },
  { band:"Total",       data:[0.82,0.85,0.94,0.86,0.80,0.71,0.61,0.66,0.65,0.60,0.73,0.48] },
];
const ZCM_DATA = [
  { name:"Roma Sandeep Kaul", count:30532, pos:751.89,  cumPaid:0.74,  dayMove:0.72, d1:0.00, fieldAttempts:26,   cov:69.23, rpc:0.00,  uniq:385,   avg:0.09, assigned:1.26,  covAssign:68.75 },
  { name:"Devendra Dhyani",   count:39346, pos:631.31,  cumPaid:1.24,  dayMove:0.02, d1:1.11, fieldAttempts:970,  cov:2.47,  rpc:46.90, uniq:12238, avg:0.36, assigned:31.10, covAssign:7.93  },
  { name:"Shailesh Pillai",   count:32401, pos:531.78,  cumPaid:0.65,  dayMove:0.01, d1:0.59, fieldAttempts:1050, cov:3.24,  rpc:34.76, uniq:8291,  avg:0.20, assigned:25.59, covAssign:12.66 },
  { name:"Pramod S",          count:24815, pos:362.04,  cumPaid:0.32,  dayMove:0.07, d1:0.67, fieldAttempts:1113, cov:4.49,  rpc:59.93, uniq:5030,  avg:0.22, assigned:20.27, covAssign:22.13 },
  { name:"Sougata Dey",       count:16309, pos:235.83,  cumPaid:2.11,  dayMove:0.03, d1:2.04, fieldAttempts:308,  cov:1.89,  rpc:62.34, uniq:6610,  avg:0.50, assigned:40.53, covAssign:4.66  },
  { name:"Pradeep Kumar",     count:4106,  pos:233.38,  cumPaid:6.24,  dayMove:0.62, d1:3.69, fieldAttempts:1189, cov:28.96, rpc:65.10, uniq:3181,  avg:1.28, assigned:77.47, covAssign:37.38 },
  { name:"Rajesh R M",        count:4444,  pos:210.46,  cumPaid:8.19,  dayMove:1.40, d1:5.35, fieldAttempts:1277, cov:28.74, rpc:86.06, uniq:3648,  avg:1.01, assigned:82.09, covAssign:35.01 },
  { name:"Tirath Jaglan",     count:11452, pos:115.58,  cumPaid:1.72,  dayMove:0.25, d1:0.72, fieldAttempts:3434, cov:29.99, rpc:61.30, uniq:7995,  avg:1.00, assigned:69.81, covAssign:42.95 },
  { name:"No_info",           count:11562, pos:1058.23, cumPaid:40.61, dayMove:6.18, d1:6.18, fieldAttempts:181,  cov:1.57,  rpc:77.35, uniq:475,   avg:0.09, assigned:4.11,  covAssign:38.11 },
];
const AGENCY_DATA = [
  { name:"A ONE ENTERPRISES",         cmCnt:2,  faCnt:9,  count:943,  pos:21.54, cumPaid:0.06, dayMove:0.13, d1:0.05, avgInt:1.38, fieldAtt:29,  cov:3.08,  rpc:20.69, uniq:307, avg:0.35 },
  { name:"A 5 ASSOCIATES",            cmCnt:3,  faCnt:2,  count:174,  pos:6.22,  cumPaid:0.30, dayMove:0.00, d1:0.30, avgInt:0.99, fieldAtt:111, cov:63.94, rpc:61.95, uniq:55,  avg:0.35 },
  { name:"AADYA ASSOCIATES",          cmCnt:11, faCnt:11, count:276,  pos:2.42,  cumPaid:0.13, dayMove:0.05, d1:0.00, avgInt:0.32, fieldAtt:62,  cov:22.46, rpc:61.29, uniq:210, avg:1.04 },
  { name:"AAI EKVEERA MGMT",          cmCnt:1,  faCnt:6,  count:1759, pos:27.58, cumPaid:0.10, dayMove:0.00, d1:0.10, avgInt:1.06, fieldAtt:99,  cov:5.63,  rpc:3.03,  uniq:327, avg:0.20 },
  { name:"AARAV ASSOCIATES",          cmCnt:2,  faCnt:1,  count:93,   pos:2.24,  cumPaid:0.04, dayMove:0.00, d1:0.04, avgInt:0.42, fieldAtt:5,   cov:5.38,  rpc:100.0, uniq:39,  avg:0.46 },
  { name:"AGGORD MGMT SOLUTIONS",     cmCnt:1,  faCnt:8,  count:221,  pos:13.44, cumPaid:0.48, dayMove:0.67, d1:6.26, avgInt:0.26, fieldAtt:34,  cov:15.38, rpc:26.47, uniq:172, avg:1.08 },
  { name:"ACCURATE INVESTIGATIONS",   cmCnt:5,  faCnt:7,  count:1225, pos:25.14, cumPaid:0.20, dayMove:0.00, d1:0.00, avgInt:0.64, fieldAtt:7,   cov:0.57,  rpc:71.43, uniq:334, avg:0.28 },
  { name:"ADYA ENTERPRISES",          cmCnt:5,  faCnt:5,  count:614,  pos:7.87,  cumPaid:0.43, dayMove:0.06, d1:0.05, avgInt:0.15, fieldAtt:18,  cov:2.93,  rpc:66.67, uniq:353, avg:0.76 },
  { name:"AERIAL TELECOM SOLUTIONS",  cmCnt:5,  faCnt:10, count:696,  pos:8.33,  cumPaid:0.22, dayMove:0.09, d1:0.10, avgInt:1.03, fieldAtt:185, cov:26.58, rpc:49.19, uniq:418, avg:0.77 },
  { name:"AIM CORPORATE MGMT",        cmCnt:5,  faCnt:5,  count:191,  pos:17.06, cumPaid:4.12, dayMove:0.70, d1:3.23, avgInt:0.61, fieldAtt:65,  cov:34.03, rpc:78.46, uniq:178, avg:1.62 },
];
const TC_DATA = [
  { agency:"ARRGE",                   count:36,   pos:2.82,   cumPaid:0.00, dayMove:0.00, d2Move:0.39, d2Att:0,    cov:100.00, rpc:2.6  },
  { agency:"ARRISE BPO SOLUTIONS",    count:1128, pos:25.00,  cumPaid:0.39, dayMove:0.00, d2Move:0.39, d2Att:15,   cov:1.32,   rpc:5.3  },
  { agency:"EVOLVE",                  count:18,   pos:0.85,   cumPaid:0.00, dayMove:0.00, d2Move:0.00, d2Att:18,   cov:100.00, rpc:5.6  },
  { agency:"EVOLVE SOLUTIONS KOLKATA",count:5513, pos:158.95, cumPaid:1.08, dayMove:0.00, d2Move:1.07, d2Att:2041, cov:37.00,  rpc:1.3  },
  { agency:"I CARE ENTERPRISES",      count:596,  pos:13.69,  cumPaid:2.13, dayMove:0.05, d2Move:2.26, d2Att:8,    cov:1.30,   rpc:null },
  { agency:"MAJESTIC ENTERPRISE",     count:1468, pos:39.15,  cumPaid:0.31, dayMove:0.00, d2Move:0.31, d2Att:0,    cov:null,   rpc:null },
  { agency:"MSR VENTURES PVT LTD",    count:2511, pos:44.33,  cumPaid:0.37, dayMove:0.00, d2Move:0.37, d2Att:0,    cov:null,   rpc:null },
  { agency:"ONS SOLUTIONS",           count:2370, pos:52.77,  cumPaid:1.21, dayMove:0.01, d2Move:1.20, d2Att:161,  cov:6.80,   rpc:null },
  { agency:"RIGHT DEBT MGMT",         count:2190, pos:42.18,  cumPaid:0.19, dayMove:0.00, d2Move:0.19, d2Att:2189, cov:100.00, rpc:2.5  },
  { agency:"SHREE SAMARTHA ENT.",     count:1919, pos:51.68,  cumPaid:0.06, dayMove:0.00, d2Move:0.06, d2Att:15,   cov:0.80,   rpc:3.2  },
  { agency:"SPOCTO SOLUTIONS",        count:4626, pos:141.00, cumPaid:0.41, dayMove:0.06, d2Move:0.30, d2Att:4620, cov:99.90,  rpc:3.2  },
  { agency:"VKM",                     count:1403, pos:49.62,  cumPaid:3.30, dayMove:0.01, d2Move:0.00, d2Att:1427, cov:99.60,  rpc:4.6  },
  { agency:"WAVES CAPITAL PVT LTD",   count:1852, pos:43.47,  cumPaid:1.51, dayMove:0.00, d2Move:1.51, d2Att:0,    cov:null,   rpc:null },
  { agency:"DOOZERO TECHNOLOGIES",    count:4206, pos:101.56, cumPaid:0.39, dayMove:0.36, d2Move:0.36, d2Att:1606, cov:38.20,  rpc:0.1  },
];
const CHANNEL_MONTHS = ["202606","202605","202604","202603","202602","202601","202512"];
const CHANNEL_PIVOT = [
  [100,100,26.71,33.52,27.17,36.11,47.07,53.08,57.49,56.38,62.67,66.03,68.30,70.29,71.88,72.93],
  [100,100,22.12,33.23,23.33,37.40,47.07,53.08,57.49,56.38,62.67,66.03,68.30,70.29,71.88,72.93],
  [100,100,23.48,32.36,25.59,39.82,47.29,54.10,59.58,60.54,63.33,64.08,66.49,67.99,70.30,71.04],
  [100,100,23.60,28.92,28.92,41.24,47.74,50.83,59.19,60.24,66.03,68.82,71.33,73.07,73.26,75.59],
  [100,100,27.56,35.16,34.37,43.39,49.38,51.60,61.07,62.05,67.00,69.67,69.83,72.95,73.60,74.46],
  [100,100,28.49,32.94,34.37,41.80,49.34,56.57,61.27,62.57,63.95,67.56,70.71,72.45,73.39,75.11],
  [100,100,28.42,32.18,31.41,33.56,37.33,50.26,57.24,58.39,62.09,64.93,66.66,67.09,69.82,72.18],
];
const CHARGES_DATA = [
  { agency:"VGM-VH",           bd:8359,  bc:0.37, bpct:23.42, l1d:8202,  l1c:0.01, l1pct:8.00,  td:7.17, tc:0.30 },
  { agency:"VGM-AHM",          bd:6033,  bc:0.30, bpct:29.61, l1d:5777,  l1c:0.02, l1pct:48.00, td:1.15, tc:0.30 },
  { agency:"SPOCTO-NOIDA",     bd:7529,  bc:0.33, bpct:19.52, l1d:7251,  l1c:0.01, l1pct:45.00, td:1.88, tc:0.30 },
  { agency:"CMS",              bd:8302,  bc:0.36, bpct:23.36, l1d:7928,  l1c:0.01, l1pct:12.50, td:1.71, tc:0.30 },
  { agency:"IN-HOUSE-UP",      bd:1220,  bc:0.05, bpct:21.82, l1d:1235,  l1c:0.00, l1pct:null,  td:0.27, tc:0.00 },
  { agency:"IN-HOUSE-KERALA",  bd:4903,  bc:0.21, bpct:13.81, l1d:4839,  l1c:0.01, l1pct:8.57,  td:1.71, tc:0.20 },
  { agency:"IMS-PUNE",         bd:9253,  bc:0.41, bpct:18.47, l1d:8953,  l1c:0.02, l1pct:9.44,  td:2.47, tc:0.40 },
  { agency:"IMS-DELHI",        bd:7603,  bc:0.35, bpct:20.22, l1d:7296,  l1c:0.01, l1pct:11.14, td:1.93, tc:0.30 },
  { agency:"ESX-LV",           bd:5746,  bc:0.25, bpct:19.13, l1d:5496,  l1c:0.01, l1pct:14.29, td:1.42, tc:0.20 },
  { agency:"D-MAN",            bd:7208,  bc:0.31, bpct:21.99, l1d:7041,  l1c:0.01, l1pct:20.00, td:1.86, tc:0.30 },
  { agency:"GIBLOCRIKS-HYD",   bd:7465,  bc:0.36, bpct:22.86, l1d:7511,  l1c:0.02, l1pct:13.33, td:1.79, tc:0.30 },
  { agency:"CREDGENICS-BLR",   bd:7232,  bc:0.36, bpct:23.88, l1d:7026,  l1c:0.02, l1pct:12.50, td:1.66, tc:0.30 },
  { agency:"AMSOFT",           bd:7281,  bc:0.39, bpct:23.68, l1d:7692,  l1c:0.01, l1pct:18.00, td:1.78, tc:0.40 },
  { agency:"ARMEKA",           bd:9175,  bc:0.39, bpct:17.94, l1d:9265,  l1c:0.02, l1pct:11.43, td:2.44, tc:0.40 },
];
const LAN_DATA = [
  { proposal:"BLU0026NGS000019000392",  party:"ZYTEK PHARMACEUTICALS",          flow:"1.Norm", status:"paid",   emi:3,  mob:582, odPos:0,        bucket:"00.Current", flo:"LN" },
  { proposal:"USE01770010000175633538", party:"ZOHARA KHATOON",                 flow:"1.Norm", status:"paid",   emi:3,  mob:28,  odPos:174585,   bucket:"00.Current", flo:"LN" },
  { proposal:"PLP0113NGS000196229",     party:"ZOETROPE ANIMATION STUDIOS LLP", flow:"4.Flow", status:"unpaid", emi:11, mob:17,  odPos:1186988,  bucket:"00.Current", flo:"LB" },
  { proposal:"USE00150010000190556541", party:"ZIYAUR RAHAMAN",                 flow:"4.Flow", status:"unpaid", emi:3,  mob:17,  odPos:295582,   bucket:"00.Current", flo:"LN" },
  { proposal:"BLU0177NGS000018572499",  party:"ZIYA MEDICAL AND SURGICAL",      flow:"4.Flow", status:"unpaid", emi:3,  mob:26,  odPos:195804,   bucket:"00.Current", flo:"LB" },
  { proposal:"USE02450010000081480000", party:"ZIYA KHAN",                      flow:"4.Flow", status:"unpaid", emi:3,  mob:39,  odPos:343642,   bucket:"00.Current", flo:"LB" },
  { proposal:"BLU0031BL_000018483432",  party:"ZION DIGITAL TECHNOLOGIES",      flow:"4.Flow", status:"unpaid", emi:3,  mob:27,  odPos:1306809,  bucket:"00.Current", flo:"LB" },
  { proposal:"USE01540010000060041527", party:"ZHUHAIR MAHAMOOD ABDURAHIMAN",   flow:"4.Flow", status:"unpaid", emi:3,  mob:43,  odPos:34447,    bucket:"00.Current", flo:"LB" },
  { proposal:"BLU0026BL_000018688451",  party:"ZETTAMINE LABS PVT LTD",        flow:"4.Flow", status:"unpaid", emi:3,  mob:25,  odPos:1008912,  bucket:"00.Current", flo:"LN" },
  { proposal:"BLU0113NGS000196116340",  party:"ZERA AUTOMATION",               flow:"4.Flow", status:"unpaid", emi:3,  mob:5,   odPos:940680,   bucket:"00.Current", flo:"LB" },
  { proposal:"BLUDLDEBL_000014450878",  party:"ZENITH MACHINERY",              flow:"4.Flow", status:"unpaid", emi:3,  mob:32,  odPos:430368,   bucket:"00.Current", flo:"LB" },
  { proposal:"LAP0027100000019850948",  party:"ZENITH INDUSTRIAL RUBBER PRODS", flow:"1.Norm", status:"paid",   emi:5,  mob:1,   odPos:17339517, bucket:"00.Current", flo:"1E" },
  { proposal:"BLU0113BL_0000196111340", party:"ZEITGEIST RETAIL PVT LTD",      flow:"4.Flow", status:"unpaid", emi:3,  mob:27,  odPos:4558089,  bucket:"00.Current", flo:"LB" },
];
const MICRO_DATA = [
  { city:"Adilabad",  lans:17,  pos:0.34,  res:0.00,  dayMove:0.00, d1:0.00,  d2:0.00,  fInt:1.00, cov:64.71, lag:0.010, acr:45  },
  { city:"Agra",      lans:96,  pos:8.13,  res:3.13,  dayMove:0.00, d1:0.29,  d2:0.48,  fInt:0.43, cov:36.46, lag:-0.020,acr:55  },
  { city:"Ahmedabad", lans:330, pos:4.28,  res:9.71,  dayMove:0.47, d1:-0.13, d2:0.11,  fInt:0.20, cov:18.18, lag:0.045, acr:72  },
  { city:"Ajmer",     lans:65,  pos:0.54,  res:1.99,  dayMove:0.00, d1:0.00,  d2:1.79,  fInt:0.54, cov:36.92, lag:-0.010,acr:38  },
  { city:"Akola",     lans:54,  pos:0.80,  res:14.12, dayMove:0.00, d1:0.00,  d2:0.00,  fInt:0.44, cov:33.33, lag:0.030, acr:60  },
  { city:"Aligarh",   lans:21,  pos:0.27,  res:0.00,  dayMove:0.00, d1:0.00,  d2:0.00,  fInt:0.38, cov:38.10, lag:-0.030,acr:42  },
  { city:"Allahabad", lans:54,  pos:0.51,  res:2.16,  dayMove:1.31, d1:0.00,  d2:0.70,  fInt:0.46, cov:35.19, lag:0.015, acr:48  },
  { city:"Alwar",     lans:62,  pos:0.42,  res:0.08,  dayMove:0.00, d1:-1.16, d2:0.00,  fInt:0.34, cov:33.87, lag:-0.005,acr:51  },
  { city:"Ambala",    lans:62,  pos:0.61,  res:2.11,  dayMove:0.00, d1:2.11,  d2:0.00,  fInt:0.26, cov:22.58, lag:0.020, acr:35  },
  { city:"Amravati",  lans:45,  pos:0.52,  res:4.55,  dayMove:0.00, d1:0.00,  d2:2.27,  fInt:0.58, cov:40.00, lag:0.008, acr:53  },
  { city:"Amritsar",  lans:88,  pos:1.21,  res:1.14,  dayMove:0.00, d1:1.14,  d2:0.00,  fInt:0.32, cov:22.73, lag:-0.015,acr:29  },
  { city:"Mumbai",    lans:445, pos:22.40, res:8.52,  dayMove:0.15, d1:3.20,  d2:1.10,  fInt:0.82, cov:45.23, lag:0.060, acr:118 },
  { city:"Delhi",     lans:520, pos:31.80, res:6.73,  dayMove:0.22, d1:2.48,  d2:0.80,  fInt:0.75, cov:52.31, lag:0.035, acr:95  },
];
const DAILY_TEAM = [
  { team:"Advance Pay",    count:904,  pos:71.27,   cumPaid:95.42, t30:2.12,  t61:0.66,  t91:1.65,  dayMove:2.13, d1:0.00 },
  { team:"FA Adv. Alloc.", count:1148, pos:285.39,  cumPaid:72.84, t30:2.27,  t61:1.19,  t91:0.11,  dayMove:0.01, d1:0.00 },
  { team:"HOLD",           count:343,  pos:31.11,   cumPaid:93.70, t30:3.36,  t61:0.15,  t91:14.60, dayMove:0.00, d1:0.00 },
  { team:"SC",             count:475,  pos:32.47,   cumPaid:95.08, t30:3.60,  t61:0.67,  t91:15.80, dayMove:0.00, d1:0.01 },
  { team:"VB/TC L1",       count:6547, pos:579.01,  cumPaid:98.11, t30:2.11,  t61:9.85,  t91:0.00,  dayMove:0.10, d1:0.00 },
  { team:"VB/TC L2",       count:1968, pos:114.19,  cumPaid:99.32, t30:81.58, t61:12.51, t91:0.01,  dayMove:0.04, d1:0.00 },
];
const DAILY_PROD = [
  { product:"BL_New",   count:807,  pos:153.56, cumPaid:31.22, dayMove:9.28,  tcCov:98.1, avgInt:7.25 },
  { product:"BL_Old",   count:4135, pos:416.15, cumPaid:19.33, dayMove:3.45,  tcCov:98.1, avgInt:8.58 },
  { product:"EL",       count:7,    pos:2.07,   cumPaid:89.50, dayMove:61.13, tcCov:98.1, avgInt:8.14 },
  { product:"F_BL",     count:10,   pos:1.89,   cumPaid:31.58, dayMove:9.64,  tcCov:100.0,avgInt:6.90 },
  { product:"ME_ML",    count:72,   pos:54.76,  cumPaid:22.36, dayMove:7.91,  tcCov:98.1, avgInt:6.82 },
  { product:"PL",       count:225,  pos:13.47,  cumPaid:28.82, dayMove:7.39,  tcCov:97.7, avgInt:6.31 },
  { product:"PL_Prime", count:815,  pos:128.18, cumPaid:36.11, dayMove:10.32, tcCov:94.0, avgInt:5.49 },
  { product:"POC_New",  count:3216, pos:216.75, cumPaid:23.05, dayMove:11.23, tcCov:98.4, avgInt:6.23 },
  { product:"POC_Old",  count:6263, pos:130.00, cumPaid:18.80, dayMove:7.69,  tcCov:97.8, avgInt:6.19 },
];

// ─── CELL HELPERS ─────────────────────────────────────────────────────────────
// ui-ux-pro-max: number-tabular, chart→color-not-only, color-accessible-pairs
function trend(v: number | null | undefined) {
  if (v === null || v === undefined) return <Text size="small" tone="tertiary">—</Text>;
  if (v > 1)   return <Pill size="sm" tone="success">+{v.toFixed(2)}%</Pill>;
  if (v < -0.5) return <Pill size="sm" tone="danger">{v.toFixed(2)}%</Pill>;
  if (v > 0.1) return <Text size="small" tone="secondary">+{v.toFixed(2)}%</Text>;
  return <Text size="small" tone="tertiary">{v.toFixed(2)}%</Text>;
}
function covCell(v: number | null | undefined) {
  if (v === null || v === undefined) return <Text tone="tertiary" size="small">—</Text>;
  if (v >= 75) return <Pill size="sm" tone="success">{v.toFixed(1)}%</Pill>;
  if (v < 20)  return <Pill size="sm" tone="danger">{v.toFixed(1)}%</Pill>;
  return <Text size="small" tone="secondary">{v.toFixed(1)}%</Text>;
}
function paidCell(v: number | null | undefined) {
  if (v === null || v === undefined) return <Text size="small" tone="tertiary">—</Text>;
  if (v >= 50) return <Text size="small" weight="semibold">{v.toFixed(2)}%</Text>;
  if (v >= 15) return <Text size="small" tone="secondary">{v.toFixed(2)}%</Text>;
  return <Pill size="sm" tone="warning">{v.toFixed(2)}%</Pill>;
}
// Format helpers
function fi(n: number, r: number) { return Math.round(n*r).toLocaleString("en-IN"); }
function ff(n: number|null|undefined, r=1, d=2): string {
  if (n===null||n===undefined) return "—";
  return (n*r).toFixed(d);
}
function fp(v: number|null|undefined): string {
  if (v===null||v===undefined) return "—";
  return v.toFixed(2)+"%";
}
function toggleItem(arr: string[], item: string) {
  return arr.includes(item) ? arr.filter(x=>x!==item) : [...arr,item];
}

// ─── DESIGN SYSTEM COMPONENTS ─────────────────────────────────────────────────

// Metric card — ui-ux-pro-max: visual-hierarchy, color-semantic, number-tabular, whitespace-balance
function MetricCard({ label, value, sub, tone, delta, deltaLabel }: {
  label: string; value: string; sub?: string;
  tone: "info"|"success"|"warning"|"danger";
  delta?: number; deltaLabel?: string;
}) {
  const theme = useHostTheme();
  return (
    <div style={{
      background: theme.bg.elevated,
      borderRadius: 12,
      padding: "18px 20px 16px",
      border: `1px solid ${theme.stroke.tertiary}`,
      display: "flex", flexDirection: "column", gap: 8,
      minWidth: 0,
    }}>
      <Pill size="sm" tone={tone} active>{label}</Pill>
      <div style={{
        fontSize: 28, fontWeight: 700, letterSpacing: "-0.02em",
        lineHeight: 1, color: theme.text.primary, marginTop: 2,
        fontVariantNumeric: "tabular-nums",
      }}>
        {value}
      </div>
      {sub && <Text size="small" tone="tertiary">{sub}</Text>}
      {delta !== undefined && (
        <Row gap={4} align="center">
          <Text size="small" tone={delta >= 0 ? "secondary" : "secondary"} style={{ fontVariantNumeric: "tabular-nums" }}>
            {delta >= 0 ? "▲" : "▼"} {Math.abs(delta).toFixed(2)}%
          </Text>
          {deltaLabel && <Text size="small" tone="tertiary">{deltaLabel}</Text>}
        </Row>
      )}
    </div>
  );
}

// Section heading — clean caps label with count badge
// ui-ux-pro-max: visual-hierarchy, whitespace-balance
function SectionHead({ title, count }: { title: string; count?: string }) {
  const theme = useHostTheme();
  return (
    <Row gap={8} align="center" style={{ marginBottom: 8, marginTop: 4 }}>
      <Text weight="semibold" tone="secondary" style={{
        fontSize: 11, textTransform: "uppercase", letterSpacing: "0.09em",
      }}>
        {title}
      </Text>
      {count && (
        <div style={{
          background: theme.fill.secondary, borderRadius: 10,
          padding: "1px 7px", fontSize: 11, color: theme.text.tertiary,
        }}>
          {count}
        </div>
      )}
      <div style={{ flex: 1, height: 1, background: theme.stroke.tertiary, marginLeft: 4 }} />
    </Row>
  );
}

// Sidebar filter label — tiny uppercase
function FilterLabel({ children }: { children: string }) {
  return (
    <Text size="small" tone="tertiary" style={{
      textTransform: "uppercase", letterSpacing: "0.08em", fontSize: 10,
      fontWeight: 600, marginBottom: 4, display: "block",
    }}>
      {children}
    </Text>
  );
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function CollectionsDashboard() {
  const theme = useHostTheme();

  // Global state
  const [activeTab, setActiveTab] = useCanvasState("tab", "performance");
  const [buckets, setBuckets]     = useCanvasState<string[]>("buckets", ["00.Current"]);
  const [products, setProducts]   = useCanvasState<string[]>("products", ALL_PRODUCTS);
  const [zones, setZones]         = useCanvasState<string[]>("zones", ALL_ZONES);
  const [status, setStatus]       = useCanvasState<string>("status", "all");
  const [mob, setMob]             = useCanvasState("mob", "All");
  const [emi, setEmi]             = useCanvasState("emi", "All");
  const [mode, setMode]           = useCanvasState("mode", "All");
  const [lanSearch, setLanSearch] = useCanvasState("lanSearch", "");
  const [microView, setMicroView] = useCanvasState("microView", "City");
  const [chanMeasure, setChanMeasure] = useCanvasState("chanMeasure", "Pos_Resolved%");

  // Filter ratios for live scaling
  const bR = Math.max(0.05, buckets.length/ALL_BUCKETS.length);
  const pR = Math.max(0.05, products.length/ALL_PRODUCTS.length);
  const zR = Math.max(0.05, zones.length/ALL_ZONES.length);
  const sR = status==="paid"?0.38:status==="unpaid"?0.62:1.0;
  const r  = bR*pR*zR*sR;

  const resetAll = () => {
    setBuckets(["00.Current"]); setProducts(ALL_PRODUCTS); setZones(ALL_ZONES);
    setStatus("all"); setMob("All"); setEmi("All"); setMode("All");
  };
  const activeFilterCount = (buckets.length<ALL_BUCKETS.length?1:0)+(products.length<ALL_PRODUCTS.length?1:0)+(zones.length<ALL_ZONES.length?1:0)+(status!=="all"?1:0);

  // ── SIDEBAR ────────────────────────────────────────────────────────────────
  // ui-ux-pro-max: drawer-usage, adaptive-navigation, whitespace-balance
  function Sidebar() {
    return (
      <div style={{
        width: 244, minWidth: 244, flexShrink: 0,
        background: theme.bg.chrome,
        borderRight: `1px solid ${theme.stroke.tertiary}`,
        display: "flex", flexDirection: "column",
        overflowY: "auto", maxHeight: "calc(100vh - 92px)",
      }}>
        {/* Filter header */}
        <div style={{ padding: "14px 16px 0" }}>
          <Row gap={8} align="center">
            <Text weight="semibold" tone="secondary" style={{ fontSize: 12, letterSpacing: "0.02em" }}>Filters</Text>
            {activeFilterCount > 0 && <Pill size="sm" tone="info" active>{activeFilterCount}</Pill>}
            <Spacer />
            {activeFilterCount > 0 && (
              <button onClick={resetAll} style={{
                background: "none", border: "none", cursor: "pointer",
                color: theme.text.tertiary, fontSize: 11, padding: "2px 6px",
                borderRadius: 4, letterSpacing: "0.02em",
              }}>
                Reset all
              </button>
            )}
          </Row>
        </div>

        {/* Sections */}
        <div style={{ padding: "12px 16px", display: "flex", flexDirection: "column", gap: 16 }}>

          {/* Open Bucket */}
          <div>
            <FilterLabel>Open Bucket</FilterLabel>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
              {ALL_BUCKETS.map(b => (
                <Pill key={b} size="sm" active={buckets.includes(b)} onClick={() => setBuckets(toggleItem(buckets, b))}>
                  {b}
                </Pill>
              ))}
            </div>
          </div>

          <div style={{ height: 1, background: theme.stroke.tertiary }} />

          {/* Product */}
          <div>
            <FilterLabel>Product</FilterLabel>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
              {ALL_PRODUCTS.map(p => (
                <Pill key={p} size="sm" active={products.includes(p)} onClick={() => setProducts(toggleItem(products, p))}>
                  {p}
                </Pill>
              ))}
            </div>
          </div>

          <div style={{ height: 1, background: theme.stroke.tertiary }} />

          {/* Zone */}
          <div>
            <FilterLabel>Zone</FilterLabel>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
              {ALL_ZONES.map(z => (
                <Pill key={z} size="sm" active={zones.includes(z)} onClick={() => setZones(toggleItem(zones, z))}>
                  {z}
                </Pill>
              ))}
            </div>
          </div>

          <div style={{ height: 1, background: theme.stroke.tertiary }} />

          {/* Status */}
          <div>
            <FilterLabel>Status</FilterLabel>
            <Row gap={4}>
              <Pill size="sm" tone="success" active={status!=="unpaid"} onClick={() => setStatus(status==="paid"?"all":"paid")}>Paid</Pill>
              <Pill size="sm" tone="danger"  active={status!=="paid"}   onClick={() => setStatus(status==="unpaid"?"all":"unpaid")}>Unpaid</Pill>
            </Row>
          </div>

          <div style={{ height: 1, background: theme.stroke.tertiary }} />

          {/* Dimensions */}
          <div>
            <FilterLabel>Dimensions</FilterLabel>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div>
                <Text size="small" tone="tertiary" style={{ marginBottom: 3, display: "block" }}>MOB</Text>
                <Select value={mob} onChange={setMob} options={MOB_OPTS} />
              </div>
              <div>
                <Text size="small" tone="tertiary" style={{ marginBottom: 3, display: "block" }}>EMI Day</Text>
                <Select value={emi} onChange={setEmi} options={EMI_OPTS} />
              </div>
              <div>
                <Text size="small" tone="tertiary" style={{ marginBottom: 3, display: "block" }}>Mode</Text>
                <Select value={mode} onChange={setMode} options={MODE_OPTS} />
              </div>
            </div>
          </div>

          <div style={{ height: 1, background: theme.stroke.tertiary }} />

          {/* Portfolio snapshot — quick-read summary */}
          <div>
            <FilterLabel>Portfolio Snapshot</FilterLabel>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {[
                { label: "Total Accounts", value: fi(256707,r) },
                { label: "POS",            value: `₹${ff(6470.18,r)}Cr` },
                { label: "Coverage",       value: fp(38.46*zR) },
                { label: "Cum Paid",       value: fp(19.77*r*5) },
                { label: "Day Move",       value: `+${fp(1.42*r*7)}` },
              ].map(row => (
                <Row key={row.label} align="center">
                  <Text size="small" tone="tertiary">{row.label}</Text>
                  <Spacer />
                  <Text size="small" weight="semibold" tone="secondary" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {row.value}
                  </Text>
                </Row>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── SHARED: METRICS ROW ────────────────────────────────────────────────────
  // ui-ux-pro-max: visual-hierarchy, color-semantic, data-density
  function Metrics({ items }: { items: Array<{ label: string; value: string; sub?: string; tone: "info"|"success"|"warning"|"danger"; delta?: number; }> }) {
    return (
      <Grid columns={items.length} gap={10} style={{ marginBottom: 20 }}>
        {items.map((m,i) => <MetricCard key={i} {...m} />)}
      </Grid>
    );
  }

  // ── TAB: PERFORMANCE ──────────────────────────────────────────────────────
  function PerformanceTab() {
    return (
      <div>
        <Metrics items={[
          { label:"Total Accounts", value:fi(256707,r),          sub:"All teams",          tone:"info"    },
          { label:"POS",            value:`₹${ff(6470.18,r)}Cr`, sub:"Principal outstanding",tone:"info"  },
          { label:"Cum Paid%",      value:fp(19.77*r*5),         sub:"Cumulative collected",tone:(19.77*r*5)>15?"success":"warning", delta:1.42*r*7 },
          { label:"Coverage%",     value:fp(38.46*zR),           sub:"Unique contacts / total",tone:(38.46*zR)>30?"success":"warning" },
          { label:"Avg Intensity",  value:"3.34",                 sub:"Contacts per account",tone:"info"   },
        ]} />

        <SectionHead title="Team Performance" count={`${PERF_TEAMS.length} teams`} />
        <Table striped stickyHeader style={{ fontSize: 12, marginBottom: 20 }}
          headers={["Team","Count","POS (₹Cr)","Cum Paid%","Day Move","Day-1","Unique Att.","Coverage%","Avg Int","TC Att.","TC Cov%","Field Att.","Field Cov%"]}
          columnAlign={["left","right","right","center","center","center","right","center","right","right","center","right","center"]}
          rows={[
            ...PERF_TEAMS.map(t => [
              <Text size="small" weight="semibold">{t.team}</Text>,
              fi(t.count,r), ff(t.pos,r),
              paidCell(t.cumPaid), trend(t.dayMove), trend(t.d1),
              fi(t.uniq,r), covCell(t.cov), ff(t.avgInt),
              fi(t.tcAttempts,r), covCell(t.tcCov),
              fi(t.fieldAttempts,r), covCell(t.fieldCov),
            ]),
            [<Text weight="bold" size="small">Total</Text>,
              fi(PERF_TEAMS.reduce((a,t)=>a+t.count,0),r),
              ff(PERF_TEAMS.reduce((a,t)=>a+t.pos,0),r),
              paidCell(19.77*r*5), trend(1.42*r*7), trend(1.19*r*8),
              fi(98732,r), covCell(38.46*zR), "3.34",
              fi(86509,r), covCell(33.7*zR),
              fi(32944,r), covCell(12.83*zR)],
          ]}
          rowTone={[...PERF_TEAMS.map(()=>undefined),"neutral" as const]}
        />

        <SectionHead title="Disposition Analysis" />
        <Grid columns={4} gap={12}>
          {[
            { title:"Best Disposition (TC+Field)", data:[{label:"Call Drop",value:60.64,tone:"danger" as const},{label:"Call Back",value:9.33},{label:"PTP",value:5.84,tone:"success" as const},{label:"Address Issues",value:4.81},{label:"Door Locked",value:3.12},{label:"BTPTP",value:1.11},{label:"Others",value:15.15}] },
            { title:"Latest Disposition (TC+Field)", data:[{label:"Call Drop",value:60.64,tone:"danger" as const},{label:"Call Back",value:9.33},{label:"PTP",value:5.84,tone:"success" as const},{label:"Others",value:24.18}] },
            { title:"Best Disposition – TC", data:[{label:"Call Drop",value:91.80,tone:"danger" as const},{label:"PTP",value:2.31,tone:"success" as const},{label:"Call Back",value:1.32},{label:"Others",value:4.57}] },
            { title:"Best Disposition – Field", data:[{label:"Call Back",value:24.64},{label:"Address Issues",value:14.77},{label:"Issues",value:12.68},{label:"PTP",value:11.70,tone:"success" as const},{label:"Door Locked",value:9.50},{label:"Others",value:26.71}] },
          ].map(({ title, data }) => (
            <Card key={title}>
              <CardHeader>{title}</CardHeader>
              <CardBody><PieChart donut size={130} data={data} /></CardBody>
            </Card>
          ))}
        </Grid>
      </div>
    );
  }

  // ── TAB: DAILY ────────────────────────────────────────────────────────────
  function DailyTab() {
    return (
      <div>
        <Metrics items={[
          { label:"Accounts (Current)", value:fi(13585,r),           sub:"00.Current bucket",   tone:"info"    },
          { label:"POS",                value:`₹${ff(1141.05,r)}Cr`, sub:"Principal outstanding",tone:"info"  },
          { label:"Cum Paid%",          value:fp(23.78*bR),          sub:"Cumulative collected", tone:"success", delta:7.91*r },
          { label:"TC Coverage%",       value:fp(97.8*zR),           sub:"TC contact coverage",  tone:(97.8*zR)>50?"success":"warning" },
          { label:"Avg TC Intensity",   value:"7.84",                 sub:"Calls per account",    tone:"info"   },
        ]} />

        <Grid columns={2} gap={16} style={{ marginBottom: 20 }}>
          <div>
            <SectionHead title="By Team" />
            <Table striped style={{ fontSize: 12 }}
              headers={["Team","Count","POS","Cum Paid%","30–61%","61–90%","Day Move","Day-1"]}
              columnAlign={["left","right","right","center","right","right","center","center"]}
              rows={[
                ...DAILY_TEAM.map(t=>[t.team,fi(t.count,r),ff(t.pos,r),paidCell(t.cumPaid),fp(t.t30),fp(t.t61),trend(t.dayMove),trend(t.d1)]),
                [<Text weight="bold" size="small">Total</Text>,fi(DAILY_TEAM.reduce((a,t)=>a+t.count,0),r),ff(DAILY_TEAM.reduce((a,t)=>a+t.pos,0),r),paidCell(94.23*r),fp(70.45),"—",trend(2.71*r),trend(7.91*r)],
              ]}
              rowTone={[...DAILY_TEAM.map(()=>undefined),"neutral" as const]}
            />
          </div>
          <div>
            <SectionHead title="By Product" />
            <Table striped style={{ fontSize: 12 }}
              headers={["Product","Count","POS","Cum Paid%","Day Move","TC Cov%","Avg Int"]}
              columnAlign={["left","right","right","center","center","center","right"]}
              rows={[
                ...DAILY_PROD.map(p=>[p.product,fi(p.count,r),ff(p.pos,r),paidCell(p.cumPaid),trend(p.dayMove),covCell(p.tcCov),ff(p.avgInt)]),
                [<Text weight="bold" size="small">Total</Text>,fi(DAILY_PROD.reduce((a,p)=>a+p.count,0),r),ff(DAILY_PROD.reduce((a,p)=>a+p.pos,0),r),paidCell(23.78*r),trend(7.91*r),covCell(97.8*zR),"7.84"],
              ]}
              rowTone={[...DAILY_PROD.map(()=>undefined),"neutral" as const]}
            />
          </div>
        </Grid>

        <SectionHead title="Product Cum Paid% Comparison" />
        <BarChart
          categories={DAILY_PROD.map(p=>p.product)}
          series={[{name:"Cum Paid%",data:DAILY_PROD.map(p=>p.cumPaid*bR),tone:"success"}]}
          valueSuffix="%" height={150}
        />
      </div>
    );
  }

  // ── TAB: PRIORITY ANALYTICS ───────────────────────────────────────────────
  function AnalyticsTab() {
    return (
      <div>
        <Metrics items={[
          { label:"Total Accounts", value:fi(PRIORITY_SEGS.reduce((a,s)=>a+s.count,0),r), sub:"P1–P4 segments",    tone:"info"    },
          { label:"POS",            value:`₹${ff(PRIORITY_SEGS.reduce((a,s)=>a+s.pos,0),r)}Cr`, sub:"POS",         tone:"info"    },
          { label:"Money Coll%",    value:fp(0.42*r*5),  sub:"Collections today",   tone:"success", delta:0.01*r },
          { label:"Coverage%",      value:fp(11.18*zR),  sub:"Unique contacts",      tone:(11.18*zR)>20?"success":"warning" },
          { label:"Unique RPC%",    value:fp(11.92*zR),  sub:"Right party contacts", tone:"info"    },
        ]} />

        <SectionHead title="Recovery Priority Segments" count="P1 · P2 · P3 · P4" />
        <Table striped stickyHeader style={{ fontSize: 12, marginBottom: 24 }}
          headers={["Priority","Count","POS (₹Cr)","Money Coll","Recovery%","Cum Paid%","Day Move","Day-1","Unique Att","Coverage%","Avg Int","RPC%"]}
          columnAlign={["center","right","right","right","right","center","center","center","right","center","right","right"]}
          rows={[
            ...PRIORITY_SEGS.map(s=>[
              <Pill size="sm" tone="info" active>{s.seg}</Pill>,
              fi(s.count,r),ff(s.pos,r),ff(s.monColl,r),
              fp(s.rec),paidCell(s.cumPaid),trend(s.dayMove),trend(s.d1),
              fi(s.uniq,r),covCell(s.cov),ff(s.avgInt),fp(s.rpc),
            ]),
            [<Text weight="bold" size="small">Total</Text>,
              fi(PRIORITY_SEGS.reduce((a,s)=>a+s.count,0),r),ff(PRIORITY_SEGS.reduce((a,s)=>a+s.pos,0),r),
              ff(0.42,r),fp(0.02*r),paidCell(0.01*r),trend(0.01*r),trend(0.01*r),
              fi(15872,r),covCell(11.18*zR),"2.38",fp(11.92*zR)],
          ]}
          rowTone={[...PRIORITY_SEGS.map(()=>undefined),"neutral" as const]}
        />

        <Grid columns={3} gap={16}>
          {[{title:"COPOS (₹Cr)",data:COPOS},{title:"Money Collection",data:MONEY_COLL},{title:"Collection ROR%",data:ROR_PCT}].map(({title,data})=>(
            <div key={title}>
              <SectionHead title={title} />
              <Table striped style={{fontSize:12}}
                headers={["Vintage","P1","P2","P3","P4","Total"]}
                columnAlign={["left","right","right","right","right","right"]}
                rows={data.map(row=>[
                  <Text weight="semibold" size="small">{row.v}</Text>,
                  row.p1!==null?ff(row.p1,r):"—",row.p2!==null?ff(row.p2,r):"—",
                  row.p3!==null?ff(row.p3,r):"—",row.p4!==null?ff(row.p4,r):"—",ff(row.total,r),
                ])}
              />
            </div>
          ))}
        </Grid>
      </div>
    );
  }

  // ── TAB: RECOVERY ─────────────────────────────────────────────────────────
  function RecoveryTab() {
    return (
      <div>
        <Metrics items={[
          { label:"Apr-26 ROR",  value:fp(0.73*zR*pR), sub:"Rate of Recovery", tone:"success", delta:0.73*zR*pR-0.60*zR*pR },
          { label:"Mar-26 ROR",  value:fp(0.73*zR*pR), sub:"Previous month",   tone:"info"   },
          { label:"Feb-26 ROR",  value:fp(0.60*zR*pR), sub:"Feb 2026",         tone:(0.60*zR*pR)>0.5?"success":"warning" },
          { label:"May-25 ROR",  value:fp(0.85*zR*pR), sub:"Base period",      tone:"info"   },
          { label:"Measure",     value:"OD_POS",        sub:"Active metric",    tone:"info"   },
        ]} />

        <SectionHead title="Cumulative Collection — Write-off Vintage" />
        <Table striped stickyHeader style={{ fontSize: 11, marginBottom: 20 }}
          headers={["Write-off Vintage",...RECOVERY_MONTHS]}
          columnAlign={["left",...RECOVERY_MONTHS.map(()=>"right" as const)]}
          rows={RECOVERY_BANDS.map((b,i)=>[
            i===RECOVERY_BANDS.length-1?<Text weight="bold" size="small">{b.band}</Text>:
            <Text size="small">{b.band}</Text>,
            ...b.data.map(v=>fp(v)),
          ])}
          rowTone={[...RECOVERY_BANDS.slice(0,-1).map(()=>undefined),"neutral" as const]}
        />

        <Grid columns={2} gap={16}>
          <div>
            <SectionHead title="Recovery Trend by Vintage" />
            <LineChart
              categories={RECOVERY_MONTHS}
              series={[
                {name:"V1: 3–6 Mo",  data:RECOVERY_BANDS[1].data.map(v=>v*zR)},
                {name:"V2: 1–12 Mo", data:RECOVERY_BANDS[2].data.map(v=>v*pR)},
                {name:"Total",       data:RECOVERY_BANDS[5].data, tone:"info"},
              ]}
              fill valueSuffix="%" height={170}
            />
          </div>
          <div>
            <SectionHead title="Monthly Total ROR" />
            <BarChart
              categories={RECOVERY_MONTHS}
              series={[{name:"Total ROR%",data:RECOVERY_BANDS[5].data,tone:"success"}]}
              valueSuffix="%" height={170}
            />
          </div>
        </Grid>
      </div>
    );
  }

  // ── TAB: ZONAL ────────────────────────────────────────────────────────────
  function ZonalTab() {
    return (
      <div>
        <Metrics items={[
          { label:"Total Accounts", value:fi(228644,r),           sub:"Field allocation", tone:"info"    },
          { label:"POS",            value:`₹${ff(9747.93,r)}Cr`,  sub:"₹ crore",          tone:"info"    },
          { label:"Cum Paid%",      value:fp(9.82*bR),            sub:"Collected",        tone:"success", delta:1.69*r*5 },
          { label:"Coverage%",      value:fp(11.02*zR),           sub:"Field contacts",   tone:(11.02*zR)>20?"success":"warning" },
          { label:"Field RPC%",     value:fp(57.95*pR),           sub:"Right party",      tone:"info"    },
        ]} />

        <SectionHead title="ZCM Performance" count={`${ZCM_DATA.length} ZCMs`} />
        <Table striped stickyHeader style={{ fontSize: 12 }}
          headers={["ZCM","Count","POS","Cum Paid%","Day Move","Day-1","Field Att.","Coverage%","RPC%","Uniq Assigned","Assigned%","Cov/Assign%"]}
          columnAlign={["left","right","right","center","center","center","right","center","right","right","right","right"]}
          rows={[
            ...ZCM_DATA.map(z=>[
              z.name,fi(z.count,r),ff(z.pos,r),paidCell(z.cumPaid),
              trend(z.dayMove),trend(z.d1),fi(z.fieldAttempts,r),
              covCell(z.cov),fp(z.rpc),fi(z.uniq,r),fp(z.assigned),fp(z.covAssign),
            ]),
            [<Text weight="bold" size="small">Field Alloc.</Text>,
              fi(228644,r),ff(9747.93,r),paidCell(9.82*bR),
              trend(1.69*r*5),trend(1.34*r*5),fi(25194,r),
              covCell(11.02*zR),fp(57.95*pR),fi(86798,r),fp(37.96*pR),fp(29.03*zR)],
          ]}
          rowTone={[...ZCM_DATA.map(()=>undefined),"neutral" as const]}
        />
      </div>
    );
  }

  // ── TAB: AGENCY ───────────────────────────────────────────────────────────
  function AgencyTab() {
    return (
      <div>
        <Metrics items={[
          { label:"Agencies",       value:"358",                sub:"Active agencies",   tone:"info"   },
          { label:"CM Count",       value:"3,309",              sub:"Collection managers",tone:"info"  },
          { label:"Total Accounts", value:fi(228701,r),         sub:"Allocated accounts",tone:"info"  },
          { label:"POS",            value:`₹${ff(5780.95,r)}Cr`,sub:"₹ crore",          tone:"info"   },
          { label:"Cum Paid%",      value:fp(10.31*bR),         sub:"Collected",         tone:"success",delta:1.71*r*5 },
        ]} />

        <SectionHead title="Agency Allocation" count={`${AGENCY_DATA.length} shown`} />
        <Table striped stickyHeader style={{ fontSize: 12 }}
          headers={["Allocation","CM","FA","Count","POS","Cum Paid%","Day Move","Day-1","Field Int","Field Att.","Coverage%","RPC%","Uniq Assign","Avg"]}
          columnAlign={["left","right","right","right","right","center","center","center","right","right","center","right","right","right"]}
          rows={[
            ...AGENCY_DATA.map(a=>[
              a.name,String(a.cmCnt),String(a.faCnt),fi(a.count,r),ff(a.pos,r),
              paidCell(a.cumPaid),trend(a.dayMove),trend(a.d1),
              ff(a.avgInt),fi(a.fieldAtt,r),covCell(a.cov),fp(a.rpc),fi(a.uniq,r),ff(a.avg),
            ]),
            [<Text weight="bold" size="small">Total</Text>,
              "358","3309",fi(228701,r),ff(5780.95,r),paidCell(10.31*bR),
              trend(1.71*r*5),trend(1.33*r*5),"0.41",fi(25194,r),
              covCell(11.02*zR),fp(57.95*pR),fi(86798,r),"0.55"],
          ]}
          rowTone={[...AGENCY_DATA.map(()=>undefined),"neutral" as const]}
        />
      </div>
    );
  }

  // ── TAB: TC CALLING ───────────────────────────────────────────────────────
  function TCTab() {
    return (
      <div>
        <Metrics items={[
          { label:"Total Accounts", value:fi(327398,r),           sub:"All TC agencies",   tone:"info"   },
          { label:"POS",            value:`₹${ff(5421.92,r)}Cr`,  sub:"₹ crore",           tone:"info"   },
          { label:"Cum Paid%",      value:fp(4.75*bR),            sub:"Collected",          tone:"success",delta:1.59*r*5 },
          { label:"TC Coverage%",   value:fp(26.0*zR),            sub:"Contact coverage",   tone:(26.0*zR)>30?"success":"warning" },
          { label:"TC RPC%",        value:fp(3.7*pR),             sub:"Right party contact",tone:"info"   },
        ]} />

        <SectionHead title="TC Calling by Agency" count={`${TC_DATA.length} agencies`} />
        <Table striped stickyHeader style={{ fontSize: 12 }}
          headers={["TC Agency","Count","POS","Cum Paid%","Day Move","Day-2 Move","Day-2 Att.","TC Cov%","TC RPC%"]}
          columnAlign={["left","right","right","center","center","center","right","center","right"]}
          rows={[
            ...TC_DATA.map(t=>[
              t.agency,fi(t.count,r),ff(t.pos,r),
              paidCell(t.cumPaid),trend(t.dayMove),trend(t.d2Move),
              t.d2Att>0?fi(t.d2Att,r):"0",
              t.cov!==null?covCell(t.cov):<Text tone="tertiary" size="small">—</Text>,
              t.rpc!==null?fp(t.rpc):"—",
            ]),
            [<Text weight="bold" size="small">Total</Text>,
              fi(327398,r),ff(5421.92,r),paidCell(4.75*bR),
              trend(1.59*r*5),trend(1.42*r*5),fi(58806,r),
              covCell(26.0*zR),fp(3.7*pR)],
          ]}
          rowTone={[...TC_DATA.map(()=>undefined),"neutral" as const]}
        />
      </div>
    );
  }

  // ── TAB: CHANNEL ──────────────────────────────────────────────────────────
  function ChannelTab() {
    const bRes = 33.52*pR;
    return (
      <div>
        <Metrics items={[
          { label:"Current Bounce%",    value:fp(2.85*bR),  sub:"Active bounce rate",        tone:"danger"                            },
          { label:"LM Bounce%",         value:fp(2.92*bR),  sub:"Last month",                tone:"warning"                           },
          { label:"Bounce Resolution%", value:fp(bRes),      sub:"Resolved this month",        tone:bRes>30?"success":"danger", delta:bRes-33.23*pR },
          { label:"SDLM Bounce Res%",   value:fp(33.23*pR), sub:"Same day last month",        tone:"success"                          },
          { label:"Roll Forward%",      value:fp(66.48*pR), sub:"Bounced forward",            tone:"danger"                           },
        ]} />

        <Row gap={6} align="center" style={{ marginBottom: 12 }}>
          <Text size="small" tone="tertiary" style={{ textTransform:"uppercase",letterSpacing:"0.06em",fontSize:10,fontWeight:600 }}>Measure</Text>
          {["Pos_Resolved%","Count_RF%","Pos_RF%","Pos_Rollback%"].map(m => (
            <Pill key={m} size="sm" active={chanMeasure===m} onClick={()=>setChanMeasure(m)}>{m}</Pill>
          ))}
        </Row>

        <SectionHead title="Pos Resolved% by Sort Order" />
        <Table striped stickyHeader style={{ fontSize: 11, marginBottom: 20 }}
          headers={["Month","1","2","3","4","5","6","7","8","9","10","11","12","13","14","15","16"]}
          columnAlign={["left",...Array(16).fill("right" as const)]}
          rows={CHANNEL_MONTHS.map((m,i)=>[
            <Text weight="semibold" size="small">{m}</Text>,
            ...CHANNEL_PIVOT[i].map(v=>fp(v*(pR*0.2+0.8))),
          ])}
        />

        <Grid columns={2} gap={16}>
          <div>
            <SectionHead title="Bounce vs Roll Forward" />
            <BarChart
              categories={CHANNEL_MONTHS.slice().reverse()}
              series={[
                {name:"Bounce Res%",data:[33.52,32.1,31.8,30.9,29.5,28.8,27.2].map(v=>v*pR),tone:"success"},
                {name:"Roll Fwd%",  data:[66.48,67.9,68.2,69.1,70.5,71.2,72.8].map(v=>v*pR),tone:"danger"},
              ]}
              stacked normalized valueSuffix="%" height={160}
            />
          </div>
          <div>
            <SectionHead title="Bounce Resolution Trend" />
            <LineChart
              categories={CHANNEL_MONTHS.slice().reverse()}
              series={[
                {name:"Bounce Res%",data:[33.52,32.1,31.8,30.9,29.5,28.8,27.2].map(v=>v*pR),tone:"success"},
                {name:"Bounce%",     data:[2.85,2.92,2.88,2.94,3.02,3.08,3.15].map(v=>v*bR),    tone:"danger"},
              ]}
              fill valueSuffix="%" height={160}
            />
          </div>
        </Grid>
      </div>
    );
  }

  // ── TAB: CHARGES ──────────────────────────────────────────────────────────
  function ChargesTab() {
    const totBD = CHARGES_DATA.reduce((a,c)=>a+c.bd,0);
    return (
      <div>
        <Metrics items={[
          { label:"Bounce Due",     value:fi(totBD,r),         sub:"₹ count",             tone:"warning"                         },
          { label:"Bounce Col%",    value:fp(12.17*bR),        sub:"Collected",            tone:(12.17*bR)>15?"success":"warning", delta:12.17*bR-10 },
          { label:"L1 Due",         value:`₹${ff(4.75,r)}Cr`,  sub:"L1 outstanding",      tone:"info"                            },
          { label:"L1 Col%",        value:fp(5.96*bR),         sub:"Collected",            tone:"info"                            },
          { label:"Total Due",      value:`₹${ff(57.29,bR)}Cr`,sub:"Total charges due",   tone:"warning"                        },
        ]} />

        <SectionHead title="Charges Collection by Agency" count={`${CHARGES_DATA.length} agencies`} />
        <Table striped stickyHeader style={{ fontSize: 12 }}
          headers={["Agency","Bounce Due (₹)","Bounce Coll","Bounce Col%","L1 Due (₹)","L1 Coll","L1 Col%","Total Due","Total Coll"]}
          columnAlign={["left","right","right","center","right","right","center","right","right"]}
          rows={[
            ...CHARGES_DATA.map(c=>[
              c.agency, fi(c.bd,r), ff(c.bc,r),
              covCell(c.bpct*bR), fi(c.l1d,r), ff(c.l1c,r),
              c.l1pct!==null?covCell(c.l1pct*bR):<Text tone="tertiary" size="small">—</Text>,
              ff(c.td,r), ff(c.tc,r),
            ]),
            [<Text weight="bold" size="small">Total</Text>,
              fi(totBD,r),ff(51.29*bR,1),covCell(12.17*bR),
              fi(CHARGES_DATA.reduce((a,c)=>a+c.l1d,0),r),ff(0.28*bR,2),
              covCell(5.96*bR),ff(57.29*bR,2),ff(6.6*bR,1)],
          ]}
          rowTone={[...CHARGES_DATA.map(()=>undefined),"neutral" as const]}
        />
      </div>
    );
  }

  // ── TAB: LAN SEARCH ───────────────────────────────────────────────────────
  function LANSearchTab() {
    const filtered = LAN_DATA.filter(l => {
      if (lanSearch && !l.proposal.toLowerCase().includes(lanSearch.toLowerCase())
        && !l.party.toLowerCase().includes(lanSearch.toLowerCase())) return false;
      if (status==="paid" && l.status!=="paid") return false;
      if (status==="unpaid" && l.status!=="unpaid") return false;
      return true;
    });
    return (
      <div>
        <Metrics items={[
          { label:"Total Proposals", value:"14,079",            sub:"Loan accounts",     tone:"info"    },
          { label:"Filtered Results",value:String(filtered.length), sub:"Matching records",tone:"info"  },
          { label:"Paid Accounts",   value:fp(38.46),           sub:"% of total",        tone:"success" },
          { label:"Unpaid Accounts", value:fp(61.54),           sub:"% of total",        tone:"danger"  },
          { label:"Max Download",    value:"150,000",           sub:"Rows per export",   tone:"info"    },
        ]} />

        <Row gap={10} align="center" style={{ marginBottom: 16 }}>
          <TextInput value={lanSearch} onChange={setLanSearch}
            placeholder="Search loan number or party name..." type="search" style={{ flex:1 }} />
          <Row gap={4}>
            <Pill size="sm" active>PROPOSAL_NO</Pill>
            <Pill size="sm">PARTY_NAME</Pill>
          </Row>
        </Row>

        <SectionHead title="Loan Records" count={`${filtered.length} records`} />
        <Table striped stickyHeader style={{ fontSize: 12 }}
          headers={["Proposal No","Party Name","Flow","Status","EMI Day","MOB","OD POS (₹)","Bucket","Opening Flow"]}
          columnAlign={["left","left","left","center","right","right","right","left","left"]}
          rows={filtered.map(l=>[
            <Text size="small" tone="tertiary" style={{ fontVariantNumeric:"tabular-nums" }}>{l.proposal}</Text>,
            <Text size="small" weight="semibold">{l.party}</Text>,
            l.flow,
            l.status==="paid"
              ? <Pill size="sm" tone="success" active>Paid</Pill>
              : <Pill size="sm" tone="danger" active>Unpaid</Pill>,
            String(l.emi), String(l.mob),
            l.odPos>0?l.odPos.toLocaleString("en-IN"):"—",
            l.bucket, l.flo,
          ])}
          emptyMessage="No records match the current search and filters."
        />
      </div>
    );
  }

  // ── TAB: MICRO MARKET ─────────────────────────────────────────────────────
  function MicroMarketTab() {
    const PAL = ["#5B8FF9","#5AD8A6","#F6BD16","#E86452","#6DC8EC","#945FB9","#FF9845","#3BA272","#ADC6FF","#D7B6FF","#95DE64","#FFB84D"];
    return (
      <div>
        <Metrics items={[
          { label:"Total LANs",   value:fi(13649,r),          sub:"Field accounts",  tone:"info"    },
          { label:"POS",          value:`₹${ff(151.16,r)}Cr`, sub:"₹ crore",         tone:"info"    },
          { label:"Res%",         value:fp(4.02*zR),          sub:"Resolution rate", tone:"success", delta:4.02*zR-3.5 },
          { label:"Coverage%",    value:fp(33.73*zR),         sub:"Contact coverage",tone:(33.73*zR)>30?"success":"warning" },
          { label:"Field Int.",   value:"0.41",               sub:"Avg intensity",   tone:"info"    },
        ]} />

        <Row gap={8} align="center" style={{ marginBottom: 16 }}>
          <Text size="small" tone="tertiary" style={{ textTransform:"uppercase",letterSpacing:"0.06em",fontSize:10,fontWeight:600 }}>View by</Text>
          {["City","State","Team","Field A.","RKN"].map(v=>(
            <Pill key={v} size="sm" active={microView===v} onClick={()=>setMicroView(v)}>{v}</Pill>
          ))}
          <Spacer />
          <Row gap={6} align="center">
            <Text size="small" tone="tertiary">Zone</Text>
            <Select value={zones[0]||"All"} onChange={v=>setZones(v==="All"?ALL_ZONES:[v])}
              options={[{value:"All",label:"All"},...ALL_ZONES.map(z=>({value:z,label:z}))]}
              style={{ minWidth: 120 }} />
          </Row>
        </Row>

        <Grid columns={2} gap={16} style={{ marginBottom: 20 }}>
          <div>
            <SectionHead title="LAG vs ACR Scatter" />
            <Card>
              <CardBody>
                <svg width="100%" viewBox="0 0 580 200" style={{ overflow:"visible" }}>
                  <line x1="290" y1="8" x2="290" y2="185" stroke="currentColor" strokeOpacity={0.08} strokeWidth={1} strokeDasharray="3,3"/>
                  <line x1="20"  y1="110" x2="560" y2="110" stroke="currentColor" strokeOpacity={0.08} strokeWidth={1} strokeDasharray="3,3"/>
                  {[-0.06,-0.03,0.03,0.06].map(v=>(
                    <line key={v} x1={290+v*2500} y1="8" x2={290+v*2500} y2="185"
                      stroke="currentColor" strokeOpacity={0.04} strokeWidth={1}/>
                  ))}
                  <text x="290" y="199" textAnchor="middle" fontSize="8.5" fill="currentColor" fillOpacity={0.35}>LAG</text>
                  <text x="10"  y="100" fontSize="8.5" fill="currentColor" fillOpacity={0.35} transform="rotate(-90,10,100)">ACR</text>
                  {MICRO_DATA.map((d,i)=>{
                    const x = 290+d.lag*2500, y = 110-(d.acr/140)*90;
                    const sz = Math.max(4, Math.min(Math.sqrt(d.pos*4)*zR, 22));
                    return (
                      <g key={d.city}>
                        <circle cx={x} cy={y} r={sz} fill={PAL[i%PAL.length]} fillOpacity={0.6}
                          stroke={PAL[i%PAL.length]} strokeWidth={1}>
                          <title>{d.city} · LAG={d.lag.toFixed(3)} · ACR={d.acr} · POS=₹{d.pos}Cr</title>
                        </circle>
                        {d.lans>50&&<text x={x} y={y-sz-2} textAnchor="middle" fontSize="7.5" fill="currentColor" fillOpacity={0.6}>{d.city}</text>}
                      </g>
                    );
                  })}
                </svg>
                <Text size="small" tone="tertiary">Bubble size = POS · Source: Field Performance · Jun 2026</Text>
              </CardBody>
            </Card>
          </div>
          <div>
            <SectionHead title="Top Cities — Coverage%" />
            <BarChart
              categories={MICRO_DATA.slice().sort((a,b)=>b.cov-a.cov).slice(0,9).map(d=>d.city)}
              series={[{name:"Coverage%",data:MICRO_DATA.slice().sort((a,b)=>b.cov-a.cov).slice(0,9).map(d=>d.cov*zR),tone:"success"}]}
              horizontal valueSuffix="%" height={200}
            />
          </div>
        </Grid>

        <SectionHead title="City Performance" count={`${MICRO_DATA.length} cities`} />
        <Table striped stickyHeader style={{ fontSize: 12 }}
          headers={["City","#LANs","POS","Res%","Day Move","Day-1","Day-2","Field Int","Coverage%","Assigned%"]}
          columnAlign={["left","right","right","center","center","center","center","right","center","center"]}
          rows={[
            ...MICRO_DATA.map(d=>[
              d.city,fi(d.lans,r),ff(d.pos,r),fp(d.res*zR),
              trend(d.dayMove),trend(d.d1),trend(d.d2),
              ff(d.fInt),covCell(d.cov*zR),covCell(d.cov*zR),
            ]),
            [<Text weight="bold" size="small">Total</Text>,
              fi(13649,r),ff(151.16,r),fp(4.02*zR),
              trend(0.42*r),trend(0.60*r),trend(0.66*r),
              "0.41",covCell(33.73*zR),covCell(33.73*zR)],
          ]}
          rowTone={[...MICRO_DATA.map(()=>undefined),"neutral" as const]}
        />
      </div>
    );
  }

  // ── ROOT RENDER ───────────────────────────────────────────────────────────
  return (
    <div style={{ background: theme.bg.editor, minHeight: "100vh", display: "flex", flexDirection: "column" }}>

      {/* HEADER — ui-ux-pro-max: visual-hierarchy, primary-action, whitespace-balance */}
      <div style={{
        background: theme.bg.chrome,
        borderBottom: `1px solid ${theme.stroke.secondary}`,
        padding: "0 20px",
        display: "flex", alignItems: "center", height: 52, flexShrink: 0,
      }}>
        {/* Logo mark — minimal SVG, no emoji */}
        <Row gap={10} align="center">
          <svg width={20} height={20} viewBox="0 0 20 20" fill="none">
            <rect x="1"  y="11" width="4" height="8" rx="1.5" fill={theme.accent.primary} fillOpacity={0.9}/>
            <rect x="8"  y="6"  width="4" height="13" rx="1.5" fill={theme.accent.primary}/>
            <rect x="15" y="1"  width="4" height="18" rx="1.5" fill={theme.accent.primary} fillOpacity={0.55}/>
          </svg>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: "-0.01em", color: theme.text.primary, lineHeight: 1.2 }}>
              Collections Dashboard
            </div>
            <div style={{ fontSize: 11, color: theme.text.tertiary, lineHeight: 1 }}>
              India Banking Portfolio
            </div>
          </div>
        </Row>
        <Spacer />
        <Row gap={10} align="center">
          <Row gap={5} align="center" style={{
            background: theme.fill.tertiary, borderRadius: 20,
            padding: "4px 10px", border: `1px solid ${theme.stroke.tertiary}`,
          }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", flexShrink: 0 }} />
            <Text size="small" tone="secondary">Live</Text>
          </Row>
          <Text size="small" tone="tertiary">Jun 5, 2026 · 18:45 IST</Text>
        </Row>
      </div>

      {/* TAB BAR — ui-ux-pro-max: nav-label-icon, nav-state-active, navigation-consistency */}
      <div style={{
        background: theme.bg.chrome,
        borderBottom: `1px solid ${theme.stroke.tertiary}`,
        padding: "0 20px",
        display: "flex", alignItems: "stretch",
        overflowX: "auto", flexShrink: 0, gap: 0,
      }}>
        {TABS.map(tab => {
          const active = activeTab === tab.id;
          return (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              height: 38, padding: "0 14px",
              background: "transparent", border: "none",
              borderBottom: active ? `2px solid ${theme.accent.primary}` : "2px solid transparent",
              borderTop: "2px solid transparent",
              color: active ? theme.accent.primary : theme.text.tertiary,
              cursor: "pointer", fontSize: 12.5,
              fontWeight: active ? 600 : 400, whiteSpace: "nowrap",
              letterSpacing: active ? "0" : "0.01em",
            }}>
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* BODY — sidebar + content */}
      <div style={{ display: "flex", flex: 1, alignItems: "flex-start", minHeight: 0 }}>

        <Sidebar />

        {/* MAIN CONTENT */}
        <div style={{ flex: 1, padding: "22px 24px", overflowX: "auto", minWidth: 0 }}>
          {activeTab === "performance" && <PerformanceTab />}
          {activeTab === "daily"       && <DailyTab />}
          {activeTab === "analytics"   && <AnalyticsTab />}
          {activeTab === "recovery"    && <RecoveryTab />}
          {activeTab === "zonal"       && <ZonalTab />}
          {activeTab === "agency"      && <AgencyTab />}
          {activeTab === "tc"          && <TCTab />}
          {activeTab === "channel"     && <ChannelTab />}
          {activeTab === "charges"     && <ChargesTab />}
          {activeTab === "lansearch"   && <LANSearchTab />}
          {activeTab === "micromarket" && <MicroMarketTab />}
        </div>
      </div>
    </div>
  );
}
