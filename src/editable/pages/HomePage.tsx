import type { Metadata } from 'next'
import { SchemaJsonLd } from '@/components/seo/schema-jsonld'
import { SITE_CONFIG } from '@/lib/site-config'
import { buildPageMetadata } from '@/lib/seo'
import { Ads } from '@/lib/ads'
import { pagesContent } from '@/editable/content/pages.content'
import { getCategories, getLatestItems, getShellData, getTaskFeeds } from '@/editable/data/feed'
import { EditableHomeHero, EditableTimeCollections } from '@/editable/sections/HomeSections'
import { EditableMain } from '@/editable/shell/EditableMain'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: '/',
    title: pagesContent.home.metadata.title,
    description: pagesContent.home.metadata.description,
    openGraphTitle: pagesContent.home.metadata.openGraphTitle,
    openGraphDescription: pagesContent.home.metadata.openGraphDescription,
    image: SITE_CONFIG.defaultOgImage,
    keywords: [...pagesContent.home.metadata.keywords],
  })
}

export default async function HomePage() {
  const [feeds, latest, categories, shell] = await Promise.all([getTaskFeeds(), getLatestItems(), getCategories(), getShellData()])
  const baseUrl = SITE_CONFIG.baseUrl.replace(/\/$/, '')

  return (
    <EditableSiteShell data={shell} panel>
      <EditableMain className="px-4 py-7 sm:px-8">
        <SchemaJsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_CONFIG.name,
            url: baseUrl,
            potentialAction: {
              '@type': 'SearchAction',
              target: `${baseUrl}/search?q={search_term_string}`,
              'query-input': 'required name=search_term_string',
            },
          }}
        />
        <h1 className="sr-only">{SITE_CONFIG.name}: {pagesContent.home.metadata.title}</h1>
        <EditableHomeHero categories={categories} />
        <Ads slot="header" showLabel eager className="mx-auto mt-6 w-full" />
        <EditableTimeCollections latest={latest} feeds={feeds.map(({ key, label, route, total, items }) => ({ key, label, route, total, items }))} />
        <Ads slot="sidebar" showLabel className="mx-auto mt-10 w-full" />
      </EditableMain>
    </EditableSiteShell>
  )
}
