
import Image from "next/image";

const skills = [
  {
    title: "Programming Languages",
    items: ["Kotlin", "Dart", "Python", "Java", "JavaScript", "C++", "C#", "XML", "SQL"],
  },
  {
    title: "Frameworks & Mobile",
    items: ["Flutter", "Jetpack Compose", "FastAPI", "Node.js", "Flask", "Android"],
  },
  {
    title: "AI / ML & GenAI",
    items: ["Machine Learning", "NLP", "LLMs", "RAG", "Chatbot Development", "Model Training"],
  },
  {
    title: "Databases",
    items: ["MySQL", "MongoDB", "Firebase", "SQLite (sqflite)", "Hive", "Oracle Database", "SQL Queries", "ETL"],
  },
  {
    title: "Design & UI/UX",
    items: ["Figma", "UI/UX Design", "Wireframing", "Prototyping", "Material Design", "Responsive Layouts"],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS", "Docker", "CI/CD", "Jenkins", "GitHub Actions", "Virtual Machines"],
  },
  {
    title: "Tools & Analytics",
    items: ["Git", "GitHub", "Postman", "Android Studio", "VS Code", "GA4"],
  },
  {
    title: "IT Operations",
    items: ["Application Support", "Troubleshooting", "Log Analysis", "System Monitoring"],
  },
  {
    title: "Operating Systems",
    items: ["Linux", "Bash", "Shell Scripting", "Windows"],
  },
];

const experiences = [
  {
    role: "Junior Software Engineer",
    company: "Invotyx",
    location: "Islamabad, Pakistan",
    date: "Nov 2025 — Oct 2026",
    type: "Full-time · On-site",
    summary:
      "Built and shipped production Android and cross-platform apps, including streaming and Android TV products.",
    description: [
      "Developed and maintained production Android applications using Kotlin, Jetpack Compose and Flutter, following MVVM and clean architecture principles.",
      "Integrated REST APIs, third-party SDKs, AdMob monetization and Google Analytics events to deliver scalable, data-driven features.",
      "Owned features end-to-end, from requirement analysis and UI implementation to testing, debugging, release and post-launch maintenance.",
      "Collaborated with designers and stakeholders to turn Figma designs into polished, responsive interfaces across phone and TV form factors.",
    ],
    tech: ["Kotlin", "Jetpack Compose", "Flutter", "MVVM", "REST APIs", "AdMob", "Android TV"],
  },
  {
    role: "AI/ML Engineer Intern",
    company: "Center of Excellence — Artificial Intelligence",
    location: "Islamabad, Pakistan",
    date: "Jun 2025 — Aug 2025",
    type: "Internship · On-site",
    summary:
      "Built an AI-powered personality assessment system, from the ML model to the mobile app that delivers its results.",
    description: [
      "Designed and trained a Machine Learning and NLP pipeline in Python to analyze user text and predict personality traits.",
      "Exposed the model through a Flask REST API and integrated it with a Flutter front end for real-time results.",
      "Handled data preprocessing, feature extraction and model evaluation to improve prediction quality.",
    ],
    tech: ["Python", "Machine Learning", "NLP", "Flask", "Flutter"],
  },
  {
    role: "Mobile Application Developer",
    company: "CodeWyse LLC",
    location: "Sheridan, WY — Remote",
    date: "Jun 2024 — Jun 2025",
    type: "Contract · Remote",
    summary:
      "Delivered cross-platform mobile apps for Android and iOS for a US-based software company.",
    description: [
      "Designed, developed and deployed Flutter applications for Android and iOS, from first build to store release.",
      "Integrated RESTful APIs and local storage (SQLite, Hive), and worked closely with the UI/UX team to implement Figma designs pixel-perfectly.",
      "Troubleshot, debugged and optimized app performance to keep releases stable, scalable and reliable.",
    ],
    tech: ["Flutter", "Dart", "REST APIs", "Firebase", "SQLite", "Hive", "Figma"],
  },
];

