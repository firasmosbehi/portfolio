import Link from 'next/link';

const projects = [
  {
    name: 'taskboard-kubernetes',
    desc: 'Production-grade EKS platform built from scratch: ArgoCD GitOps, Gateway API on an AWS ALB, Terraform for all infra, full observability stack.',
    tags: 'kubernetes / aws eks / argocd / terraform',
    study: '/blog/gitops-argocd-practical-guide',
  },
  {
    name: 'envguard',
    desc: 'Go CLI that validates .env files against declarative YAML schemas — misconfiguration fails in CI, not in prod.',
    tags: 'go / cli / security',
    study: '/blog/envguard-dotenv-validation',
  },
  {
    name: 'optimized-dockerfiles',
    desc: 'Hardened multi-stage Dockerfiles for 10+ frameworks — images up to 90% smaller, non-root, minimal attack surface.',
    tags: 'docker / supply-chain / security',
    study: '/blog/docker-image-optimization-case-study',
  },
  {
    name: 'revolut-mcp',
    desc: 'Go MCP server for the Revolut Business API — read-only by default; payment operations require explicit approval.',
    tags: 'go / mcp / least-privilege',
    study: null,
  },
];

export default function SelectedWork() {
  return (
    <section aria-labelledby="work-title" className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 sm:pt-28">
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
        <h2 id="work-title" className="text-3xl font-semibold tracking-tight">
          <span className="font-mono text-sm font-medium text-accent mr-3.5 align-middle">01</span>
          Selected work
        </h2>
        <Link href="/projects" className="font-mono text-[13px] text-muted hover:text-accent transition-colors">
          all projects <span aria-hidden="true">→</span>
        </Link>
      </div>
      <ul className="grid sm:grid-cols-2 gap-px bg-line border border-line rounded-xl overflow-hidden">
        {projects.map((p, i) => (
          <li key={p.name} className="bg-bg hover:bg-surface transition-colors">
            <div className="group p-7 flex flex-col gap-3.5 h-full min-h-56">
              <span aria-hidden="true" className="flex justify-between font-mono text-xs text-muted">
                <span>{String(i + 1).padStart(2, '0')}</span>
                <span>github ↗</span>
              </span>
              <a
                href={`https://github.com/firasmosbehi/${p.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[22px] font-semibold tracking-tight group-hover:text-accent transition-colors"
              >
                {p.name}
              </a>
              <span className="text-[15px] leading-relaxed text-muted grow">{p.desc}</span>
              <span className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-muted">{p.tags}</span>
                {p.study ? (
                  <Link
                    href={p.study}
                    className="font-mono text-xs text-accent hover:underline shrink-0"
                  >
                    case study →
                  </Link>
                ) : null}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
