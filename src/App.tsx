import { DashboardCharts } from "@/components/dashboard/DashboardCharts";
import { SettlementSnapshot } from "@/components/dashboard/SettlementSnapshot";
import { useMemo, useState } from "react";

type NavSection = { title: string; items: NavItem[] };
type NavItem = { key: string; label: string; icon?: string };

const NAV: NavSection[] = [
  {
    title: "Overview",
    items: [
      { key: "overview.dashboard", label: "Dashboard", icon: "📊" },
      { key: "overview.activity", label: "Activity Feed", icon: "📰" },
      { key: "overview.alerts", label: "Alerts & Incidents", icon: "🚨" },
    ],
  },
  {
    title: "Payments",
    items: [
      { key: "payments.transactions", label: "Transactions", icon: "💳" },
      { key: "payments.attempts", label: "Payment Attempts", icon: "🧾" },
      { key: "payments.auth", label: "Authorizations", icon: "✅" },
      { key: "payments.captures", label: "Captures", icon: "📥" },
      { key: "payments.refunds", label: "Refunds", icon: "↩️" },
      { key: "payments.voids", label: "Voids", icon: "🛑" },
      { key: "payments.links", label: "Payment Links", icon: "🔗" },
      { key: "payments.checkout", label: "Hosted Checkout", icon: "🧩" },
    ],
  },
  {
    title: "Customers",
    items: [
      { key: "customers.customers", label: "Customers", icon: "👤" },
      { key: "customers.savedpm", label: "Saved Payment Methods", icon: "💾" },
      { key: "customers.subscriptions", label: "Subscriptions", icon: "🔁" },
      { key: "customers.risk", label: "Customer Risk Profile", icon: "🧠" },
    ],
  },
  {
    title: "Payment Methods",
    items: [
      { key: "pm.cards", label: "Cards", icon: "💳" },
      { key: "pm.wallets", label: "Wallets", icon: "📱" },
      { key: "pm.bank", label: "Bank Payments", icon: "🏦" },
      { key: "pm.local", label: "Local Methods", icon: "🌍" },
      { key: "pm.routing", label: "Routing Rules", icon: "🧭" },
      { key: "pm.failover", label: "Failover & Retries", icon: "🛟" },
      { key: "pm.tokenization", label: "Tokenization", icon: "🔒" },
    ],
  },
  {
    title: "Fraud & Risk",
    items: [
      { key: "risk.dashboard", label: "Fraud Dashboard", icon: "🛡️" },
      { key: "risk.scores", label: "Risk Scoring", icon: "📈" },
      { key: "risk.rules", label: "Rules Engine", icon: "⚙️" },
      { key: "risk.velocity", label: "Velocity Controls", icon: "⏱️" },
      { key: "risk.blocklists", label: "Blocklists & Allowlists", icon: "⛔" },
      { key: "risk.review", label: "Manual Review Queue", icon: "🧑‍⚖️" },
      { key: "risk.disputes", label: "Dispute Centre", icon: "⚖️" },
      { key: "risk.chargebacks", label: "Chargebacks", icon: "📎" },
      { key: "risk.evidence", label: "Evidence Submission", icon: "📄" },
      { key: "risk.analytics", label: "Fraud Analytics", icon: "🔎" },
    ],
  },
  {
    title: "Settlement & Finance",
    items: [
      { key: "fin.settlements", label: "Settlements", icon: "📦" },
      { key: "fin.payouts", label: "Payouts", icon: "💸" },
      { key: "fin.balance", label: "Balance", icon: "💰" },
      { key: "fin.fees", label: "Fee Breakdown", icon: "🧮" },
      { key: "fin.recon", label: "Reconciliation", icon: "🧾" },
      { key: "fin.ledger", label: "Ledger", icon: "📚" },
      { key: "fin.adjustments", label: "Adjustments", icon: "🛠️" },
      { key: "fin.reserves", label: "Reserves", icon: "🧱" },
    ],
  },
  {
    title: "Reports & Analytics",
    items: [
      { key: "rep.performance", label: "Payment Performance", icon: "📊" },
      { key: "rep.declines", label: "Decline Analysis", icon: "📉" },
      { key: "rep.methods", label: "Payment Method Performance", icon: "🧪" },
      { key: "rep.geo", label: "Geographic Analysis", icon: "🗺️" },
      { key: "rep.custom", label: "Custom Reports", icon: "🧷" },
      { key: "rep.exports", label: "Data Export", icon: "⬇️" },
    ],
  },
  {
    title: "Tax",
    items: [
      { key: "tax.dashboard", label: "Tax Dashboard", icon: "🧾" },
      { key: "tax.indirect", label: "Indirect Tax Report", icon: "📑" },
      { key: "tax.juris", label: "Jurisdictions", icon: "🏛️" },
      { key: "tax.rates", label: "Tax Rates", icon: "🧮" },
      { key: "tax.exposure", label: "Tax Exposure Monitor", icon: "⚠️" },
      { key: "tax.exports", label: "Tax Filing Exports", icon: "📤" },
    ],
  },
  {
    title: "Developer",
    items: [
      { key: "dev.keys", label: "API Keys", icon: "🔑" },
      { key: "dev.secrets", label: "Secrets", icon: "🧪" },
      { key: "dev.webhooks", label: "Webhooks", icon: "🪝" },
      { key: "dev.events", label: "Event Logs", icon: "🧾" },
      { key: "dev.requests", label: "Request Logs", icon: "📡" },
      { key: "dev.idempotency", label: "Idempotency Keys", icon: "🧷" },
      { key: "dev.ratelimits", label: "Rate Limits", icon: "🚦" },
      { key: "dev.sandbox", label: "Sandbox Simulator", icon: "🧪" },
    ],
  },
  {
    title: "Organization",
    items: [
      { key: "org.users", label: "Users", icon: "👥" },
      { key: "org.roles", label: "Roles & Permissions", icon: "🗝️" },
      { key: "org.access", label: "Access Logs", icon: "🧭" },
      { key: "org.sessions", label: "Session History", icon: "🕵️" },
    ],
  },
  {
    title: "Settings",
    items: [
      { key: "set.profile", label: "Business Profile", icon: "🏷️" },
      { key: "set.prefs", label: "Payment Preferences", icon: "🎛️" },
      { key: "set.settlement", label: "Settlement Accounts", icon: "🏦" },
      { key: "set.notifications", label: "Notifications", icon: "🔔" },
      { key: "set.branding", label: "Branding", icon: "🎨" },
    ],
  },
];