const projects = [
  {
  number: "01",
  name: "Personalized Learning Assistant (FYP)",
  category: "FINAL YEAR PROJECT · AI / GENAI",
  year: "2025 — 2026",
  description:
    "An AI-powered personalized learning application built with Flutter, LLMs and Retrieval-Augmented Generation to create adaptive and interactive learning experiences.",
  features: [
    "AI-powered quiz generation from course materials",
    "LLM and RAG integration",
    "Adaptive learning experiences",
    "AI Help assistant",
    "Learning analytics and quiz history",
  ],
  tech: ["Flutter", "Dart", "Python", "FastAPI", "LLMs", "RAG"],
  symbol: "✦",
  color: "from-blue-500/30 via-violet-500/15 to-transparent",
},
  { 
    number: "02",
    name: "IPTV Smart Player Pro",
    category: "ANDROID DEVELOPMENT",
    year: "2026",
    description:
      "Developed a modern IPTV player with a seamless streaming experience, efficient data handling and integrated monetization.",
    features: [
      "Modern streaming experience",
      "REST API integration using MVVM",
      "AdMob monetization",
      "Google Events analytics",
    ],
    tech: ["Kotlin", "Jetpack Compose", "MVVM", "AdMob", "REST APIs"],
    symbol: "▶",
    color: "from-blue-500/25 via-cyan-500/10 to-transparent",
  },
  {
    number: "03",
    name: "Pinterest Clone App",
    category: "CROSS-PLATFORM MOBILE",
    year: "2026",
    description:
      "Developed a Pinterest-inspired application for visual content discovery and dynamic image browsing.",
    features: [
      "Dynamic image loading",
      "REST API integration",
      "Scattered browsing view",
      "Google Events tracking",
    ],
    tech: ["Flutter", "Dart", "REST APIs", "Google Events"],
    symbol: "▦",
    color: "from-pink-500/25 via-rose-500/10 to-transparent",
  },
  {
    number: "04",
    name: "Kick — Android TV",
    category: "ANDROID TV DEVELOPMENT",
    year: "2026",
    description:
      "Built an Android TV app for the Kick live-streaming platform, delivering a lean-back, remote-friendly experience for watching live gameplay and streams on the big screen with a modern Jetpack Compose for TV interface.",
    features: [
      "TV-optimised UI with D-pad / remote focus navigation",
      "Live stream playback and channel browsing",
      "Categories, game directory and stream suggestions",
      "REST API and third-party SDK integration",
      "Subscriptions and Google Events analytics",
    ],
    tech: ["Kotlin", "Jetpack Compose", "MVVM", "SDKs", "REST APIs"],
    symbol: "◉",
    color: "from-green-500/25 via-emerald-500/10 to-transparent",
  },
  {
    number: "05",
    name: "Personality Assessment App",
    category: "AI / MACHINE LEARNING",
    year: "2025",
    description:
      "Built an OCEAN personality, resume and tweet analyzer with a Flutter front end and a Flask backend, using Machine Learning and NLP to predict Big Five personality traits from text.",
    features: [
      "OCEAN (Big Five) personality trait prediction",
      "Tweet, text and resume analysis",
      "Personality search and platform usage insights",
      "Flask REST API serving the ML/NLP models",
      "Interactive charts and real-time results",
    ],
    tech: ["Flutter", "Flask", "Python", "Machine Learning", "NLP"],
    symbol: "✳",
    color: "from-violet-500/25 via-purple-500/10 to-transparent",
  },
  {
    number: "06",
    name: "WhatsApp Chat Analyzer",
    category: "NLP APPLICATION",
    year: "2025",
    description:
      "Created a chat analysis tool leveraging Natural Language Processing for sentiment analysis and conversation statistics.",
    features: [
      "Chat parsing",
      "Sentiment detection",
      "Word frequency analysis",
      "Chat metrics",
    ],
    tech: ["Flutter", "Python", "NLP", "FastAPI"],
    symbol: "⌁",
    color: "from-teal-500/25 via-cyan-500/10 to-transparent",
  },
  {
    number: "07",
    name: "Nova AI Chat Bot",
    category: "AI INTEGRATION",
    year: "2025",
    description:
      "Developed an AI-powered chatbot with natural language understanding and an interactive mobile experience.",
    features: [
      "Real-time AI responses",
      "REST API integration",
      "Chat history",
      "Smooth messaging interface",
    ],
    tech: ["Flutter", "REST APIs", "AI Integration"],
    symbol: "✧",
    color: "from-indigo-500/25 via-blue-500/10 to-transparent",
  },
  {
    number: "08",
    name: "OFFR App",
    category: "DEALS & DISCOUNTS PLATFORM",
    year: "2024",
    description:
      "A deals and discounts platform that connects users with exclusive offers from nearby restaurants, cafes and brands, with separate user, vendor and admin modules.",
    features: [
      "Nearby offers with map integration, city selector and filters",
      "OTP authentication, profiles and push notifications",
      "Subscriptions (OFFR Gold) via payment gateway integration",
      "QR offer redemption, reviews, saved deals and referrals",
      "User, vendor and admin modules with a MySQL backend",
      "Dark / light mode and REST API integrations",
    ],
    tech: ["Flutter", "Dart", "REST APIs", "MySQL", "Google Maps", "Payment Gateway"],
    symbol: "%",
    color: "from-yellow-400/25 via-amber-500/10 to-transparent",
  },
  {
    number: "09",
    name: "Currency Converter App",
    category: "MOBILE APPLICATION",
    year: "2024",
    description:
      "Developed a real-time currency converter using external REST APIs with cached exchange rates for offline functionality.",
    features: [
      "Real-time currency conversion",
      "Currency selection",
      "Conversion history",
      "Offline cached exchange rates",
    ],
    tech: ["Flutter", "REST APIs", "Real-time Data"],
    symbol: "₨",
    color: "from-emerald-500/25 via-green-500/10 to-transparent",
  },
  
];

const certifications = [
  ["DevOps Foundations: Continuous Delivery/Continuous Integration", "NASBA", "Sep 2025"],
  ["DevOps Professional Certificate", "PagerDuty and LinkedIn", "Sep 2025"],
  ["DevOps Foundations", "Project Management Institute", "Aug 2025"],
  ["Machine Learning With Python: Foundations", "LinkedIn Learning", "Aug 2025"],
  ["Artificial Intelligence Fundamentals", "IBM", "Feb 2025"],
  ["AWS Academy Cloud Foundations", "AWS Academy", "Dec 2024"],
  ["AWS Academy Cloud Web Application Builder", "AWS Academy", "Dec 2024"],
  ["Google AI Essentials", "Coursera", "Sep 2024"],
  ["Flutter And Dart: Complete App Development Course", "Udemy", "Aug 2024"],
];

const plaScreenshots = [
  { src: "/projects/pla-home_dashboard.png", title: "Learning Dashboard" },
  { src: "/projects/pla-loginscreen.png", title: "Login Screen" },
  { src: "/projects/pla-splashscreen.png", title: "Splash Screen" },
  { src: "/projects/pla-upload_file.png", title: "Upload Course Material" },
  { src: "/projects/pla-generate_quiz.png", title: "Quiz Generation" },
  { src: "/projects/pla-start_quiz.png", title: "Start Quiz" },
  { src: "/projects/pla-quiz_questions.png", title: "Quiz Questions" },
  { src: "/projects/pla-quiz_interaction.png", title: "Quiz Interaction" },
  { src: "/projects/pla-score&answerkey.png", title: "Score & Answer Key" },
  { src: "/projects/pla-performance_analytics.png", title: "Performance Analytics" },
  { src: "/projects/pla-history.png", title: "Quiz History" },
  { src: "/projects/pla-Ai_chat.png", title: "AI Help Assistant" },
  { src: "/projects/pla-profile.png", title: "User Profile" },
];

