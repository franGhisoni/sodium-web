import { Fragment, type ReactNode } from 'react';
import { Layout } from './Layout';
import { ArticleLinks, CaseList, FeatureGrid, PageHero, Rich, SectionHead } from './PageParts';
import { Proceso } from './Proceso';
import { CTA } from './CTA';
import { Faq } from './Faq';
import type { Feature } from '../content/servicios';
import type { Case } from '../content/casos';
import { SERVICE_FAQ } from '../content/serviceFaq';

/** Long-form text: an h2 followed by paragraphs (inline [text](/path) links allowed). */
export interface ProseBlock {
  h2: string;
  paragraphs: string[];
}

export interface ServiceBlock {
  kicker: string;
  title: ReactNode;
  sub?: ReactNode;
  items: Feature[];
}

interface ServicePageProps {
  path: string;
  kicker: string;
  title: ReactNode;
  sub: ReactNode;
  blocks: ServiceBlock[];
  showProcess?: boolean;
  casesTitle: ReactNode;
  cases: Case[];
  articles: string[];
  /** Explanatory text shown after the hero, before the feature blocks. */
  prose?: ProseBlock[];
  /** FAQ heading; the questions come from SERVICE_FAQ for this path. */
  faqTitle?: ReactNode;
}

/** Template for the service pages: hero, text, content blocks, process, cases, FAQ, guides, CTA. */
export function ServicePage({ path, kicker, title, sub, blocks, showProcess, casesTitle, cases, articles, prose, faqTitle }: ServicePageProps) {
  const faq = SERVICE_FAQ[path];
  return (
    <Layout>
      <PageHero path={path} kicker={kicker} title={title} sub={sub} />
      {prose && (
        <section className="section section--page">
          <div className="section-inner">
            <div className="prose">
              {prose.map((b) => (
                <Fragment key={b.h2}>
                  <h2>{b.h2}</h2>
                  {b.paragraphs.map((t) => <p key={t}><Rich text={t} /></p>)}
                </Fragment>
              ))}
            </div>
          </div>
        </section>
      )}
      {blocks.map((b) => (
        <section className="section section--page" key={b.kicker}>
          <div className="section-inner">
            <SectionHead kicker={b.kicker} title={b.title} sub={b.sub} />
            <FeatureGrid items={b.items} />
          </div>
        </section>
      ))}
      {showProcess && <Proceso />}
      <section className="section section--page" id="casos">
        <div className="section-inner">
          <SectionHead
            kicker="CASOS DE ÉXITO"
            title={casesTitle}
            sub={<>Proyectos reales en producción. <a className="text-link" href="/casos-de-exito">Ver todos los casos de éxito</a>.</>}
          />
          <CaseList cases={cases} />
        </div>
      </section>
      {faq && <Faq items={faq} title={faqTitle ?? <>Preguntas <em>frecuentes.</em></>} />}
      <section className="section section--page">
        <div className="section-inner">
          <SectionHead kicker="RECURSOS" title={<>Guías para <em>decidir mejor.</em></>} />
          <ArticleLinks slugs={articles} />
        </div>
      </section>
      <CTA />
    </Layout>
  );
}
