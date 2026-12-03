// Per-page SEO used by the app (App.tsx) and the build (scripts/prerender-meta.ts).
export const SITE_URL = "https://bestricky.vercel.app";

export const PAGE_SEO: Record<string, { title: string; description: string }> = {
	"/": {
		title: "Bestricky | Web Developer in Lagos - Digital Agency Nigeria",
		description: "Bestricky Web Agency designs and builds fast, SEO-ready websites and mobile apps for businesses in Lagos, across Nigeria and internationally. Get a website that ranks and converts.",
	},
	"/web-design-lagos": {
		title: "Web Design in Lagos | Affordable Business Websites | Bestricky",
		description: "Professional web design in Lagos for businesses in Lekki, Ikeja, Victoria Island and beyond. Fast, mobile-first websites built to rank on Google.",
	},
	"/services": {
		title: "Web & Mobile App Development Services in Nigeria | Bestricky",
		description: "Website design, mobile apps (iOS & Android), e-commerce, web apps, SEO and branding services from Bestricky Web Agency, Lagos. Built with React and Next.js for speed and search.",
	},
	"/portfolio": {
		title: "Portfolio & Case Studies | Websites Built by Bestricky",
		description: "See websites built by Bestricky Web Agency, with real results: Krestova Leadership Search, DJ Cuppy, AuraEx, Benlytics and more.",
	},
	"/about": {
		title: "About Bestricky | Web Design Agency in Lagos, Nigeria",
		description: "Meet the team behind Bestricky Web Agency, a Lagos-based studio building high-performance websites for brands in Nigeria and worldwide.",
	},
	"/contact": {
		title: "Contact Bestricky | Get a Website Quote in Lagos",
		description: "Tell us about your project and get a website quote from Bestricky Web Agency. We reply fast.",
	},
	"/booking": {
		title: "Book a Free Website Consultation | Bestricky",
		description: "Book a free consultation with Bestricky Web Agency to plan your new website, redesign or SEO project.",
	},
	"/blog": {
		title: "Web Design & SEO Blog for Nigerian Businesses | Bestricky",
		description: "Practical guides on web design, SEO and growing online for businesses in Nigeria, from the Bestricky team.",
	},
	"/faq": {
		title: "Website Design FAQs: Cost, Timelines & SEO | Bestricky",
		description: "Answers to common questions about website cost in Nigeria, project timelines, hosting, SEO and support at Bestricky Web Agency.",
	},
	"/privacy": {
		title: "Privacy Policy | Bestricky",
		description: "How Bestricky Web Agency collects, uses and protects your personal information.",
	},
	"/terms": {
		title: "Terms of Service | Bestricky",
		description: "Terms of service for Bestricky Web Agency websites and services.",
	},
	"/web-developer-usa": {
		title: "Website Developer for US Businesses | Web & App Agency | Bestricky",
		description: "Hire an experienced website and mobile app developer for your US business. Custom, fast, SEO-ready sites, built with React and Next.js and delivered remotely.",
	},
	"/web-developer-uk": {
		title: "Website Developer for UK Businesses | Web Design Agency | Bestricky",
		description: "Website design and development for UK businesses. Fast, SEO-ready websites and mobile apps, GDPR-aware builds and working hours that overlap with the UK.",
	},
};
