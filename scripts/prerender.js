import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distPath = path.resolve(projectRoot, 'dist');
const distSsrPath = path.resolve(projectRoot, 'dist-ssr');

const BASE_URL = 'https://www.grafikmachinery.in';
const DEFAULT_IMAGE = `${BASE_URL}/grafik_logo_transparent.png`;

// Per-product SEO data (titles, descriptions, images)
const PRODUCT_META = {
  'uv-curing-systems': {
    title: 'UV Curing Systems (250–1000 mm) Manufacturer | Grafik Machinery',
    desc:  'Manufacturer of industrial UV curing systems (250 mm to 1000 mm) for printing, spot UV, and packaging lines in India. Request specs and pricing from Grafik Machinery.',
    image: `${BASE_URL}/product_uv_curing.jpg`,
    name:  'U.V. Curing Systems',
  },
  'led-uv-systems': {
    title: 'LED UV Curing System for Offset Presses | Grafik Machinery',
    desc:  'Energy-efficient 385nm/395nm LED UV curing systems for sheetfed offset press retrofits. Up to 70% power savings and 20,000+ hours lifespan. Contact Grafik Machinery.',
    image: `${BASE_URL}/product_led_uv.jpg`,
    name:  'LED UV Systems',
  },
  'carton-folding-gluing': {
    title: 'Carton Folder Gluer & Pasting Machine | Grafik Machinery',
    desc:  'High-speed carton folding and gluing machine (250 m/min) with prefold and lock-bottom attachments for mono-cartons and corrugated boxes. Request a quote.',
    image: `${BASE_URL}/product_carton_gluer.jpg`,
    name:  'Carton Folding and Gluing Machine',
  },
  'cache-cover-gluer': {
    title: 'Cache Cover & Pocket Folder Gluer Machine | Grafik Machinery',
    desc:  'Automated dual-fold cache cover folder gluer for passport jackets, pocket folders, and passbook covers with suction friction feeder. Built in New Delhi, India.',
    image: `${BASE_URL}/product_folder_gluer.jpg`,
    name:  'Cache Cover Folder Gluer Machine',
  },
  'window-patching': {
    title: 'Window Patching & Liner Carton Machine | Grafik Machinery',
    desc:  'High-precision window patching machine (up to 8,000 sheets/hr) for PET, PVC, and OPP window films on cosmetic, toy, and food boxes. Get specs and quote.',
    image: `${BASE_URL}/carton_gluer.jpg`,
    name:  'Window Patching and Liner Carton Machine',
  },
  'roller-coater': {
    title: 'Roller Coater for UV & Aqueous Varnish | Grafik Machinery',
    desc:  'Automated 750 mm / 1000 mm roller coater for full-sheet UV and aqueous varnish coating up to 4,000 sheets/hour. Manufactured by Grafik Machinery International.',
    image: `${BASE_URL}/gallery/press-roller-coating-unit-electric-drive.jpg`,
    name:  'Roller Coater for UV and Aqueous Varnish',
  },
  'print-plus-coat': {
    title: 'Print Plus Coat Inline Offset Coating System | Grafik Machinery',
    desc:  'Inline offset press coating retrofit for Heidelberg, Komori, Planeta, and Adast presses with zero extra floor footprint. Contact Grafik Machinery International.',
    image: `${BASE_URL}/gallery/offset-press-roller-tower-motor-attachment.jpg`,
    name:  'Print Plus Coat \u2013 Coating System',
  },
  'interdeck-uv': {
    title: 'Interdeck & End of Press UV Curing System | Grafik Machinery',
    desc:  'Multicolor offset interdeck and end-of-press UV curing systems with water-cooled pneumatic shutters and PLC touchscreen control for MetPET, foil, and plastics.',
    image: `${BASE_URL}/gallery/interdeck-uv-cassette-housing-installation.jpg`,
    name:  'Interdeck/End of Press UV Curing System',
  },
  'sheet-stacker': {
    title: 'Automatic Sheet Stacker for Coating Lines | Grafik Machinery',
    desc:  'Auto-synchronized automatic sheet stacker (up to 800 x 1020 mm) with sheet deceleration and side joggers for UV coating and varnishing lines.',
    image: `${BASE_URL}/gallery/grafik-uv-curing-conveyor-control-console.jpg`,
    name:  'Automatic Sheet Stacker',
  },
};