const INITIAL_PINNED = [
  "payments.transactions",
  "risk.disputes",
  "dev.keys",
  "fin.payouts",
];

export default function App() {
  const [navQuery, setNavQuery] = useState("");
  const [activeKey, setActiveKey] = useState<string>("overview.dashboard");
  const [pinned, setPinned] = useState<string[]>(INITIAL_PINNED);

  const [scope, setScope] = useState("All stores");
  const [range, setRange] = useState("Last 30 days");
  const [mode, setMode] = useState<"Live" | "Test">("Live");

  const filteredNav = useMemo(() => {
    const q = navQuery.trim().toLowerCase();
    if (!q) return NAV;

    return NAV.map((s) => ({
      ...s,
      items: s.items.filter((i) => i.label.toLowerCase().includes(q)),
    })).filter((s) => s.items.length > 0);
  }, [navQuery]);

  const pinnedItems = useMemo(() => {
    const map = new Map<string, NavItem>();
    for (const s of NAV) for (const i of s.items) map.set(i.key, i);
    return pinned.map((k) => map.get(k)).filter(Boolean) as NavItem[];
  }, [pinned]);

  const activeLabel = useMemo(() => {
    for (const s of NAV) {
      const hit = s.items.find((x) => x.key === activeKey);
      if (hit) return hit.label;
    }
    return "Overview";
  }, [activeKey]);

  function togglePin(key: string) {
    setPinned((prev) => (prev.includes(key) ? prev.filter((x) => x !== key) : [key, ...prev].slice(0, 8)));
  }

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "system-ui" }}>
      <Sidebar
        query={navQuery}
        setQuery={setNavQuery}
        sections={filteredNav}
        pinnedItems={pinnedItems}
        pinnedKeys={pinned}
        onTogglePin={togglePin}
        activeKey={activeKey}
        setActiveKey={setActiveKey}
      />

      <div style={{ flex: 1, background: "#f6f7fb", overflow: "auto" }}>
        <div style={{ padding: 20 }}>
          <TopBar
            title={activeLabel}
            scope={scope}
            setScope={setScope}
            range={range}
            setRange={setRange}
            mode={mode}
            setMode={setMode}
          />

          {/* Overview page content (static demo) */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
            <KpiCard title="Processed Volume" value="$1,250,000" delta="+12.4%" subtitle="vs prior period" />
            <KpiCard title="Success Rate" value="96.2%" delta="+0.8pp" subtitle="issuer approvals improving" />
            <KpiCard title="Refund Rate" value="1.8%" delta="-0.2pp" subtitle="stable" />
            <KpiCard title="Tax Collected" value="$82,140" delta="+6.1%" subtitle="indirect tax" />
          </div>

          <div style={{ height: 14 }} />
          
          <DashboardCharts />

          <div style={{ height: 14 }} />

          <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 14 }}>
            <Panel title="Indirect tax snapshot">
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
                <Metric title="Taxable sales" value="$980,000" />
                <Metric title="Non-taxable sales" value="$270,000" />
                <Metric title="Estimated exposure" value="$1,420" tone="warn" />
              </div>
              <div style={{ height: 12 }} />
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <Tag>Top jurisdiction: SG</Tag>
                <Tag>VAT/GST configured: 7/12</Tag>
                <Tag tone="warn">Missing rates: 3</Tag>
              </div>
            </Panel>

            <Panel title="Operational inbox (placeholder)">
              <ActionItem tone="danger" title="Webhook failures detected" meta="23 events failing • last 15 mins" cta="View logs" />
              <ActionItem tone="warn" title="Dispute evidence due soon" meta="2 cases • due in 48h" cta="Open disputes" />
              <ActionItem tone="info" title="Routing suggestion" meta="Enable smart retries for EU cards" cta="Review" />
            </Panel>
          </div>

          <div style={{ height: 14 }} />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <Panel title="Top payment methods (placeholder)">
              <SimpleTable
                headers={["Method", "Volume", "Success", "Fees"]}
                rows={[
                  ["Cards", "$780k", "96.8%", "2.1%"],
                  ["Wallets", "$260k", "97.6%", "1.9%"],
                  ["Bank", "$140k", "98.1%", "0.9%"],
                  ["Local", "$70k", "95.2%", "1.4%"],
                ]}
              />
            </Panel>

            <Panel title="Top markets (placeholder)">
              <SimpleTable
                headers={["Market", "Volume", "Success", "Refunds"]}
                rows={[
                  ["SG / SGD", "$420k", "97.1%", "1.2%"],
                  ["MY / MYR", "$260k", "95.9%", "2.0%"],
                  ["US / USD", "$210k", "96.4%", "1.6%"],
                  ["EU / EUR", "$180k", "95.5%", "2.4%"],
                ]}
              />
            </Panel>
          </div>

          <div style={{ height: 18 }} />
          <FooterHint />
        </div>
      </div>
    </div>
  );
}

