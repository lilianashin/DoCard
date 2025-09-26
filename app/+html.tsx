// app/+html.tsx
import { Html, Head, Main, NextScript } from 'expo-router';

export default function RootHtml() {
    const jsonLd = {
        "@context":"https://schema.org",
        "@type":"SoftwareApplication",
        "name":"DoCard",
        "applicationCategory":"EducationalApplication",
        "operatingSystem":"Web, iOS, Android",
        "description":"Create and study image-enabled flashcards with images on both sides.",
        "offers":{"@type":"Offer","price":"0","priceCurrency":"EUR"}
    };

    return (
        <Html lang="en">
            <Head>
                <meta charSet="utf-8" />
                <meta name="viewport"
                      content="width=device-width, initial-scale=1, minimum-scale=1, viewport-fit=cover" />
                <meta name="theme-color" content="#007bff" />

                <title>DoCard – Study decks & image flashcards</title>
                <meta name="description"
                      content="DoCard lets you create study decks and image-enabled flashcards. Flip, mark Yes/No, track progress. Works on mobile (Expo Go) and web." />

                {/* Open Graph */}
                <meta property="og:type" content="website" />
                <meta property="og:title" content="DoCard – Study decks & image flashcards" />
                <meta property="og:description"
                      content="Create decks, add images to both sides, study and track your score." />
                <meta property="og:image" content="/og-image.png" />
                <meta property="og:url" content="https://YOUR_FINAL_URL" />

                {/* Twitter */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="DoCard – Study decks & image flashcards" />
                <meta name="twitter:description"
                      content="Create decks, add images to both sides, study and track your score." />
                <meta name="twitter:image" content="/og-image.png" />

                {/* Canonical */}
                <link rel="canonical" href="https://localhost:19006" />

                {/* JSON-LD */}
                <script
                    type="application/ld+json"
                    // eslint-disable-next-line react/no-danger
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </Head>
            <body>
            <Main />
            <NextScript />
            </body>
        </Html>
    );
}
