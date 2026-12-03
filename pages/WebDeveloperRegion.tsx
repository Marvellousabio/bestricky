import React from "react";
import { motion } from "framer-motion";

type Region = "usa" | "uk";

const CONTENT: Record<Region, {
	eyebrow: string;
	h1Lead: string;
	h1Place: string;
	intro: string;
	why: { title: string; text: string }[];
	timezone: string;
	compliance: string;
	faqs: { q: string; a: string }[];
	cities: string[];
}> = {
	usa: {
		eyebrow: "Website Developer · United States",
		h1Lead: "Website & App Developer for",
		h1Place: "US Businesses",
		intro:
			"Bestricky Web Agency designs and builds fast, search-ready websites and mobile apps for startups, small businesses and growing brands across the United States. You get a senior team, a clear plan and a site built to win customers on Google.",
		why: [
			{ title: "Built to rank on Google", text: "Clean code, fast load times, structured data and on-page SEO from day one, not bolted on later." },
			{ title: "Websites and mobile apps", text: "Marketing sites, e-commerce, web apps and iOS & Android apps from one team." },
			{ title: "Modern stack", text: "React, Next.js, TypeScript and Tailwind CSS, hosted on Vercel for speed and reliability." },
			{ title: "Remote-first process", text: "Video calls, shared project boards and regular previews, so you always see progress." },
			{ title: "US payments and tools", text: "Stripe checkout, US-friendly forms, booking and CRM integrations." },
		],
		timezone: "Our working day overlaps with US mornings on the East Coast, and we schedule calls to suit Central and Pacific time.",
		compliance: "Accessible builds that follow WCAG guidelines, and privacy pages ready for US requirements such as CCPA.",
		faqs: [
			{ q: "Do you work with US businesses remotely?", a: "Yes. We run the whole project remotely with video calls, shared previews and a clear timeline, from first call to launch." },
			{ q: "How long does a business website take?", a: "Most business websites take 2 to 6 weeks, depending on the number of pages, content and integrations." },
			{ q: "Will my website be SEO-ready?", a: "Yes. Every site ships with fast performance, page titles and descriptions, a sitemap, structured data and Google Search Console setup." },
			{ q: "Do you also build mobile apps?", a: "Yes. We build iOS and Android apps alongside websites, so your brand works the same everywhere." },
		],
		cities: ["New York", "Los Angeles", "Chicago", "Houston", "Atlanta", "Dallas", "Miami", "San Francisco", "Seattle", "Washington, DC", "Boston", "Austin"],
	},
	uk: {
		eyebrow: "Website Developer · United Kingdom",
		h1Lead: "Website & App Developer for",
		h1Place: "UK Businesses",
		intro:
			"Bestricky Web Agency designs and builds fast, search-ready websites and mobile apps for small businesses, consultancies and growing brands across the UK. Our working hours overlap with yours, so projects move quickly.",
		why: [
			{ title: "Built to rank on Google UK", text: "Fast load times, structured data and on-page SEO built in, so you show up when UK customers search." },
			{ title: "Websites and mobile apps", text: "Marketing sites, e-commerce, web apps and iOS & Android apps from one team." },
			{ title: "Modern stack", text: "React, Next.js, TypeScript and Tailwind CSS, hosted on Vercel for speed and reliability." },
			{ title: "Same working hours", text: "Nigeria is on UK time or one hour ahead, so calls and replies happen during your working day." },
			{ title: "UK payments and tools", text: "Stripe checkout, booking systems, forms and CRM integrations for UK businesses." },
		],
		timezone: "West Africa Time is the same as the UK in summer and one hour ahead in winter, so we are online during your working day.",
		compliance: "GDPR-aware builds with clear privacy and cookie notices, and accessible sites that follow WCAG guidelines.",
		faqs: [
			{ q: "Do you work with UK businesses remotely?", a: "Yes. We run the whole project remotely with video calls, shared previews and a clear timeline, during UK working hours." },
			{ q: "How long does a business website take?", a: "Most business websites take 2 to 6 weeks, depending on the number of pages, content and integrations." },
			{ q: "Are your websites GDPR compliant?", a: "We build with GDPR in mind: privacy policy, cookie notices, secure forms and only the data you actually need." },
			{ q: "Do you also build mobile apps?", a: "Yes. We build iOS and Android apps alongside websites, so your brand works the same everywhere." },
		],
		cities: ["London", "Manchester", "Birmingham", "Leeds", "Glasgow", "Liverpool", "Bristol", "Edinburgh", "Sheffield", "Cardiff", "Nottingham", "Leicester"],
	},
};

const SERVICES = [
	"Business websites",
	"E-commerce stores",
	"Mobile apps (iOS & Android)",
	"Web apps & dashboards",
	"Website redesigns",
	"SEO & speed optimisation",
];