// Page-level SEO data for non-product routes
const PAGE_META = {
  '/': {
    title: 'Grafik Machinery International | UV Curing Systems, LED UV Systems, Carton Folder Gluers',
    desc:  'Grafik Machinery International \u2014 manufacturer and exporter of UV curing systems, LED UV dryers, carton folder gluers, roller coaters, and customized printing machinery since 1989.',
    image: DEFAULT_IMAGE,
    type:  'website',
  },
  '/about': {
    title: 'About Our Company - Grafik Machinery International',
    desc:  '35+ years of engineering excellence in high-performance printing, UV curing, and carton packaging machinery from Grafik Machinery International, founded in 1989.',
    image: `${BASE_URL}/about_exhibition.jpg`,
    type:  'website',
  },
  '/products': {
    title: 'Products - Grafik Machinery International',
    desc:  'UV curing systems, LED UV systems, carton folding and gluing machines, coaters and more from Grafik Machinery International in Okhla, New Delhi.',
    image: DEFAULT_IMAGE,
    type:  'website',
  },
  '/gallery': {
    title: 'Gallery - Grafik Machinery International',
    desc:  'Visual tour and photo gallery of Grafik Machinery International factory floor, machinery assembly lines, and high-performance equipment.',
    image: `${BASE_URL}/hero.jpg`,
    type:  'website',
  },
  '/contact': {
    title: 'Contact Us - Grafik Machinery International',
    desc:  'Contact Grafik Machinery International in New Delhi, India. Request quotes, detailed technical specifications, and export details.',
    image: DEFAULT_IMAGE,
    type:  'website',
  },
};

