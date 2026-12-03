import React, { useState, useEffect } from "react";
import "./index.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Booking from "./pages/Booking";
import BlogPostDetail from "./pages/BlogPostDetail";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import NotFound from "./pages/NotFound";
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import WebDesignLagos from "./pages/WebDesignLagos";
import { Sculpture } from "./components/Hero";

// Custom Link component to handle navigation
export const Link: React.FC<{
	to: string;
	className?: string;
	children: React.ReactNode;
	onClick?: (e: React.MouseEvent) => void;
}> = ({ to, className, children, onClick }) => {
	const handleClick = (e: React.MouseEvent) => {
		if (onClick) {
			onClick(e);
		}
		e.preventDefault();
		e.stopPropagation();
		window.history.pushState({}, "", to);
		window.dispatchEvent(new PopStateEvent("popstate"));
		const targetId = new URL(to, window.location.origin).hash.slice(1);
		if (targetId) {
			window.requestAnimationFrame(() => {
				document.getElementById(decodeURIComponent(targetId))?.scrollIntoView({
					behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
				});
			});
		} else {
			window.scrollTo(0, 0);
		}
	};

	return (
		<a href={to} onClick={handleClick} className={className}>
			{children}
		</a>
	);
};

const SITE_URL = "https://bestricky.vercel.app";

const PAGE_SEO: Record<string, { title: string; description: string }> = {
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
};

const App: React.FC = () => {
  	const [currentPath, setCurrentPath] = useState(
  		window.location.pathname || "/",
  	);
  const originalTitle = "Bestricky | Web Developer in Lagos - Digital Agency Nigeria";

 	useEffect(() => {
		const scrollToCurrentHash = () => {
			const targetId = window.location.hash.slice(1);
			if (targetId) {
				window.requestAnimationFrame(() => {
					document.getElementById(decodeURIComponent(targetId))?.scrollIntoView({
						behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
					});
				});
			} else {
				window.scrollTo(0, 0);
			}
		};

 		const handlePopState = () => {
 			setCurrentPath(window.location.pathname);
			scrollToCurrentHash();
 		};

 		// Handle all anchor tag clicks for SPA navigation
 		const handleClick = (e: MouseEvent) => {
 			const target = e.target as HTMLElement;
 			const anchor = target.closest("a");
 			if (
 				anchor &&
 				anchor.href &&
 				anchor.href.startsWith(window.location.origin)
 			) {
 				e.preventDefault();
				const url = new URL(anchor.href);
				const path = url.pathname;
				window.history.pushState({}, "", `${path}${url.search}${url.hash}`);
				setCurrentPath(path);
				if (url.hash) {
					window.requestAnimationFrame(() => {
						document.getElementById(decodeURIComponent(url.hash.slice(1)))?.scrollIntoView({
							behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
						});
					});
				} else {
					window.scrollTo(0, 0);
				}
 			}
 		};

 		window.addEventListener("popstate", handlePopState);
 		document.addEventListener("click", handleClick);
		if (window.location.hash) {
			scrollToCurrentHash();
		}
 		return () => {
 			window.removeEventListener("popstate", handlePopState);
 			document.removeEventListener("click", handleClick);
 		};
 	}, []);

  // Per-page SEO: title, description and canonical for each route
  useEffect(() => {
    const path = currentPath.replace(/\/+$/, "") || "/";
    const meta = PAGE_SEO[path];
    const setMeta = (selector: string, attr: string, value: string) => {
      document.querySelector(selector)?.setAttribute(attr, value);
    };
    const url = `${SITE_URL}${path === "/" ? "/" : path}`;
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:url"]', "content", url);
    if (meta) {
      document.title = meta.title;
      setMeta('meta[name="description"]', "content", meta.description);
      setMeta('meta[property="og:title"]', "content", meta.title);
      setMeta('meta[property="og:description"]', "content", meta.description);
    }
  }, [currentPath]);

  // Dynamic title and favicon change when user leaves the page
  useEffect(() => {
    const originalFavicon = document.querySelector<HTMLLinkElement>('link[rel*="icon"]')?.href || null;
    
    // Compelling away favicon - Blue smile face for positive psychological response
    // Uses face recognition (faces process 60% faster in brain) + blue for trust
    const awayFavicon = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><circle cx='16' cy='16' r='14' fill='%233b82f6'/><circle cx='11' cy='13' r='3' fill='white'/><circle cx='21' cy='13' r='3' fill='white'/><path d='M11 22 Q16 26 21 22' stroke='white' stroke-width='2' fill='none'/></svg>";

    // Multiple compelling away titles - rotates randomly when user leaves
    const awayTitles = [
      "💸 Your Competitors Are Stealing Your Customers While You Sleep | Bestricky",
      "😟 Don't Let Your Website Lose More Customers | Bestricky",
      "⚡ Your Slow Website Is Costing You Money Right Now | Bestricky",
      "🚨 You're Losing Customers to Faster Competitors | Bestricky",
      "📉 Every Second Your Site Loads = Lost Revenue | Bestricky",
    ];

    const getRandomAwayTitle = () => awayTitles[Math.floor(Math.random() * awayTitles.length)];

    let titleBeforeAway = originalTitle;
    const handleVisibilityChange = () => {
      const faviconLink = document.querySelector<HTMLLinkElement>('link[rel*="icon"]');

      if (document.hidden) {
        titleBeforeAway = document.title;
        // User navigated away - show compelling favicon + random away title
        if (faviconLink) {
          faviconLink.href = awayFavicon;
        }
        document.title = getRandomAwayTitle();
      } else {
        // User returned - restore original favicon + title
        if (faviconLink && originalFavicon) {
          faviconLink.href = originalFavicon;
        }
        document.title = titleBeforeAway;
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      // Cleanup: restore original favicon
      const faviconLink = document.querySelector<HTMLLinkElement>('link[rel*="icon"]');
      if (faviconLink && originalFavicon) {
        faviconLink.href = originalFavicon;
      }
    };
  }, [originalTitle]);

	// Simple Router logic
	const renderContent = () => {
		const path = currentPath;

		if (path.startsWith("/services")) return <Services />;
		if (path.startsWith("/portfolio")) return <Portfolio />;
		if (path.startsWith("/blog/")) {
			const slug = path.replace("/blog/", "");
			return <BlogPostDetail slug={slug} />;
		}
		if (path.startsWith("/blog")) return <Blog />;
		if (path.startsWith("/contact")) return <Contact />;
		if (path.startsWith("/booking")) return <Booking />;
		if (path.startsWith("/privacy")) return <PrivacyPolicy />;
		if (path.startsWith("/terms")) return <TermsOfService />;
		if (path.startsWith("/about")) return <About />;
		if (path.startsWith("/faq")) return <FAQ />;
		if (path.startsWith("/web-design-lagos")) return <WebDesignLagos />;
		if (path === "/" || path === "") return <Home />;
		return <NotFound />;
	};

	return (
		<div className="flex flex-col min-h-screen">
			<Navbar />
			<main id="main-content" className="relative flex-grow overflow-hidden bg-[#f6f3ed]">
				{currentPath !== "/" && (
					<div className="pointer-events-none absolute -right-[30%] top-16 w-[80vw] max-w-[640px] opacity-40 md:-right-[10%] md:w-[46vw] md:opacity-70">
						<Sculpture />
					</div>
				)}
				<div className="relative z-10">{renderContent()}</div>
			</main>
			<Footer />
		</div>
	);
};

export default App;
