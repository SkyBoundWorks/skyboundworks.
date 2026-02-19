import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Menu, X, Video, PenTool, Zap, Check, Facebook, Instagram, Linkedin } from "lucide-react";

export default function SkyBoundWorksSite() {
  const [open, setOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#0f0a1f] text-white overflow-x-hidden">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-[#0f0a1f]/95 border-b border-purple-500/40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 relative">
              <svg viewBox="0 0 24 24" className="w-10 h-10 rotate-12 animate-bounce drop-shadow-[0_0_12px_rgba(168,85,247,0.6)]">
                <defs>
                  <linearGradient id="paperPlaneGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="50%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#6366f1" />
                  </linearGradient>
                </defs>
                <path
                  d="M2 12L22 2L13 22L11 13L2 12Z"
                  fill="url(#paperPlaneGradient)"
                />
              </svg>
            </div>
            <div className="text-2xl md:text-3xl font-black tracking-wide bg-gradient-to-r from-fuchsia-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              SkyBound Works
            </div>
          </div>

          <div className="hidden md:flex gap-8 text-sm text-white font-semibold">
            <a href="#services" className="hover:text-fuchsia-300 transition">Services</a>
            <a href="#work" className="hover:text-fuchsia-300 transition">Our Work</a>
            <a href="#pricing" className="hover:text-fuchsia-300 transition">Packages</a>
            <a href="#contact" className="hover:text-fuchsia-300 transition">Book a Strategy Call</a>
          </div>

          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setOpen(!open)}>
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-36 pb-28 px-6 text-center">
        <div className="max-w-5xl mx-auto">

          

          <h1 className="text-5xl md:text-7xl leading-tight text-white font-extrabold">
            Built to Scale
          </h1>

          <p className="mt-8 text-white text-xl leading-relaxed max-w-3xl mx-auto">
            Scale your content output with high quality <span className="text-fuchsia-400 font-semibold">Video Editing</span> and <span className="text-fuchsia-400 font-semibold">Graphic Designing</span> without hiring, managing, or paying a full creative team. We keep quality premium and turnaround fast.
          </p>

          <div className="mt-6 flex flex-col items-center gap-2">
            <div className="text-yellow-400 text-xl">★★★★★</div>
            <div className="text-fuchsia-300 font-medium">Trusted by 150+ Brands</div>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-6">
            <Button className="rounded-2xl px-10 py-6 text-lg font-semibold bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 hover:brightness-110 transition-all duration-300 shadow-lg shadow-purple-700/30">
              Book a Strategy Call
            </Button>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black mb-12 text-center text-white">Our Services</h2>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: <Video className="text-fuchsia-400" />,
                title: "Video Editing",
                points: ["YouTube Videos", "Shooting Highlights", "Cinematic Cuts", "Color Grading"],
              },
              {
                icon: <Zap className="text-fuchsia-400" />,
                title: "Reels & Shorts",
                points: ["Instagram Reels", "TikTok Edits", "Hook Style Editing", "Captions"],
              },
              {
                icon: <PenTool className="text-fuchsia-400" />,
                title: "Graphic Designing",
                points: ["YouTube Thumbnails", "Posters", "Social Media Posts", "Brand Visuals"],
              },
            ].map((s) => (
              <Card key={s.title} className="rounded-3xl bg-[#1a1230] border border-purple-500/40">
                <CardContent className="p-10">
                  <div className="mb-4">{s.icon}</div>
                  <div className="text-2xl font-bold mb-4 text-white">{s.title}</div>
                  <ul className="space-y-2 text-white">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-fuchsia-400" /> {p}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* WORK SECTION */}
      <section id="work" className="px-6 py-24 bg-[#130b25]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-16 text-white">Our Work</h2>

          {/* Reels & Shorts */}
          <h3 className="text-2xl font-semibold text-fuchsia-400 mb-8">Reels & Shorts</h3>
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {["Short 1", "Short 2", "Short 3"].map((item) => (
              <div key={item} className="rounded-3xl bg-black h-96 border border-purple-500/40 flex items-center justify-center hover:scale-105 transition">
                <span className="text-white">Vertical Reel</span>
              </div>
            ))}
          </div>

          {/* Talking Head Videos */}
          <h3 className="text-2xl font-semibold text-fuchsia-400 mb-8">Talking Head Videos</h3>
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {["Long Video 1", "Long Video 2"].map((item) => (
              <div key={item} className="rounded-3xl bg-black h-72 border border-purple-500/40 flex items-center justify-center hover:scale-105 transition">
                <span className="text-white">Horizontal YouTube Edit</span>
              </div>
            ))}
          </div>

          {/* Thumbnail Designs */}
          <h3 className="text-2xl font-semibold text-fuchsia-400 mb-8">Thumbnail Designs</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {["Thumbnail 1", "Thumbnail 2", "Thumbnail 3"].map((item) => (
              <div key={item} className="rounded-3xl bg-[#1a1230] h-56 border border-purple-500/40 flex items-center justify-center hover:scale-105 transition">
                <span className="text-white">Thumbnail Design</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT REVIEWS */}
      <section id="reviews" className="px-6 py-24 bg-[#130b25]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-white">Testimonials</h2>

          {/* Overall Rating */}
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="px-5 py-2 rounded-full bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 text-white font-semibold shadow-lg">
              ⭐ 4.9 / 5 Client Satisfaction
            </div>
          </div>

          {/* Trusted By */}
          <div className="mb-6 text-sm tracking-widest text-fuchsia-300 uppercase">Trusted by Brands</div>
          <div className="flex flex-wrap justify-center gap-8 opacity-70 mb-16 text-sm">
            <span className="border border-purple-500/40 px-4 py-2 rounded-xl">YouTubers</span>
            <span className="border border-purple-500/40 px-4 py-2 rounded-xl">Content Creators</span>
            <span className="border border-purple-500/40 px-4 py-2 rounded-xl">Brands</span>
            <span className="border border-purple-500/40 px-4 py-2 rounded-xl">Agencies</span>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                name: "Liz Laughlin",
                role: "E commerce business",
                image: "https://i.pravatar.cc/150?img=32",
                review: "Absolutely amazing editing quality. My videos look cinematic now and engagement increased a lot!",
              },
              {
                name: "David Pectol",
                role: "Hiking Club Owner",
                image: "https://i.pravatar.cc/150?img=12",
                review: "Fast delivery, professional communication and very creative edits. Highly recommended!",
              },
              {
                name: "Dominik Macur",
                role: "E commerce Agency",
                image: "https://i.pravatar.cc/150?img=68",
                review: "SkyBound Works transformed our brand visuals. The reels performed exceptionally well.",
              },
            ].map((r) => (
              <Card key={r.name} className="rounded-3xl bg-[#1a1230] border border-purple-500/40 hover:scale-105 transition duration-300">
                <CardContent className="p-10 text-left">
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={r.image}
                      alt={r.name}
                      className="w-14 h-14 rounded-full object-cover border border-purple-400"
                    />
                    <div>
                      <div className="text-lg font-semibold text-white">{r.name}</div>
                      <div className="text-sm text-fuchsia-400">{r.role}</div>
                    </div>
                  </div>
                  <p className="text-white leading-relaxed">“{r.review}”</p>
                  <div className="mt-4 text-yellow-400">★★★★★</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-white">Video Editing Packages</h2>

          <div className="grid md:grid-cols-3 gap-10">

            {/* 299 */}
            <Card className="rounded-3xl border border-purple-500/40 bg-[#1a1230]">
              <CardContent className="p-10">
                <div className="text-2xl font-bold text-white">10 Videos - $299</div>
                <ul className="mt-6 space-y-2 text-white">
                  <li>✔ 10 Edited Videos</li>
                  <li>✔ 2 Revisions Per Video</li>
                  <li>✔ Basic Color Grading</li>
                  <li>✔ Fast Delivery</li>
                </ul>
                <Button className="w-full mt-8 rounded-2xl py-5 bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500">
                  Book a Strategy Call
                </Button>
              </CardContent>
            </Card>

            {/* 399 */}
            <Card className="rounded-3xl border border-fuchsia-400 bg-[#21153d] shadow-xl shadow-fuchsia-600/20">
              <CardContent className="p-10">
                <div className="text-2xl font-bold text-white">12 Videos - $399</div>
                <ul className="mt-6 space-y-2 text-white">
                  <li>✔ 12 Edited Videos</li>
                  <li>✔ 3 Revisions Per Video</li>
                  <li>✔ Advanced Color Grading</li>
                  <li>✔ Motion Graphics</li>
                </ul>
                <Button className="w-full mt-8 rounded-2xl py-5 bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500">
                  Book a Strategy Call
                </Button>
              </CardContent>
            </Card>

            {/* 499 */}
            <Card className="rounded-3xl border border-purple-500/40 bg-[#1a1230]">
              <CardContent className="p-10">
                <div className="text-2xl font-bold text-white">15 Videos - $499</div>
                <ul className="mt-6 space-y-2 text-white">
                  <li>✔ 15 Edited Videos</li>
                  <li>✔ Unlimited Revisions</li>
                  <li>✔ Cinematic Editing</li>
                  <li>✔ Priority Delivery</li>
                </ul>
                <Button className="w-full mt-8 rounded-2xl py-5 bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500">
                  Book a Strategy Call
                </Button>
              </CardContent>
            </Card>

          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="px-6 py-24 bg-[#0f0a1f]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-6">
            Got Questions?
          </h2>
          <p className="text-center text-fuchsia-300 mb-16 max-w-2xl mx-auto">
            Clear answers to the questions serious brands ask before committing to a scalable content partner.
          </p>

          <div className="space-y-6">

            {[
              {
                q: "Q1: Who is this for?",
                a: "SkyBound Works partners with creators, coaches, personal brands, agencies, and growing businesses that want to scale their content output without building an in-house creative team."
              },
              {
                q: "Q2: What services do you offer?",
                a: "We provide high-impact video editing (long-form YouTube, talking head, podcasts), reels & shorts editing, thumbnail design, social media creatives, and strategic graphic design tailored for performance and brand growth."
              },
              {
                q: "Q3: How fast is delivery?",
                a: "Standard turnaround is 24–72 hours depending on project scope. For premium and priority packages, we offer even faster delivery while maintaining high production quality."
              },
              {
                q: "Q4: Do you offer strategy?",
                a: "Yes. We don’t just edit — we help optimize hooks, structure, thumbnails, and content positioning so your videos perform better. Strategy calls are available for brands serious about scaling."
              }
            ].map((item, index) => (
              <div key={index} className="rounded-3xl border border-purple-500/40 bg-[#1a1230] overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full text-left p-8 flex justify-between items-center"
                >
                  <span className="text-lg font-semibold text-fuchsia-400">{item.q}</span>
                  <span className="text-white text-2xl">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>

                {openFaq === index && (
                  <div className="px-8 pb-8 text-white leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-6 pb-28">
        <div className="max-w-4xl mx-auto text-center rounded-3xl border border-purple-500/40 bg-[#1a1230] p-14">
          <h2 className="text-4xl font-bold mb-6 text-white">Ready to scale your content?</h2>
          <p className="text-white mb-8 text-lg">
            Build a content engine designed to attract attention, build authority, and drive real business growth.
          </p>
          <Button className="rounded-2xl px-10 py-5 bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500">
            Book a Strategy Call
          </Button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-10 border-t border-purple-500/30 text-white text-sm text-center">
        <div className="mb-4 flex justify-center gap-6">
          <Facebook className="cursor-pointer hover:text-fuchsia-400" />
          <Instagram className="cursor-pointer hover:text-fuchsia-400" />
          <Linkedin className="cursor-pointer hover:text-fuchsia-400" />
        </div>
        © {new Date().getFullYear()} SkyBound Works — Video Editing & Graphic Designing Agency
      </footer>

    </div>
  );
}
