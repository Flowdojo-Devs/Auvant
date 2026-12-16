import Container from "@/components/ui/Container";

const STATS = [
  { value: "352+", label: "Enterprise & listed clients" },
  { value: "$24.8B", label: "Under active advisory" },
  { value: "+2.6 pts", label: "Avg. ROIC uplift in 18 months" },
  { value: "92%", label: "Recommendations approved by boards" },
];

// numbers inside a label are set apart, as in the design
const highlight = (label) =>
  label.split(/(\d+)/).map((part, i) => (i % 2 ? <span key={i} className="font-medium text-primary">{part}</span> : part));

/** Row of headline numbers for any page: <StatsSection stats={[{ value, label }]} /> */
export default function StatsSection({ stats = STATS }) {
  return (
    <section className="py-10">
      <Container>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-10 text-center capitalize medium:grid-cols-4" fd-parent="">
          {stats.map((stat) => (
            <li key={stat.label} className="flex flex-col gap-3">
              <p className="text-stat">
                <span data-count>{stat.value}</span>
              </p>
              <p className="text-large text-muted">{highlight(stat.label)}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