const wcaScreenshots = [
  { src: "/projects/wca-home_dashboard.png", title: "Home Dashboard" },
  { src: "/projects/wca-chat_upload.png", title: "Chat Upload" },
  { src: "/projects/wca-chat_stats.png", title: "Chat Statistics" },
  { src: "/projects/wca-user_sentiment.png", title: "User Sentiment" },
  { src: "/projects/wca-sentiment_overtime.png", title: "Sentiment Over Time" },
  { src: "/projects/wca-word_cloud.png", title: "Word Cloud" },
  { src: "/projects/wca-similarity_search.png", title: "Similarity Search" },
];

const converterScreenshots = [
  { src: "/projects/converter-dashboard.png", title: "Converter Dashboard" },
  { src: "/projects/converter-realtime_data.png", title: "Real-time Conversion" },
  { src: "/projects/converter-countries.png", title: "Currency Selection" },
  { src: "/projects/converter-countires_flags.png", title: "Countries & Flags" },
  { src: "/projects/converter-exchange_api.png", title: "Powered by ExchangeRate-API" },
];

const iptvScreenshots = [
  { src: "/projects/iptv-splashscreen.jpeg", title: "Splash Screen" },
  { src: "/projects/iptv-dashboard.jpeg", title: "Home Dashboard" },
  { src: "/projects/iptv-playlistscreen.jpeg", title: "Playlists" },
  { src: "/projects/iptv-livetv.jpeg", title: "Live TV" },
  { src: "/projects/iptv-streaming.jpeg", title: "Streaming" },
  { src: "/projects/iptv-videoplayer.jpeg", title: "Video Player" },
  { src: "/projects/iptv-manage_categories.jpeg", title: "Manage Categories" },
  { src: "/projects/iptv-parent_lock.jpeg", title: "Parental Lock" },
  { src: "/projects/iptv-subscription.jpeg", title: "Pro Subscription" },
  { src: "/projects/iptv-setting%20screen.jpeg", title: "Settings" },
  { src: "/projects/iptv-playstore.jpeg", title: "Google Play Listing" },
];

const novaScreenshots = [
  { src: "/projects/nova-splash_screen.jpeg", title: "Splash Screen" },
  { src: "/projects/nova-instant_response.jpeg", title: "Instant Responses" },
  { src: "/projects/nova-structred_formatting.jpeg", title: "Structured Formatting" },
  { src: "/projects/nova-voice_search.jpeg", title: "Voice Search" },
  { src: "/projects/nova-copy_clipboard.jpeg", title: "Copy to Clipboard" },
];

const pinterestScreenshots = [
  { src: "/projects/pinterest-pins_feed.jpeg", title: "Pins Feed" },
  { src: "/projects/pinterest-top_reels.jpeg", title: "Top Reels" },
  { src: "/projects/pinterest-boards.jpeg", title: "Boards" },
  { src: "/projects/pinterest-pin_detail.jpeg", title: "Pin Detail" },
  { src: "/projects/pinterest-categories.jpeg", title: "Categories" },
  { src: "/projects/pinterest-showcase.jpeg", title: "Category Showcase" },
  { src: "/projects/pinterest-subscription.jpeg", title: "Subscription" },
];

const kickScreenshots = [
  { src: "/projects/kick-onboarding.jpeg", title: "Onboarding" },
  { src: "/projects/kick-browse%20channels.jpeg", title: "Browse Channels" },
  { src: "/projects/kick-categories&game%20directory.jpeg", title: "Categories & Game Directory" },
  { src: "/projects/kick-live_gameplay.jpeg", title: "Live Gameplay" },
  { src: "/projects/kick-justchatting.jpeg", title: "Just Chatting" },
  { src: "/projects/kick-streaming_suggestion.jpeg", title: "Stream Suggestions" },
  { src: "/projects/kick-subscription.jpeg", title: "Subscription" },
];

const paScreenshots = [
  { src: "/projects/pa-dashboard.jpeg", title: "Tweet / Text Analysis" },
  { src: "/projects/pa-ocean_score.jpeg", title: "OCEAN Personality Scores" },
  { src: "/projects/pa-tweet%20analysis.jpeg", title: "Tweet Analysis" },
  { src: "/projects/pa-personality%20search.jpeg", title: "Personality Search" },
  { src: "/projects/pa-random_comments.jpeg", title: "Random Comments Analysis" },
  { src: "/projects/pa-platform%20usage%20analysis.jpeg", title: "Platform Usage Analysis" },
  { src: "/projects/pa-geographic_distribution.jpeg", title: "Geographic Distribution" },
];

