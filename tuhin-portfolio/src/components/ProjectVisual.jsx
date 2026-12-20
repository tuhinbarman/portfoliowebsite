import { ArrowUpRight } from 'lucide-react'

function FlowVisual({ label, steps, caption }) {
  return (
    <div className="flow-card">
      <span className="flow-label">{label}</span>
      {steps.map((step, index) => (
        <div className="flow-row" key={step}>
          <i>0{index + 1}</i><b>{step}</b>
          {index < steps.length - 1 ? <ArrowUpRight size={14} /> : <span className="flow-check">✓</span>}
        </div>
      ))}
      <div className="flow-foot"><span>{caption}</span></div>
    </div>
  )
}

function ScrapInwardingVisual() {
  return (
    <div className="dashboard-card">
      <div className="dash-head"><span>SCRAP INWARDING</span><span>PERFORMANCE</span></div>
      <div className="dash-number">40<span>%</span></div>
      <p>reduced API response latency</p>
      <div className="dash-chart" aria-hidden="true">{Array.from({ length: 12 }, (_, index) => <i key={index} />)}</div>
      <div className="dash-foot"><span>REDIS CACHING</span><span>LATENCY</span></div>
    </div>
  )
}

export default function ProjectVisual({ type }) {
  return (
    <div className={`project-visual visual-${type}`}>
      <div className="visual-grid" />
      {type === 'part-numbering' && (
        <FlowVisual label="PART CREATION FLOW" steps={['Request', 'Generate', 'SAP handoff']} caption="API WORKFLOW · CONNECTED" />
      )}
      {type === 'scrap-inwarding' && <ScrapInwardingVisual />}
      {type === 'youtube-pipeline' && (
        <FlowVisual label="YOUTUBE TRENDING DATA" steps={['Ingest CSV and JSON', 'Transform with PySpark', 'Query Parquet in Athena']} caption="AWS BATCH PIPELINE" />
      )}
      <span className="visual-note">ILLUSTRATIVE VISUAL</span>
    </div>
  )
}
