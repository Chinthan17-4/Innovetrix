import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useApp } from "@/context/AppContext";

const MoodChart = () => {
  const { moods } = useApp();
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={moods} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="moodFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--accent-1))" stopOpacity={0.55} />
              <stop offset="100%" stopColor="hsl(var(--accent-2))" stopOpacity={0.05} />
            </linearGradient>
            <linearGradient id="moodStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="hsl(var(--accent-1))" />
              <stop offset="100%" stopColor="hsl(var(--accent-2))" />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 6" vertical={false} />
          <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
          <YAxis domain={[0, 6]} stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              background: "hsl(var(--popover))",
              border: "1px solid hsl(var(--border))",
              borderRadius: 12,
              color: "hsl(var(--foreground))",
              fontSize: 12,
            }}
            labelStyle={{ color: "hsl(var(--muted-foreground))" }}
            formatter={(v: any, _n, p: any) => [`${v} · ${p.payload.label}`, "Mood"]}
          />
          <Area
            type="monotone"
            dataKey="mood"
            stroke="url(#moodStroke)"
            strokeWidth={2.5}
            fill="url(#moodFill)"
            dot={{ r: 3, stroke: "hsl(var(--accent-1))", strokeWidth: 2, fill: "hsl(var(--background))" }}
            activeDot={{ r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MoodChart;
