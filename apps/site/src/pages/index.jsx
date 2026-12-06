import Link from '@docusaurus/Link';
import CodeBlock from '@theme/CodeBlock';
import Layout from '@theme/Layout';

export default function Home() {
  return (
    <Layout title="Tools for Playwright Testing" description="AI Matchers checks user-visible text in Playwright tests with an LLM judge.">
      <main className="home">
        <div className="home__inner">
          <header className="home__hero">
            <h1><span className="text-accent">Tools</span> for Playwright Testing</h1>
            <p className="home__intro">
              Start with AI Matchers: use an LLM to check whether text shown in your app meets a
              plain-language criterion in a Playwright test.
            </p>
          </header>

          <section className="home__projects" aria-label="Playwright tools">
            <article className="tool-card">
              <div className="tool-card__content">
                <h2>AI Matchers</h2>
                <p>
                  Library of custom Playwright matchers for <span className="tool-card__term text-accent">LLM-as-a-Judge</span> evaluations.
                  <span className="tool-card__conclusion">
                    <svg
                      className="tool-card__conclusion-marker"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                    <span>Build your <span className="tool-card__term text-accent">Evaluation Harness</span> on Playwright.</span>
                  </span>
                </p>
                <Link className="tool-card__link" to="/docs/introduction">
                  Explore AI Matchers
                </Link>
              </div>
              <div className="tool-card__example" aria-label="Example Playwright assertion">
                <CodeBlock language="ts">{`// aiText = 'Hello' | 'Hi' | ...
await expect(aiText).toMatchAIText(
  'Greets the user.'
);`}</CodeBlock>
              </div>
            </article>
          </section>
        </div>
      </main>
    </Layout>
  );
}
