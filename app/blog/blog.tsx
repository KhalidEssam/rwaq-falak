import Image from "next/image";
import { notFound } from "next/navigation";
import { Languages } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PublicationBody } from "@/components/Publication";
import { siteConfig } from "@/content/site-config";
import { blogCards, publications } from "@/lib/cms/posts";
import { buildPageMetadata, type PageMetadataInput } from "@/lib/metadata";
import styles from "./blog.module.css";

const archive = { en: "/blog", ar: "/blog/ar" };
type Pair = typeof archive;
const isArabic = (slug: string) => slug.endsWith("-ar");
const language = (ar: boolean) =>
  ar ? { lang: "ar", dir: "rtl" } : { lang: "en", dir: "ltr" };

function localized(input: PageMetadataInput, arabic: boolean, pair?: Pair) {
  const meta = buildPageMetadata(input);
  if (pair && meta.alternates) {
    meta.alternates.languages = { ...pair, "x-default": pair.en };
  }
  meta.openGraph = {
    ...meta.openGraph,
    locale: arabic ? "ar_EG" : "en_US",
    alternateLocale: pair ? [arabic ? "en_US" : "ar_EG"] : undefined,
  };
  return meta;
}

const intro = {
  en: "Practical guides to payments, e-commerce, design and AI for teams building software in Egypt.",
  ar: "أدلة عملية لفرق البرمجيات وأصحاب المتاجر في مصر عن الدفع الإلكتروني والتجارة والتصميم والذكاء الاصطناعي.",
};

export function indexMetadata(ar: boolean) {
  const lang = ar ? "ar" : "en";
  return localized(
    {
      title: ar
        ? "مدونة رواق فلك للتقنية والتجارة الإلكترونية في مصر"
        : "Blog on Egyptian tech, design and e-commerce",
      path: archive[lang],
      description: intro[lang],
    },
    ar,
    archive,
  );
}

async function article(slug: string) {
  const [[post], cards] = await Promise.all([
    publications("blog", slug),
    blogCards(),
  ]);
  if (!post) notFound();
  const ar = isArabic(slug);
  const base = ar ? slug.slice(0, -3) : slug;
  const paired =
    !post.data.hidden &&
    cards.some((c) => c.slug === (ar ? base : base + "-ar"));
  const pair = paired
    ? { en: "/blog/" + base, ar: "/blog/" + base + "-ar" }
    : undefined;
  const related = cards
    .filter((c) => c.slug !== slug && isArabic(c.slug) === ar)
    .slice(0, 2);
  const description =
    post.data.description || post.data.summary || post.body.slice(0, 160);
  const cover = post.data.images?.[0];
  return { post, description, cover, ar, pair, related, path: "/blog/" + slug };
}

export async function articleMetadata(slug: string) {
  const { post, path, description, cover, ar, pair } = await article(slug);
  const meta = localized(
    {
      title: post.data.seo || post.title,
      description,
      path,
      indexable: !post.data.hidden,
    },
    ar,
    pair,
  );
  const images =
    cover && siteConfig.productionUrl && !post.data.hidden
      ? [
          {
            url: new URL("/media/" + cover.id, siteConfig.productionUrl),
            alt: cover.alt,
            type: "image/webp",
          },
        ]
      : meta.openGraph?.images;
  meta.openGraph = {
    ...meta.openGraph,
    type: "article",
    images,
    publishedTime: new Date(post.published).toISOString(),
    authors: [siteConfig.companyName],
  };
  meta.twitter = { ...meta.twitter, images };
  return meta;
}

function Switch({ ar, pair }: { ar: boolean; pair: Pair }) {
  const lang = ar ? "en" : "ar";
  return (
    <a
      lang={lang}
      hrefLang={lang}
      href={pair[lang]}
      className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-brand-border px-5 font-semibold text-brand-iris hover:bg-brand-surface"
    >
      <Languages size={18} aria-hidden /> {ar ? "English" : "العربية"}
    </a>
  );
}

function Stamp({ value, ar }: { value: string; ar: boolean }) {
  const date = new Date(value);
  return (
    <time
      className="font-semibold text-brand-iris"
      dateTime={date.toISOString()}
    >
      {date.toLocaleDateString(ar ? "ar-EG" : "en-GB", {
        dateStyle: "long",
        timeZone: "Africa/Cairo",
      })}
    </time>
  );
}

