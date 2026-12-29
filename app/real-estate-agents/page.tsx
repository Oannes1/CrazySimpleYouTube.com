import type { Metadata } from 'next'
import Link from 'next/link'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const PAGE_URL = 'https://crazysimpleyoutube.com/real-estate-agents'
const PAPERBACK_URL = 'https://www.amazon.com/dp/B0GWYR7HW8'
const HARDCOVER_URL = 'https://www.amazon.com/dp/B0GWYSCQ2B'
const AUTHOR_URL = 'https://www.aaroncuha.com/#person'
const BOOK_ID = 'https://crazysimpleyoutube.com/#book'

const TITLE = 'YouTube for Real Estate Agents: The Crazy Simple System | Aaron Cuha'
const DESCRIPTION =
  'YouTube for real estate agents, made simple. How to start a real estate YouTube channel, what to film, and how video turns viewers into clients. From the book Crazy Simple YouTube.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: 'website',
    images: [
      {
        url: '/book-cover.jpg',
        width: 800,
        height: 1200,
        alt: 'Crazy Simple YouTube book cover by Aaron Cuha',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/book-cover.jpg'],
  },
}

const faqs = [
  {
    q: 'Is YouTube worth it for real estate agents?',
    a: 'Yes, if you treat it as a library of answers for your market rather than a place to post listings. Videos that answer buyer and seller questions keep getting found long after you publish them, which is the opposite of most social posts.',
  },
  {
    q: 'How do I start a real estate YouTube channel?',
    a: 'Pick your market and the one viewer you want to call you, set four content pillars (living in your area, buying, selling, market updates), name the channel with your name and market, and publish one answer video a week.',
  },
  {
    q: 'Do I need expensive gear to start?',
    a: 'No. Start with your phone and a decent microphone. Upgrade when you are publishing every week. The Real Estate Agent Kit lists the gear Aaron recommends when you are ready.',
  },
  {
    q: 'How often should a real estate agent post on YouTube?',
    a: 'One solid long-form video a week, filmed in batches, beats daily posting you cannot keep up. Consistency matters more than volume.',
  },
  {
    q: 'How long until YouTube brings in leads?',
    a: 'It depends on your market, your topics and how consistently you publish, so no honest person can give you a date. The system in the book is built to make each video findable for years, not days.',
  },
  {
    q: 'Who is Crazy Simple YouTube for?',
    a: 'Business owners who sell a service and want clients from YouTube, including real estate agents, coaches, consultants and attorneys.',
  },
  {
    q: 'Where can I buy Crazy Simple YouTube?',
    a: 'On Amazon, linked from this page. Paperback: ASIN B0GWYR7HW8, ISBN-13 979-8902351405, list price $19.99, 245 pages. Hardcover: ASIN B0GWYSCQ2B, ISBN-13 979-8902351412, list price $29.99, 245 pages. Published April 11, 2026.',
  },
]

