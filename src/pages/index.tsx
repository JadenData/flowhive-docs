import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function Home(): JSX.Element {
  return (
    <Layout title="Flowhive Documentation" description="Product docs for Flowhive">
      <style>{`
        :root {
          /* Flowhive brand variables (from your palette) */
          --fh-primary:    #222223;
          --fh-secondary:  #F5A825; /* accent / buttons / links */
          --fh-success:    #222223;
          --fh-warning:    #D9C575;
          --fh-destructive:#EB6249;
          --fh-info:       #636363;
          --fh-black:      #000000;
          --fh-white:      #FFFFFF;
          --fh-paper:      #DBD8CF;

          /* Docusaurus theme hooks to keep things consistent */
          --ifm-color-primary: var(--fh-secondary);
        }

        .fh-hero {
          position: relative;
          overflow: hidden;
          padding: 6rem 0 4.5rem;
          background:
            radial-gradient(60% 60% at 50% 35%,
              color-mix(in oklab, var(--fh-secondary) 18%, transparent),
              transparent 60%),
            var(--fh-white);
        }
        .fh-hero-inner {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 1.25rem;
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 2rem;
          align-items: center;
        }
        .fh-hero h1 {
          margin: 0 0 1rem 0;
          font-size: clamp(2.25rem, 4vw, 3.25rem);
          line-height: 1.1;
          color: var(--fh-primary);
          letter-spacing: -0.02em;
        }
        .fh-hero p {
          margin: 0 0 1.75rem 0;
          font-size: 1.125rem;
          color: color-mix(in oklab, var(--fh-primary) 85%, #666 15%);
        }
        .fh-cta {
          display: flex;
          gap: .75rem;
          flex-wrap: wrap;
        }
        .fh-btn {
          display: inline-flex;
          align-items: center;
          gap: .5rem;
          padding: .7rem 1.1rem;
          border-radius: 10px;
          text-decoration: none;
          font-weight: 600;
          border: 1px solid transparent;
        }
        .fh-btn--primary {
          background: var(--fh-secondary);
          color: #111;
          border-color: color-mix(in oklab, var(--fh-secondary) 70%, #000 30%);
        }
        .fh-btn--ghost {
          background: var(--fh-white);
          color: var(--fh-primary);
          border-color: color-mix(in oklab, var(--fh-primary) 18%, transparent);
        }

        .fh-hex {
          width: 56px;
          height: 56px;
          color: var(--fh-secondary);
          opacity: .9;
        }

        .fh-section {
          max-width: 1100px;
          margin: 0 auto;
          padding: 3rem 1.25rem 4rem;
        }
        .fh-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
        }
        @media (max-width: 900px) {
          .fh-hero-inner { grid-template-columns: 1fr; }
          .fh-grid { grid-template-columns: 1fr; }
        }
        .fh-card {
          background: var(--fh-paper);
          border: 1px solid color-mix(in oklab, var(--fh-primary) 12%, transparent);
          border-radius: 12px;
          padding: 1.1rem;
          transition: transform .15s ease, box-shadow .15s ease, border-color .15s ease;
        }
        .fh-card:hover {
          transform: translateY(-2px);
          border-color: color-mix(in oklab, var(--fh-secondary) 35%, transparent);
          box-shadow: 0 10px 30px rgba(0,0,0,.08);
        }
        .fh-card h3 {
          margin: .25rem 0 .35rem;
          font-size: 1.05rem;
          display: flex;
          align-items: center;
          gap: .5rem;
        }
        .fh-card p {
          margin: 0;
          color: color-mix(in oklab, var(--fh-primary) 80%, #666 20%);
          font-size: .98rem;
        }
        .fh-card a {
          color: var(--fh-primary);
          text-decoration: none;
        }
        .fh-kicker {
          font-size: .75rem;
          font-weight: 700;
          letter-spacing: .12em;
          color: color-mix(in oklab, var(--fh-primary) 60%, #888 40%);
          text-transform: uppercase;
        }
        .fh-list {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: .75rem 1rem;
          margin-top: .25rem;
        }
        @media (max-width: 900px) {
          .fh-list { grid-template-columns: 1fr; }
        }
        .fh-list a {
          display: inline-flex;
          align-items: center;
          gap: .35rem;
          text-decoration: none;
          color: var(--fh-primary);
        }
        .fh-dot {
          width: .55rem;
          height: .55rem;
          border-radius: 50%;
          background: var(--fh-secondary);
          display: inline-block;
        }
        .fh-subtle {
          color: color-mix(in oklab, var(--fh-primary) 70%, #777 30%);
        }
      `}</style>

      <header className="fh-hero">
        <div className="fh-hero-inner">
          <div>
            <div className="fh-kicker">Flowhive</div>
            <h1>Documentation</h1>
            <p>
              Build, orchestrate, and ship agentic workflows. Learn the core
              concepts, integrate data sources, and automate research and content
              operations at scale.
            </p>
            <div className="fh-cta">
              <Link className="fh-btn fh-btn--primary" to="/docs/getting-started/overview">
                Get started
              </Link>
              <Link className="fh-btn fh-btn--ghost" to="/docs/agents/overview">
                Agents & Skills
              </Link>
            </div>
          </div>

          <div style={{display:'flex', justifyContent:'center'}}>
            {/* Inline hexagon mark */}
            <svg className="fh-hex" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M9.5 3.134a3 3 0 0 1 5 0l4.134 7.16a3 3 0 0 1 0 2.912L14.5 20.366a3 3 0 0 1-5 0L5.366 13.206a3 3 0 0 1 0-2.912L9.5 3.134Zm2.5 3.383a1 1 0 0 0-.866.5L8.5 12a1 1 0 0 0 0 1l2.634 4.983a1 1 0 0 0 1.732 0L15.5 13a1 1 0 0 0 0-1l-2.634-4.983a1 1 0 0 0-.866-.5Z"/>
            </svg>
          </div>
        </div>
      </header>

      <main>
        <section className="fh-section">
          <div className="fh-grid">
            <article className="fh-card">
              <h3>Agents & Skills</h3>
              <p className="fh-subtle">
                Create planner/executor agents, wire skills, prompts, and guardrails.
              </p>
              <p style={{marginTop:'.6rem'}}>
                <Link to="/docs/agents/overview">Open the guide →</Link>
              </p>
            </article>

            <article className="fh-card">
              <h3>Workflows & Automations</h3>
              <p className="fh-subtle">
                Compose multi-step flows with triggers, schedules, and human-in-the-loop.
              </p>
              <p style={{marginTop:'.6rem'}}>
                <Link to="/docs/workflows/overview">Design a workflow →</Link>
              </p>
            </article>

            <article className="fh-card">
              <h3>Research & Deep Search</h3>
              <p className="fh-subtle">
                Configure web research, citations, budgets, and depth limits for reliability.
              </p>
              <p style={{marginTop:'.6rem'}}>
                <Link to="/docs/research/overview">Run deep research →</Link>
              </p>
            </article>
          </div>
        </section>

        <section className="fh-section" style={{paddingTop:'0'}}>
          <div className="fh-grid" style={{gridTemplateColumns:'2fr 1fr 1fr'}}>
            <article className="fh-card">
              <div className="fh-kicker">Start here</div>
              <h3>Getting Started</h3>
              <div className="fh-list">
                <Link to="/docs/getting-started/overview"><span className="fh-dot" />Overview</Link>
                <Link to="/docs/getting-started/quickstart"><span className="fh-dot" />Quickstart</Link>
                <Link to="/docs/knowledge-bases/overview"><span className="fh-dot" />Knowledge Bases</Link>
                <Link to="/docs/integrations/overview"><span className="fh-dot" />Integrations</Link>
              </div>
            </article>

            <article className="fh-card">
              <div className="fh-kicker">Reference</div>
              <h3>Security & Billing</h3>
              <div className="fh-list">
                <Link to="/docs/security/overview"><span className="fh-dot" />Security</Link>
                <Link to="/docs/billing/credits-and-pricing"><span className="fh-dot" />Credits & Pricing</Link>
              </div>
            </article>

            <article className="fh-card">
              <div className="fh-kicker">Updates</div>
              <h3>What’s new</h3>
              <p className="fh-subtle" style={{marginBottom:'.6rem'}}>Latest improvements and fixes.</p>
              <Link to="/docs/changelog/2025-09">Changelog →</Link>
            </article>
          </div>
        </section>
      </main>
    </Layout>
  );
}
