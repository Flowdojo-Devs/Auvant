import Image from "next/image";

const img = (name) => `/images/process/${name}`;
const Icon = ({ name }) => <Image width={14} height={14} src={img(name)} alt="" className="w-3.5 flex-none" />;
const Count = ({ children }) => <span data-count>{children}</span>;

function Card({ number, title, badge, green = false, children, footer }) {
  return (
    <div className="w-full max-w-[21.875rem] overflow-hidden rounded-lg border border-border bg-white text-[0.75rem] leading-[1.167] text-muted">
      <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-2.5">
        <p className="flex items-center gap-2">
          <span className="font-heading text-[1.125rem] leading-[1.111] text-green">{number}</span>
          <span className="text-[1rem] leading-none font-medium text-primary">{title}</span>
        </p>
        <span className={`rounded-md px-1.5 py-0.5 leading-[1.333] ${green ? "bg-green/10 text-green" : "bg-background-secondary"}`}>{badge}</span>
      </div>
      {children}
      <div className="flex items-center justify-between gap-3 border-t border-border bg-background-secondary px-4 py-2.5">{footer}</div>
    </div>
  );
}

const Fact = ({ label, children }) => (
  <p className="flex items-center justify-between gap-3 first:leading-[1.1]">
    {label}
    <span className="flex items-center gap-1 font-medium text-primary">{children}</span>
  </p>
);

const SCENARIOS = [
  { label: "Upside", value: "2.3×", width: "92%", color: "linear-gradient(90deg, var(--color-yellow), var(--color-green))" },
  { label: "Base", value: "1.9×", width: "71%", color: "var(--color-teal)" },
  { label: "Stress", value: "1.4×", width: "58%", color: "var(--color-orange)" },
];

export default function ProcessCards() {
  return (
    <div className="relative grid w-full grid-cols-1 items-center justify-items-center gap-4 medium:grid-cols-3 xlarge:gap-10 xlarge:px-[4.5rem]">
      <Card
        number="01"
        title="Context"
        badge="Ready"
        green
        footer={
          <>
            <p className="flex items-center gap-1.5 font-medium text-primary">
              <Icon name="database.svg" />
              <Count>3 Sources Synced</Count>
            </p>
            <p>2 Min Ago</p>
          </>
        }
      >
        <div className="flex flex-col gap-3.5 p-4">
          <Fact label="Entity:">
            <Image width={56} height={56} src={img("entity.png")} alt="" className="w-3.5 flex-none rounded" />
            Meridian Holdings
          </Fact>
          <Fact label="Period:">FY26 · Q1–Q3</Fact>
          <Fact label="Scope:">
            <Count>14 Entities · USD</Count>
          </Fact>
          <Fact label="Assumptions:">
            <Count>Base Rate 4.25%</Count>
          </Fact>
        </div>
      </Card>

      <Card
        number="02"
        title="Scenarios"
        badge={<Count>3 Scenarios</Count>}
        footer={
          <>
            <p className="flex items-center gap-1.5 font-medium text-primary">
              <Icon name="check.svg" />
              Stress case still clears covenant
            </p>
            <p className="font-medium text-primary">
              <Count>+0.15x</Count>
            </p>
          </>
        }
      >
        <div className="flex flex-col gap-3 p-4">
          <p className="flex items-center justify-center gap-1.5 rounded-md border border-background-secondary bg-[#fafafa] px-2.5 py-1.5">
            <Icon name="sparkle.svg" />
            <span>
              What if we refinance the <b className="font-medium text-primary">2028</b> notes now?
            </span>
          </p>
          <p className="flex justify-between gap-3">
            Debt service coverage
            <span>
              Covenant <b className="font-medium text-primary">1.25×</b>
            </span>
          </p>
          <div className="relative isolate flex flex-col gap-2">
            {SCENARIOS.map((scenario) => (
              <p key={scenario.label} className="flex items-center gap-2">
                <span className="min-w-10">{scenario.label}</span>
                <span className="flex flex-1 rounded-xl bg-background-secondary">
                  <span data-grow className="relative z-[2] rounded-xl py-0.5" style={{ flexBasis: scenario.width, background: scenario.color }} />
                </span>
                <span className="min-w-6 text-right font-medium text-primary">
                  <Count>{scenario.value}</Count>
                </span>
              </p>
            ))}
            <Image width={1} height={80} src={img("covenant.svg")} alt="" className="absolute inset-y-0 left-[46%] z-[1] h-full w-px" />
          </div>
        </div>
      </Card>

      <Card
        number="03"
        title="Decision"
        badge="Board Approved"
        green
        footer={
          <>
            <p className="flex items-center gap-1.5 font-medium text-primary">
              <Icon name="refresh.svg" />
              Tracking vs. Plan
            </p>
            <p>Next Review</p>
          </>
        }
      >
        <div className="flex flex-col gap-4 p-4">
          <div className="flex flex-col gap-2">
            <p className="text-[0.875rem] leading-none font-medium tracking-[-0.02em] text-primary">Refinance the 2028 notes in Q1</p>
            <div className="grid grid-cols-2 gap-1.5 text-[0.625rem] leading-[1.2]">
              {[
                ["Interest Saved", "$3.2M", "/year"],
                ["Payback", "15 months"],
              ].map(([label, value, unit]) => (
                <div key={label} className="flex flex-col gap-1 rounded border border-border bg-background-secondary p-1">
                  <p>{label}</p>
                  <p className="leading-[1.143]">
                    <span className="text-[0.875rem] font-medium text-primary">
                      <Count>{value}</Count>
                    </span>
                    {unit}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Image width={64} height={64} src="/images/hero/partner.webp" alt="" className="w-[1.625rem] flex-none rounded" />
            <p className="text-[0.625rem] leading-[1.2]">
              <span className="block text-[0.75rem] leading-[1.167] font-medium text-primary">Elena Marchetti</span>
              Lead partner
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