const offrScreenshots = [
  { src: "/projects/OFFR_Rwanda_Screenshots/01%20-%20Onboarding.png", title: "Onboarding" },
  { src: "/projects/OFFR_Rwanda_Screenshots/02%20-%20Home%20-%20Guest%20(Kigali,%20Rwanda).png", title: "Home — Guest (Kigali, Rwanda)" },
  { src: "/projects/OFFR_Rwanda_Screenshots/03%20-%20Home%20-%20Deals%20&%20Gold%20banner.png", title: "Home — Deals & Gold banner" },
  { src: "/projects/OFFR_Rwanda_Screenshots/04%20-%20Map%20-%20Kigali%20deals.png", title: "Map — Kigali deals" },
  { src: "/projects/OFFR_Rwanda_Screenshots/05%20-%20Map%20-%20Vendor%20offers.png", title: "Map — Vendor offers" },
  { src: "/projects/OFFR_Rwanda_Screenshots/06%20-%20City%20Selector.png", title: "City Selector" },
  { src: "/projects/OFFR_Rwanda_Screenshots/08%20-%20Search%20results.png", title: "Search results" },
  { src: "/projects/OFFR_Rwanda_Screenshots/09%20-%20Filters.png", title: "Filters" },
  { src: "/projects/OFFR_Rwanda_Screenshots/10%20-%20Category%20-%20Restaurants.png", title: "Category — Restaurants" },
  { src: "/projects/OFFR_Rwanda_Screenshots/12%20-%20Discover%20Offers.png", title: "Discover Offers" },
  { src: "/projects/OFFR_Rwanda_Screenshots/13%20-%20Categories%20tab.png", title: "Categories tab" },
  { src: "/projects/OFFR_Rwanda_Screenshots/14%20-%20Deal%20Details%20-%20Guest.png", title: "Deal Details — Guest" },
  { src: "/projects/OFFR_Rwanda_Screenshots/15%20-%20Deal%20Details%20-%20Terms.png", title: "Deal Details — Terms" },
  { src: "/projects/OFFR_Rwanda_Screenshots/17%20-%20Login%20-%20Filled.png", title: "Login — Filled" },
  { src: "/projects/OFFR_Rwanda_Screenshots/19%20-%20Sign%20Up%20-%20Filled.png", title: "Sign Up — Filled" },
  { src: "/projects/OFFR_Rwanda_Screenshots/20%20-%20Forgot%20Password.png", title: "Forgot Password" },
  { src: "/projects/OFFR_Rwanda_Screenshots/21%20-%20OTP%20Verification.png", title: "OTP Verification" },
  { src: "/projects/OFFR_Rwanda_Screenshots/22%20-%20Home%20-%20Signed%20in.png", title: "Home — Signed in" },
  { src: "/projects/OFFR_Rwanda_Screenshots/23%20-%20Deal%20Details%20-%20Signed%20in.png", title: "Deal Details — Signed in" },
  { src: "/projects/OFFR_Rwanda_Screenshots/24%20-%20Redeem%20Offer%20-%20QR.png", title: "Redeem Offer — QR" },
  { src: "/projects/OFFR_Rwanda_Screenshots/25%20-%20Vendor%20Profile.png", title: "Vendor Profile" },
  { src: "/projects/OFFR_Rwanda_Screenshots/26%20-%20Vendor%20Profile%20-%20Deals.png", title: "Vendor Profile — Deals" },
  { src: "/projects/OFFR_Rwanda_Screenshots/27%20-%20Reviews%20&%20Ratings.png", title: "Reviews & Ratings" },
  { src: "/projects/OFFR_Rwanda_Screenshots/28%20-%20Add%20Review.png", title: "Add Review" },
  { src: "/projects/OFFR_Rwanda_Screenshots/29%20-%20Notifications.png", title: "Notifications" },
  { src: "/projects/OFFR_Rwanda_Screenshots/30%20-%20Saved%20Deals.png", title: "Saved Deals" },
  { src: "/projects/OFFR_Rwanda_Screenshots/31%20-%20Profile.png", title: "Profile" },
  { src: "/projects/OFFR_Rwanda_Screenshots/32%20-%20Redemption%20History.png", title: "Redemption History" },
  { src: "/projects/OFFR_Rwanda_Screenshots/34%20-%20OFFR%20Gold%20-%20Pricing.png", title: "OFFR Gold — Pricing" },
  { src: "/projects/OFFR_Rwanda_Screenshots/35%20-%20Referrals.png", title: "Referrals" },
  { src: "/projects/OFFR_Rwanda_Screenshots/36%20-%20Follow%20Us.png", title: "Follow Us" },
  { src: "/projects/OFFR_Rwanda_Screenshots/37%20-%20Settings.png", title: "Settings" },
  { src: "/projects/OFFR_Rwanda_Screenshots/38%20-%20Update%20Password.png", title: "Update Password" },
  { src: "/projects/OFFR_Rwanda_Screenshots/39%20-%20Log%20Out%20dialog.png", title: "Log Out dialog" },
  { src: "/projects/OFFR_Rwanda_Screenshots/40%20-%20Home%20-%20Light%20mode.png", title: "Home — Light mode" },
  { src: "/projects/OFFR_Rwanda_Screenshots/41%20-%20Settings%20-%20Light%20mode.png", title: "Settings — Light mode" },
  { src: "/projects/OFFR_Rwanda_Screenshots/42%20-%20Edit%20Profile%20-%20Light%20mode.png", title: "Edit Profile — Light mode" },
];

type Screenshot = { src: string; title: string };

// Projects with a screenshot gallery, keyed by project number.
// `cover` picks the 3 screenshots shown on the project card (middle one is raised).
// `coverCrop` (e.g. 115) enlarges card thumbnails to that % height and clips the bottom,
// hiding captions baked into mockup images.
// `screenBg` sets the tile colour behind portrait screenshots (default white) for dark-themed apps.
const projectGalleries: Record<
  string,
  { id: string; eyebrow: string; title: string; tech: string[]; screenshots: Screenshot[]; cover: number[]; landscape?: boolean; coverZoom?: number; coverCrop?: number; screenBg?: string }
> = {
  "01": {
    id: "pla",
    eyebrow: "FINAL YEAR PROJECT",
    title: "Personalized Learning Assistant",
    tech: ["Flutter", "Python", "FastAPI", "LLMs", "RAG", "AI / ML"],
    screenshots: plaScreenshots,
    cover: [1, 0, 5],
  },
  "02": {
    id: "iptv",
    eyebrow: "ANDROID DEVELOPMENT",
    title: "IPTV Smart Player Pro",
    tech: ["Kotlin", "Jetpack Compose", "MVVM", "REST APIs", "AdMob", "Google Events"],
    screenshots: iptvScreenshots,
    cover: [0, 3, 5],
    landscape: true,
    coverZoom: 1.1,
  },
  "03": {
    id: "pinterest",
    eyebrow: "CROSS-PLATFORM MOBILE",
    title: "Pinterest Clone App",
    tech: ["Flutter", "Dart", "REST APIs", "Google Events"],
    screenshots: pinterestScreenshots,
    cover: [1, 0, 3],
    coverCrop: 110,
  },
  "04": {
    id: "kick",
    eyebrow: "ANDROID TV DEVELOPMENT",
    title: "Kick — Android TV",
    tech: ["Kotlin", "Jetpack Compose for TV", "MVVM", "REST APIs", "SDKs", "Google Events"],
    screenshots: kickScreenshots,
    cover: [1, 3, 2],
    landscape: true,
  },
  "05": {
    id: "pa",
    eyebrow: "AI / MACHINE LEARNING",
    title: "Personality Assessment App",
    tech: ["Flutter", "Flask", "Python", "Machine Learning", "NLP", "OCEAN Model"],
    screenshots: paScreenshots,
    cover: [0, 5, 2],
    landscape: true,
  },
  "06": {
    id: "wca",
    eyebrow: "NLP APPLICATION",
    title: "WhatsApp Chat Analyzer",
    tech: ["Flutter", "Python", "FastAPI", "NLP", "Sentiment Analysis"],
    screenshots: wcaScreenshots,
    cover: [4, 0, 2],
  },
  "07": {
    id: "nova",
    eyebrow: "AI INTEGRATION",
    title: "Nova AI Chat Bot",
    tech: ["Flutter", "Dart", "REST APIs", "AI Integration", "Voice Input"],
    screenshots: novaScreenshots,
    cover: [0, 2, 4],
    coverCrop: 115,
  },
  "08": {
    id: "offr",
    eyebrow: "DEALS & DISCOUNTS PLATFORM",
    title: "OFFR App",
    tech: ["Flutter", "Dart", "REST APIs", "MySQL", "Google Maps", "Payment Gateway", "OTP Auth"],
    screenshots: offrScreenshots,
    cover: [17, 3, 9],
    screenBg: "#0b1120",
  },
  "09": {
    id: "converter",
    eyebrow: "MOBILE APPLICATION",
    title: "Currency Converter App",
    tech: ["Flutter", "Dart", "REST APIs", "ExchangeRate-API", "Real-time Data"],
    screenshots: converterScreenshots,
    cover: [2, 0, 1],
  },
};

