import { calculateFeedbackScore, demoFeedback } from "@/lib/feedback";

const metrics = [
  { label: "Open feedback", value: "142", change: "+18 this month" },
  { label: "Planned", value: "24", change: "6 high impact" },
  { label: "In progress", value: "11", change: "4 shipping soon" },
  { label: "Response rate", value: "92%", change: "+7.4% vs last month" },
];

export default function Dashboard() {
  return (
    <main>
      <aside className="sidebar">
        <div className="brand"><span className="brandMark">S</span><span>SignalDesk</span></div>
        <nav aria-label="Primary navigation">
          <a className="active" href="#overview">Overview</a>
          <a href="#feedback">Feedback <span>142</span></a>
          <a href="#roadmap">Roadmap</a>
          <a href="#customers">Customers</a>
        </nav>
        <div className="workspace"><div className="avatar">OH</div><div><strong>Acme Labs</strong><small>Product workspace</small></div></div>
      </aside>

      <section className="content" id="overview">
        <header><div><p className="eyebrow">PRODUCT INTELLIGENCE</p><h1>Good morning, Oktay</h1><p>Here is what your customers are asking for.</p></div><button>+ Add feedback</button></header>
        <div className="metrics">{metrics.map((metric) => <article key={metric.label}><p>{metric.label}</p><strong>{metric.value}</strong><small>{metric.change}</small></article>)}</div>

        <section className="panel" id="feedback">
          <div className="panelHeader"><div><h2>Priority inbox</h2><p>Ranked by impact, urgency and customer demand.</p></div><a href="#all">View all feedback →</a></div>
          <div className="tableWrap"><table><thead><tr><th>Request</th><th>Category</th><th>Status</th><th>Votes</th><th>Score</th></tr></thead><tbody>
            {demoFeedback.map((item) => <tr key={item.id}><td><strong>{item.title}</strong><small>{item.priority.toLowerCase()} priority</small></td><td><span className="tag">{item.category.toLowerCase()}</span></td><td><span className={`status ${item.status.toLowerCase()}`}>{item.status.replace("_", " ").toLowerCase()}</span></td><td>{item.votes}</td><td><strong>{calculateFeedbackScore(item.votes, item.priority, item.status)}</strong></td></tr>)}
          </tbody></table></div>
        </section>

        <section className="insight"><div className="spark">✦</div><div><p className="eyebrow">WEEKLY INSIGHT</p><h2>Enterprise requests are gaining momentum</h2><p>Mentions of SSO, audit logs and custom roles increased 34% this week. Consider moving enterprise controls into your next planning cycle.</p></div><button className="secondary">Open report</button></section>
      </section>
    </main>
  );
}
