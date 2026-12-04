import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { ARTICLES } from "../data/editorial.js";
import { useLanguage } from "../context/LanguageContext.jsx";

export function ArticlesPage() {
  const { t } = useLanguage();

  return (
    <main className="paper-texture min-h-screen py-16 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
            {t("articles.badge")}
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#2B2623] mt-2">
            {t("articles.title")}
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ARTICLES.map((article) => (
            <article
              key={article.id}
              className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl overflow-hidden flex flex-col"
            >
              <Link to={`/articles/${article.id}`} className="aspect-[16/10] block">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </Link>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#B85E40] font-semibold">
                    {article.category} · {article.readTime}
                  </span>
                  <h2 className="font-serif text-2xl text-[#2B2623] mt-2">
                    {article.title}
                  </h2>
                  <p className="text-sm text-[#77736F] mt-2">{article.excerpt}</p>
                </div>
                <Link
                  to={`/articles/${article.id}`}
                  className="text-xs uppercase tracking-[0.16em] font-semibold text-[#33394C] hover:text-[#B85E40]"
                >
                  {t("articles.readMore")}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

export function ArticleDetailPage() {
  const { id } = useParams();
  const { t } = useLanguage();
  const article = ARTICLES.find((a) => String(a.id) === String(id)) || ARTICLES[0];

  return (
    <main className="paper-texture min-h-screen py-16 px-6 sm:px-8">
      <article className="max-w-3xl mx-auto bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8 sm:p-12 space-y-6">
        <Link
          to="/articles"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#77736F] hover:text-[#B85E40]"
        >
          <ArrowLeft className="w-4 h-4" /> {t("articles.back")}
        </Link>
        <span className="block text-xs uppercase tracking-[0.18em] text-[#B85E40] font-semibold">
          {article.category} · {article.date} · {article.readTime}
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#2B2623] leading-tight">
          {article.title}
        </h1>
        <img
          src={article.image}
          alt={article.title}
          className="rounded-xl w-full aspect-[16/9] object-cover"
        />
        <div className="space-y-4 text-base text-[#2B2623]/90 leading-relaxed">
          {article.content.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </article>
    </main>
  );
}