const achievements = [
  "Merit-Based Scholarship awarded by Bahria University for outstanding academic performance.",
  "Recipient of the Prime Minister's Laptop Scheme, awarded for academic excellence.",
  "Nominated for the HBL P@SHA Awards judging phase for innovative project work.",
  "Completed multiple industry-level internships and projects.",
  "Continuous learning across AI, Cloud, Mobile Development, Project Management and DevOps.",
];

function Heading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-12">
      <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-blue-400 uppercase">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
        {description}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#08090d] text-white selection:bg-blue-500/30">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#08090d]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#home" className="text-2xl font-bold">
            Z<span className="text-blue-400">.</span>
          </a>

          <div className="hidden items-center gap-7 text-sm text-zinc-400 md:flex">
            {[
              ["About", "#about"],
              ["Skills", "#skills"],
              ["Experience", "#experience"],
              ["Projects", "#projects"],
              ["Education", "#education"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a key={label} href={href} className="transition hover:text-blue-400">
                {label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="rounded-full border border-blue-400/40 px-5 py-2.5 text-xs font-semibold text-blue-300 transition hover:bg-blue-500 hover:text-white"
          >
            Let's Talk ↗
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32"
      >
        <div className="pointer-events-none absolute right-0 top-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[140px]" />

        <div className="relative grid items-center gap-16 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
      <div className="reveal">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              SOFTWARE ENGINEER · OPEN TO OPPORTUNITIES
            </div>

            <p className="mb-5 text-sm tracking-[0.3em] text-zinc-400 uppercase">
              Hello, I'm
            </p>

            <h1 className="text-6xl leading-[1.05] font-bold tracking-tight sm:text-7xl md:text-8xl">
              Zaid
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
                Saeed.
              </span>
            </h1>

            <h2 className="mt-8 text-xl font-medium text-zinc-200 sm:text-2xl">
              Software Engineer crafting{" "}
              <span className="text-blue-400">digital experiences.</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400">
              I build mobile applications and software solutions, combining
              Flutter, native Android development, backend technologies and
              AI-driven innovation.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="rounded-full bg-blue-500 px-7 py-3.5 text-sm font-semibold transition hover:bg-blue-400"
              >
                Explore My Work ↗
              </a>
              <a
                href="/cv.pdf"
                download="Zaid-Saeed-CV.pdf"
                className="rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold transition hover:bg-white/10"
              >
                Download CV ↓
              </a>
              <a
                href="/cv.pdf"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold transition hover:bg-white/10"
              >
                Preview CV ↗
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-10 border-t border-white/10 pt-8">
              <div>
                <p className="text-3xl font-bold">2+</p>
                <p className="mt-1 text-xs text-zinc-500">Years professional experience</p>
              </div>
              <div>
                <p className="text-3xl font-bold">9</p>
                <p className="mt-1 text-xs text-zinc-500">Featured projects</p>
              </div>
              <div>
                <p className="text-3xl font-bold">9</p>
                <p className="mt-1 text-xs text-zinc-500">Certifications</p>
              </div>
            </div>
          </div>

          {/* PROFILE PHOTO */}
         <div className="float-photo reveal-delay-2 relative mx-auto w-full max-w-[390px]">
          <div className="glow-animation absolute -inset-5 rounded-[40px] bg-gradient-to-br from-blue-500/20 via-violet-500/10 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#11151e] p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-gradient-to-br from-blue-500/20 via-[#111827] to-violet-500/20">
                <Image
                  src="/profile.jpg"
                  alt="Zaid Saeed — Software Engineer"
                  fill
                  priority
                  sizes="(max-width: 768px) 85vw, 390px"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-3 py-5">
                <div>
                  <p className="font-semibold">Zaid Saeed</p>
                  <p className="mt-1 text-xs text-zinc-400">
                    Software Engineer
                  </p>
                </div>
                <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-2 text-xs text-blue-300">
                  Islamabad, Pakistan
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      
{/* ABOUT */}
<section id="about" className="relative border-y border-white/[0.06] bg-[#0c0e14]">
  <div className="mx-auto grid max-w-7xl gap-14 px-6 py-28 lg:grid-cols-[1.1fr_0.9fr]">

    <div className="reveal">
      <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-blue-400 uppercase">
        01 / ABOUT ME
      </p>

      <h2 className="max-w-xl text-4xl leading-tight font-bold tracking-tight text-white sm:text-5xl">
        Turning ideas into
        <span className="gradient-text block">digital experiences.</span>
      </h2>

      <p className="mt-8 text-lg leading-8 text-zinc-200">
        I&apos;m a Computer Science graduate from{" "}
        <span className="font-semibold text-white">Bahria University Islamabad</span> and a
        results-driven <span className="font-semibold text-white">Software Engineer</span> with
        2+ years of experience building scalable, production-ready mobile
        applications, along with strong expertise in AI and Machine Learning.
      </p>

      <p className="mt-5 text-base leading-8 text-zinc-400">
        I specialize in Android and cross-platform development with{" "}
        <span className="text-zinc-200">Flutter, Kotlin and Jetpack Compose</span>,
        backed by RESTful API integration, local and cloud data layers
        (Firebase, MongoDB, SQLite, Hive) and a strong eye for UI/UX, turning
        Figma designs into clean, intuitive interfaces.
      </p>

      <p className="mt-5 text-base leading-8 text-zinc-400">
        On the AI side, I build intelligent features with{" "}
        <span className="text-zinc-200">Python, FastAPI, Machine Learning, NLP, LLMs and RAG</span>,
        supported by hands-on knowledge of DevOps and cloud technologies such
        as AWS, Docker and CI/CD.
      </p>

      <p className="mt-5 text-base leading-8 text-zinc-400">
        I contribute across the entire software development lifecycle, from
        system design and implementation to testing, deployment and
        maintenance, and I care about shipping software that is reliable,
        performant and genuinely useful.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {["Flutter", "Kotlin", "Jetpack Compose", "Python", "FastAPI", "LLMs & RAG", "Figma", "AWS"].map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-blue-400/20 bg-blue-400/[0.06] px-3 py-1.5 text-xs font-medium text-blue-200"
          >
            {tag}
          </span>
        ))}
      </div>

      <a
        href="#contact"
        className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition hover:gap-4 hover:text-cyan-300"
      >
        Let's connect <span>↗</span>
      </a>
    </div>

    <div className="reveal reveal-delay-2">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-blue-500/[0.10] via-[#11151e] to-violet-500/[0.08] p-7 sm:p-9">
        <p className="text-xs font-semibold tracking-[0.25em] text-blue-400 uppercase">
          What I bring to the table
        </p>

        <div className="mt-9 space-y-8">
          {[
            ["01", "Mobile Engineering", "Native Android with Kotlin & Jetpack Compose, and cross-platform apps with Flutter."],
            ["02", "AI & GenAI", "Machine Learning, NLP, LLMs and RAG-powered features that ship inside real apps."],
            ["03", "Backend & Data", "REST APIs with FastAPI, plus Firebase, MongoDB, SQLite and Hive data layers."],
            ["04", "UI/UX & Design", "Figma-driven, user-centred interfaces that are responsive and pixel-perfect."],
            ["05", "End-to-End Delivery", "System design, implementation, testing, CI/CD, deployment and maintenance."],
          ].map(([number, title, description]) => (
            <div key={number} className="group flex gap-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/[0.08] text-xs font-semibold text-blue-400 transition group-hover:bg-blue-500 group-hover:text-white">
                {number}
              </span>
              <div>
                <h3 className="font-semibold text-white transition group-hover:text-blue-300">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-zinc-400">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 border-t border-white/10 pt-8">
          {[
            ["2+", "Years of experience"],
            ["9", "Featured projects"],
            ["3", "Companies worked with"],
            ["9", "Certifications"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 transition hover:border-blue-400/30">
              <p className="text-2xl font-bold text-white">{value}</p>
              <p className="mt-2 text-xs text-zinc-500">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>

  </div>
</section>

      {/* SKILLS */}
      <section id="skills" className="mx-auto max-w-7xl px-6 py-24">
        <Heading
          eyebrow="02 / TECHNICAL EXPERTISE"
          title="Technologies I work with."
          description="A comprehensive overview of my technical skills across software engineering, mobile development, AI, backend systems and cloud technologies."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <div
              key={skill.title}
              className="card-lift rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7"
            >
              <p className="mb-6 text-xs font-semibold tracking-widest text-blue-400 uppercase">
                0{index + 1} / {skill.title}
              </p>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="border-y border-white/[0.06] bg-[#0c0e14]">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <Heading
            eyebrow="03 / PROFESSIONAL EXPERIENCE"
            title="My professional journey."
            description="2+ years building production mobile apps and AI-powered solutions across product companies, remote teams and research."
          />

          <div className="relative">
            {/* timeline rail */}
            <div className="absolute top-2 bottom-2 left-[11px] w-px bg-gradient-to-b from-blue-400/60 via-violet-400/30 to-transparent md:left-[15px]" />

            <div className="space-y-8">
              {experiences.map((item, index) => (
                <div key={item.company} className="relative pl-10 md:pl-14">
                  {/* timeline dot */}
                  <span className="absolute top-8 left-0 flex h-6 w-6 items-center justify-center rounded-full border border-blue-400/40 bg-[#0c0e14] md:h-8 md:w-8">
                    <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.9)] md:h-2.5 md:w-2.5" />
                  </span>

                  <article className="card-lift grid gap-8 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 sm:p-8 lg:grid-cols-[0.85fr_1.6fr]">
                    <div>
                      <p className="text-xs font-semibold tracking-widest text-blue-400 uppercase">
                        0{index + 1} / {item.date}
                      </p>
                      <h3 className="mt-4 text-2xl font-semibold text-white">{item.role}</h3>
                      <p className="mt-2 text-base font-medium text-zinc-300">{item.company}</p>
                      <div className="mt-4 flex flex-wrap gap-2 text-xs text-zinc-400">
                        <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
                          {item.type}
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm leading-7 text-zinc-200 sm:text-base">{item.summary}</p>
                      <ul className="mt-5 space-y-3">
                        {item.description.map((detail) => (
                          <li key={detail} className="flex gap-3 text-sm leading-7 text-zinc-400">
                            <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
                        {item.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

{/* PROJECTS */}
<section id="projects" className="mx-auto max-w-7xl px-6 py-24">
  <Heading
    eyebrow="04 / SELECTED PROJECTS"
    title="Things I've built."
    description="A collection of mobile applications, AI-powered solutions and software projects from my professional and academic journey."
  />

  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
    {projects.map((project) => {
      const gallery = projectGalleries[project.number];

      return (
        <article
          key={project.number}
          className="group card-lift relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d1017]"
        >
          {gallery && (
            <a
              href={`#${gallery.id}-gallery`}
              aria-label={`Open ${gallery.title} screenshots`}
              className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-2 focus-visible:outline-blue-400"
            />
          )}

          <div className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${project.color} ${gallery?.landscape ? "h-[420px]" : "h-60"}`}>
            {!gallery && (
              <span className="absolute left-5 top-4 z-10 text-xs tracking-widest text-zinc-400">
                PROJECT / {project.number}
              </span>
            )}

            {gallery?.landscape ? (
              <div className="flex h-full w-full flex-col items-center gap-2 px-3 py-3">
                {gallery.cover.map((i, index) => {
                  const screen = gallery.screenshots[i];
                  return (
                    <div
                      key={screen.src}
                      className={`min-h-0 w-full flex-1 overflow-hidden rounded-xl border border-white/15 bg-black shadow-xl transition duration-500 ${
                        index === 0
                          ? "group-hover:-translate-y-1"
                          : index === 2
                            ? "group-hover:translate-y-1"
                            : "group-hover:scale-[1.02]"
                      }`}
                    >
                      <Image
                        src={screen.src}
                        alt={screen.title}
                        width={800}
                        height={450}
                        style={{ transform: `scale(${gallery.coverZoom ?? 1})` }}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  );
                })}
              </div>
            ) : gallery ? (
              <div className="grid w-full grid-cols-3 items-center gap-2 px-2 pt-2">
                {gallery.cover.map((i, index) => {
                  const screen = gallery.screenshots[i];
                  return (
                    <div
                      key={screen.src}
                      style={gallery.screenBg ? { backgroundColor: gallery.screenBg } : undefined}
                      className={`overflow-hidden rounded-xl border border-white/20 bg-white shadow-xl transition duration-500 group-hover:-translate-y-2 ${
                        index === 1 ? "-translate-y-1" : "translate-y-0"
                      } ${gallery.coverCrop ? "h-48 sm:h-52" : ""}`}
                    >
                      <Image
                        src={screen.src}
                        alt={screen.title}
                        width={400}
                        height={850}
                        style={gallery.coverCrop ? { height: `${gallery.coverCrop}%` } : undefined}
                        className={
                          gallery.coverCrop
                            ? "w-full object-cover object-top" // bottom overflow is clipped, hiding the caption
                            : "h-48 w-full object-contain sm:h-52"
                        }
                      />
                    </div>
                  );
                })}
              </div>
            ) : (
              <span className="text-7xl text-white/70 transition duration-300 group-hover:scale-110">
                {project.symbol}
              </span>
            )}

            {!gallery && (
              <span className="absolute bottom-3 right-5 z-10 text-xs text-zinc-400">
                {project.year}
              </span>
            )}
          </div>

          <div className="p-6">
            <p className="text-[10px] font-semibold tracking-[0.18em] text-blue-400">
              {project.category}
            </p>

            <h3 className="mt-3 text-xl font-semibold">
              {project.name}
            </h3>
            {gallery && (
              <p className="mt-2 text-xs font-medium tracking-wide text-blue-400">
                {project.year}
              </p>
            )}

            <p className="mt-4 text-sm leading-7 text-zinc-400">
              {project.description}
            </p>

            <div className="mt-5">
              <p className="mb-3 text-xs font-semibold text-zinc-300">
                KEY FEATURES
              </p>

              <ul className="space-y-2">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-2 text-xs text-zinc-400">
                    <span className="text-blue-400">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.08] pt-5">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 px-2.5 py-1.5 text-[10px] text-zinc-400"
                >
                  {tech}
                </span>
              ))}
            </div>

            {gallery && (
              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-blue-400">
                Explore project screens
                <span className="transition-transform group-hover:translate-x-1">
                  ↗
                </span>
              </div>
            )}
          </div>
        </article>
      );
    })}
  </div>
</section>

{/* PROJECT SCREENSHOT GALLERIES */}
{Object.values(projectGalleries).map((gallery) => (
  <section
    key={gallery.id}
    id={`${gallery.id}-gallery`}
    className="project-gallery-modal fixed inset-0 z-[100] items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6"
  >
    <a
      href="#projects"
      aria-label="Close screenshot gallery"
      className="absolute inset-0"
    />

    <div className="relative z-10 max-h-[92vh] w-full max-w-7xl overflow-y-auto rounded-3xl border border-white/10 bg-[#0d1017] p-5 shadow-2xl sm:p-8">
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-blue-400">
            {gallery.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            {gallery.title}
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Explore the application interface and its features.
          </p>
        </div>

        <a
          href="#projects"
          aria-label="Close gallery"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-xl text-zinc-300 transition hover:border-blue-400 hover:text-white"
        >
          ×
        </a>
      </div>

      <div className="mb-7 flex flex-wrap gap-2">
        {gallery.tech.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-blue-400/20 bg-blue-400/[0.06] px-3 py-1.5 text-xs text-blue-300"
          >
            {tech}
          </span>
        ))}
      </div>

      <div
        className={`grid gap-4 ${
          gallery.landscape
            ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
        }`}
      >
        {gallery.screenshots.map((screen, index) => (
          <div key={screen.src}>
            <a
              href={`#${gallery.id}-image-${index + 1}`}
              className="group block overflow-hidden rounded-2xl border border-white/10 bg-[#151923] p-2 transition duration-300 hover:-translate-y-1 hover:border-blue-400/50"
            >
              <div
                style={gallery.screenBg ? { backgroundColor: gallery.screenBg } : undefined}
                className={`overflow-hidden rounded-xl ${gallery.landscape ? "bg-black" : "bg-white"}`}
              >
                <Image
                  src={screen.src}
                  alt={screen.title}
                  width={gallery.landscape ? 800 : 400}
                  height={gallery.landscape ? 450 : 850}
                  className={`w-full object-contain transition duration-300 group-hover:scale-[1.03] ${
                    gallery.landscape ? "aspect-video" : "h-[280px] sm:h-[340px]"
                  }`}
                />
              </div>

              <div className="px-2 py-3">
                <p className="text-[10px] font-medium text-blue-400">
                  SCREEN / {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-1 text-xs font-medium text-zinc-200">
                  {screen.title}
                </h3>
                <p className="mt-2 text-[10px] text-zinc-500">
                  Click to enlarge ↗
                </p>
              </div>
            </a>

            <div
              id={`${gallery.id}-image-${index + 1}`}
              className="project-image-lightbox fixed inset-0 z-[200] items-center justify-center bg-black/95 p-4 backdrop-blur-md"
            >
              <a
                href={`#${gallery.id}-gallery`}
                aria-label="Close enlarged screenshot"
                className="absolute inset-0"
              />

              <div
                className={`relative z-10 flex max-h-[90vh] flex-col items-center ${
                  gallery.landscape ? "w-full max-w-6xl" : "max-w-4xl"
                }`}
              >
                <a
                  href={`#${gallery.id}-gallery`}
                  className="mb-4 self-end rounded-full border border-white/20 px-4 py-2 text-sm text-white hover:bg-white/10"
                >
                  Close ×
                </a>

                <Image
                  src={screen.src}
                  alt={screen.title}
                  width={gallery.landscape ? 1600 : 700}
                  height={gallery.landscape ? 900 : 1400}
                  style={gallery.screenBg ? { backgroundColor: gallery.screenBg } : undefined}
                  className={`max-h-[78vh] w-auto max-w-full rounded-xl object-contain ${
                    gallery.landscape ? "bg-black" : "bg-white"
                  }`}
                />

                <p className="mt-4 text-sm text-zinc-300">
                  {screen.title}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 border-t border-white/10 pt-5 text-center">
        <a
          href="#projects"
          className="text-sm font-medium text-blue-400 transition hover:text-cyan-300"
        >
          ← Back to all projects
        </a>
      </div>
    </div>
  </section>
))}


      {/* EDUCATION */}
      <section id="education" className="border-y border-white/[0.06] bg-[#0c0e14]">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 md:grid-cols-2">
          <div>
            <Heading
              eyebrow="05 / EDUCATION"
              title="Academic background."
              description="My educational foundation in computer science and software engineering."
            />

            <div className="space-y-8">
              <div className="border-l-2 border-blue-400/50 pl-6">
                <p className="text-xs text-blue-400">MAR 2022 — JAN 2026</p>
                <h3 className="mt-3 text-xl font-semibold">Bachelor of Science in Computer Science</h3>
                <p className="mt-2 text-sm text-zinc-400">Bahria University Islamabad, Pakistan</p>
                <p className="mt-3 text-sm text-zinc-300">CGPA: 3.368</p>
              </div>

              <div className="border-l-2 border-white/15 pl-6">
                <p className="text-xs text-zinc-500">SEP 2019 — SEP 2021</p>
                <h3 className="mt-3 text-xl font-semibold">Higher Secondary School Certificate</h3>
                <p className="mt-2 text-sm text-zinc-400">Army Public School & College, Pakistan</p>
                <p className="mt-3 text-sm text-zinc-300">Pre-Engineering · 96%</p>
              </div>
            </div>
          </div>

          <div>
            <Heading
              eyebrow="06 / CERTIFICATIONS"
              title="Continuous learning."
              description="Professional courses and certifications across technology and software development."
            />

            <div className="space-y-3">
              {certifications.map(([name, provider, date], index) => (
                <div
                  key={name}
                 className="card-lift rounded-xl border border-white/[0.08] bg-white/[0.02] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-white">{name}</p>
                      <p className="mt-2 text-xs text-zinc-500">{provider}</p>
                    </div>
                    <span className="shrink-0 text-[10px] text-blue-400">{date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <Heading
          eyebrow="07 / RECOGNITION"
          title="Achievements & recognition."
          description="Academic recognition, project contributions and professional development."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {achievements.map((achievement, index) => (
            <div
              key={achievement}
             className="card-lift flex gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6"
            >
              <span className="text-xl text-blue-400">✦</span>
              <p className="text-sm leading-7 text-zinc-300">{achievement}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative overflow-hidden border-t border-white/[0.06] bg-[#0c0e14] px-6 py-28">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[140px]" />

        <div className="relative mx-auto max-w-3xl text-center">
          <p className="text-xs tracking-[0.3em] text-blue-400 uppercase">
            08 / GET IN TOUCH
          </p>

          <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
            Let's build something
            <span className="block bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              meaningful together.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-zinc-400">
            I'm open to relevant Software Engineering, Android and Flutter
            opportunities. Feel free to reach out and let's connect.
          </p>

          <a
            href="mailto:zaidsaeed204@gmail.com"
            className="mt-9 inline-flex rounded-full bg-blue-500 px-8 py-4 text-sm font-semibold transition hover:bg-blue-400"
          >
            Email Me ↗
          </a>

          <div className="mt-10 flex flex-wrap justify-center gap-7 text-sm text-zinc-400">
            <a href="https://linkedin.com/in/zaid-saeed-3777b52a2/" target="_blank" rel="noreferrer" className="transition hover:text-blue-400">
              LinkedIn ↗
            </a>
            <a href="https://github.com/zaidsaeed1" target="_blank" rel="noreferrer" className="transition hover:text-blue-400">
              GitHub ↗
            </a>
            <a href="mailto:zaidsaeed204@gmail.com" className="transition hover:text-blue-400">
              Email ↗
            </a>
          </div>

          <p className="mt-8 text-xs text-zinc-500">
            Islamabad, Pakistan · +92 312 9311270
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.07] px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-zinc-500 sm:flex-row">
        <p>© 2026 Zaid Saeed. All rights reserved.</p>
          <a href="#home" className="transition hover:text-white">
            Back to top ↑
          </a>
          <p>Designed & built with passion.</p>
        </div>
      </footer>
    </main>
  );
}