const WebDeveloperRegion: React.FC<{ region: Region }> = ({ region }) => {
	const c = CONTENT[region];

	return (
		<div className="pt-40 pb-24 min-h-screen">
			<div className="max-w-[1400px] mx-auto px-6 md:px-10">
				<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-16">
					<span className="text-blue-700 font-semibold text-sm uppercase tracking-wider">{c.eyebrow}</span>
					<h1 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-[-0.04em] mt-4 mb-6 text-slate-950">
						{c.h1Lead} <span className="text-blue-700">{c.h1Place}</span>
					</h1>
					<p className="text-xl text-slate-600 max-w-3xl">{c.intro}</p>
					<div className="mt-8 flex flex-wrap gap-4">
						<a href="/contact" className="bg-slate-950 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors">
							Get a website quote
						</a>
						<a href="/portfolio" className="border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 hover:border-slate-950 transition-colors">
							See our work
						</a>
					</div>
				</motion.div>

				<div className="grid md:grid-cols-2 gap-12 mb-20">
					<div>
						<h2 className="text-2xl font-medium tracking-[-0.04em] mb-4">Why businesses choose Bestricky</h2>
						<ul className="space-y-4 text-slate-600">
							{c.why.map((w) => (
								<li key={w.title} className="flex items-start gap-3">
									<span className="text-blue-700 text-xl">✓</span>
									<span><strong>{w.title}</strong> - {w.text}</span>
								</li>
							))}
						</ul>
					</div>
					<div className="bg-slate-100 p-8 space-y-6">
						<div>
							<h2 className="text-xl font-bold mb-3">What we build</h2>
							<ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600">
								{SERVICES.map((s) => <li key={s}>• {s}</li>)}
							</ul>
						</div>
						<div className="border-t border-slate-200 pt-4 text-slate-600">
							<h3 className="font-bold text-slate-900 mb-2">Time zones</h3>
							<p>{c.timezone}</p>
						</div>
						<div className="border-t border-slate-200 pt-4 text-slate-600">
							<h3 className="font-bold text-slate-900 mb-2">Privacy & accessibility</h3>
							<p>{c.compliance}</p>
						</div>
					</div>
				</div>

				<section className="mb-20">
					<h2 className="text-2xl font-medium tracking-[-0.04em] mb-4">Recent results</h2>
					<p className="text-slate-600 max-w-3xl">
						For Krestova Leadership Search, an executive search firm, our site earned 836 Google clicks and 2,040 impressions in its first
						3 months, with a 41% click-through rate and an average position of 4.9.{" "}
						<a href="/portfolio#krestova" className="text-blue-700 underline">Read the case study</a>.
					</p>
				</section>

				<section className="mb-20">
					<h2 className="text-2xl font-medium tracking-[-0.04em] mb-6">How we work</h2>
					<ol className="grid md:grid-cols-4 gap-6 text-slate-600">
						{[
							["1. Discovery call", "We learn your goals, customers and competitors."],
							["2. Design", "You approve the look and page structure before we build."],
							["3. Build & SEO", "We develop, optimise speed and set up search tracking."],
							["4. Launch & support", "We go live, submit to Google and support you after launch."],
						].map(([t, d]) => (
							<li key={t} className="border-t-2 border-slate-950 pt-4">
								<strong className="block text-slate-900 mb-1">{t}</strong>
								{d}
							</li>
						))}
					</ol>
				</section>

				<section className="mb-20">
					<h2 className="text-2xl font-medium tracking-[-0.04em] mb-6">Frequently asked questions</h2>
					<div className="space-y-6 max-w-3xl">
						{c.faqs.map((f) => (
							<div key={f.q}>
								<h3 className="font-bold text-slate-900 mb-1">{f.q}</h3>
								<p className="text-slate-600">{f.a}</p>
							</div>
						))}
					</div>
				</section>

				<section className="mb-16">
					<h2 className="text-xl font-medium tracking-[-0.04em] mb-3">Working with businesses across {region === "usa" ? "the US" : "the UK"}</h2>
					<p className="text-slate-600">{c.cities.join(" · ")}</p>
				</section>

				<div className="bg-slate-950 p-10 text-white">
					<h2 className="text-3xl font-medium tracking-[-0.04em] mb-3">Ready for a website that brings in customers?</h2>
					<p className="text-slate-300 mb-6">Tell us about your project and we'll reply with a plan and a quote.</p>
					<a href="/contact" className="inline-block bg-white px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-blue-100 transition-colors">
						Start your project
					</a>
				</div>
			</div>
		</div>
	);
};

export default WebDeveloperRegion;
