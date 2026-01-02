import React from 'react';
import { Helmet } from 'react-helmet-async';
import { defaultSEO } from '@/lib/seo-config';

interface SEOProps {
    title?: string;
    description?: string;
    canonical?: string;
    keywords?: string[];
    image?: string;
    type?: string;
    schema?: Record<string, any>;
}

const SEO: React.FC<SEOProps> = ({
    title,
    description,
    canonical,
    keywords,
    image,
    type = 'website',
    schema,
}) => {
    const metaTitle = title || defaultSEO.title;
    const metaDescription = description || defaultSEO.description;
    const metaUrl = canonical || defaultSEO.siteUrl;
    const metaImage = image || `${defaultSEO.siteUrl}/og-image.png`; // Ensure this image exists or use a default

    const siteTitle = defaultSEO.titleTemplate.replace('%s', metaTitle);

    return (
        <Helmet>
            {/* Basic Meta Tags */}
            <title>{metaTitle}</title>
            <meta name="description" content={metaDescription} />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <link rel="canonical" href={metaUrl} />
            {keywords && keywords.length > 0 && (
                <meta name="keywords" content={keywords.join(', ')} />
            )}

            {/* Open Graph Tags */}
            <meta property="og:title" content={metaTitle} />
            <meta property="og:description" content={metaDescription} />
            <meta property="og:type" content={type} />
            <meta property="og:url" content={metaUrl} />
            <meta property="og:image" content={metaImage} />
            <meta property="og:site_name" content={defaultSEO.openGraph.site_name} />

            {/* Twitter Card Tags */}
            <meta name="twitter:card" content={defaultSEO.twitter.cardType} />
            <meta name="twitter:creator" content={defaultSEO.twitter.handle} />
            <meta name="twitter:title" content={metaTitle} />
            <meta name="twitter:description" content={metaDescription} />
            <meta name="twitter:image" content={metaImage} />

            {/* Structured Data (Schema.org) */}
            {schema && (
                <script type="application/ld+json">
                    {JSON.stringify(schema)}
                </script>
            )}
        </Helmet>
    );
};

export default SEO;