function Sidebar(props: {
  query: string;
  setQuery: (v: string) => void;
  sections: NavSection[];
  pinnedItems: NavItem[];
  pinnedKeys: string[];
  onTogglePin: (key: string) => void;
  activeKey: string;
  setActiveKey: (k: string) => void;
}) {
  return (
    <div style={{ width: 300, background: "#0f172a", color: "white", padding: 16, overflow: "auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 14, fontWeight: 900, letterSpacing: 0.2 }}>Merchant Console</div>
        <div style={{ fontSize: 11, opacity: 0.7, border: "1px solid rgba(255,255,255,0.15)", padding: "3px 8px", borderRadius: 999 }}>
          PSP
        </div>
      </div>

      <div style={{ marginTop: 12 }}>
        <input
          value={props.query}
          onChange={(e) => props.setQuery(e.target.value)}
          placeholder="Search navigation…"
          style={{
            width: "100%",
            padding: "10px 12px",
            borderRadius: 10,
            border: "1px solid rgba(255,255,255,0.12)",
            background: "#0b1220",
            color: "white",
            fontSize: 12,
            outline: "none",
          }}
        />
      </div>

      {props.pinnedItems.length > 0 && (
        <div style={{ marginTop: 14 }}>
          <div style={{ fontSize: 11, opacity: 0.7, padding: "6px 6px" }}>Pinned</div>
          {props.pinnedItems.map((i) => (
            <SidebarItem
              key={i.key}
              item={i}
              active={props.activeKey === i.key}
              pinned
              onClick={() => props.setActiveKey(i.key)}
              onPin={() => props.onTogglePin(i.key)}
            />
          ))}
        </div>
      )}

      <div style={{ marginTop: 10 }}>
        {props.sections.map((s) => (
          <SidebarSection
            key={s.title}
            title={s.title}
            items={s.items}
            activeKey={props.activeKey}
            pinnedKeys={props.pinnedKeys}
            onClickItem={(k) => props.setActiveKey(k)}
            onTogglePin={props.onTogglePin}
          />
        ))}
      </div>
    </div>
  );
}

function SidebarSection(props: {
  title: string;
  items: NavItem[];
  activeKey: string;
  pinnedKeys: string[];
  onClickItem: (key: string) => void;
  onTogglePin: (key: string) => void;
}) {
  const [open, setOpen] = useState(true);

  return (
    <div style={{ marginTop: 10 }}>
      <div
        onClick={() => setOpen(!open)}
        style={{
          fontSize: 11,
          opacity: 0.7,
          cursor: "pointer",
          display: "flex",
          justifyContent: "space-between",
          padding: "6px 6px",
          userSelect: "none",
        }}
      >
        <span>{props.title}</span>
        <span>{open ? "▾" : "▸"}</span>
      </div>

      {open &&
        props.items.map((item) => (
          <SidebarItem
            key={item.key}
            item={item}
            active={props.activeKey === item.key}
            pinned={props.pinnedKeys.includes(item.key)}
            onClick={() => props.onClickItem(item.key)}
            onPin={() => props.onTogglePin(item.key)}
          />
        ))}
    </div>
  );
}

function SidebarItem(props: {
  item: NavItem;
  active: boolean;
  pinned: boolean;
  onClick: () => void;
  onPin: () => void;
}) {
  return (
    <div
      style={{
        padding: "8px 10px",
        borderRadius: 10,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: props.active ? "rgba(255,255,255,0.12)" : "transparent",
        color: "rgba(255,255,255,0.92)",
      }}
      onMouseEnter={(e) => {
        if (!props.active) e.currentTarget.style.background = "rgba(255,255,255,0.08)";
      }}
      onMouseLeave={(e) => {
        if (!props.active) e.currentTarget.style.background = "transparent";
      }}
      onClick={props.onClick}
      title={props.item.label}
    >
      <div style={{ display: "flex", gap: 10, alignItems: "center", minWidth: 0 }}>
        <div style={{ width: 20, textAlign: "center" }}>{props.item.icon ?? "•"}</div>
        <div style={{ fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {props.item.label}
        </div>
      </div>

      <div
        onClick={(e) => {
          e.stopPropagation();
          props.onPin();
        }}
        style={{
          fontSize: 12,
          opacity: props.pinned ? 1 : 0.55,
          padding: "2px 6px",
          borderRadius: 8,
          border: "1px solid rgba(255,255,255,0.14)",
          background: props.pinned ? "rgba(255,255,255,0.10)" : "transparent",
        }}
        title={props.pinned ? "Unpin" : "Pin to top"}
      >
        ★
      </div>
    </div>
  );
}

function TopBar(props: {
  title: string;
  scope: string;
  setScope: (v: string) => void;
  range: string;
  setRange: (v: string) => void;
  mode: "Live" | "Test";
  setMode: (v: "Live" | "Test") => void;
}) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: 14,
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
        padding: 14,
        marginBottom: 14,
        position: "sticky",
        top: 12,
        zIndex: 5,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 900, letterSpacing: 0.1 }}>{props.title}</div>
          <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>Last updated: just now</div>
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", justifyContent: "flex-end" }}>
          <SmallInput placeholder="Search…" />
          <DropdownPill value={props.scope} options={["All stores", "Store A", "Store B", "APAC", "EU"]} onChange={props.setScope} />
          <DropdownPill value={props.range} options={["Today", "Last 7 days", "Last 30 days", "MTD", "Custom…"]} onChange={props.setRange} />
          <TogglePill value={props.mode} options={["Live", "Test"]} onChange={props.setMode} />
          <UserPill initials="ST" />
        </div>
      </div>
    </div>
  );
}

