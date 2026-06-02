import { Helmet } from 'react-helmet-async'

interface SeoHeadProps {
  title: string
  description?: string
  ogImage?: string
}

export function SeoHead({ title, description, ogImage }: SeoHeadProps) {
  const siteName = 'Twitch Soundcheck'
  const fullTitle = `${title} — ${siteName}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta property="og:title" content={fullTitle} />
      {description && [
        <meta key="desc" name="description" content={description} />,
        <meta key="og:desc" property="og:description" content={description} />,
      ]}
      {ogImage && <meta property="og:image" content={ogImage} />}
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary" />
    </Helmet>
  )
}