type Cards = Awaited<ReturnType<typeof blogCards>>;

function Stories({ cards, lead = false }: { cards: Cards; lead?: boolean }) {
  return (
    <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
      {cards.map(({ slug, title, summary, cover, published }, i) => {
        const first = lead && i === 0;
        return (
          <article
            key={slug}
            className={
              first ? "border-b border-brand-border pb-12 md:col-span-2" : ""
            }
          >
            <a
              href={"/blog/" + slug}
              className={
                "group block " +
                (first && cover
                  ? "md:grid md:grid-cols-[1.2fr_1fr] md:items-center md:gap-10"
                  : "")
              }
            >
              {cover && (
                <div className="overflow-hidden rounded-3xl bg-brand-surface">
                  <Image
                    unoptimized
                    src={"/media/" + cover.id}
                    alt={cover.alt}
                    width={1200}
                    height={630}
                    loading={first ? "eager" : "lazy"}
                    className="aspect-[120/63] w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
                  />
                </div>
              )}
              <div className={first ? "mt-5 md:mt-0" : "mt-5"}>
                <Stamp value={published} ar={isArabic(slug)} />
                <h2
                  className={
                    "mt-2 text-balance tracking-tight group-hover:text-brand-iris " +
                    (first ? "text-3xl lg:text-5xl" : "text-3xl")
                  }
                >
                  {title}
                </h2>
                {summary && <p className="mt-3 text-lg">{summary}</p>}
              </div>
            </a>
          </article>
        );
      })}
    </div>
  );
}

export async function BlogIndex({ arabic }: { arabic: boolean }) {
  const cards = (await blogCards()).filter((c) => isArabic(c.slug) === arabic);
  return (
    <Container>
      <section {...language(arabic)} className={styles.page}>
        <div className="flex items-center justify-between gap-4">
          <h1 className="page-hero-heading">{arabic ? "المدونة" : "Blog"}</h1>
          <Switch ar={arabic} pair={archive} />
        </div>
        <p className="hero-lead mt-4 mb-12 max-w-2xl">
          {intro[arabic ? "ar" : "en"]}
        </p>
        {cards.length ? (
          <Stories cards={cards} lead />
        ) : (
          <p>
            {arabic ? "ترقّبوا مقالاتنا القادمة." : "New articles coming soon."}
          </p>
        )}
      </section>
    </Container>
  );
}

export async function BlogArticle({ slug }: { slug: string }) {
  const { post, description, cover, ar, related, path, pair } =
    await article(slug);
  const base = siteConfig.productionUrl;
  const organization = {
    "@type": "Organization",
    name: siteConfig.companyName,
    url: base,
  };
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description,
    inLanguage: ar ? "ar" : "en",
    mainEntityOfPage: base + path,
    datePublished: new Date(post.published).toISOString(),
    author: organization,
    publisher: organization,
    image:
      base + (cover ? "/media/" + cover.id : "/brand/rwaq-falak-social.png"),
  };
  return (
    <Container>
      <div {...language(ar)} className={styles.page}>
        {base && !post.data.hidden && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
            }}
          />
        )}
        <article className="mx-auto max-w-3xl">
          <div className="mb-8 flex items-center justify-between gap-3">
            <a
              className="font-semibold text-brand-iris hover:underline"
              href={ar ? archive.ar : archive.en}
            >
              {ar ? "→ كل المقالات" : "← All articles"}
            </a>
            {pair && <Switch ar={ar} pair={pair} />}
          </div>
          <h1 className="mb-4 text-4xl leading-tight tracking-tight text-balance md:text-6xl">
            {post.title}
          </h1>
          <Stamp ar={ar} value={post.published} /> ·{" "}
          {ar ? "فريق رواق فلك" : "Rwaq Falak"}
          <PublicationBody data={post.data} body={post.body} />
        </article>
        {related.length > 0 && (
          <aside className="mt-16 border-t border-brand-border pt-10">
            <h2 className="mb-8 text-4xl">
              {ar ? "اقرأ أيضًا" : "More articles"}
            </h2>
            <Stories cards={related} />
          </aside>
        )}
      </div>
    </Container>
  );
}