function SmallInput({ placeholder }: { placeholder: string }) {
  return (
    <input
      placeholder={placeholder}
      style={{
        padding: "9px 10px",
        borderRadius: 10,
        border: "1px solid rgba(0,0,0,0.10)",
        background: "#fafafa",
        fontSize: 12,
        outline: "none",
        minWidth: 170,
      }}
    />
  );
}

function DropdownPill(props: { value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <div style={{ position: "relative" }}>
      <select
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        style={{
          padding: "9px 10px",
          borderRadius: 999,
          border: "1px solid rgba(0,0,0,0.10)",
          background: "#fafafa",
          fontSize: 12,
          cursor: "pointer",
        }}
      >
        {props.options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

function TogglePill(props: { value: "Live" | "Test"; options: ["Live", "Test"]; onChange: (v: "Live" | "Test") => void }) {
  return (
    <div
      style={{
        display: "flex",
        borderRadius: 999,
        border: "1px solid rgba(0,0,0,0.10)",
        overflow: "hidden",
        background: "#fafafa",
      }}
    >
      {props.options.map((o) => {
        const active = props.value === o;
        return (
          <div
            key={o}
            onClick={() => props.onChange(o)}
            style={{
              padding: "9px 12px",
              fontSize: 12,
              cursor: "pointer",
              background: active ? "#0f172a" : "transparent",
              color: active ? "white" : "#111",
              fontWeight: 700,
            }}
          >
            {o}
          </div>
        );
      })}
    </div>
  );
}

function UserPill({ initials }: { initials: string }) {
  return (
    <div
      title="User"
      style={{
        width: 34,
        height: 34,
        borderRadius: 999,
        background: "#0f172a",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 900,
        fontSize: 13,
      }}
    >
      {initials}
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ background: "white", borderRadius: 14, boxShadow: "0 1px 3px rgba(0,0,0,0.08)", padding: 14 }}>
      <div style={{ fontSize: 13, fontWeight: 900, marginBottom: 10 }}>{title}</div>
      {children}
    </div>
  );
}

function KpiCard(props: { title: string; value: string; delta?: string; subtitle?: string }) {
  return (
    <div style={{ background: "white", borderRadius: 14, boxShadow: "0 1px 3px rgba(0,0,0,0.08)", padding: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
        <div style={{ fontSize: 12, color: "#64748b" }}>{props.title}</div>
        {props.delta && (
          <div style={{ fontSize: 12, color: "#0f172a", fontWeight: 800, background: "#f1f5f9", padding: "4px 8px", borderRadius: 999 }}>
            {props.delta}
          </div>
        )}
      </div>
      <div style={{ fontSize: 26, marginTop: 8, fontWeight: 950 }}>{props.value}</div>
      {props.subtitle && <div style={{ fontSize: 12, color: "#64748b", marginTop: 6 }}>{props.subtitle}</div>}
    </div>
  );
}

function ChartPlaceholder({ height = 200 }: { height?: number }) {
  return (
    <div
      style={{
        height,
        borderRadius: 12,
        background:
          "linear-gradient(135deg, rgba(15,23,42,0.06), rgba(15,23,42,0.02))",
        border: "1px solid rgba(15,23,42,0.08)",
      }}
    />
  );
}

function HintRow({ left, right }: { left: string; right: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontSize: 12, color: "#64748b" }}>
      <span>{left}</span>
      <span>{right}</span>
    </div>
  );
}

function Metric({ title, value, tone }: { title: string; value: string; tone?: "warn" }) {
  return (
    <div
      style={{
        borderRadius: 12,
        border: "1px solid rgba(15,23,42,0.08)",
        background: "#fafafa",
        padding: 12,
      }}
    >
      <div style={{ fontSize: 12, color: "#64748b" }}>{title}</div>
      <div style={{ fontSize: 18, fontWeight: 950, marginTop: 8, color: tone === "warn" ? "#b45309" : "#0f172a" }}>
        {value}
      </div>
    </div>
  );
}

function Tag({ children, tone }: { children: React.ReactNode; tone?: "warn" }) {
  return (
    <div
      style={{
        fontSize: 12,
        padding: "7px 10px",
        borderRadius: 999,
        border: "1px solid rgba(15,23,42,0.10)",
        background: tone === "warn" ? "#fff7ed" : "#f1f5f9",
        color: tone === "warn" ? "#b45309" : "#0f172a",
        fontWeight: 700,
      }}
    >
      {children}
    </div>
  );
}

function ActionItem(props: { tone: "danger" | "warn" | "info"; title: string; meta: string; cta: string }) {
  const toneStyles =
    props.tone === "danger"
      ? { bg: "#fef2f2", border: "#fecaca", text: "#991b1b" }
      : props.tone === "warn"
      ? { bg: "#fff7ed", border: "#fed7aa", text: "#9a3412" }
      : { bg: "#eff6ff", border: "#bfdbfe", text: "#1e3a8a" };

  return (
    <div style={{ borderRadius: 12, border: `1px solid ${toneStyles.border}`, background: toneStyles.bg, padding: 12, marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "center" }}>
        <div style={{ fontWeight: 950, color: toneStyles.text, fontSize: 13 }}>{props.title}</div>
        <button
          style={{
            border: "1px solid rgba(15,23,42,0.10)",
            background: "white",
            borderRadius: 10,
            padding: "7px 10px",
            fontSize: 12,
            cursor: "pointer",
            fontWeight: 800,
          }}
        >
          {props.cta}
        </button>
      </div>
      <div style={{ fontSize: 12, color: "#475569", marginTop: 6 }}>{props.meta}</div>
    </div>
  );
}

function SimpleTable(props: { headers: string[]; rows: string[][] }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
        <thead>
          <tr>
            {props.headers.map((h) => (
              <th
                key={h}
                style={{
                  textAlign: "left",
                  padding: "10px 8px",
                  color: "#64748b",
                  fontWeight: 900,
                  borderBottom: "1px solid #e2e8f0",
                  whiteSpace: "nowrap",
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {props.rows.map((r, idx) => (
            <tr key={idx}>
              {r.map((c, j) => (
                <td key={j} style={{ padding: "10px 8px", borderBottom: "1px solid #f1f5f9", whiteSpace: "nowrap" }}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MiniList({ rows }: { rows: [string, string][] }) {
  return (
    <div style={{ border: "1px solid #eef2f7", borderRadius: 12, overflow: "hidden" }}>
      {rows.map(([l, r], i) => (
        <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", borderTop: i === 0 ? "none" : "1px solid #eef2f7" }}>
          <div style={{ fontSize: 12, color: "#0f172a" }}>{l}</div>
          <div style={{ fontSize: 12, fontWeight: 900, color: "#64748b" }}>{r}</div>
        </div>
      ))}
    </div>
  );
}

function FooterHint() {
  return (
    <div style={{ fontSize: 12, color: "#64748b" }}>
      Static prototype • Mock data • Built for internal reference (merchant console IA + UX)
    </div>
  );
}