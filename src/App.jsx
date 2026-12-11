import { useState, useEffect, useRef } from 'react';
import { 
  Sun, 
  Cpu, 
  Layers, 
  Maximize, 
  Maximize2,
  Wind, 
  BookOpen, 
  Download, 
  PlusSquare, 
  Activity, 
  Shield, 
  Clock, 
  Globe, 
  Users, 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  ChevronRight, 
  ChevronLeft,
  FileText, 
  ArrowRight, 
  ExternalLink, 
  MessageSquare, 
  Check,
  Ruler,
  Zap,
  Gauge,
  Camera,
  ArrowDown,
  User,
  Quote,
  Newspaper,
  Factory
} from 'lucide-react';
import { GALLERY_PHOTOS } from './galleryData.js';
export { GALLERY_PHOTOS };
import IntroAnimation from './IntroAnimation.jsx';
import {
  PRINTPACK_CONFIG,
  getPrintPackLocationText,
  isPrintPackActive,
} from './printpackConfig.js';

// Custom Social SVG Icon Components (Lucide brand icons fallback)
const FacebookIcon = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const YoutubeIcon = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

const LinkedinIcon = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const WhatsappIcon = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7.02 8.48 7.02 9.68C7.02 10.88 7.89 12.04 8.01 12.2C8.13 12.37 9.71 14.81 12.14 15.86C14.16 16.73 14.57 16.56 15.02 16.52C15.46 16.47 16.45 15.93 16.65 15.35C16.86 14.77 16.86 14.28 16.79 14.17C16.73 14.07 16.57 14 16.32 13.88C16.07 13.75 14.86 13.16 14.63 13.08C14.41 12.99 14.24 12.95 14.08 13.2C13.91 13.44 13.44 14.02 13.3 14.19C13.15 14.35 13.01 14.37 12.76 14.25C12.51 14.12 11.71 13.86 10.77 13.02C10.03 12.36 9.54 11.55 9.39 11.3C9.25 11.05 9.37 10.92 9.5 10.79C9.61 10.68 9.75 10.5 9.87 10.35C10 10.21 10.04 10.1 10.12 9.94C10.2 9.77 10.16 9.63 10.1 9.51C10.04 9.38 9.56 8.21 9.36 7.72C9.16 7.24 8.96 7.31 8.81 7.3C8.67 7.3 8.53 7.33 8.53 7.33Z" />
  </svg>
);

// B2B Specifications Table Icons Mapping
const getSpecIcon = (lbl) => {
  const label = lbl.toLowerCase();
  if (label.includes('size')) return <Ruler size={16} style={{ marginRight: '8px' }} />;
  if (label.includes('power') || label.includes('voltage') || label.includes('lamp') || label.includes('saving')) return <Zap size={16} style={{ marginRight: '8px' }} />;
  if (label.includes('speed') || label.includes('capacity') || label.includes('limit')) return <Gauge size={16} style={{ marginRight: '8px' }} />;
  if (label.includes('cool')) return <Wind size={16} style={{ marginRight: '8px' }} />;
  if (label.includes('wavelength') || label.includes('wave') || label.includes('frequency')) return <Activity size={16} style={{ marginRight: '8px' }} />;
  if (label.includes('life') || label.includes('span') || label.includes('hour') || label.includes('time')) return <Clock size={16} style={{ marginRight: '8px' }} />;
  return <Check size={16} style={{ marginRight: '8px' }} />;
};

