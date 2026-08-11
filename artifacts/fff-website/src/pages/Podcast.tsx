import { PageTransition, FadeIn } from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { Play, Mic } from "lucide-react";
import { SiSpotify, SiYoutube, SiTiktok, SiInstagram } from "react-icons/si";

const episodes = [
  {
    id: "U81Inlj2ru0",
    num: 1,
    title: "Interviewing Karen Martell",
    subtitle: "Founder and CEO of KGM Consulting",
    url: "https://www.youtube.com/watch?v=U81Inlj2ru0",
  },
  {
    id: "FNrZGY-VnIE",
    num: 2,
    title: "Malanga Farms",
    subtitle: "Reneé Malanga & Her Input on What It's Like Running Malanga Farms!",
    url: "https://www.youtube.com/watch?v=FNrZGY-VnIE",
  },
];

export default function Podcast() {
  return (
    <PageTransition className="flex flex-col flex-1 pt-20">
      {/* Hero */}
      <section className="py-24 bg-navy text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8 text-primary font-bold text-sm tracking-widest uppercase">
                <Mic className="w-4 h-4" /> Original Series
              </div>
              <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Behind Her Biz</h1>
              <p className="text-xl text-white/80 leading-relaxed mb-10">
                Behind Her Biz is our podcast series featuring conversations with real women entrepreneurs — their stories, struggles, and success.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild className="bg-[#1DB954] hover:bg-[#1DB954]/90 text-white gap-2">
                  <a href="https://open.spotify.com/show/5Y4dXU5JFIOgXydFkZBJu5" target="_blank" rel="noopener noreferrer">
                    <SiSpotify className="w-5 h-5" /> Listen on Spotify
                  </a>
                </Button>
                <Button asChild className="bg-[#FF0000] hover:bg-[#FF0000]/90 text-white gap-2">
                  <a href="https://www.youtube.com/@BehindHerBizPodcast" target="_blank" rel="noopener noreferrer">
                    <SiYoutube className="w-5 h-5" /> Watch on YouTube
                  </a>
                </Button>
                <Button asChild className="bg-black hover:bg-black/90 text-white gap-2">
                  <a href="https://www.tiktok.com/@financialfutures" target="_blank" rel="noopener noreferrer">
                    <SiTiktok className="w-5 h-5" /> Short clips on TikTok
                  </a>
                </Button>
                <Button asChild className="bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F56040] hover:opacity-90 text-white gap-2 border-0">
                  <a href="https://www.instagram.com/financialfuturesfoundation_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer">
                    <SiInstagram className="w-5 h-5" /> Follow on Instagram
                  </a>
                </Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Episodes */}
      <section className="py-24 bg-muted flex-1">
        <div className="container mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl font-serif font-bold text-navy mb-12 text-center">Latest Episodes</h2>
          </FadeIn>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {episodes.map((ep) => (
              <FadeIn key={ep.id} delay={ep.num * 0.1}>
                <a
                  href={ep.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white rounded-2xl overflow-hidden shadow-sm border border-border group hover:shadow-md transition-all block"
                >
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={`https://img.youtube.com/vi/${ep.id}/maxresdefault.jpg`}
                      alt={ep.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 ml-1" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-bold text-primary uppercase tracking-widest mb-2 block">Episode {ep.num}</span>
                    <h3 className="text-xl font-bold text-navy mb-1">{ep.title}</h3>
                    <p className="text-muted-foreground text-sm">{ep.subtitle}</p>
                  </div>
                </a>
              </FadeIn>
            ))}

            {/* More coming soon card */}
            <FadeIn delay={0.3}>
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-border">
                <div className="aspect-video bg-navy/5 relative flex items-center justify-center">
                  <Mic className="w-12 h-12 text-primary/30" />
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold text-primary uppercase tracking-widest mb-2 block">Coming Soon</span>
                  <h3 className="text-xl font-bold text-navy mb-1">More Episodes on the Way</h3>
                  <p className="text-muted-foreground text-sm">We're recording more conversations with incredible founders. Stay tuned!</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
