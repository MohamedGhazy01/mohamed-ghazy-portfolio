import { ArrowRight, CreditCard, Database, Globe2, Server } from "lucide-react";

export function ArchitectureDiagram({ labels, nodes }: { labels: string[]; nodes: string[] }) {
  const icons = [Globe2, Server, Database, CreditCard];
  return <div className="architecture-flow" aria-label={labels.join(" → ")}>
    {nodes.map((node, i) => {
      const Icon = icons[i];
      return <div className="architecture-step" key={node}>
        <div className="architecture-node card"><Icon aria-hidden="true" /><span className="architecture-label">{labels[i]}</span><strong>{node}</strong></div>
        {i < nodes.length - 1 && <ArrowRight className="architecture-arrow" aria-hidden="true" />}
      </div>;
    })}
  </div>;
}