const related = [
  {
    label: 'Real Estate Agent Kit',
    href: '/kits/real-estate-agent',
  },
  {
    label: 'YouTube topic idea generator',
    href: '/prompts/youtube-topic-idea-generator',
  },
  { label: 'Free resources', href: '/resources' },
  { label: 'Bonus', href: '/bonus' },
  { label: 'Work with Aaron', href: '/work-with-me' },
  {
    label: 'YouTube for real estate agents (how-to)',
    href: 'https://www.aaroncuha.com/blog/youtube-for-real-estate-agents',
  },
  {
    label: 'Real estate YouTube channel theme',
    href: 'https://www.aaroncuha.com/blog/real-estate-youtube-channel-theme',
  },
  {
    label: 'YouTube tips for realtors',
    href: 'https://www.aaroncuha.com/blog/youtube-tips-for-realtors',
  },
  {
    label: 'How often should agents post on YouTube',
    href: 'https://www.aaroncuha.com/blog/how-often-real-estate-agents-post-youtube',
  },
  { label: 'About Aaron Cuha', href: 'https://www.aaroncuha.com/about' },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'YouTube for Real Estate Agents: The Crazy Simple System',
      description: DESCRIPTION,
      about: { '@id': BOOK_ID },
      author: { '@id': AUTHOR_URL },
    },
    {
      '@type': 'Person',
      '@id': AUTHOR_URL,
      name: 'Aaron Cuha',
      url: 'https://www.aaroncuha.com',
      jobTitle: 'Keynote Speaker, Author, YouTube and AI Systems Coach',
    },
    {
      '@type': 'Book',
      '@id': BOOK_ID,
      name: 'Crazy Simple YouTube',
      url: 'https://crazysimpleyoutube.com/',
      author: { '@id': AUTHOR_URL },
      description:
        'A YouTube growth system for business owners, including real estate agents: keyword research, content strategy, lead generation, and turning viewers into clients.',
      datePublished: '2026-04-11',
      inLanguage: 'en',
      genre: 'Business',
      audience: {
        '@type': 'Audience',
        audienceType: 'Business owners and real estate agents',
      },
      sameAs: ['https://www.aaroncuha.com/books/crazy-simple-youtube'],
      workExample: [
        {
          '@type': 'Book',
          '@id': 'https://crazysimpleyoutube.com/#book-paperback',
          name: 'Crazy Simple YouTube',
          bookFormat: 'https://schema.org/Paperback',
          isbn: '979-8902351405',
          numberOfPages: 245,
          datePublished: '2026-04-11',
          inLanguage: 'en',
          author: { '@id': AUTHOR_URL },
          sameAs: [PAPERBACK_URL],
          offers: {
            '@type': 'Offer',
            price: '19.99',
            priceCurrency: 'USD',
            url: PAPERBACK_URL,
          },
        },
        {
          '@type': 'Book',
          '@id': 'https://crazysimpleyoutube.com/#book-hardcover',
          name: 'Crazy Simple YouTube',
          bookFormat: 'https://schema.org/Hardcover',
          isbn: '979-8902351412',
          numberOfPages: 245,
          datePublished: '2026-04-11',
          inLanguage: 'en',
          author: { '@id': AUTHOR_URL },
          sameAs: [HARDCOVER_URL],
          offers: {
            '@type': 'Offer',
            price: '29.99',
            priceCurrency: 'USD',
            url: HARDCOVER_URL,
          },
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      url: PAGE_URL,
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
  ],
}

function RelatedAnchor({ href, children }: { href: string; children: string }) {
  const className = 'text-brand-red hover:text-brand-red-light underline underline-offset-2'
  if (href.startsWith('/')) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

export default function RealEstateAgentsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <Navigation />
      <main className="min-h-screen bg-brand-charcoal pt-28 sm:pt-32 pb-16 noise-overlay">
        <article className="relative max-w-3xl mx-auto px-5 sm:px-8">
          <header className="mb-12 sm:mb-16">
            <p className="font-body text-xs sm:text-sm tracking-[0.25em] uppercase text-brand-red font-medium">
              For Real Estate Agents
            </p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-normal uppercase text-brand-cream leading-[0.95]">
              YouTube for Real Estate Agents: Build the Channel That Brings Clients to You
            </h1>
            <p className="mt-6 font-body text-brand-cream/80 text-lg leading-relaxed">
              YouTube for real estate agents is not about going viral. It is about answering the questions buyers and sellers in your market are already typing into YouTube and Google, one video a week, so that by the time they call you, they already trust you. Crazy Simple YouTube is the book that lays out that system, step by step.
            </p>
            <p className="mt-5 font-body text-brand-cream/70 text-base leading-relaxed">
              I&apos;m Aaron Cuha. I wrote Crazy Simple YouTube. I&apos;m a keynote speaker, a YouTube growth and AI systems coach for real estate agents and business owners, a licensed real estate broker in 8 states, and I have 20,000+ coaching hours. I built this system for agents who are great at the job and invisible online.
            </p>
            <p className="mt-4 font-body text-brand-cream/70 text-base leading-relaxed">
              Across my three YouTube channels: [LIVE TOTAL: three-channel YouTube subscriber count (@aaroncuha + @vanlife + @livingincabo) pulled at publish time, with an MT as-of date. Never hardcoded.]
            </p>
            <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
              <a
                href={PAPERBACK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-red text-white font-body font-bold text-base rounded-xl hover:bg-brand-red-light transition-colors shadow-lg shadow-brand-red/20"
              >
                Get the book
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <Link
                href="/resources"
                className="inline-flex items-center justify-center px-8 py-4 border border-white/15 text-brand-cream/80 font-body font-medium text-base rounded-xl hover:border-brand-red/40 hover:text-brand-red transition-colors"
              >
                Get the free resources first
              </Link>
              <Link
                href="/work-with-me"
                className="inline-flex items-center justify-center px-8 py-4 border border-white/15 text-brand-cream/80 font-body font-medium text-base rounded-xl hover:border-brand-red/40 hover:text-brand-red transition-colors"
              >
                Work with Aaron
              </Link>
            </div>
            <p className="mt-4 font-body text-sm text-brand-cream/50 leading-relaxed">
              The main button links to the paperback. Free resources: <RelatedAnchor href="/resources">/resources</RelatedAnchor> and <RelatedAnchor href="/bonus">/bonus</RelatedAnchor>. The hardcover link is in the book details below.
            </p>
            <p className="mt-3 font-body text-sm text-brand-red leading-relaxed">
              [VERIFY Tom Ferry naming if the coaching route for agents is shown here]
            </p>
          </header>

          <section className="mb-12 sm:mb-16" aria-labelledby="why-youtube">
            <h2 id="why-youtube" className="font-display text-2xl sm:text-3xl font-normal uppercase text-brand-cream">
              Why YouTube works for real estate agents
            </h2>
            <p className="mt-4 font-body text-brand-cream/70 leading-relaxed">
              Instagram posts die in a day or two. A YouTube video that answers a real question keeps getting found for as long as people keep asking it. That is the whole trick. You are not making entertainment. You are building a library of answers that works while you are at showings.
            </p>
            <ul className="mt-6 space-y-4">
              <li className="font-body text-brand-cream/70 leading-relaxed pl-4 border-l border-brand-red/40">
                People research a move for months before they pick an agent. YouTube is where a lot of that research happens.
              </li>
              <li className="font-body text-brand-cream/70 leading-relaxed pl-4 border-l border-brand-red/40">
                A viewer who has watched you explain their neighborhood for twenty minutes does not need a cold call.
              </li>
              <li className="font-body text-brand-cream/70 leading-relaxed pl-4 border-l border-brand-red/40">
                Every video you make keeps working. Your competitors&apos; posts start from zero every day.
              </li>
            </ul>
          </section>

          <section className="mb-12 sm:mb-16" aria-labelledby="how-to-start">
            <h2 id="how-to-start" className="font-display text-2xl sm:text-3xl font-normal uppercase text-brand-cream">
              How to start a real estate YouTube channel
            </h2>
            <p className="mt-4 font-body text-brand-cream/70 leading-relaxed">
              Most real estate YouTube channels fail for one boring reason: no clear theme. &quot;Tips and listings&quot; is not a theme. Pick a market and a person.
            </p>
            <ol className="mt-6 space-y-4 list-decimal pl-5">
              <li className="font-body text-brand-cream/70 leading-relaxed">
                Pick your market: your city, your area or your niche (relocation, luxury, first-time buyers, investors).
              </li>
              <li className="font-body text-brand-cream/70 leading-relaxed">
                Pick your viewer: the one person you want to call you. Make every video for them.
              </li>
              <li className="font-body text-brand-cream/70 leading-relaxed">
                Build four content pillars: living in your area, buying, selling, and market updates. Rotate them.
              </li>
              <li className="font-body text-brand-cream/70 leading-relaxed">
                Name the channel so it is searchable: your name plus your market beats a clever pun every time.
              </li>
            </ol>
            <p className="mt-6 font-body text-brand-cream/70 leading-relaxed">
              Go deeper: the{' '}
              <RelatedAnchor href="https://www.aaroncuha.com/blog/real-estate-youtube-channel-theme">
                real estate YouTube channel theme guide
              </RelatedAnchor>{' '}
              (aaroncuha.com/blog/real-estate-youtube-channel-theme) and the{' '}
              <RelatedAnchor href="/prompts/youtube-topic-idea-generator">
                topic idea generator
              </RelatedAnchor>{' '}
              (/prompts/youtube-topic-idea-generator).
            </p>
          </section>

          <section className="mb-12 sm:mb-16" aria-labelledby="video-marketing">
            <h2 id="video-marketing" className="font-display text-2xl sm:text-3xl font-normal uppercase text-brand-cream">
              Real estate video marketing that does not eat your week
            </h2>
            <p className="mt-4 font-body text-brand-cream/70 leading-relaxed">
              You do not film every day. You batch film. One day, one outfit, four to eight videos in a single session. Then AI tools cut each long video into short clips, posts and an email. One filming day feeds the whole month.
            </p>
            <ul className="mt-6 space-y-4">
              <li className="font-body text-brand-cream/70 leading-relaxed pl-4 border-l border-brand-red/40">
                Long-form first: the 8 to 15 minute answer video is the asset. Shorts are the trailer. <span className="text-brand-red">[VERIFY length range with Aaron or the book]</span>
              </li>
              <li className="font-body text-brand-cream/70 leading-relaxed pl-4 border-l border-brand-red/40">
                Property tours are one tool, not the plan: area guides and &quot;should you buy now&quot; videos keep working after the listing sells.
              </li>
              <li className="font-body text-brand-cream/70 leading-relaxed pl-4 border-l border-brand-red/40">
                Gear: start with your phone and a decent microphone. When you are ready, the{' '}
                <RelatedAnchor href="/kits/real-estate-agent">Real Estate Agent Kit</RelatedAnchor>{' '}
                (/kits/real-estate-agent) lists exactly what to buy.
              </li>
              <li className="font-body text-brand-cream/70 leading-relaxed pl-4 border-l border-brand-red/40">
                Repurposing: one long video becomes your posts, your email and your short clips for the week.
              </li>
            </ul>
          </section>

          <section className="mb-12 sm:mb-16" aria-labelledby="inside-the-book">
            <h2 id="inside-the-book" className="font-display text-2xl sm:text-3xl font-normal uppercase text-brand-cream">
              What is inside Crazy Simple YouTube
            </h2>
            <p className="mt-4 font-body text-brand-cream/70 leading-relaxed">
              Crazy Simple YouTube is a book by Aaron Cuha that shows business owners, including real estate agents, how to use YouTube to get clients. It covers keyword research, content strategy, lead generation, and turning viewers into clients, across 24 chapters. <span className="text-brand-red">[VERIFY chapter count against the printed book]</span> It is Aaron&apos;s only published book; four more are in the pipeline.
            </p>
            <ul className="mt-6 space-y-4">
              <li className="font-body text-brand-cream/70 leading-relaxed pl-4 border-l border-brand-red/40">
                The lies that keep business owners off YouTube (Chapter 2 is free to preview).
              </li>
              <li className="font-body text-brand-cream/70 leading-relaxed pl-4 border-l border-brand-red/40">
                How to choose topics people are already searching for.
              </li>
              <li className="font-body text-brand-cream/70 leading-relaxed pl-4 border-l border-brand-red/40">
                The batch-filming system.
              </li>
              <li className="font-body text-brand-cream/70 leading-relaxed pl-4 border-l border-brand-red/40">
                How to turn views into booked calls.
              </li>
            </ul>
            <p className="mt-4 font-body text-sm text-brand-red leading-relaxed">
              [VERIFY: the bullets above summarize the site&apos;s own book description and the Chapter 2 preview. Confirm they match the table of contents]
            </p>

            <dl className="mt-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] divide-y divide-white/[0.06]">
              <div className="px-5 py-4 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4">
                <dt className="font-body text-xs tracking-[0.16em] uppercase text-brand-cream/40">Paperback</dt>
                <dd className="mt-1 sm:mt-0 font-body text-brand-cream/80 text-sm leading-relaxed">
                  <a href={PAPERBACK_URL} target="_blank" rel="noopener noreferrer" className="text-brand-red hover:text-brand-red-light underline underline-offset-2">
                    ASIN B0GWYR7HW8
                  </a>
                  , ISBN-13 979-8902351405, list price $19.99, 245 pages.
                </dd>
              </div>
              <div className="px-5 py-4 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4">
                <dt className="font-body text-xs tracking-[0.16em] uppercase text-brand-cream/40">Hardcover</dt>
                <dd className="mt-1 sm:mt-0 font-body text-brand-cream/80 text-sm leading-relaxed">
                  <a href={HARDCOVER_URL} target="_blank" rel="noopener noreferrer" className="text-brand-red hover:text-brand-red-light underline underline-offset-2">
                    ASIN B0GWYSCQ2B
                  </a>
                  , ISBN-13 979-8902351412, list price $29.99, 245 pages.
                </dd>
              </div>
              <div className="px-5 py-4 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4">
                <dt className="font-body text-xs tracking-[0.16em] uppercase text-brand-cream/40">Published</dt>
                <dd className="mt-1 sm:mt-0 font-body text-brand-cream/80 text-sm leading-relaxed">April 11, 2026.</dd>
              </div>
              <div className="px-5 py-4 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4">
                <dt className="font-body text-xs tracking-[0.16em] uppercase text-brand-cream/40">Publisher</dt>
                <dd className="mt-1 sm:mt-0 font-body text-sm text-brand-red leading-relaxed">
                  [VERIFY Kinetic Digital Publishers (Amazon) vs Haymaker Publishing (current CSY schema)]
                </dd>
              </div>
              <div className="px-5 py-4 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4">
                <dt className="font-body text-xs tracking-[0.16em] uppercase text-brand-cream/40">Subtitle</dt>
                <dd className="mt-1 sm:mt-0 font-body text-sm text-brand-red leading-relaxed">
                  [VERIFY subtitle: current CSY schema says A Success Guide]
                </dd>
              </div>
            </dl>
          </section>

          <section className="mb-12 sm:mb-16" id="faq" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="font-display text-2xl sm:text-3xl font-normal uppercase text-brand-cream">
              FAQ
            </h2>
            <div className="mt-6 space-y-6">
              {faqs.map((item) => (
                <article key={item.q} className="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-5 sm:p-6">
                  <h3 className="font-body font-semibold text-brand-cream text-base leading-snug">{item.q}</h3>
                  <p className="mt-3 font-body text-brand-cream/70 text-sm sm:text-base leading-relaxed">{item.a}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="mb-12 sm:mb-16" aria-labelledby="related-heading">
            <h2 id="related-heading" className="font-display text-2xl sm:text-3xl font-normal uppercase text-brand-cream">
              Related pages
            </h2>
            <p className="mt-4 font-body text-sm text-brand-red leading-relaxed">
              [VERIFY Aaron is fine with this split]
            </p>
            <ul className="mt-4 space-y-3">
              {related.map((item) => (
                <li key={item.href}>
                  <RelatedAnchor href={item.href}>{item.label}</RelatedAnchor>
                </li>
              ))}
            </ul>
          </section>

          <p className="mb-4 font-body text-sm text-brand-red leading-relaxed">
            Meta description length: 180 characters. [VERIFY trim to 155 if preferred]
          </p>
        </article>
      </main>
      <Footer />
    </>
  )
}
