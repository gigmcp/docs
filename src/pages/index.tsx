import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import CodeBlock from '@theme/CodeBlock';

function ConvergenceMark() {
  return (
    <svg
      className="gig-hero__mark"
      viewBox="0 0 1024 1024"
      fill="none"
      stroke="currentColor"
      strokeWidth="14"
      strokeLinecap="round"
      role="img"
      aria-label="Gig'MCP mark"
    >
      <line x1="375" y1="325" x2="820" y2="512" />
      <line x1="430" y1="427" x2="820" y2="512" />
      <line x1="215" y1="512" x2="820" y2="512" />
      <line x1="430" y1="597" x2="820" y2="512" />
      <line x1="375" y1="699" x2="820" y2="512" />
    </svg>
  );
}

const FEATURES: {title: string; body: string}[] = [
  {
    title: 'Kernel-enforced sandboxes',
    body: 'Every community MCP server runs inside bubblewrap with user, PID, mount, and network namespaces, seccomp filters, Landlock, and cgroups. Untrusted code never touches your host.',
  },
  {
    title: 'Credentials stay outside',
    body: 'API keys live in an envelope-encrypted vault and are injected by the egress proxy only on HTTPS calls to allowlisted domains. The key never enters the sandbox.',
  },
  {
    title: 'Signed registry',
    body: 'Servers ship as digest-pinned OCI images with PR-gated entitlement manifests. The gateway verifies a signed index before anything runs.',
  },
  {
    title: 'One MCP endpoint',
    body: 'Aggregate every server behind a single MCP endpoint per profile. Route tools, manage users with OIDC, and audit everything from the dashboard.',
  },
  {
    title: 'Egress allowlists',
    body: 'Each server declares exactly which domains it may reach. The built-in MITM proxy enforces the allowlist by network-namespace identity.',
  },
  {
    title: 'Self-hosted & open source',
    body: 'AGPL-3.0 gateway, Apache-2.0 schema. Run the whole stack on your homelab or VPS with a single docker compose up.',
  },
];

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="Security-first MCP gateway"
      description={siteConfig.tagline}>
      <main>
        <header className="gig-hero">
          <ConvergenceMark />
          <h1 className="gig-hero__title">Gig&rsquo;MCP</h1>
          <p className="gig-hero__tagline">{siteConfig.tagline}</p>
          <div className="gig-hero__buttons">
            <Link className="gig-btn gig-btn--primary" to="/docs/getting-started/quickstart">
              Get started
            </Link>
            <Link className="gig-btn gig-btn--secondary" to="/docs/architecture/security-model">
              Security model
            </Link>
          </div>
        </header>

        <section className="gig-features">
          <div className="gig-features__grid">
            {FEATURES.map((f) => (
              <div key={f.title} className="gig-feature">
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="gig-quickstart">
          <div className="gig-quickstart__inner">
            <h2>Up and running in one command</h2>
            <CodeBlock language="bash">
              {`git clone https://github.com/gigmcp/gigmcp.git && cd gigmcp
GIG_BEARER_TOKEN=$(openssl rand -hex 32) \\
GIG_MASTER_KEY=$(openssl rand -hex 32) \\
docker compose up --build -d`}
            </CodeBlock>
          </div>
        </section>
      </main>
    </Layout>
  );
}
