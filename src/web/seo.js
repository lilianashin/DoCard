// // src/web/seo.js
// export default function setHead({
//                                     title,
//                                     description,
//                                     url,
//                                     image = '/og-image.png',
//                                     themeColor = '#007bff',
//                                     lang = 'en',
//                                 } = {}) {
//     if (typeof document === 'undefined') return; // native ignores
//
//     // <html lang>
//     if (document.documentElement && lang) {
//         document.documentElement.lang = lang;
//     }
//
//     // <title>
//     if (title) document.title = title;
//
//     // helper
//     const upsert = (selector, createTag, attrs) => {
//         let el = document.head.querySelector(selector);
//         if (!el) {
//             el = document.createElement(createTag);
//             document.head.appendChild(el);
//         }
//         Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
//         return el;
//     };
//
//     // Basic meta
//     if (description) upsert('meta[name="description"]', 'meta', { name: 'description', content: description });
//     upsert('meta[name="theme-color"]', 'meta', { name: 'theme-color', content: themeColor });
//
//     // Canonical
//     if (url) upsert('link[rel="canonical"]', 'link', { rel: 'canonical', href: url });
//
//     // Open Graph
//     upsert('meta[property="og:type"]', 'meta', { property: 'og:type', content: 'website' });
//     if (title) upsert('meta[property="og:title"]', 'meta', { property: 'og:title', content: title });
//     if (description) upsert('meta[property="og:description"]', 'meta', { property: 'og:description', content: description });
//     if (image) upsert('meta[property="og:image"]', 'meta', { property: 'og:image', content: image });
//     if (url) upsert('meta[property="og:url"]', 'meta', { property: 'og:url', content: url });
//
//     // Twitter
//     upsert('meta[name="twitter:card"]', 'meta', { name: 'twitter:card', content: 'summary_large_image' });
//     if (title) upsert('meta[name="twitter:title"]', 'meta', { name: 'twitter:title', content: title });
//     if (description) upsert('meta[name="twitter:description"]', 'meta', { name: 'twitter:description', content: description });
//     if (image) upsert('meta[name="twitter:image"]', 'meta', { name: 'twitter:image', content: image });
//
//     // JSON-LD (SoftwareApplication)
//     const ldSel = 'script[type="application/ld+json"][data-docard="app"]';
//     let ld = document.head.querySelector(ldSel);
//     const jsonLd = {
//         "@context": "https://schema.org",
//         "@type": "SoftwareApplication",
//         "name": "DoCard",
//         "applicationCategory": "EducationalApplication",
//         "operatingSystem": "Web, iOS, Android",
//         "description": description || "Create and study image-enabled flashcards.",
//         "offers": { "@type": "Offer", "price": "0", "priceCurrency": "EUR" },
//         "url": url || (typeof window !== 'undefined' ? window.location.href : undefined),
//     };
//     if (!ld) {
//         ld = document.createElement('script');
//         ld.type = 'application/ld+json';
//         ld.setAttribute('data-docard', 'app');
//         document.head.appendChild(ld);
//     }
//     ld.textContent = JSON.stringify(jsonLd);
// }
//
//

// No-op SEO helper for native; static SEO lives in web/index.html for view-source.
export default function setHead() {}

