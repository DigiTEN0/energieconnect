import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Ma", aanvragen: 12, afgerond: 8 },
  { name: "Di", aanvragen: 19, afgerond: 14 },
  { name: "Wo", aanvragen: 15, afgerond: 12 },
  { name: "Do", aanvragen: 22, afgerond: 18 },
  { name: "Vr", aanvragen: 28, afgerond: 22 },
  { name: "Za", aanvragen: 8, afgerond: 6 },
  { name: "Zo", aanvragen: 4, afgerond: 3 },
];

export function ActivityChart() {
  return (
    <div className="bg-card rounded-xl border border-border/50 p-5">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-foreground">Activiteit overzicht</h3>
          <p className="text-sm text-muted-foreground">Aanvragen vs. afgeronde dossiers</p>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-accent" />
            <span className="text-muted-foreground">Aanvragen</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-success" />
            <span className="text-muted-foreground">Afgerond</span>
          </div>
        </div>
      </div>

      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorAanvragen" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(210 100% 52%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(210 100% 52%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorAfgerond" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(142 76% 36%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(142 76% 36%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(214 20% 90%)" vertical={false} />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(215 15% 45%)", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(215 15% 45%)", fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(0 0% 100%)",
                border: "1px solid hsl(214 20% 90%)",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
              }}
            />
            <Area
              type="monotone"
              dataKey="aanvragen"
              stroke="hsl(210 100% 52%)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorAanvragen)"
            />
            <Area
              type="monotone"
              dataKey="afgerond"
              stroke="hsl(142 76% 36%)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorAfgerond)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
