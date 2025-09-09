import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          Flowhive Documentation
        </Heading>
        <p className="hero__subtitle">
          Comprehensive guides for building intelligent automations with AI agents, workflows, and deep search capabilities.
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--primary button--lg"
            to="/docs/getting-started/overview">
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}

function FeatureCard({ title, description, link }: { title: string; description: string; link: string }) {
  return (
    <div className={styles.featureCard}>
      <div className={styles.featureCardContent}>
        <h3 className={styles.featureTitle}>{title}</h3>
        <p className={styles.featureDescription}>{description}</p>
        <Link
          className={clsx('button button--secondary', styles.featureButton)}
          to={link}>
          Learn More →
        </Link>
      </div>
    </div>
  );
}

function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          <div className="col col--4">
            <FeatureCard
              title="Agents & Skills"
              description="Create intelligent AI agents with specialized skills for automated task execution and decision making."
              link="/docs/agents/overview"
            />
          </div>
          <div className="col col--4">
            <FeatureCard
              title="Workflows & Automations"
              description="Design powerful automations with our visual workflow builder and connect multiple tools seamlessly."
              link="/docs/workflows/overview"
            />
          </div>
          <div className="col col--4">
            <FeatureCard
              title="Research & Deep Search"
              description="Perform comprehensive research with AI-powered deep search capabilities across multiple data sources."
              link="/docs/research/overview"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="Flowhive Documentation"
      description="Comprehensive guides for building intelligent automations with AI agents, workflows, and deep search capabilities.">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
