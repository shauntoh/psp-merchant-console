import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type VolumePoint = { day: string; volume: number; refunds: number };
type SuccessPoint = { day: string; successRate: number };
type DeclineReason = { name: string; value: number };

const volumeData: VolumePoint[] = [
  { day: "Mon", volume: 138000, refunds: 2100 },
  { day: "Tue", volume: 152000, refunds: 1800 },
  { day: "Wed", volume: 147000, refunds: 2400 },
  { day: "Thu", volume: 165000, refunds: 1900 },
  { day: "Fri", volume: 178000, refunds: 2600 },
  { day: "Sat", volume: 171000, refunds: 2200 },
  { day: "Sun", volume: 184000, refunds: 1700 },
];

const successData: SuccessPoint[] = [
  { day: "Mon", successRate: 95.4 },
  { day: "Tue", successRate: 95.9 },
  { day: "Wed", successRate: 96.1 },
  { day: "Thu", successRate: 96.0 },
  { day: "Fri", successRate: 96.5 },
  { day: "Sat", successRate: 96.2 },
  { day: "Sun", successRate: 96.8 },
];

const declineReasons: DeclineReason[] = [
  { name: "Do not honor", value: 32 },
  { name: "Insufficient funds", value: 21 },
  { name: "3DS required", value: 14 },
  { name: "Issuer unavailable", value: 9 },
  { name: "Expired card", value: 8 },
  { name: "Other", value: 16 },
];

// Recharts needs explicit colors for pie cells.
// We keep it subtle + stripe-ish.
const pieColors = ["#111827", "#374151", "#6B7280", "#9CA3AF", "#D1D5DB", "#E5E7EB"];

function currency(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: any[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border bg-background px-3 py-2 text-xs shadow-sm">
      <div className="mb-1 font-medium">{label}</div>
      <div className="space-y-1 text-muted-foreground">
        {payload.map((p, i) => (
          <div key={i} className="flex items-center justify-between gap-6">
            <span>{p.name}</span>
            <span className="font-medium text-foreground">
              {typeof p.value === "number" && p.name.toLowerCase().includes("rate")
                ? `${p.value.toFixed(1)}%`
                : typeof p.value === "number"
                  ? currency(p.value)
                  : String(p.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DashboardCharts() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {/* Volume trend */}
      <Card className="lg:col-span-2">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>Volume trend</CardTitle>
            <div className="mt-1 text-xs text-muted-foreground">
              Last 7 days · mock data
            </div>
          </div>
          <Badge variant="secondary">Peak hour: 21:00</Badge>
        </CardHeader>
        <CardContent className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={volumeData} margin={{ left: 6, right: 12, top: 6, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tickLine={false} axisLine={false} />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={40}
                tickFormatter={(v) => `${Math.round(v / 1000)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="volume"
                name="Processed volume"
                stroke="#111827"
                fill="#111827"
                fillOpacity={0.08}
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="refunds"
                name="Refunds"
                stroke="#6B7280"
                fill="#6B7280"
                fillOpacity={0.06}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Success + decline */}
      <div className="grid gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle>Payment success</CardTitle>
            <Badge variant="secondary">Top method: Cards</Badge>
          </CardHeader>
          <CardContent className="h-[160px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={successData} margin={{ left: 6, right: 12, top: 6, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} />
                <YAxis
                  domain={[94, 98]}
                  tickLine={false}
                  axisLine={false}
                  width={36}
                  tickFormatter={(v) => `${v}%`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="successRate"
                  name="Success rate"
                  stroke="#111827"
                  fill="#111827"
                  fillOpacity={0.08}
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top decline reasons</CardTitle>
            <div className="mt-1 text-xs text-muted-foreground">
              Distribution (placeholder)
            </div>
          </CardHeader>
          <CardContent className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={declineReasons}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={2}
                >
                  {declineReasons.map((_, idx) => (
                    <Cell key={idx} fill={pieColors[idx % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const p = payload[0] as any;
                    return (
                      <div className="rounded-lg border bg-background px-3 py-2 text-xs shadow-sm">
                        <div className="font-medium">{p.name}</div>
                        <div className="mt-1 text-muted-foreground">
                          Share: <span className="font-medium text-foreground">{p.value}%</span>
                        </div>
                      </div>
                    );
                  }}
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}