async function prerender() {
  console.log('\uD83D\uDE80 Starting static pre-rendering...');

  const templatePath = path.resolve(distPath, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run client build first.');
  }

  const template = fs.readFileSync(templatePath, 'utf-8');

  const ssrEntryPath = path.resolve(distSsrPath, 'entry-server.js');
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error('dist-ssr/entry-server.js not found. Run SSR build first.');
  }

  const { render, PRODUCTS } = await import(ssrEntryPath);

  const routes = [
    '/',
    '/about',
    '/products',
    '/gallery',
    '/contact',
    ...PRODUCTS.map(p => `/product/${p.id}`),
    '/404'
  ];

  console.log(`\uD83D\uDCC4 Generating static HTML for ${routes.length} pages...`);

  for (const route of routes) {
    const { html, route: routeInfo } = render(route);
    let pageHtml = template;

    // ── Resolve per-page metadata ─────────────────────────────────────────
    let meta;
    if (PAGE_META[route]) {
      meta = PAGE_META[route];
    } else if (route.startsWith('/product/')) {
      const slug = route.replace('/product/', '');
      const pm = PRODUCT_META[slug];
      if (pm) meta = { title: pm.title, desc: pm.desc, image: pm.image, type: 'product' };
    }
    if (!meta) {
      meta = { title: routeInfo?.title || 'Grafik Machinery International', desc: '', image: DEFAULT_IMAGE, type: 'website' };
    }

    const canonicalUrl = `${BASE_URL}${route === '/' ? '/' : route}`;
    const safeTitle = meta.title.replace(/"/g, '&quot;');
    const safeDesc  = meta.desc.replace(/"/g, '&quot;');

    // ── 1. <title> ────────────────────────────────────────────────────────
    if (routeInfo?.title) {
      pageHtml = pageHtml.replace(/<title>.*?<\/title>/, `<title>${routeInfo.title}</title>`);
    }

    // ── 2. Meta description ───────────────────────────────────────────────
    if (meta.desc) {
      pageHtml = pageHtml.replace(
        /<meta name="description" content=".*?" \/>/,
        `<meta name="description" content="${safeDesc}" />`
      );
    }

    // ── 3. Open Graph + Twitter Card ──────────────────────────────────────
    const ogBlock = [
      `    <!-- Open Graph / Social sharing -->`,
      `    <meta property="og:type"        content="${meta.type}" />`,
      `    <meta property="og:url"         content="${canonicalUrl}" />`,
      `    <meta property="og:site_name"   content="Grafik Machinery International" />`,
      `    <meta property="og:title"       content="${safeTitle}" />`,
      `    <meta property="og:description" content="${safeDesc}" />`,
      `    <meta property="og:image"       content="${meta.image}" />`,
      `    <meta property="og:image:width" content="1200" />`,
      `    <meta property="og:image:height" content="630" />`,
      `    <meta property="og:locale"      content="en_IN" />`,
      `    <!-- Twitter / X Card -->`,
      `    <meta name="twitter:card"        content="summary_large_image" />`,
      `    <meta name="twitter:title"       content="${safeTitle}" />`,
      `    <meta name="twitter:description" content="${safeDesc}" />`,
      `    <meta name="twitter:image"       content="${meta.image}" />`,
    ].join('\n');

    // ── 4. Schema.org JSON-LD (Organization, Product, BreadcrumbList, FAQPage) ──
    const schemas = [];

    if (route === '/') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': ['Organization', 'LocalBusiness'],
        'name': 'Grafik Machinery International',
        'url': BASE_URL,
        'logo': `${BASE_URL}/grafik_logo_transparent.png`,
        'image': `${BASE_URL}/about_exhibition.jpg`,
        'foundingDate': '1989',
        'description': 'Manufacturer, exporter, and supplier of UV curing systems, LED UV systems, carton folder gluers, roller coaters, and customized printing machinery.',
        'telephone': '+919811779251',
        'email': 'grafikmachinery@gmail.com',
        'address': {
          '@type': 'PostalAddress',
          'streetAddress': 'F-289, Flatted Factory Complex, Okhla Phase III',
          'addressLocality': 'New Delhi',
          'addressRegion': 'Delhi',
          'postalCode': '110020',
          'addressCountry': 'IN'
        },
        'geo': {
          '@type': 'GeoCoordinates',
          'latitude': 28.5573944,
          'longitude': 77.2618075
        },
        'areaServed': ['India', 'Worldwide'],
        'hasOfferCatalog': {
          '@type': 'OfferCatalog',
          'name': 'Industrial Printing, UV Curing & Carton Packaging Machinery',
          'itemListElement': PRODUCTS.map((p) => ({
            '@type': 'Offer',
            'itemOffered': {
              '@type': 'Product',
              'name': p.name,
              'description': p.shortDesc,
              'url': `${BASE_URL}/product/${p.id}`
            }
          }))
        },
        'sameAs': [
          'https://www.facebook.com/Grafikmachinery',
          'https://www.youtube.com/@grafikmachinery',
          'https://www.linkedin.com/in/kanishk-jain-43787236/'
        ]
      });
    } else if (route.startsWith('/product/')) {
      const slug = route.replace('/product/', '');
      const pm = PRODUCT_META[slug];
      const productObj = PRODUCTS.find((p) => p.id === slug);
      if (pm) {
        const additionalProperty = productObj?.specifications
          ? Object.entries(productObj.specifications).map(([name, value]) => ({
              '@type': 'PropertyValue',
              name,
              value
            }))
          : undefined;

        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'Product',
          'name': pm.name,
          'description': pm.desc,
          'image': pm.image,
          'url': canonicalUrl,
          'brand': { '@type': 'Brand', 'name': 'Grafik Machinery International' },
          'manufacturer': { '@type': 'Organization', 'name': 'Grafik Machinery International', 'url': BASE_URL },
          ...(additionalProperty ? { additionalProperty } : {}),
          'offers': {
            '@type': 'Offer',
            'url': canonicalUrl,
            'availability': 'https://schema.org/InStock',
            'priceCurrency': 'INR',
            'seller': { '@type': 'Organization', 'name': 'Grafik Machinery International' }
          }
        });

        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
            { '@type': 'ListItem', 'position': 2, 'name': 'Products', 'item': `${BASE_URL}/products` },
            { '@type': 'ListItem', 'position': 3, 'name': pm.name, 'item': canonicalUrl }
          ]
        });

        if (productObj?.faqs?.length) {
          schemas.push({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            'mainEntity': productObj.faqs.map((faq) => ({
              '@type': 'Question',
              'name': faq.q,
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': faq.a
              }
            }))
          });
        }
      }
    } else if (route !== '/404') {
      const pageLabelMap = {
        '/about': 'About Us',
        '/products': 'Products',
        '/gallery': 'Gallery',
        '/contact': 'Contact Us'
      };
      if (pageLabelMap[route]) {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
            { '@type': 'ListItem', 'position': 2, 'name': pageLabelMap[route], 'item': canonicalUrl }
          ]
        });
        if (route === '/products') {
          schemas.push({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            'name': 'Industrial Printing & Packaging Machinery Catalog',
            'url': canonicalUrl,
            'mainEntity': {
              '@type': 'ItemList',
              'itemListElement': PRODUCTS.map((p, idx) => ({
                '@type': 'ListItem',
                'position': idx + 1,
                'name': p.name,
                'url': `${BASE_URL}/product/${p.id}`
              }))
            }
          });
        }
      }
    }

    const schemaBlock = schemas
      .map((obj) => `\n    <script type="application/ld+json">\n${JSON.stringify(obj, null, 6)}\n    </script>`)
      .join('');

    // ── 5. Canonical ──────────────────────────────────────────────────────
    const canonicalTag = `\n    <link rel="canonical" href="${canonicalUrl}" />`;

    // Remove any existing canonical then inject everything before </head>
    pageHtml = pageHtml.replace(/<link rel="canonical" href=".*?" \/>/, '');
    pageHtml = pageHtml.replace(
      '</head>',
      `${ogBlock}${schemaBlock}${canonicalTag}\n  </head>`
    );

    // ── 6. Pre-rendered HTML ──────────────────────────────────────────────
    pageHtml = pageHtml.replace('<div id="root"></div>', `<div id="root">${html}</div>`);

    // ── Write files ───────────────────────────────────────────────────────
    if (route === '/') {
      fs.writeFileSync(path.resolve(distPath, 'index.html'), pageHtml);
      console.log(`  \u2713 / -> dist/index.html`);
    } else if (route === '/404') {
      fs.writeFileSync(path.resolve(distPath, '404.html'), pageHtml);
      console.log(`  \u2713 /404 -> dist/404.html`);
    } else {
      const cleanRoute = route.replace(/^\/+/, '');
      const targetDir = path.resolve(distPath, cleanRoute);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.resolve(targetDir, 'index.html'), pageHtml);
      fs.writeFileSync(path.resolve(distPath, `${cleanRoute}.html`), pageHtml);
      console.log(`  \u2713 ${route} -> dist/${cleanRoute}/index.html & dist/${cleanRoute}.html`);
    }
  }

  fs.rmSync(distSsrPath, { recursive: true, force: true });
  // ── 7. Auto-generate sitemap.xml with fresh lastmod & product images ────
  const today = new Date().toISOString().split('T')[0];
  const escXml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');

  const staticUrls = [
    { loc: `${BASE_URL}/`, changefreq: 'weekly', priority: '1.0' },
    {
      loc: `${BASE_URL}/about`,
      changefreq: 'monthly',
      priority: '0.8',
      image: {
        loc: `${BASE_URL}/about_exhibition.jpg`,
        title: 'Grafik Machinery International Exhibition',
        caption: 'Grafik Machinery International showcase and industrial machinery booth'
      }
    },
    { loc: `${BASE_URL}/products`, changefreq: 'weekly', priority: '0.9' },
    ...PRODUCTS.map((p) => ({
      loc: `${BASE_URL}/product/${p.id}`,
      changefreq: 'monthly',
      priority: '0.9',
      image: {
        loc: `${BASE_URL}${p.image}`,
        title: p.name,
        caption: p.shortDesc
      }
    })),
    {
      loc: `${BASE_URL}/gallery`,
      changefreq: 'monthly',
      priority: '0.7',
      image: {
        loc: `${BASE_URL}/hero.jpg`,
        title: 'Grafik Machinery Factory Gallery',
        caption: 'Factory floor, assembly lines, and industrial printing machinery'
      }
    },
    { loc: `${BASE_URL}/contact`, changefreq: 'monthly', priority: '0.8' },
  ];

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...staticUrls.map((u) => {
      const lines = [
        '  <url>',
        `    <loc>${escXml(u.loc)}</loc>`,
        `    <lastmod>${today}</lastmod>`,
        `    <changefreq>${u.changefreq}</changefreq>`,
        `    <priority>${u.priority}</priority>`,
      ];
      if (u.image) {
        lines.push('    <image:image>');
        lines.push(`      <image:loc>${escXml(u.image.loc)}</image:loc>`);
        lines.push(`      <image:title>${escXml(u.image.title)}</image:title>`);
        lines.push(`      <image:caption>${escXml(u.image.caption)}</image:caption>`);
        lines.push('    </image:image>');
      }
      lines.push('  </url>');
      return lines.join('\n');
    }),
    '</urlset>',
    ''
  ].join('\n');

  fs.writeFileSync(path.resolve(distPath, 'sitemap.xml'), sitemapXml);
  fs.writeFileSync(path.resolve(projectRoot, 'public', 'sitemap.xml'), sitemapXml);
  console.log('  ✓ /sitemap.xml -> dist/sitemap.xml & public/sitemap.xml');

  console.log('\u2728 Static pre-rendering successfully completed!');
}

prerender().catch(err => {
  console.error('\u274C Pre-rendering failed:', err);
  process.exit(1);
});
