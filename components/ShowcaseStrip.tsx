import React from "react";
import { PROJECTS } from "../constants";

// Projects shown in the strip, in order. Each one links to its case study on /portfolio.
const STRIP_IDS = [
	"krestova",
	"djcuppy",
	"auraex",
	"benlytics",
	"mtn-clarity-ai",
	"necole-bitchie",
	"precision-apex",
	"victor-osimhen",
	"construction",
	"ecommerce",
];

const thumb = (image: string, width?: number) =>
	width && width >= 600 ? image.replace(/\.webp$/, "-600.webp") : image;

const ShowcaseStrip: React.FC = () => {
	const items = STRIP_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(
		(p): p is (typeof PROJECTS)[number] => Boolean(p),
	);

	const renderRow = (hidden: boolean) =>
		items.map((p) => (
			<a
				key={`${p.id}-${hidden ? "b" : "a"}`}
				href={`/portfolio#${p.id}`}
				aria-hidden={hidden || undefined}
				tabIndex={hidden ? -1 : undefined}
				className="group/card relative block w-[280px] shrink-0 overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl md:w-[420px]"
			>
				<div className="aspect-[16/10] overflow-hidden bg-stone-100">
					<img
						src={thumb(p.image, p.imgWidth)}
						alt={hidden ? "" : `${p.title} website by Bestricky`}
						width={600}
						height={375}
						loading="lazy"
						decoding="async"
						className="h-full w-full object-cover object-top transition-transform duration-700 group-hover/card:scale-105"
					/>
				</div>
				<div className="flex items-center justify-between gap-3 px-4 py-3">
					<div className="min-w-0">
						<p className="truncate text-sm font-semibold text-slate-900">{p.title}</p>
						<p className="truncate text-xs text-slate-500">{p.category}</p>
					</div>
					<span className="shrink-0 text-xs font-semibold text-slate-400 transition-colors group-hover/card:text-slate-900">
						Case study →
					</span>
				</div>
			</a>
		));

	return (
		<section aria-label="Recent websites and apps by Bestricky" className="relative overflow-hidden border-b border-stone-200 bg-[#f6f3ed] py-12 md:py-16">
			<div className="showcase-strip group flex w-max gap-6">
				{renderRow(false)}
				{renderRow(true)}
			</div>
			{/* soft fade at the edges */}
			<div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#f6f3ed] to-transparent md:w-32" />
			<div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#f6f3ed] to-transparent md:w-32" />
		</section>
	);
};

export default ShowcaseStrip;
