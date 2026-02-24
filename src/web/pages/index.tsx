import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Work", "About", "Skills", "Contact"];

const GALLERY_ITEMS = [
	{ id: 1, src: "/gallery/work-1.png", title: "Neon Dreams", category: "Digital Art" },
	{ id: 2, src: "/gallery/work-2.png", title: "Pulse", category: "Branding" },
	{ id: 3, src: "/gallery/work-3.png", title: "Fracture", category: "3D Design" },
	{ id: 4, src: "/gallery/work-4.png", title: "Aurora", category: "Motion" },
	{ id: 5, src: "/gallery/work-5.png", title: "Geometry", category: "UI/UX" },
	{ id: 6, src: "/gallery/work-6.png", title: "Eclipse", category: "Illustration" },
];

const SKILLS = [
	{ name: "UI/UX Design", pct: 92 },
	{ name: "Branding & Identity", pct: 88 },
	{ name: "Motion Graphics", pct: 80 },
	{ name: "3D & Illustration", pct: 75 },
	{ name: "Frontend Dev", pct: 85 },
];

const CATEGORIES = ["All", "Digital Art", "Branding", "3D Design", "Motion", "UI/UX", "Illustration"];

export default function Index() {
	const [activeSection, setActiveSection] = useState("hero");
	const [filter, setFilter] = useState("All");
	const [lightbox, setLightbox] = useState<number | null>(null);
	const [menuOpen, setMenuOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const [visibleSkills, setVisibleSkills] = useState(false);
	const skillsRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const onScroll = () => {
			setScrolled(window.scrollY > 50);
		};
		window.addEventListener("scroll", onScroll);
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	useEffect(() => {
		const observer = new IntersectionObserver(
			([entry]) => { if (entry.isIntersecting) setVisibleSkills(true); },
			{ threshold: 0.3 }
		);
		if (skillsRef.current) observer.observe(skillsRef.current);
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if (lightbox === null) return;
			if (e.key === "Escape") setLightbox(null);
			if (e.key === "ArrowRight") setLightbox((p) => p !== null ? (p % GALLERY_ITEMS.length) + 1 : null);
			if (e.key === "ArrowLeft") setLightbox((p) => p !== null ? ((p - 2 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length) + 1 : null);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [lightbox]);

	const filtered = filter === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === filter);

	const scrollTo = (id: string) => {
		document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
		setMenuOpen(false);
	};

	return (
		<div className="bg-black text-white min-h-screen font-sans overflow-x-hidden">

			{/* NAV */}
			<nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-black/90 backdrop-blur-md border-b border-white/10" : "bg-transparent"}`}>
				<div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
					<button onClick={() => scrollTo("hero")} className="text-2xl font-black tracking-tighter bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 bg-clip-text text-transparent">
						SAKSHAM
					</button>
					{/* Desktop */}
					<ul className="hidden md:flex gap-8">
						{NAV_LINKS.map((link) => (
							<li key={link}>
								<button
									onClick={() => scrollTo(link.toLowerCase())}
									className="text-sm font-semibold tracking-widest uppercase text-white/70 hover:text-white transition-colors"
								>
									{link}
								</button>
							</li>
						))}
					</ul>
					<button
						onClick={() => scrollTo("contact")}
						className="hidden md:block px-5 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-sm font-bold hover:scale-105 transition-transform"
					>
						Hire Me
					</button>
					{/* Hamburger */}
					<button className="md:hidden flex flex-col gap-1.5" onClick={() => setMenuOpen((p) => !p)}>
						<span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
						<span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? "opacity-0" : ""}`} />
						<span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
					</button>
				</div>
				{menuOpen && (
					<div className="md:hidden bg-black/95 border-t border-white/10 px-6 py-6 flex flex-col gap-4">
						{NAV_LINKS.map((link) => (
							<button key={link} onClick={() => scrollTo(link.toLowerCase())} className="text-lg font-bold uppercase tracking-widest text-white/80 text-left hover:text-purple-400 transition-colors">
								{link}
							</button>
						))}
					</div>
				)}
			</nav>

			{/* HERO */}
			<section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
				<div
					className="absolute inset-0 bg-cover bg-center opacity-40"
					style={{ backgroundImage: "url('/hero-bg.png')" }}
				/>
				<div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black" />
				<div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
					<p className="text-purple-400 text-sm font-bold tracking-[0.4em] uppercase mb-6 animate-pulse">
						Creative Designer &amp; Developer
					</p>
					<h1 className="text-7xl md:text-[10rem] font-black tracking-tighter leading-none mb-6">
						<span className="block bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(168,85,247,0.5)]">
							SAK
						</span>
						<span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 bg-clip-text text-transparent">
							SHAM
						</span>
					</h1>
					<p className="text-white/60 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
						Crafting bold digital experiences that leave a lasting impression. Design. Code. Create.
					</p>
					<div className="flex flex-col sm:flex-row gap-4 justify-center">
						<button
							onClick={() => scrollTo("work")}
							className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-bold text-lg hover:scale-105 hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all"
						>
							View My Work
						</button>
						<button
							onClick={() => scrollTo("contact")}
							className="px-8 py-4 border border-white/30 rounded-full font-bold text-lg hover:bg-white/10 hover:border-white/60 transition-all"
						>
							Get In Touch
						</button>
					</div>
				</div>
				{/* Scroll indicator */}
				<div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 animate-bounce">
					<span className="text-xs tracking-widest uppercase">Scroll</span>
					<div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
				</div>
			</section>

			{/* STATS */}
			<section className="py-16 border-y border-white/10 bg-white/5">
				<div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
					{[
						{ num: "5+", label: "Years Experience" },
						{ num: "80+", label: "Projects Done" },
						{ num: "40+", label: "Happy Clients" },
						{ num: "12", label: "Awards Won" },
					].map((stat) => (
						<div key={stat.label}>
							<p className="text-5xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">{stat.num}</p>
							<p className="text-white/50 text-sm font-semibold tracking-wider uppercase mt-1">{stat.label}</p>
						</div>
					))}
				</div>
			</section>

			{/* GALLERY / WORK */}
			<section id="work" className="py-24 px-6 max-w-7xl mx-auto">
				<div className="mb-14 text-center">
					<p className="text-purple-400 text-xs font-bold tracking-[0.4em] uppercase mb-3">Portfolio</p>
					<h2 className="text-5xl md:text-7xl font-black tracking-tighter">
						SELECTED <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">WORK</span>
					</h2>
				</div>
				{/* Filter */}
				<div className="flex flex-wrap gap-3 justify-center mb-12">
					{CATEGORIES.map((cat) => (
						<button
							key={cat}
							onClick={() => setFilter(cat)}
							className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${filter === cat
								? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]"
								: "border border-white/20 text-white/60 hover:border-purple-400 hover:text-white"
							}`}
						>
							{cat}
						</button>
					))}
				</div>
				{/* Grid */}
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
					{filtered.map((item, idx) => (
						<div
							key={item.id}
							onClick={() => setLightbox(item.id)}
							className="group relative overflow-hidden rounded-2xl cursor-pointer aspect-square bg-white/5 border border-white/10 hover:border-purple-500/50 transition-all hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(168,85,247,0.2)]"
							style={{ animationDelay: `${idx * 100}ms` }}
						>
							<img src={item.src} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
							<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
							<div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
								<p className="text-xs text-purple-400 font-bold tracking-widest uppercase">{item.category}</p>
								<p className="text-xl font-black mt-1">{item.title}</p>
							</div>
							<div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
								<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
								</svg>
							</div>
						</div>
					))}
				</div>
			</section>

			{/* LIGHTBOX */}
			{lightbox !== null && (() => {
				const item = GALLERY_ITEMS.find((i) => i.id === lightbox)!;
				return (
					<div
						className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
						onClick={() => setLightbox(null)}
					>
						<button className="absolute top-6 right-6 text-white/60 hover:text-white text-xl font-bold w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">✕</button>
						<button
							className="absolute left-6 top-1/2 -translate-y-1/2 text-white/60 hover:text-white w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-xl"
							onClick={(e) => { e.stopPropagation(); setLightbox(((lightbox - 2 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length) + 1); }}
						>‹</button>
						<div className="max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
							<img src={item.src} alt={item.title} className="w-full rounded-2xl shadow-2xl" />
							<div className="mt-4 flex items-center justify-between">
								<div>
									<p className="text-xs text-purple-400 font-bold tracking-widest uppercase">{item.category}</p>
									<p className="text-2xl font-black mt-1">{item.title}</p>
								</div>
								<p className="text-white/30 text-sm">{lightbox} / {GALLERY_ITEMS.length}</p>
							</div>
						</div>
						<button
							className="absolute right-6 top-1/2 -translate-y-1/2 text-white/60 hover:text-white w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-xl"
							onClick={(e) => { e.stopPropagation(); setLightbox((lightbox % GALLERY_ITEMS.length) + 1); }}
						>›</button>
					</div>
				);
			})()}

			{/* ABOUT */}
			<section id="about" className="py-24 px-6 max-w-7xl mx-auto">
				<div className="grid md:grid-cols-2 gap-16 items-center">
					<div className="relative">
						<div className="absolute -inset-4 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-3xl blur-xl" />
						<div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10">
							<img src="/gallery/work-1.png" alt="Saksham" className="w-full h-full object-cover" />
							<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
							<div className="absolute bottom-6 left-6">
								<div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3">
									<p className="text-xs text-purple-400 font-bold tracking-widest">AVAILABLE FOR WORK</p>
									<p className="text-sm font-semibold mt-0.5">Open to new projects →</p>
								</div>
							</div>
						</div>
					</div>
					<div>
						<p className="text-purple-400 text-xs font-bold tracking-[0.4em] uppercase mb-4">About Me</p>
						<h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-6">
							BOLD IDEAS,<br />
							<span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
								REAL IMPACT
							</span>
						</h2>
						<p className="text-white/60 text-lg leading-relaxed mb-6">
							I'm Saksham — a creative designer and developer obsessed with building visually striking digital experiences. I blend design thinking with technical execution to deliver work that stands out.
						</p>
						<p className="text-white/60 leading-relaxed mb-8">
							From crafting brand identities to developing polished interfaces, I bring a bold perspective to every project. I believe great design should be felt, not just seen.
						</p>
						<div className="flex flex-wrap gap-3">
							{["Design", "React", "Motion", "Branding", "Figma", "Creative Direction"].map((tag) => (
								<span key={tag} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-semibold text-white/70 hover:border-purple-500/50 hover:text-white transition-all">
									{tag}
								</span>
							))}
						</div>
					</div>
				</div>
			</section>

			{/* SKILLS */}
			<section id="skills" className="py-24 px-6 bg-white/5" ref={skillsRef}>
				<div className="max-w-3xl mx-auto">
					<div className="mb-14 text-center">
						<p className="text-purple-400 text-xs font-bold tracking-[0.4em] uppercase mb-3">Expertise</p>
						<h2 className="text-5xl md:text-7xl font-black tracking-tighter">
							MY <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">SKILLS</span>
						</h2>
					</div>
					<div className="space-y-8">
						{SKILLS.map((skill, i) => (
							<div key={skill.name}>
								<div className="flex justify-between mb-2">
									<span className="font-bold text-white">{skill.name}</span>
									<span className="text-purple-400 font-black">{skill.pct}%</span>
								</div>
								<div className="h-2 bg-white/10 rounded-full overflow-hidden">
									<div
										className="h-full bg-gradient-to-r from-purple-600 to-pink-500 rounded-full transition-all duration-1000 ease-out"
										style={{
											width: visibleSkills ? `${skill.pct}%` : "0%",
											transitionDelay: `${i * 150}ms`,
											boxShadow: "0 0 12px rgba(168,85,247,0.6)"
										}}
									/>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* CONTACT */}
			<section id="contact" className="py-24 px-6 max-w-3xl mx-auto text-center">
				<p className="text-purple-400 text-xs font-bold tracking-[0.4em] uppercase mb-4">Contact</p>
				<h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">
					LET'S <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 bg-clip-text text-transparent">TALK</span>
				</h2>
				<p className="text-white/50 text-lg mb-12 max-w-md mx-auto">
					Have a project in mind? Let's create something extraordinary together.
				</p>
				<form className="space-y-4 text-left" onSubmit={(e) => e.preventDefault()}>
					<div className="grid md:grid-cols-2 gap-4">
						<input
							type="text"
							placeholder="Your Name"
							className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/30 focus:outline-none focus:border-purple-500 transition-colors"
						/>
						<input
							type="email"
							placeholder="Your Email"
							className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/30 focus:outline-none focus:border-purple-500 transition-colors"
						/>
					</div>
					<input
						type="text"
						placeholder="Subject"
						className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/30 focus:outline-none focus:border-purple-500 transition-colors"
					/>
					<textarea
						rows={5}
						placeholder="Tell me about your project..."
						className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/30 focus:outline-none focus:border-purple-500 transition-colors resize-none"
					/>
					<button
						type="submit"
						className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-black text-lg hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all"
					>
						Send Message →
					</button>
				</form>
				<div className="mt-12 flex justify-center gap-6">
					{[
						{ label: "Twitter", href: "#" },
						{ label: "LinkedIn", href: "#" },
						{ label: "Dribbble", href: "#" },
						{ label: "GitHub", href: "#" },
					].map((s) => (
						<a key={s.label} href={s.href} className="text-white/40 hover:text-purple-400 text-sm font-bold transition-colors">
							{s.label}
						</a>
					))}
				</div>
			</section>

			{/* FOOTER */}
			<footer className="border-t border-white/10 py-8 px-6 text-center">
				<p className="text-white/30 text-sm">
					© 2026 <span className="text-purple-400 font-bold">Saksham</span>. Designed &amp; built with passion.
				</p>
			</footer>

		</div>
	);
}
