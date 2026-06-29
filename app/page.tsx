import StatCard from "@/src/components/stat-card";

const stats = [
  { label: "Discovered", value: 128 },
  { label: "Matched", value: 42 },
  { label: "Drafted", value: 11 },
  { label: "Sent", value: 7 },
  { label: "Replied", value: 2 },
];

export default function Home() {
  return (
    <div>
      <h1>Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} />
        ))}
      </div>
    </div>
  );
}
