import {Mast,essays,model,stone,covers} from '../components/Chapters'
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BRAND } from '../config/brand';
import {
  getJournalArticleBySlug,
  JOURNAL_ARTICLES,
} from '../data/studioContent';
import { buildHref } from '../lib/router';
import { JournalDiagram } from '../components/ArchitecturalDiagrams';

interface JournalPageProps {
  activeSlug?: string;
  onNavigate: (path: string) => void;
}

export function JournalPage({ activeSlug, onNavigate }: JournalPageProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  if (activeSlug) {
    const article = getJournalArticleBySlug(activeSlug);
    if (!article) {
      return (
        <div className="mx-auto max-w-[1360px] px-5 pb-24 pt-36 sm:px-8 lg:px-12">
          <p className="text-xs font-medium text-[#e6c393]">Article Not Found</p>
          <h1 className="mt-2 font-serif text-4xl text-[#f6eee1]">
            This editorial essay could not be located.
          </h1>
          <button
            type="button"
            onClick={() => onNavigate('/journal')}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 bg-[#393228] px-6 py-3 text-sm text-[#F9F7F2]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Journal</span>
          </button>
        </div>
      );
    }

    const otherArticles = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug);

    return (
      <article className="book Journal">
        <Mast src={essays[JOURNAL_ARTICLES.indexOf(article)]} label={article.category+' / '+article.readTime} title={article.title} summary={article.excerpt}><div className="backlinks"><a href="#/journal">← All essays</a></div></Mast>

        <div className="mx-auto max-w-[920px] px-5 py-14 sm:px-8 lg:py-20">
          <JournalDiagram type={article.diagramKey} />

          <div className="mt-10 border-y border-[#efdebf]/12 py-6">
            <p className="text-xs font-semibold tracking-[0.06em] text-[#e6c393]">
              Key Architectural Reflections
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#f6eee1]">
              {article.keyTakeaways.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </div>

          <div className="mt-12 space-y-12">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-3xl text-[#f6eee1]">{section.heading}</h2>
                <div className="mt-4 space-y-5 text-base leading-[1.82] text-[#c3bfb6]">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-14 border border-[#efdebf]/12 bg-[#282a27]/45 p-6 text-xs leading-relaxed text-[#c3bfb6]">
            <p className="font-medium text-[#f6eee1]">Educational Content Notice</p>
            <p className="mt-1">
              This original essay is provided for conceptual architectural appreciation as part of
              the Forma Atelier demonstration ({BRAND.disclosureAttribution}). It does not constitute
              structural engineering, building-code compliance, or safety-critical construction advice.
            </p>
          </div>

          {/* Continue Reading */}
          <div className="mt-16 border-t border-[#efdebf]/12 pt-10">
            <h2 className="font-serif text-2xl text-[#f6eee1]">Further Reading</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {otherArticles.map((other) => (
                <a
                  key={other.slug}
                  href={buildHref(`/journal/${other.slug}`)}
                  onClick={(e) => handleLink(e, `/journal/${other.slug}`)}
                  className="group block border border-[#efdebf]/12 bg-[#1b1e1d] p-6 transition-colors hover:border-[#8B7257]"
                >
                  <p className="text-xs text-[#c3bfb6] tabular-nums">
                    {other.index} · {other.category} · {other.readTime}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-[#f6eee1] group-hover:text-[#e6c393]">
                    {other.title}
                  </h3>
                </a>
              ))}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="book Journal">
      <Mast src={covers[2]} title="The journal" label="Studio essays" summary="Observations on daylight, the way materials age and the habits that give a room its shape."/>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            {JOURNAL_ARTICLES.map((article,i) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between border border-[#efdebf]/12 bg-[#1b1e1d] p-6 sm:p-8"
              >
                <div>
                  <a className="window" href={"#/journal/"+article.slug} aria-label={article.title}><img src={essays[i]} alt=""/></a>
                  <div className="mt-6 flex items-center gap-2 text-xs text-[#c3bfb6] tabular-nums">
                    <span>{article.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <a
                    href={buildHref(`/journal/${article.slug}`)}
                    onClick={(e) => handleLink(e, `/journal/${article.slug}`)}
                    className="mt-3 block font-serif text-3xl leading-snug text-[#f6eee1] transition-colors hover:text-[#e6c393]"
                  >
                    {article.title}
                  </a>
                  <p className="mt-3 text-sm leading-relaxed text-[#c3bfb6]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-8 border-t border-[#efdebf]/10 pt-5">
                  <a
                    href={buildHref(`/journal/${article.slug}`)}
                    onClick={(e) => handleLink(e, `/journal/${article.slug}`)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#f6eee1] underline decoration-[#8B7257] underline-offset-4 hover:text-[#e6c393]"
                  >
                    <span>Read Full Essay</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