// Trust Stats Animating Component
function StatCounter({ target, suffix = '', label }) {
  const [count, setCount] = useState(target);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const targetNum = parseInt(target, 10);
    if (isNaN(targetNum)) {
      setCount(target);
      return;
    }

    let observer;
    const element = document.getElementById(`stat-counter-${label.replace(/\s+/g, '-').toLowerCase()}`);

    if (element && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 1500; // milliseconds
          const startTime = performance.now();

          const animate = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = progress * (2 - progress); // easeOutQuad
            
            let current;
            if (targetNum > 1000) {
              const startVal = 1940;
              current = Math.floor(startVal + (targetNum - startVal) * easeProgress);
            } else {
              current = Math.floor(targetNum * easeProgress);
            }
            
            setCount(current);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(targetNum);
            }
          };

          requestAnimationFrame(animate);
        }
      }, { threshold: 0.1 });

      observer.observe(element);
    } else {
      setCount(targetNum);
    }

    return () => {
      if (observer && element) {
        observer.unobserve(element);
      }
    };
  }, [target, label, hasAnimated]);

  return (
    <div className="stat-item" id={`stat-counter-${label.replace(/\s+/g, '-').toLowerCase()}`}>
      <div className="stat-number">
        {typeof count === 'number' ? count : target}
        {suffix}
      </div>
      <div className="stat-accent-line"></div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

// Real Machinery Hero Slideshow Images
const HERO_SLIDES = [
  { src: '/hero_slides/hero_slide_1.png', alt: 'Precision Printing Press and Coating Machine' },
  { src: '/hero_slides/hero_slide_2.jpg', alt: 'High-Performance UV Curing Lamps in Operation' },
  { src: '/hero_slides/hero_slide_3.png', alt: 'Modular Multi-Lamp UV Curing Cassette Unit' },
  { src: '/hero_slides/hero_slide_4.jpg', alt: 'High-Efficiency LED UV Printing Dryer System' },
  { src: '/hero_slides/hero_slide_5.png', alt: 'Multi-Color Offset Printing Press and Roller Mechanism' },
  { src: '/hero_slides/hero_slide_6.jpg', alt: 'High-Precision Industrial Printing and Coating Machine' }
];

// Product Catalog
export const PRODUCTS = [
  {
    id: 'uv-curing-systems',
    name: 'U.V. Curing Systems',
    shortDesc: 'High-performance ultraviolet curing systems available in sizes from 250mm to 1000mm.',
    longDesc: 'Our flagship Grafik Tech U.V. Curing Systems are engineered for high-speed industrial drying of UV varnishes, spot UV coatings, and UV inks. Built with imported high-intensity UV lamps, precision reflector housings, and variable-speed conveyors, they deliver instant curing, high-gloss finish, and continuous thermal stability across demanding production lines.',
    specifications: {
      'Sizes Available': '250, 400, 500, 700 to 1000 mm',
      'Power Source': 'High-intensity UV lamps (imported from USA)',
      'Speed Control': 'Infinitely variable speed AC drive',
      'Cooling System': 'Air-cooled exhaust blower system',
      'Application': 'Post-press coating drying, gloss curing'
    },
    image: '/product_uv_curing.jpg',
    imageAlt: 'Grafik Tech UV Curing System 250mm to 1000mm conveyor dryer for printing and packaging',
    applications: [
      'Mono-Carton & Duplex Board Gloss UV',
      'Spot UV & Textured UV Effects',
      'Commercial Brochure & Book Covers',
      'MetPET & Laminated Packaging Sheets',
      'Post-Press Roller Coater Lines'
    ],
    highlights: [
      'Instant curing eliminates set-off and lets coated sheets move directly to die-cutting or folding.',
      'Available in widths from 250 mm to 1000 mm to match offset, screen, and roller coater lines.',
      'High-efficiency exhaust blower and heat-management hood protect thin paper and board substrates.',
      'Backed by over 35 years of Indian manufacturing and spare-parts support.'
    ],
    faqs: [
      {
        q: 'What sheet widths are available in Grafik UV Curing Systems?',
        a: 'Standard conveyor curing widths range from 250 mm, 400 mm, 500 mm, and 700 mm up to 1000 mm, with custom widths built to order.'
      },
      {
        q: 'Can this UV dryer pair with an existing roller coater or screen printing line?',
        a: 'Yes. The variable-speed AC conveyor drive synchronizes smoothly with roller coaters, screen presses, and automatic sheet stackers.'
      },
      {
        q: 'What substrates can be cured on this UV curing machine?',
        a: 'It cures UV coatings and inks on paper, duplex board, art card, MetPET boards, labels, and plastic sheets.'
      }
    ],
    relatedIds: ['led-uv-systems', 'roller-coater', 'sheet-stacker'],
    icon: Sun
  },
  {
    id: 'led-uv-systems',
    name: 'LED UV Systems',
    shortDesc: 'Eco-friendly and energy-efficient LED UV curing solutions for modern presses.',
    longDesc: 'Engineered for energy efficiency and minimal thermal stress on printing substrates. Our LED UV curing systems provide instant on/off capabilities, 20,000+ operating hours, and zero ozone emissions — ideal for retrofitting sheetfed offset presses and heat-sensitive packaging lines without IR heat distortion.',
    specifications: {
      'Wavelength': '395nm / 385nm',
      'Life Span': '20,000+ Operating Hours',
      'Energy Saving': 'Up to 70% compared to mercury UV',
      'Cooling': 'Water chilled system / Air cooled options',
      'Thermal Load': 'Zero heat radiation on paper'
    },
    image: '/product_led_uv.jpg',
    imageAlt: 'Grafik LED UV Curing System 395nm cassette for sheetfed offset printing presses',
    applications: [
      'Sheetfed Offset Press Retrofits',
      'Heat-Sensitive Film, PVC & BOPP',
      'Pharma & Food Packaging Cartons',
      'Commercial High-Speed Offset Printing',
      'MetPET & Non-Absorbent Substrates'
    ],
    highlights: [
      'Up to 70% lower power consumption compared to conventional mercury-arc UV lamps.',
      'Instant on/off switching with zero warm-up wait time and zero ozone exhaust ducting.',
      'Cold curing (385nm / 395nm) prevents paper shrinkage, cockling, and register issues.',
      'Long 20,000+ hour LED module lifespan reduces lamp replacement downtime.'
    ],
    faqs: [
      {
        q: 'Can Grafik LED UV Systems be retrofitted onto existing offset presses?',
        a: 'Yes. We customize mounting brackets and PLC interlocks for Heidelberg, Komori, Mitsubishi, Planeta, KBA, and other sheetfed offset presses.'
      },
      {
        q: 'How much electricity does an LED UV curing system save?',
        a: 'Because LED arrays draw power only during active printing with no standby idling, plants typically save 50% to 70% energy versus mercury UV.'
      },
      {
        q: 'Does LED UV curing require exhaust ducting for ozone?',
        a: 'No. LED UV emits narrow-band 385nm/395nm light with zero ozone generation and minimal ambient heat.'
      }
    ],
    relatedIds: ['interdeck-uv', 'uv-curing-systems', 'print-plus-coat'],
    icon: Cpu
  },
  {
    id: 'carton-folding-gluing',
    name: 'Carton Folding and Gluing Machine',
    shortDesc: 'Equipped with prefold and lock bottom attachments for versatile packaging lines.',
    longDesc: 'A high-speed, versatile carton folder gluer (carton pasting machine) built for straight-line, prefold, and crash-lock bottom boxes. Precision carrier guides, robust multi-belt drives, and intuitive operator controls make it ideal for high-volume mono-carton, pharma, FMCG, and corrugated packaging plants.',
    specifications: {
      'Max Speed': '250 m/min',
      'Paperboard Range': '200 - 600 gsm',
      'Corrugated Option': 'N, F & E Flute',
      'Attachments': 'Prefold & Lock Bottom attachments included',
      'Drive System': 'Synchronized multi-belt drive'
    },
    image: '/product_carton_gluer.jpg',
    imageAlt: 'Grafik Carton Folding and Gluing Machine with prefold and lock bottom attachments',
    applications: [
      'Pharmaceutical & Cosmetics Mono-Cartons',
      'Crash-Lock Bottom Food & FMCG Boxes',
      'Straight-Line & Double-Wall Cartons',
      'E-Flute & F-Flute Micro-Corrugated Boxes',
      'High-Volume Export Packaging Converters'
    ],
    highlights: [
      'Runs up to 250 m/min across 200–600 gsm duplex/art board and N/F/E-flute corrugated.',
      'Standard prefold and lock-bottom attachments handle complex box geometries out of the box.',
      'Synchronized multi-belt drive ensures square folding without fish-tailing or glue squeeze-out.',
      'Quick job changeover minimizes setup time between short and medium carton runs.'
    ],
    faqs: [
      {
        q: 'What box styles can this carton folding and gluing machine run?',
        a: 'It runs straight-line side-seam cartons, prefolded cartons (1st and 3rd crease), and crash-lock bottom boxes.'
      },
      {
        q: 'Can it handle both paperboard and corrugated cartons?',
        a: 'Yes. It supports 200 to 600 gsm paperboard as well as N, F, and E-flute corrugated board.'
      },
      {
        q: 'Do you also manufacture mini, baby, or jumbo folder gluers?',
        a: 'Yes, alongside our standard prefold lock-bottom folder gluer, we build mini, baby, and jumbo corrugated folder gluers.'
      }
    ],
    relatedIds: ['window-patching', 'cache-cover-gluer', 'uv-curing-systems'],
    icon: Layers
  },
  {
    id: 'window-patching',
    name: 'Window Patching and Liner Carton Machine',
    shortDesc: 'High-precision window film patching for toy, cosmetic, and food boxes.',
    longDesc: 'Designed to apply clear PET, PVC, or OPP window film patches onto die-cut carton blanks at speeds up to 8,000 sheets/hour. High rotary disc gluing accuracy, adjustable film cut length, and smooth vacuum feeding ensure crystal-clear, wrinkle-free window boxes.',
    specifications: {
      'Max Blank Width': '800 mm',
      'Film Length': '50 - 350 mm',
      'Glue Application': 'Precision rotary disc system',
      'Capacity': 'Up to 8,000 sheets/hour',
      'Materials': 'PET, PVC, OPP film window patch'
    },
    image: '/carton_gluer.jpg',
    imageAlt: 'Grafik Window Patching and Liner Carton Machine for cosmetic and food packaging',
    applications: [
      'Cosmetic & Personal Care Window Cartons',
      'Toy & Gift Display Packaging',
      'Bakery, Confectionery & Dry Food Boxes',
      'Pharma & Healthcare Display Packs',
      'Liner Carton Film Lamination'
    ],
    highlights: [
      'Handles PET, PVC, and OPP transparent window films with cut lengths from 50 to 350 mm.',
      'Precision rotary disc glue application prevents adhesive smear onto clear film windows.',
      'Up to 8,000 sheets/hour output for high-volume retail packaging converters.',
      'Handles blanks up to 800 mm wide with fast registration adjustment.'
    ],
    faqs: [
      {
        q: 'Which transparent films work on the Grafik Window Patching Machine?',
        a: 'It supports PET, PVC, and OPP window films in roll form with adjustable cut lengths from 50 mm to 350 mm.'
      },
      {
        q: 'What is the maximum carton blank width supported?',
        a: 'The machine accommodates carton blanks up to 800 mm wide at production speeds up to 8,000 sheets/hour.'
      },
      {
        q: 'Can this machine also be paired with a carton folder gluer?',
        a: 'Yes, blanks are window-patched first and then folded and pasted on our Carton Folding and Gluing Machine.'
      }
    ],
    relatedIds: ['carton-folding-gluing', 'cache-cover-gluer', 'roller-coater'],
    icon: Maximize
  },
  {
    id: 'roller-coater',
    name: 'Roller Coater for UV and Aqueous Varnish',
    shortDesc: 'High-speed automated varnishing and coating machines for full sheet gloss.',
    longDesc: 'Our heavy-duty roller coater applies uniform, mirror-smooth coatings of both UV varnish and water-based (aqueous) varnish. Engineered as the ideal post-press finishing unit for brochure covers, folding cartons, book jackets, and commercial sheets needing high-gloss, matte, or protective coatings.',
    specifications: {
      'Maximum Width': '750 mm / 1000 mm options',
      'Coating Material': 'UV Varnish & Aqueous Varnish',
      'Thickness Adjustment': 'Manual micrometer dial',
      'Production Capacity': 'Up to 4,000 sheets/hour',
      'Roller Type': 'Imported polyurethane application roller'
    },
    image: '/gallery/press-roller-coating-unit-electric-drive.jpg',
    imageAlt: 'Grafik Roller Coater for UV and Aqueous Varnish with electric drive and polyurethane roller',
    applications: [
      'Full-Sheet UV Gloss & Matte Varnishing',
      'Aqueous (Water-Based) Protective Coating',
      'Packaging Cartons & Book Covers',
      'Playing Cards, Posters & Labels',
      'Inline UV Dryer & Stacker Finishing Lines'
    ],
    highlights: [
      'Dual-purpose coating head handles both UV-curable and water-based aqueous varnishes.',
      'Micrometer dial doctor-blade adjustment gives repeatable coat-weight control.',
      'Imported polyurethane application roller ensures streak-free, even coverage up to 4,000 sheets/hour.',
      'Available in 750 mm and 1000 mm widths to integrate with Grafik UV Curing Systems.'
    ],
    faqs: [
      {
        q: 'Can one Roller Coater run both UV varnish and aqueous varnish?',
        a: 'Yes. The machine is designed for both UV-curable and water-based aqueous varnishes with easy wash-up between jobs.'
      },
      {
        q: 'Do I need a separate dryer after the Roller Coater?',
        a: 'For UV varnish, it pairs directly with a Grafik UV Curing System; for aqueous varnish, an IR/hot-air drying tunnel is used.'
      },
      {
        q: 'What sheet widths does the Roller Coater support?',
        a: 'Standard models are offered in 750 mm (30 inch) and 1000 mm (40 inch) maximum sheet widths.'
      }
    ],
    relatedIds: ['uv-curing-systems', 'sheet-stacker', 'print-plus-coat'],
    icon: Wind
  },
  {
    id: 'cache-cover-gluer',
    name: 'Cache Cover Folder Gluer Machine',
    shortDesc: 'Specialized folding and pasting device for passport, cache, and folder jackets.',
    longDesc: 'Purpose-built for folding and gluing passport jackets, cache covers, pocket folders, certificate holders, and custom paperboard sleeves. Eliminates slow manual pasting errors by delivering crisp dual-fold alignment, clean glue seams, and reliable suction friction feeding.',
    specifications: {
      'Suitable For': 'Passport covers, cache covers, pocket folders',
      'Folding Steps': 'Automatic dual fold',
      'Gluing System': 'Cold glue nozzle / Hot melt optional',
      'Control Panel': 'Digital touch counter display',
      'Feeder Type': 'Bottom suction friction feeder'
    },
    image: '/product_folder_gluer.jpg',
    imageAlt: 'Grafik Cache Cover Folder Gluer Machine for passport jackets and pocket folders',
    applications: [
      'Passport & Travel Document Jackets',
      'Corporate Presentation & Pocket Folders',
      'Bank Passbook & Cache Covers',
      'Certificate & Menu Holders',
      'Stationery & Commercial Finishing Houses'
    ],
    highlights: [
      'Automatic dual-fold mechanism eliminates manual creasing and hand-pasting bottlenecks.',
      'Bottom suction friction feeder feeds pre-printed and laminated covers without scuffing.',
      'Supports precision cold-glue nozzle application with optional hot-melt gluing.',
      'Digital touch counter tracks batch quantities accurately for commercial print runs.'
    ],
    faqs: [
      {
        q: 'What products is the Cache Cover Folder Gluer designed for?',
        a: 'It is built specifically for pocket folders, passport covers, passbook/cache covers, and custom folded stationery jackets.'
      },
      {
        q: 'Does it use cold glue or hot melt adhesive?',
        a: 'Standard configuration uses a precision cold-glue nozzle system, with hot-melt gluing available as an option.'
      },
      {
        q: 'Can it feed laminated or UV-coated cover stock?',
        a: 'Yes. Its bottom suction friction feeder handles coated, laminated, and heavy cover stocks cleanly without scratching.'
      }
    ],
    relatedIds: ['carton-folding-gluing', 'window-patching', 'roller-coater'],
    icon: BookOpen
  },
  {
    id: 'sheet-stacker',
    name: 'Automatic Sheet Stacker',
    shortDesc: 'High-speed stacker to organize sheets directly at the end of coating runs.',
    longDesc: 'Enables uninterrupted post-press finishing by automatically jogging and stacking UV-coated and dried sheets neatly onto pallets. Synchronized with your UV curing or coating conveyor, it features adjustable side-joggers and sheet deceleration to protect high-gloss finishes from scratching.',
    specifications: {
      'Maximum Sheet Size': '800 x 1020 mm',
      'Minimum Sheet Size': '300 x 400 mm',
      'Stacking Height': '900 mm maximum',
      'Speed Match': 'Auto-synchronized with conveyor',
      'Pallet Type': 'Standard industrial pallets'
    },
    image: '/gallery/grafik-uv-curing-conveyor-control-console.jpg',
    imageAlt: 'Grafik Automatic Sheet Stacker and UV curing conveyor delivery system',
    applications: [
      'UV Coating & Curing Delivery Lines',
      'Aqueous Varnishing Post-Press Lines',
      'Commercial Offset Sheet Collection',
      'Packaging Board & Art Card Stacking',
      'High-Volume Print Finishing Automation'
    ],
    highlights: [
      'Auto-synchronizes with upstream UV curing or roller coating conveyor speeds.',
      'Sheet deceleration and side-jogger paddles align piles cleanly without scratching gloss coats.',
      'Handles sheet sizes from 300 × 400 mm up to 800 × 1020 mm with 900 mm pile height.',
      'Cuts manual delivery labor and keeps finishing lines running at full speed.'
    ],
    faqs: [
      {
        q: 'What sheet sizes can the Automatic Sheet Stacker handle?',
        a: 'It handles sheets from 300 × 400 mm minimum up to 800 × 1020 mm maximum, stacking up to 900 mm high.'
      },
      {
        q: 'Does it prevent scratches on freshly UV-coated sheets?',
        a: 'Yes. Built-in sheet deceleration slows sheets before drop, and adjustable side joggers align the pile gently.'
      },
      {
        q: 'Can it connect to an existing Grafik UV Curing System?',
        a: 'Yes, it connects directly to the delivery end of Grafik UV dryers and roller coaters with synchronized speed control.'
      }
    ],
    relatedIds: ['uv-curing-systems', 'roller-coater', 'carton-folding-gluing'],
    icon: Download
  },
  {
    id: 'print-plus-coat',
    name: 'Print Plus Coat – Coating System',
    shortDesc: 'Inline coating attachment to add coating capability directly to existing offset presses.',
    longDesc: 'Print Plus Coat is our retrofitted inline coating attachment that adds aqueous or UV varnishing capability directly onto existing sheetfed offset presses. Compatible with Heidelberg, Komori, Planeta, and Adast presses, it eliminates offline coating passes, saves floor space, and boosts turnaround speed.',
    specifications: {
      'Retrofit Brands': 'Heidelberg (SORS/SORSZ/SORMZ), Komori (L228/L540), Adast, Planeta',
      'Position': 'Installed directly on the offset press unit',
      'Advantages': 'No extra footprint, inline efficiency, minimal overhead',
      'Coating Style': 'Coarse or fine varnish coating',
      'Ink Compatibility': 'UV and conventional inks'
    },
    image: '/gallery/offset-press-roller-tower-motor-attachment.jpg',
    imageAlt: 'Grafik Print Plus Coat inline offset press coating unit attachment',
    applications: [
      'Inline Aqueous & UV Coating on Offset Presses',
      'Heidelberg SORS / SORSZ / SORMZ Retrofits',
      'Komori L228 / L540 & Planeta Press Upgrades',
      'Commercial Packaging & Label Printers',
      'Space-Constrained Print Shops'
    ],
    highlights: [
      'Mounts directly onto your existing offset press — zero extra floor space required.',
      'Combines printing and varnish coating in a single pass, cutting labor and drying time.',
      'Proven compatibility with Heidelberg, Komori, Planeta, and Adast sheetfed presses.',
      'Works with both conventional and UV inks for matte, satin, or gloss finishing.'
    ],
    faqs: [
      {
        q: 'Which offset printing presses are compatible with Print Plus Coat?',
        a: 'It retrofits cleanly onto Heidelberg (SORS/SORSZ/SORMZ), Komori (L228/L540), Adast, Planeta, and similar sheetfed presses.'
      },
      {
        q: 'Does Print Plus Coat require extra factory floor space?',
        a: 'No. Because it mounts directly on the press unit, it adds inline coating capability with zero extra footprint.'
      },
      {
        q: 'Can it run both UV and aqueous coatings?',
        a: 'Yes, it supports both coarse and fine varnish coating with conventional or UV curing setups.'
      }
    ],
    relatedIds: ['interdeck-uv', 'led-uv-systems', 'roller-coater'],
    icon: PlusSquare
  },
  {
    id: 'interdeck-uv',
    name: 'Interdeck/End of Press UV Curing System',
    shortDesc: 'Flexible interdeck drying systems for multicolor high-speed offset setups.',
    longDesc: 'Engineered for multicolor sheetfed offset presses printing on non-absorbent plastics, metallic foils, MetPET, and heavy packaging boards. Interdeck UV cassettes cure ink instantly between printing units to stop wet-on-wet smearing, paired with an end-of-press UV dryer and PLC touchscreen console.',
    specifications: {
      'Lamp Count': '1 to 3 interdeck units + end of press dryer',
      'Cooling Method': 'Water-cooled shutters & air-cooled lamp bodies',
      'Integration': 'Fully integrated with press safety interlocks',
      'Control': 'PLC touch screen console',
      'Shutters': 'Pneumatic fast-action shutter control'
    },
    image: '/gallery/interdeck-uv-cassette-housing-installation.jpg',
    imageAlt: 'Grafik Interdeck and End of Press UV Curing cassette installed on multicolor offset press',
    applications: [
      'Multicolor Sheetfed Offset UV Printing',
      'MetPET, Foil & Plastic Packaging Printing',
      'High-Opacity White Ink Overprinting',
      'Heavy Packaging Board & Luxury Cartons',
      'Heidelberg, Komori, KBA & Mitsubishi Presses'
    ],
    highlights: [
      'Instant interdeck curing between color stations prevents ink trapping issues and smearing.',
      'Water-cooled pneumatic shutters shield substrates immediately whenever the press stops.',
      'Full PLC touchscreen console integrates directly with existing press speed and safety interlocks.',
      'Modular 1 to 3 interdeck cassette positions plus dedicated end-of-press curing.'
    ],
    faqs: [
      {
        q: 'Why use interdeck UV curing instead of only an end-of-press dryer?',
        a: 'Interdeck curing dries ink between color units—essential when printing opaque white or heavy ink coverage on MetPET, PVC, and foil boards.'
      },
      {
        q: 'How are substrates protected when the press slows down or stops?',
        a: 'Fast-acting pneumatic water-cooled shutters close automatically via press safety interlocks to block UV heat immediately.'
      },
      {
        q: 'How many interdeck lamp positions can be installed?',
        a: 'Systems are configured with 1 to 3 movable interdeck UV cassettes plus an end-of-press curing unit, controlled from one PLC console.'
      }
    ],
    relatedIds: ['led-uv-systems', 'print-plus-coat', 'uv-curing-systems'],
    icon: Activity
  }
];

// Additional products list for About/Products Page
const ADDITIONAL_PRODUCTS = [
  'Carton Folder Gluer',
  'Mini Folder Gluer',
  'Baby Folder Gluer',
  'Jumbo Folder Gluer for Corrugated Cartons',
  'Carton Pasting Machine',
  'Automatic Paper Banding Machine',
  'UV Coating Machine (KBA)',
  'Customized Machinery',
  'Infrared Dryer',
  'Wide Range of Creasing Matrix'
];

// Installations List
const INSTALLATIONS = [
  { id: 1, client: 'Aar Aar Printers', location: 'Mumbai', press: 'Print Plus Coat on Heidelberg SORSZ' },
  { id: 2, client: 'Jaiswal Art Press', location: 'Naraina, New Delhi', press: 'Print Plus Coat on Heidelberg SORS' },
  { id: 3, client: 'Civni Packs', location: 'Rai, Haryana', press: 'Print Plus Coat on Adast 715' },
  { id: 4, client: 'Vibgyor Arts', location: 'Kolkata', press: 'Print Plus Coat on Komori L228' },
  { id: 5, client: 'Spectra Printers', location: 'Ambala', press: 'Roller Coater 30 and UV Drier' },
  { id: 6, client: 'Kongo Print Packin Pvt. Ltd.', location: 'Coimbatore', press: 'Print Plus Coat on Komori L540' },
  { id: 7, client: 'Classic Printers', location: 'Bawana, New Delhi', press: 'Print Plus Coat on Adast 715M' },
  { id: 8, client: 'Atharva Packaging Pvt. Ltd.', location: 'Indore', press: 'Print Plus Coat on Planeta P54' },
  { id: 9, client: 'Creators Creation', location: 'Bahadurgarh', press: 'Print Plus Coat on Planeta P24 and UV Drier' },
  { id: 10, client: 'Flutes and Grafix', location: 'Bawana, New Delhi', press: 'Print Plus Coat on Heidelberg SORMZ and UV & IR Drier' }
];

// Exhibition slideshow data
const EXHIBITION_SLIDES = [
  {
    src: '/exhibition_1.jpg',
    alt: 'Grafik Machinery International Exhibition Stall - Main Showcase',
  },
  {
    src: '/exhibition_2.jpg',
    alt: 'Grafik Machinery International Exhibition Stall - UV LED System & Curing Solutions',
  },
  {
    src: '/exhibition_3.jpg',
    alt: 'Grafik Machinery International Exhibition Stall - Entrance Canopy & Display',
  },
  {
    src: '/exhibition_4.jpg',
    alt: 'Grafik Machinery International Exhibition Stall - Machinery Display & Roller Coater',
  },
];

// Press & Publications Coverage Data
const PRESS_PUBLICATIONS = [
  { name: 'PrintWeek India', logo: '/logo_printweek.png' },
  { name: 'PRESSIdeas', logo: '/logo_pressideas.jpg' },
  { name: 'Print-Packaging Blog', sub: 'Official Print-Packaging Blog', logo: '/logo_printpackaging.jpg' }
];

const PRESS_ARTICLES = [
  {
    title: "PrintPack 2019: Gandhinagar's Ramdoot invests in folder-gluer from Grafik",
    source: 'PrintWeek India',
    author: 'Rahul Kumar',
    summary: "Gandhinagar-based Ramdoot Packaging purchased the folder-gluer on display at Grafik Machinery International's stall — the New Delhi manufacturer of folder-gluers and supplier of LED UV printing solutions.",
    url: 'https://www.printweek.in/article/printpack-2019-gandhinagar%E2%80%99s-ramdoot-invests-in-foldergluer-from-grafik/4f0mdb946bmw53e6zgwksxh8dx'
  },
  {
    title: "Kanishk Jain: 'LED UV curing systems to replace mercury systems, soon'",
    source: 'PrintWeek India',
    author: 'Sriraam Selvam',
    summary: "Kanishk Jain, proprietor of Delhi-based Grafik Machinery, shares his thoughts on LED UV technology and the company's roadmap in a Q&A.",
    url: 'https://www.printweek.in/article/kanishk-jain-led-uv-soon-mercury-systems/4wj86vsxjv53r2k7zj13m0n34x'
  },
  {
    title: 'Grafik Machinery announces multiple deals',
    source: 'PrintWeek India',
    author: 'Rahul Kumar',
    summary: 'New Delhi-based Grafik Machinery India announced the sale of a window patching and carton lining machine to Box Corrugated (Madhya Pradesh) and an automatic folder-gluer for straight-line and crash-lock-bottom cartons to Baddi-based Saroj Prints.',
    url: 'https://www.printweek.in/article/grafik-machinery-announces-multiple-deals/4hnejrekqghfm1rtrz09b9t4d3'
  },
  {
    title: 'Grafik Machinery presents LED UV and Carton Folder Gluer',
    source: 'PRESSIdeas',
    author: null,
    summary: 'Grafik Machinery International opened 2020 with a strong Pamex show, drawing serious enquiries for its LED UV and Carton Folder Gluer lines, alongside its Interdeck UV System and Carton Folder Gluers for duplex and corrugated cartons.',
    url: 'https://pressideas.com/grafik-machinery-presents-led-uv-and-carton-folder-gluer/'
  },
  {
    title: 'Grafik Machinery Launches Interdeck UV Curing System',
    source: 'Official Print-Packaging Blog',
    author: null,
    summary: 'Grafik Machinery introduced its interdeck UV curing system, installable between printing units for instant curing of UV inks, with proper cooling to protect the press. Its Print Plus Coat inline coating device has been installed across Haryana, Mumbai, Guwahati, and New Delhi.',
    url: 'https://print-packagingblog.com/grafik-machinery-launches-interdeck-uv-curing-system/'
  },
  {
    title: "Grafik Machinery's second UV curing system in Dubai",
    source: 'PrintWeek India',
    author: null,
    summary: "Grafik Machinery announced the installation of its second UV curing system and an automatic sheet stacker in Dubai, fitted on Desco's Presstek 34 DI digital printing machine — its fourth overseas installation in 12 months.",
    url: 'https://www.printweek.in/article/grafik-machinery-8217-uv-curing-dubai/49sskt5vsasv6ycjsrjxv4n8ny'
  }
];

// Route resolution helper (shared between SSR and client)
export function getRouteFromPath(initialPath) {
  let pathname = initialPath;
  if (!pathname && typeof window !== 'undefined') {
    pathname = window.location.pathname;
    const hash = window.location.hash || '';
    if (hash) {
      if (hash.startsWith('#product/')) {
        pathname = `/product/${hash.replace('#product/', '').replace(/\/+$/, '')}`;
      } else {
        const cleanHash = hash.replace('#', '').replace(/^\/+/, '');
        if (cleanHash === 'products') pathname = '/products';
        else if (cleanHash === 'about') pathname = '/about';
        else if (cleanHash === 'gallery') pathname = '/gallery';
        else if (cleanHash === 'contact') pathname = '/contact';
        else if (cleanHash === 'home' || cleanHash === '') pathname = '/';
      }
    }
  }

  pathname = (pathname || '/').replace(/\/+$/, '') || '/';

  if (pathname === '/' || pathname === '/home') {
    return {
      page: 'home',
      productId: '',
      title: 'Grafik Machinery International | UV Curing Systems, LED UV Systems, Carton Folder Gluers'
    };
  }
  if (pathname === '/about') {
    return {
      page: 'about',
      productId: '',
      title: 'About Our Company - Grafik Machinery International'
    };
  }
  if (pathname === '/products') {
    return {
      page: 'products',
      productId: '',
      title: 'Products - Grafik Machinery International'
    };
  }
  if (pathname === '/gallery') {
    return {
      page: 'gallery',
      productId: '',
      title: 'Gallery - Grafik Machinery International'
    };
  }
  if (pathname === '/contact') {
    return {
      page: 'contact',
      productId: '',
      title: 'Contact Us - Grafik Machinery International'
    };
  }
  if (pathname.startsWith('/product/')) {
    const slug = pathname.replace('/product/', '').replace(/\/+$/, '');
    const product = PRODUCTS.find(p => p.id === slug);
    if (product) {
      // Per-product SEO titles from the SEO table
      const PRODUCT_TITLES = {
        'uv-curing-systems':    'UV Curing Systems (250–1000 mm) Manufacturer | Grafik Machinery',
        'led-uv-systems':       'LED UV Curing System for Offset Presses | Grafik Machinery',
        'carton-folding-gluing':'Carton Folder Gluer & Pasting Machine | Grafik Machinery',
        'cache-cover-gluer':    'Cache Cover & Pocket Folder Gluer Machine | Grafik Machinery',
        'window-patching':      'Window Patching & Liner Carton Machine | Grafik Machinery',
        'roller-coater':        'Roller Coater for UV & Aqueous Varnish | Grafik Machinery',
        'print-plus-coat':      'Print Plus Coat Inline Offset Coating System | Grafik Machinery',
        'interdeck-uv':         'Interdeck & End of Press UV Curing System | Grafik Machinery',
        'sheet-stacker':        'Automatic Sheet Stacker for Coating Lines | Grafik Machinery',
      };
      return {
        page: 'product-detail',
        productId: slug,
        title: PRODUCT_TITLES[slug] || `${product.name} - Grafik Machinery International`
      };
    }
    return {
      page: '404',
      productId: '',
      title: '404 - Page Not Found | Grafik Machinery International'
    };
  }
  return {
    page: '404',
    productId: '',
    title: '404 - Page Not Found | Grafik Machinery International'
  };
}

// Gallery photo item with progressive lazy-load fade-in
function GalleryPhotoItem({ photo, index, onOpen }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className="masonry-item"
      onClick={() => onOpen(index)}
      role="button"
      tabIndex={0}
      aria-label={`View photo: ${photo.alt}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(index);
        }
      }}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        decoding="async"
        className={`masonry-img ${loaded ? 'is-loaded' : ''}`}
        onLoad={() => setLoaded(true)}
        ref={(el) => {
          if (el && el.complete && !loaded) {
            setLoaded(true);
          }
        }}
      />
      <div className="masonry-overlay" aria-hidden="true">
        <div className="masonry-expand-icon">
          <Maximize2 size={20} strokeWidth={2.2} />
        </div>
      </div>
    </div>
  );
}

function App({ initialPath = null }) {
  const [initialRoute] = useState(() => getRouteFromPath(initialPath));
  const [currentPage, setCurrentPage] = useState(initialRoute.page);
  const [selectedProductId, setSelectedProductId] = useState(initialRoute.productId);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [quoteSubject, setQuoteSubject] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [exhibitionSlide, setExhibitionSlide] = useState(0);
  const [isPageTransitioning, setIsPageTransitioning] = useState(false);
  const [lightbox, setLightbox] = useState({ open: false, index: 0 });

  // Auto-rotating Hero Slideshow (5.5s per image)
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(slideInterval);
  }, []);

  // Auto-rotating Exhibition Slideshow (4s per slide)
  useEffect(() => {
    const exInterval = setInterval(() => {
      setExhibitionSlide(prev => (prev + 1) % EXHIBITION_SLIDES.length);
    }, 4000);
    return () => clearInterval(exInterval);
  }, []);
  
  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    message: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // PrintPack India 2027 Promotion State
  const [promoActive, setPromoActive] = useState(() => isPrintPackActive());
  const printpackLocation = getPrintPackLocationText();
  const showPromoBar = promoActive;

  useEffect(() => {
    setPromoActive(isPrintPackActive());
  }, []);

  // Scroll Listener for Frosted Glass Navbar Transition
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    // Run once on load in case page is already scrolled
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Real Address Router (Path-based with full backward compatibility for legacy hash URLs)
  const syncRoute = () => {
    let pathname = window.location.pathname.replace(/\/+$/, '') || '/';
    const hash = window.location.hash || '';

    // Backward compatibility: If an old # URL was accessed (e.g. /#products or /#product/led-uv-systems),
    // extract target path and rewrite URL cleanly via history.replaceState
    if (hash) {
      if (hash.startsWith('#product/')) {
        const id = hash.replace('#product/', '').replace(/\/+$/, '');
        pathname = `/product/${id}`;
        window.history.replaceState(null, '', pathname);
      } else {
        const cleanHash = hash.replace('#', '').replace(/^\/+/, '');
        if (cleanHash === 'products') {
          pathname = '/products';
          window.history.replaceState(null, '', pathname);
        } else if (cleanHash === 'about') {
          pathname = '/about';
          window.history.replaceState(null, '', pathname);
        } else if (cleanHash === 'gallery') {
          pathname = '/gallery';
          window.history.replaceState(null, '', pathname);
        } else if (cleanHash === 'contact') {
          pathname = '/contact';
          window.history.replaceState(null, '', pathname);
        } else if (cleanHash === 'home' || cleanHash === '') {
          pathname = '/';
          window.history.replaceState(null, '', pathname);
        }
      }
    }

    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);

    const route = getRouteFromPath(pathname);
    setCurrentPage(route.page);
    setSelectedProductId(route.productId);
    document.title = route.title;
    setPromoActive(isPrintPackActive());
  };

  useEffect(() => {
    // Initialize routing on load
    syncRoute();

    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const animatedElements = document.querySelectorAll('.reveal-on-scroll');
    
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      }, { threshold: 0.1 });

      animatedElements.forEach(el => observer.observe(el));
      return () => {
        animatedElements.forEach(el => observer.unobserve(el));
      };
    } else {
      // Fallback
      animatedElements.forEach(el => el.classList.add('revealed'));
    }
  }, [currentPage]);

  // Navigate utility with page transition
  const navigateTo = (targetPath, replace = false) => {
    let resolved = targetPath;
    if (resolved === 'home') resolved = '/';
    else if (!resolved.startsWith('/')) resolved = `/${resolved}`;

    const currentFull = window.location.pathname + window.location.search;
    if (currentFull === resolved && !window.location.hash) return;

    setIsPageTransitioning(true);
    setTimeout(() => {
      if (replace) {
        window.history.replaceState(null, '', resolved);
      } else {
        window.history.pushState(null, '', resolved);
      }
      syncRoute();
      setIsPageTransitioning(false);
    }, 280);
  };

  const handleNavClick = (e, targetPath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setIsMobileMenuOpen(false);
    navigateTo(targetPath);
  };

  // Lightbox helpers
  const openLightbox = (index) => {
    setLightbox({ open: true, index });
  };
  const closeLightbox = () => setLightbox(prev => ({ ...prev, open: false }));
  const lightboxPrev = () => {
    setLightbox(prev => ({
      open: true,
      index: (prev.index - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length,
    }));
  };
  const lightboxNext = () => {
    setLightbox(prev => ({
      open: true,
      index: (prev.index + 1) % GALLERY_PHOTOS.length,
    }));
  };

  // Keyboard navigation & body scroll lock for lightbox
  useEffect(() => {
    if (!lightbox.open) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') lightboxPrev();
      else if (e.key === 'ArrowRight') lightboxNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [lightbox.open]);

  // Touch swipe handling for mobile lightbox
  const touchStartXRef = useRef(0);
  const touchStartYRef = useRef(0);
  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };
  const handleTouchEnd = (e) => {
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;
    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX > 0) {
        lightboxPrev();
      } else {
        lightboxNext();
      }
    }
  };

  // Pre-fill quote message
  const triggerQuoteRequest = (productName) => {
    setFormData(prev => ({
      ...prev,
      message: `Hi Grafik Machinery, I would like to request a quote for the "${productName}" and obtain further technical details. Please contact me with pricing and export information.`
    }));
    navigateTo('contact');
  };

  // Contact Form Submission Handlers
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.company.trim()) errors.company = 'Company name is required';
    if (!formData.phone.trim()) errors.phone = 'Phone number is required';
    if (!formData.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) errors.message = 'Message/Requirements cannot be empty';
    return errors;
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);

    try {
      await fetch('https://formsubmit.co/ajax/grafikmachinery@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          'Name': formData.name,
          'Company Name': formData.company,
          'Phone / Mobile': formData.phone,
          'Email Address': formData.email,
          'Message / Requirements': formData.message,
          '_subject': `New Quote Request / Inquiry from ${formData.name} - ${formData.company}`,
          '_captcha': 'false',
          '_template': 'table'
        })
      });
    } catch (err) {
      console.error('Submission error:', err);
    } finally {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setFormErrors({});
    }
  };

  const resetContactForm = () => {
    setFormData({
      name: '',
      company: '',
      phone: '',
      email: '',
      message: ''
    });
    setFormSubmitted(false);
  };

  return (
    <div className={`app-layout${showPromoBar ? ' has-promo-bar' : ''}`}>
      {/* First-visit Brand Intro Loading Animation */}
      <IntroAnimation />

      {/* Time-limited PrintPack India 2027 Announcement Bar */}
      {showPromoBar && (
        <div className="printpack-bar" role="region" aria-label={PRINTPACK_CONFIG.eventName}>
          <div className="container printpack-bar-inner">
            <div className="printpack-bar-content">
              <div className="printpack-bar-line1">
                <span className="printpack-bar-desktop-copy">
                  Meet us at {printpackLocation ? <>{printpackLocation} @ </> : null}
                  <strong>{PRINTPACK_CONFIG.eventName}</strong>, {PRINTPACK_CONFIG.datesText}
                </span>
                <span className="printpack-bar-mobile-copy">
                  {printpackLocation ? `${printpackLocation} @ ` : ''}
                  PrintPack 2027, 30 Jan–3 Feb
                </span>
                <a
                  href="/contact"
                  className="printpack-bar-cta"
                  onClick={(e) => handleNavClick(e, '/contact')}
                >
                  Book a meeting
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Header & Navbar */}
      <header className={`navbar-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <a href="/" className="nav-logo-link" onClick={(e) => handleNavClick(e, '/')}>
            <img src="/grafik_logo_transparent.png" alt="Grafik Machinery Logo" className="nav-logo-img" />
            <span className="logo-text">GRAFIK MACHINERY INTERNATIONAL</span>
          </a>

          {/* Desktop Links */}
          <nav>
            <ul className="nav-links">
              <li>
                <a 
                  href="/" 
                  className={`nav-item-link ${currentPage === 'home' ? 'active' : ''}`}
                  onClick={(e) => handleNavClick(e, '/')}
                >Home</a>
              </li>
              <li>
                <a 
                  href="/about" 
                  className={`nav-item-link ${currentPage === 'about' ? 'active' : ''}`}
                  onClick={(e) => handleNavClick(e, '/about')}
                >About Us</a>
              </li>
              <li>
                <a 
                  href="/products" 
                  className={`nav-item-link ${currentPage === 'products' || currentPage === 'product-detail' ? 'active' : ''}`}
                  onClick={(e) => handleNavClick(e, '/products')}
                >Products</a>
              </li>
              <li>
                <a 
                  href="/gallery" 
                  className={`nav-item-link ${currentPage === 'gallery' ? 'active' : ''}`}
                  onClick={(e) => handleNavClick(e, '/gallery')}
                >Gallery</a>
              </li>
              <li>
                <a 
                  href="/contact" 
                  className="btn btn-primary"
                  style={{ marginLeft: '12px', padding: '10px 20px' }}
                  onClick={(e) => handleNavClick(e, '/contact')}
                >Contact Us</a>
              </li>
            </ul>
          </nav>

          {/* Mobile hamburger menu toggle */}
          <button 
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer Overlay */}
      <div 
        className={`mobile-drawer-backdrop ${isMobileMenuOpen ? 'open' : ''}`} 
        onClick={() => setIsMobileMenuOpen(false)}
      />
      <div className={`mobile-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
        <button 
          className="mobile-drawer-close"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-label="Close menu"
        >
          <X size={28} />
        </button>
        
        <ul className="mobile-nav-links">
          <li>
            <a 
              href="/" 
              className={`mobile-nav-item-link ${currentPage === 'home' ? 'active' : ''}`}
              onClick={(e) => handleNavClick(e, '/')}
            >Home</a>
          </li>
          <li>
            <a 
              href="/about" 
              className={`mobile-nav-item-link ${currentPage === 'about' ? 'active' : ''}`}
              onClick={(e) => handleNavClick(e, '/about')}
            >About Us</a>
          </li>
          <li>
            <a 
              href="/products" 
              className={`mobile-nav-item-link ${currentPage === 'products' || currentPage === 'product-detail' ? 'active' : ''}`}
              onClick={(e) => handleNavClick(e, '/products')}
            >Products</a>
          </li>
          <li>
            <a 
              href="/gallery" 
              className={`mobile-nav-item-link ${currentPage === 'gallery' ? 'active' : ''}`}
              onClick={(e) => handleNavClick(e, '/gallery')}
            >Gallery</a>
          </li>
          <li style={{ marginTop: '16px' }}>
            <a 
              href="/contact" 
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={(e) => handleNavClick(e, '/contact')}
            >Contact Us</a>
          </li>
        </ul>

        <div className="mobile-drawer-socials" aria-label="Social media channels">
          <a
            href="https://www.facebook.com/Grafikmachinery"
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-drawer-social-link"
            aria-label="Facebook"
          >
            <FacebookIcon size={18} />
          </a>
          <a
            href="https://www.youtube.com/@grafikmachinery"
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-drawer-social-link"
            aria-label="YouTube"
          >
            <YoutubeIcon size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/kanishk-jain-43787236/"
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-drawer-social-link"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href="https://wa.me/919811779251"
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-drawer-social-link"
            aria-label="WhatsApp"
          >
            <WhatsappIcon size={18} />
          </a>
        </div>
      </div>

      {/* Fixed Social Media Side Rail (Homepage Only) */}
      {currentPage === 'home' && (
        <div className="social-side-rail" aria-label="Social media channels">
          <a 
            href="https://www.facebook.com/Grafikmachinery" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-side-link facebook"
            aria-label="Facebook"
          >
            <FacebookIcon size={18} />
            <span className="social-side-tooltip">Facebook</span>
          </a>
          <a 
            href="https://www.youtube.com/@grafikmachinery" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-side-link youtube"
            aria-label="YouTube"
          >
            <YoutubeIcon size={18} />
            <span className="social-side-tooltip">YouTube</span>
          </a>
          <a 
            href="https://www.linkedin.com/in/kanishk-jain-43787236/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-side-link linkedin"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={18} />
            <span className="social-side-tooltip">LinkedIn</span>
          </a>
          <a 
            href="https://wa.me/919811779251" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-side-link whatsapp"
            aria-label="WhatsApp"
          >
            <WhatsappIcon size={18} />
            <span className="social-side-tooltip">WhatsApp</span>
          </a>
        </div>
      )}

      {/* Main Pages Content Area */}
      <main className={`main-content-flow page-transition-wrapper${isPageTransitioning ? ' page-transitioning' : ''}`}>
        
        {/* ====================================================
            1. HOME VIEW 
            ==================================================== */}
        {currentPage === 'home' && (
          <div className="animate-fade-in">
            {/* Full-Bleed Auto-Rotating Slideshow Hero Section */}
            <section className="hero-section">
              {/* Full-bleed automatic photo slideshow background */}
              <div className="hero-slideshow">
                {HERO_SLIDES.map((slide, idx) => (
                  <div 
                    key={slide.src} 
                    className={`hero-slide ${idx === currentSlide ? 'active' : ''}`}
                    style={{
                      opacity: idx === currentSlide ? 1 : 0,
                      zIndex: idx === currentSlide ? 1 : 0,
                    }}
                  >
                    <img 
                      src={slide.src} 
                      alt={slide.alt} 
                      className="hero-slide-img"
                      loading={idx === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                ))}
              </div>

              {/* Left-Aligned Overlay Content */}
              <div className="container hero-container-rel">
                <div className="hero-overlay-content">
                  <div className="hero-text-panel">
                    <span className="hero-eyebrow">UV Curing · LED UV · Carton Folder Gluers</span>
                    <h1 className="hero-headline">
                      Coating and Curing Systems for printing, finishing and converting applications
                    </h1>

                    <div className="hero-buttons">
                      <a href="/products" className="btn btn-primary" onClick={(e) => handleNavClick(e, '/products')}>
                        Our Products <ArrowRight size={18} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Credibility stat strip (Animated Count-up) */}
            <section className="stat-strip">
              <div className="container stat-grid">
                <StatCounter target="1989" label="Founded" />
                <StatCounter target="35" suffix="+" label="Years Experience" />
                <StatCounter target="25" suffix="%" label="Exported Worldwide" />
                <StatCounter target="40" suffix="%" label="Customer Repeat Rate" />
              </div>
            </section>

            {/* Intro & About Excerpt */}
            <section className="section container reveal-on-scroll">
              <div className="split-grid">
                <div className="text-content">
                  <h2 style={{ textAlign: 'left' }}>Technical Wizardry in Printing Since 1989</h2>
                  <p>
                    Established by key industry specialists with over three decades of engineering expertise, Grafik Machinery International has earned a highly reputed brand status across India and international B2B print packaging markets.
                  </p>
                  <p>
                    We specialize in delivering high-end, cost-effective solutions for ultraviolet curing, inline press coating, and carton pasting. Our continuous R&amp;D ensures every machine satisfies strict international quality standards.
                  </p>
                  <a href="/about" className="btn btn-text" style={{ paddingLeft: 0, marginTop: '8px' }} onClick={(e) => handleNavClick(e, '/about')}>
                    Read our full story <ChevronRight size={18} />
                  </a>
                </div>
                <div style={{ position: 'relative', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-premium)', aspectRatio: '4/3' }}>
                  <img src="/about_exhibition.jpg" alt="Grafik Machinery Trade Show Exhibition" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </div>
            </section>

            {/* Featured Product Teaser Grid */}
            <section className="section section-alt">
              <div className="container">
                <div className="products-teaser-head">
                  <div style={{ textAlign: 'left' }}>
                    <h2>Featured Products</h2>
                    <p style={{ margin: 0 }}>Explore our highly-demanded industrial machinery models.</p>
                  </div>
                  <a href="/products" className="btn btn-secondary" onClick={(e) => handleNavClick(e, '/products')}>
                    View All Products
                  </a>
                </div>

                <div className="product-grid">
                  {PRODUCTS.slice(0, 3).map(product => {
                    return (
                      <a 
                        key={product.id} 
                        href={`/product/${product.id}`}
                        className="product-card"
                        onClick={(e) => handleNavClick(e, `/product/${product.id}`)}
                        style={{ textDecoration: 'none', color: 'inherit' }}
                      >
                        <div className="product-card-image-box">
                          <img src={product.image} alt={product.imageAlt || product.name} className="product-card-img" />
                        </div>
                        <div className="product-card-body">
                          <h3 className="product-card-title">{product.name}</h3>
                          <p className="product-card-desc">{product.shortDesc}</p>
                          <span className="product-card-link">
                            Product Details <ArrowRight size={16} />
                          </span>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Installations and News Teaser Strip */}
            <section className="section container reveal-on-scroll">
              <h2 className="text-center" style={{ marginBottom: '12px' }}>Installations and News</h2>
              <p className="text-center max-w-md" style={{ marginBottom: '48px' }}>
                We support key offset printing houses globally. Here are some of our recent installations and updates in leading commercial facilities.
              </p>
              
              <div className="install-row">
                {INSTALLATIONS.slice(0, 3).map(inst => (
                  <div key={inst.id} className="install-card">
                    <div className="install-client">{inst.client}</div>
                    <div className="install-location">{inst.location}</div>
                    <div className="install-equip">
                      <MapPin size={18} style={{ color: 'var(--primary-steel)' }} />
                      <span>{inst.press}</span>
                    </div>
                  </div>
                ))}
              </div>
              
            </section>
          </div>
        )}

        {/* ====================================================
            2. ABOUT US VIEW
            ==================================================== */}
        {currentPage === 'about' && (
          <div className="animate-fade-in">
            {/* 1. Header Strip & Intro */}
            <div className="page-header-strip">
              <div className="container">
                <div className="section-header-left" style={{ marginBottom: 0 }}>
                  <span className="section-eyebrow">About Grafik Machinery</span>
                  <h1 className="page-header-title">About Our Company</h1>
                  <p className="page-header-lead">
                    35+ years of engineering excellence in high-performance printing, UV curing, and carton packaging machinery.
                  </p>
                  <div className="page-breadcrumbs" style={{ marginTop: '16px' }}>
                    <a href="/" onClick={(e) => handleNavClick(e, '/')}>Home</a>
                    <ChevronRight size={14} />
                    <span className="active">About Us</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Company Profile */}
            <section className="about-section about-section-profile">
              <div className="container">
                <div className="about-profile-content">
                  <div className="section-header-left">
                    <span className="section-eyebrow">Corporate History</span>
                    <h2>Company Profile</h2>
                  </div>
                  <p>
                    Established in 1989 (with official business registration in 1992) by key engineering specialists possessing 35 years of collective field experience, <strong>Grafik Machinery International</strong> has built brilliant expertise and in-depth industry knowledge to serve clients with better-than-the-best printing machinery.
                  </p>
                  <p>
                    Today, we are a highly reputed manufacturer, exporter, supplier, and distributor with a unique collection of world-class post-press machinery. Our solutions resolve critical production challenges in folding, gluing, coating, and UV curing.
                  </p>
                  <p>
                    Supported by a specialized team of experienced engineers, we cater to precise custom requirements beyond customer expectations. Our client base spans India as well as leading export markets in Middle Eastern and South Asian countries. We export approximately 25% of our overall volume, and import distinguished quality components (Cutting Sticks, Ink Cleaning Knives, and UV lamps) directly from the USA to deliver global reliability.
                  </p>
                </div>
              </div>
            </section>

            {/* 3. Founder Section */}
            <section className="about-section about-section-founder reveal-on-scroll">
              <div className="container">
                <div className="founder-tribute-card">
                  <div className="section-header-left" style={{ marginBottom: '28px' }}>
                    <span className="section-eyebrow">Leadership & Vision</span>
                    <h2>Our Founder</h2>
                  </div>

                  <div className="founder-grid">
                    {/* Founder Photo Box */}
                    <div className="founder-photo-box">
                      <img
                        src="/founder_vimal_jain.jpg"
                        alt="Vimal Jain - Founding Director"
                        className="founder-photo-img"
                      />
                    </div>

                    {/* Founder Editorial Content */}
                    <div className="founder-editorial-content">
                      <Quote size={40} className="founder-quote-icon" />
                      <h3 className="founder-name">Vimal Jain</h3>
                      <div className="founder-role">Founding Director</div>
                      
                      <p className="founder-quote-text">
                        "Built on a foundation of mechanical integrity, tireless engineering precision, and a customer-first philosophy, our founding vision continues to guide Grafik Machinery International. Through more than three decades of manufacturing excellence, we remain committed to empowering printing and packaging businesses with robust machinery designed to endure and innovate."
                      </p>

                      <div className="founder-philosophy-badge">
                        <span>Legacy of Craftsmanship • Commitment to Innovation • Customer Trust</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 4. Industry Exhibition Showcase — Split Layout */}
            <section className="about-section about-section-exhibitions reveal-on-scroll">
              <div className="container">
                <div className="exhibition-split">

                  {/* Left: Heading text */}
                  <div className="exhibition-text">
                    <span className="section-eyebrow exhibition-eyebrow">Global Presence</span>
                    <h2 className="exhibition-heading">Industry Exhibition Showcase</h2>
                    <p className="exhibition-subtext">
                      Grafik Machinery International actively showcases at leading national and international printing exhibitions — connecting directly with packaging manufacturers worldwide.
                    </p>
                    {/* Dot indicators — placed left under text */}
                    <div className="exhibition-dots">
                      {EXHIBITION_SLIDES.map((_, idx) => (
                        <button
                          key={idx}
                          className={`exhibition-dot ${idx === exhibitionSlide ? 'exhibition-dot--active' : ''}`}
                          onClick={() => setExhibitionSlide(idx)}
                          aria-label={`Go to slide ${idx + 1}`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Right: Slideshow (Clean photo display beside heading, without subtitle overlay) */}
                  <div className="exhibition-slideshow">
                    {EXHIBITION_SLIDES.map((slide, idx) => (
                      <div
                        key={idx}
                        className={`exhibition-slide ${idx === exhibitionSlide ? 'exhibition-slide--active' : ''}`}
                      >
                        <img 
                          src={slide.src} 
                          alt={slide.alt} 
                          className="exhibition-slide-img" 
                        />
                      </div>
                    ))}

                    {/* Prev / Next */}
                    <button
                      className="exhibition-nav exhibition-nav--prev"
                      onClick={() => setExhibitionSlide(p => (p - 1 + EXHIBITION_SLIDES.length) % EXHIBITION_SLIDES.length)}
                      aria-label="Previous exhibition"
                    >&#8592;</button>
                    <button
                      className="exhibition-nav exhibition-nav--next"
                      onClick={() => setExhibitionSlide(p => (p + 1) % EXHIBITION_SLIDES.length)}
                      aria-label="Next exhibition"
                    >&#8594;</button>
                  </div>

                </div>
              </div>
            </section>

            {/* 5. Press & Publications — Real Industry Coverage */}
            <section className="about-section about-section-press reveal-on-scroll">
              <div className="container">
                <div className="section-header-left" style={{ marginBottom: '28px' }}>
                  <span className="section-eyebrow">Media & Recognition</span>
                  <h2>Press & Publications</h2>
                  <p className="max-w-md" style={{ margin: '8px 0 0 0' }}>
                    Industry coverage, technical features, and trade publication spotlights honoring our engineering milestones.
                  </p>
                </div>

                {/* Publication Names Strip Badges */}
                <div className="press-logos-row">
                  {PRESS_PUBLICATIONS.map((pub, idx) => (
                    <img key={idx} src={pub.logo} alt={pub.name} className="press-logo-img" />
                  ))}
                </div>

                {/* 6 Real Article Cards Grid */}
                <div className="press-articles-grid">
                  {PRESS_ARTICLES.map((article, idx) => (
                    <a
                      key={idx}
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="press-article-card"
                    >
                      <div className="press-article-top">
                        <div className="press-article-icon-badge">
                          <FileText size={13} />
                        </div>
                        <div className="press-meta-tag">
                          {article.source}
                        </div>
                      </div>
                      <h3 className="press-article-title">{article.title}</h3>
                      <div className="press-article-link">
                        Read Article <ExternalLink size={12} />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ====================================================
            3. PRODUCTS LIST VIEW
            ==================================================== */}
        {currentPage === 'products' && (
          <div className="animate-fade-in">
            {/* Header strip */}
            <div className="page-header-strip">
              <div className="container">
                <div className="section-header-left" style={{ marginBottom: 0 }}>
                  <span className="section-eyebrow">Our Catalog</span>
                  <h1 className="page-header-title">Our Products</h1>
                  <div className="page-breadcrumbs">
                    <a href="/" onClick={(e) => handleNavClick(e, '/')}>Home</a>
                    <ChevronRight size={14} />
                    <span className="active">Products</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Card Grid */}
            <section className="section container">
              <div className="product-grid">
                {PRODUCTS.map(product => {
                  return (
                    <a 
                      key={product.id} 
                      href={`/product/${product.id}`}
                      className="product-card"
                      onClick={(e) => handleNavClick(e, `/product/${product.id}`)}
                      style={{ textDecoration: 'none', color: 'inherit' }}
                    >
                      <div className="product-card-image-box">
                        <img src={product.image} alt={product.imageAlt || product.name} className="product-card-img" />
                      </div>
                      <div className="product-card-body">
                        <h3 className="product-card-title">{product.name}</h3>
                        <p className="product-card-desc">{product.shortDesc}</p>
                        <span className="product-card-link">
                          Detailed Specs <ArrowRight size={16} />
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </section>


            {/* Additional custom range list */}
            <section className="section section-alt">
              <div className="container">
                <div className="section-header-left">
                  <span className="section-eyebrow">Custom Engineering</span>
                  <h2>Additional Models & Customized Machinery</h2>
                </div>
                <p style={{ marginBottom: '40px', maxWidth: '600px', textAlign: 'left' }}>
                  In addition to our primary categories, we also manufacture these specific models and support fully customized Turnkey industrial engineering projects.
                </p>
                
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', maxWidth: '900px', margin: '0 auto' }}>
                  {ADDITIONAL_PRODUCTS.map((item, idx) => (
                    <div 
                      key={idx} 
                      style={{ 
                        backgroundColor: 'var(--neutral-white)', 
                        border: '1px solid var(--border-light)',
                        padding: '12px 20px', 
                        borderRadius: '4px',
                        fontWeight: '600',
                        fontSize: '0.9rem',
                        color: 'var(--primary-navy)',
                        boxShadow: 'var(--shadow-sm)'
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>

                <div className="text-center" style={{ marginTop: '40px' }}>
                  <p style={{ marginBottom: '20px', fontWeight: '500' }}>Have unique manufacturing specs or need a turnkey solution?</p>
                  <a href="/contact" className="btn btn-primary" onClick={(e) => handleNavClick(e, '/contact')}>
                    Request Custom Engineering <MessageSquare size={18} />
                  </a>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ====================================================
            4. PRODUCT DETAIL VIEW
            ==================================================== */}
        {currentPage === 'product-detail' && (
          <div className="animate-fade-in">
            {(() => {
              const product = PRODUCTS.find(p => p.id === selectedProductId);
              if (!product) return <p className="text-center section">Product not found.</p>;
              
              return (
                <div className="container" style={{ paddingBottom: '80px' }}>
                  {/* Header breadcrumbs */}
                  <div className="page-header-strip" style={{ background: 'transparent', padding: '32px 0 0 0', borderBottom: 'none' }}>
                    <div className="page-breadcrumbs">
                      <a href="/" onClick={(e) => handleNavClick(e, '/')}>Home</a>
                      <ChevronRight size={14} />
                      <a href="/products" onClick={(e) => handleNavClick(e, '/products')}>Products</a>
                      <ChevronRight size={14} />
                      <span className="active">{product.name}</span>
                    </div>
                  </div>

                  <div className="product-detail-layout">
                    {/* Media Gallery column */}
                    <div className="product-detail-gallery">
                      <div className="photo-wm-wrap">
                        <img 
                          src={product.image} 
                          alt={product.imageAlt || product.name} 
                          className="product-detail-main-img"
                        />
                      </div>
                      
                      {/* Secondary thumb gallery to show working visual assets */}
                      <div className="product-detail-thumbs">
                        <img src="/hero.jpg" alt={`${product.name} in industrial printing operation`} className="product-detail-thumb active" />
                        <img src="/carton_gluer.jpg" alt={`${product.name} precision finishing unit`} className="product-detail-thumb" />
                        <div style={{ backgroundColor: 'var(--neutral-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px', border: '1px solid var(--border-light)' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--primary-navy)' }}>SPEC SHEET</span>
                        </div>
                      </div>
                    </div>

                    {/* Information column */}
                    <div className="product-detail-info" style={{ textAlign: 'left' }}>
                      <h1 style={{ fontSize: '2.25rem', marginBottom: '16px' }}>{product.name}</h1>
                      <div style={{ height: '4px', width: '60px', backgroundColor: 'var(--primary-navy)', marginBottom: '24px' }} />
                      
                      <p style={{ fontSize: '1.05rem', color: 'var(--neutral-dark)', fontWeight: '500' }}>
                        {product.shortDesc}
                      </p>
                      
                      <p style={{ marginBottom: '24px' }}>
                        {product.longDesc}
                      </p>

                      {/* Specs card (Custom Bordered Specs Table) */}
                      <div className="product-detail-spec-card">
                        <h4 className="product-detail-spec-title" style={{ marginBottom: '16px', fontSize: '1.1rem' }}>Technical Specifications</h4>
                        <div className="specs-table-container">
                          <ul className="product-detail-spec-list">
                            {Object.entries(product.specifications).map(([lbl, val]) => (
                              <li key={lbl}>
                                <span className="product-detail-spec-lbl">
                                  {getSpecIcon(lbl)}
                                  {lbl}
                                </span>
                                <span className="product-detail-spec-val">{val}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* CTAs */}
                      <div style={{ marginTop: '12px' }}>
                        <a 
                          href="/contact"
                          className="btn btn-primary"
                          onClick={(e) => {
                            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                            e.preventDefault();
                            triggerQuoteRequest(product.name);
                          }}
                          style={{ width: '100%', textAlign: 'center', display: 'block' }}
                        >
                          Request Price Quote
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Applications, Advantages, FAQs & Related Machinery */}
                  <div className="product-seo-sections">
                    <div className="product-seo-grid">
                      {product.applications && product.applications.length > 0 && (
                        <div className="product-seo-card">
                          <h2 className="product-seo-heading">Applications &amp; Compatible Substrates</h2>
                          <div className="product-app-tags">
                            {product.applications.map((app) => (
                              <span key={app} className="product-app-tag">{app}</span>
                            ))}
                          </div>
                        </div>
                      )}

                      {product.highlights && product.highlights.length > 0 && (
                        <div className="product-seo-card">
                          <h2 className="product-seo-heading">Key Engineering Advantages</h2>
                          <ul className="product-highlights-list">
                            {product.highlights.map((item) => (
                              <li key={item}>
                                <Check size={16} className="product-highlight-check" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {product.faqs && product.faqs.length > 0 && (
                      <div className="product-faq-section">
                        <h2 className="product-seo-heading">Frequently Asked Questions</h2>
                        <div className="product-faq-list">
                          {product.faqs.map((faq) => (
                            <details key={faq.q} className="product-faq-item">
                              <summary className="product-faq-q">{faq.q}</summary>
                              <p className="product-faq-a">{faq.a}</p>
                            </details>
                          ))}
                        </div>
                      </div>
                    )}

                    {product.relatedIds && product.relatedIds.length > 0 && (
                      <div className="product-related-section">
                        <h2 className="product-seo-heading">Related Machinery</h2>
                        <div className="product-related-grid">
                          {product.relatedIds
                            .map((relId) => PRODUCTS.find((p) => p.id === relId))
                            .filter(Boolean)
                            .map((rel) => (
                              <a
                                key={rel.id}
                                href={`/product/${rel.id}`}
                                className="product-related-card"
                                onClick={(e) => handleNavClick(e, `/product/${rel.id}`)}
                              >
                                <div className="product-related-img-wrap">
                                  <img src={rel.image} alt={rel.imageAlt || rel.name} loading="lazy" />
                                </div>
                                <div className="product-related-body">
                                  <h3>{rel.name}</h3>
                                  <p>{rel.shortDesc}</p>
                                  <span className="product-related-link">
                                    View Specifications <ChevronRight size={14} />
                                  </span>
                                </div>
                              </a>
                            ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* ====================================================
            5. PHOTO GALLERY VIEW
            ==================================================== */}
        {currentPage === 'gallery' && (
          <div className="animate-fade-in">
            {/* Header strip */}
            <div className="page-header-strip">
              <div className="container">
                <div className="section-header-left" style={{ marginBottom: 0 }}>
                  <span className="section-eyebrow">Visual Tour</span>
                  <h1 className="page-header-title">Gallery</h1>
                  <div className="page-breadcrumbs">
                    <a href="/" onClick={(e) => handleNavClick(e, '/')}>Home</a>
                    <ChevronRight size={14} />
                    <span className="active">Gallery</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Borderless Masonry Grid */}
            <section className="section container" style={{ paddingTop: '48px', paddingBottom: '72px' }}>
              <div className="masonry-gallery">
                {GALLERY_PHOTOS.map((photo, index) => (
                  <GalleryPhotoItem
                    key={photo.src}
                    photo={photo}
                    index={index}
                    onOpen={openLightbox}
                  />
                ))}
              </div>
            </section>

            {/* Slim Call-to-Action Band */}
            <section className="gallery-cta-band">
              <div className="container gallery-cta-container">
                <p className="gallery-cta-text">Want to see a machine in action?</p>
                <a
                  href="/contact"
                  className="btn btn-primary"
                  onClick={(e) => handleNavClick(e, '/contact')}
                >
                  Contact Us <ArrowRight size={18} />
                </a>
              </div>
            </section>
          </div>
        )}

        {/* ====================================================
            6. CONTACT US VIEW
            ==================================================== */}
        {currentPage === 'contact' && (
          <div className="animate-fade-in">
            {/* Header strip */}
            <div className="page-header-strip">
              <div className="container">
                <div className="section-header-left" style={{ marginBottom: 0 }}>
                  <span className="section-eyebrow">Inquiries & Quotes</span>
                  <h1 className="page-header-title">Contact Us</h1>
                  <div className="page-breadcrumbs">
                    <a href="/" onClick={(e) => handleNavClick(e, '/')}>Home</a>
                    <ChevronRight size={14} />
                    <span className="active">Contact</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact page layout */}
            <section className="section container" style={{ paddingTop: '48px', paddingBottom: '80px' }}>
              <div className="contact-layout">
                
                {/* Contact Form Card */}
                <div className="contact-form-card">
                  {!formSubmitted ? (
                    <form onSubmit={handleFormSubmit}>
                      <h3 className="contact-form-title" style={{ textAlign: 'left' }}>Request a Quote</h3>
                      
                      <div className="form-group">
                        <label className="form-label" htmlFor="name">
                          Name <span style={{ color: '#ef4444', fontWeight: 'bold' }}>*</span>
                        </label>
                        <input 
                          type="text" 
                          id="name" 
                          name="name"
                          required
                          className="form-control"
                          value={formData.name}
                          onChange={handleInputChange}
                        />
                        {formErrors.name && <span style={{ color: '#ef4444', fontSize: '0.8rem' }}>{formErrors.name}</span>}
                      </div>

                      <div className="form-group">
                        <label className="form-label" htmlFor="company">
                          Company Name <span style={{ color: '#ef4444', fontWeight: 'bold' }}>*</span>
                        </label>
                        <input 
                          type="text" 
                          id="company" 
                          name="company"
                          required
                          className="form-control"
                          value={formData.company}
                          onChange={handleInputChange}
                        />
                        {formErrors.company && <span style={{ color: '#ef4444', fontSize: '0.8rem' }}>{formErrors.company}</span>}
                      </div>

                      <div className="form-group">
                        <label className="form-label" htmlFor="phone">
                          Phone / Mobile <span style={{ color: '#ef4444', fontWeight: 'bold' }}>*</span>
                        </label>
                        <input 
                          type="tel" 
                          id="phone" 
                          name="phone"
                          required
                          className="form-control"
                          value={formData.phone}
                          onChange={handleInputChange}
                        />
                        {formErrors.phone && <span style={{ color: '#ef4444', fontSize: '0.8rem' }}>{formErrors.phone}</span>}
                      </div>

                      <div className="form-group">
                        <label className="form-label" htmlFor="email">
                          Email Address <span style={{ color: '#ef4444', fontWeight: 'bold' }}>*</span>
                        </label>
                        <input 
                          type="email" 
                          id="email" 
                          name="email"
                          required
                          className="form-control"
                          value={formData.email}
                          onChange={handleInputChange}
                        />
                        {formErrors.email && <span style={{ color: '#ef4444', fontSize: '0.8rem' }}>{formErrors.email}</span>}
                      </div>

                      <div className="form-group">
                        <label className="form-label" htmlFor="message">
                          Message / Requirements <span style={{ color: '#ef4444', fontWeight: 'bold' }}>*</span>
                        </label>
                        <textarea 
                          id="message" 
                          name="message"
                          required
                          className="form-control"
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="Please describe your print packaging line details or specific models you are interested in..."
                        />
                        {formErrors.message && <span style={{ color: '#ef4444', fontSize: '0.8rem' }}>{formErrors.message}</span>}
                      </div>

                      <button 
                        type="submit" 
                        className="btn btn-primary" 
                        style={{ width: '100%' }}
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Sending Inquiry...' : 'Submit Inquiry'}
                      </button>
                    </form>
                  ) : (
                    <div className="form-success-card animate-fade-in">
                      <div className="form-success-icon-box">
                        <Check className="form-success-icon" size={32} />
                      </div>
                      <h2 className="form-success-title">Inquiry Submitted!</h2>
                      <p className="form-success-text">
                        Thank you for reaching out to Grafik Machinery International. Our technical division has received your request and will follow up shortly.
                      </p>
                      
                      <div className="success-timeline">
                        <div className="timeline-step completed">
                          <div className="timeline-bullet">
                            <Check size={12} />
                          </div>
                          <div className="timeline-step-title">Inquiry Received</div>
                          <p className="timeline-step-desc">Your engineering specs have been successfully logged and sent to our team.</p>
                        </div>
                        <div className="timeline-step active">
                          <div className="timeline-bullet">
                            <Clock size={12} />
                          </div>
                          <div className="timeline-step-title">Technical Review</div>
                          <p className="timeline-step-desc">Our lead engineers are checking your configurations (within 24 business hours).</p>
                        </div>
                        <div className="timeline-step">
                          <div className="timeline-bullet">
                            <Phone size={12} />
                          </div>
                          <div className="timeline-step-title">Proposal & Quote Delivery</div>
                          <p className="timeline-step-desc">An executive will contact you with a direct phone callback or email document proposal.</p>
                        </div>
                      </div>

                      <button 
                        className="btn btn-secondary" 
                        onClick={resetContactForm}
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  )}
                </div>

                {/* Company Address Details */}
                <div className="contact-info-column">
                  <div className="info-card">
                    <h3 className="info-card-title">Corporate Headquarters</h3>
                    
                    <ul className="info-list">
                      <li className="info-item">
                        <Users className="info-item-icon" size={20} />
                        <div className="info-item-text">
                          <strong>Director</strong>
                          Mr. Kanishk Jain
                        </div>
                      </li>
                      <li className="info-item">
                        <Phone className="info-item-icon" size={20} />
                        <div className="info-item-text">
                          <strong>Mobile</strong>
                          <a href="tel:9811779251">+91 9811779251</a>
                        </div>
                      </li>
                      <li className="info-item">
                        <Mail className="info-item-icon" size={20} />
                        <div className="info-item-text">
                          <strong>Email Enquiries</strong>
                          <a href="mailto:grafikmachinery@gmail.com">grafikmachinery@gmail.com</a>
                        </div>
                      </li>
                      <li className="info-item">
                        <MapPin className="info-item-icon" size={20} />
                        <div className="info-item-text">
                          <strong>Address</strong>
                          F-289, Flatted Factory Complex,<br />
                          Okhla Industrial Area, Phase-III,<br />
                          New Delhi, 110020, Delhi, India
                        </div>
                      </li>
                    </ul>
                  </div>

                  {/* Google Map Box */}
                  <div className="map-placeholder-box">
                    <iframe 
                      title="Grafik Machinery International - Flatted factory complex, F-289, Okhla Phase-III"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.664448555845!2d77.2618075!3d28.5573944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce1599cb27a7d%3A0xc90e1974234ca132!2sGrafik%20Machinery%20International%20(U.V.%20curing%20systems%2C%20LED%20UV%20system%2C%20Carton%20Folder%20Gluer)!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
                      allowFullScreen="" 
                      loading="lazy"
                    />
                  </div>
                  <div style={{ marginTop: '10px', textAlign: 'right' }}>
                    <a 
                      href="https://maps.app.goo.gl/rotGhgytuQh1Tsi6A" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={{ fontSize: '0.85rem', color: 'var(--primary-steel)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}
                    >
                      <MapPin size={14} /> Open in Google Maps / Directions &#8594;
                    </a>
                  </div>
                </div>

              </div>
            </section>
          </div>
        )}

        {/* ====================================================
            7. 404 NOT FOUND VIEW
            ==================================================== */}
        {currentPage === '404' && (
          <div className="animate-fade-in">
            {/* Header strip */}
            <div className="page-header-strip">
              <div className="container">
                <div className="section-header-left" style={{ marginBottom: 0 }}>
                  <span className="section-eyebrow">Error 404</span>
                  <h1 className="page-header-title">Page Not Found</h1>
                  <div className="page-breadcrumbs">
                    <a href="/" onClick={(e) => handleNavClick(e, '/')}>Home</a>
                    <ChevronRight size={14} />
                    <span className="active">404</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 404 Content */}
            <section className="section container" style={{ textAlign: 'center', padding: '80px 20px' }}>
              <div style={{ maxWidth: '620px', margin: '0 auto' }}>
                <div style={{ fontSize: '5.5rem', fontWeight: '800', color: 'var(--primary-navy)', lineHeight: 1, marginBottom: '20px', letterSpacing: '-0.03em' }}>
                  404
                </div>
                <h2 style={{ fontSize: '1.75rem', marginBottom: '16px', color: 'var(--primary-navy)' }}>
                  The page you are looking for does not exist
                </h2>
                <p style={{ color: 'var(--neutral-body)', marginBottom: '36px', fontSize: '1.05rem', lineHeight: '1.6' }}>
                  The web address may have been entered incorrectly, or the page has moved. Please return to our homepage or explore our machinery catalog.
                </p>
                <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <a href="/" className="btn btn-primary" onClick={(e) => handleNavClick(e, '/')}>
                    Return to Homepage
                  </a>
                  <a href="/products" className="btn btn-secondary" onClick={(e) => handleNavClick(e, '/products')}>
                    Browse Products Catalog
                  </a>
                </div>
              </div>
            </section>
          </div>
        )}

      </main>

      {/* Footer Area */}
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-about">
            <div className="footer-logo">
              <img src="/grafik_logo_transparent.png" alt="Grafik Machinery Logo" className="footer-logo-img" />
              <span className="footer-logo-text">GRAFIK MACHINERY INTERNATIONAL</span>
            </div>
            <p className="footer-about-text">
              Engineering high-performance industrial UV curing setups, offset coating additions, and carton paste solutions since 1989.
            </p>
          </div>

          <div className="footer-links">
            <h4 className="footer-links-title">Quick Links</h4>
            <ul className="footer-links-list">
              <li><a href="/" onClick={(e) => handleNavClick(e, '/')}>Home</a></li>
              <li><a href="/about" onClick={(e) => handleNavClick(e, '/about')}>About Us</a></li>
              <li><a href="/products" onClick={(e) => handleNavClick(e, '/products')}>Products</a></li>
              <li><a href="/gallery" onClick={(e) => handleNavClick(e, '/gallery')}>Photo Gallery</a></li>
              <li><a href="/contact" onClick={(e) => handleNavClick(e, '/contact')}>Contact Us</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4 className="footer-contact-title">Contact Info</h4>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={16} />
                <span>F-289, Flatted Factory Complex, Okhla-III, New Delhi, India</span>
              </li>
              <li>
                <Phone size={16} />
                <a href="tel:9811779251" style={{ color: 'inherit', textDecoration: 'none' }}>+91 9811779251</a>
              </li>
              <li>
                <Mail size={16} />
                <a href="mailto:grafikmachinery@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>grafikmachinery@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="container footer-bottom">
          <div className="footer-copy">
            &copy; {new Date().getFullYear()} Grafik Machinery International. All Rights Reserved.
          </div>
          
          <div className="footer-socials">
            <a 
              href="https://www.facebook.com/Grafikmachinery" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-social-link facebook"
              aria-label="Facebook"
            >
              <FacebookIcon size={20} />
            </a>
            <a 
              href="https://www.youtube.com/@grafikmachinery" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-social-link youtube"
              aria-label="YouTube"
            >
              <YoutubeIcon size={20} />
            </a>
            <a 
              href="https://www.linkedin.com/in/kanishk-jain-43787236/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-social-link linkedin"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={20} />
            </a>
            <a 
              href="https://wa.me/919811779251" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-social-link whatsapp"
              aria-label="WhatsApp"
            >
              <WhatsappIcon size={20} />
            </a>
          </div>
        </div>
      </footer>

      {/* ── Fullscreen Lightbox Modal ── */}
      {lightbox.open && GALLERY_PHOTOS[lightbox.index] && (
        <div
          className="gallery-lightbox"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top bar controls */}
          <div className="lightbox-top-bar" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-counter" aria-live="polite">
              {lightbox.index + 1} / {GALLERY_PHOTOS.length}
            </div>
            <button
              type="button"
              className="lightbox-close-btn"
              onClick={closeLightbox}
              aria-label="Close image viewer"
            >
              <X size={22} />
            </button>
          </div>

          {/* Previous Arrow */}
          <button
            type="button"
            className="lightbox-arrow lightbox-arrow-prev"
            onClick={(e) => {
              e.stopPropagation();
              lightboxPrev();
            }}
            aria-label="Previous photo"
          >
            <ChevronLeft size={30} />
          </button>

          {/* Full-res Photo Container */}
          <div className="lightbox-stage" onClick={(e) => e.stopPropagation()}>
            <img
              src={GALLERY_PHOTOS[lightbox.index].src}
              alt={GALLERY_PHOTOS[lightbox.index].alt}
              className="lightbox-active-img"
            />
          </div>

          {/* Next Arrow */}
          <button
            type="button"
            className="lightbox-arrow lightbox-arrow-next"
            onClick={(e) => {
              e.stopPropagation();
              lightboxNext();
            }}
            aria-label="Next photo"
          >
            <ChevronRight size={30} />
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
