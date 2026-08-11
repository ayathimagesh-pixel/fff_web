import { PageTransition, FadeIn } from "@/components/PageTransition";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "wouter";
import { Heart, Globe, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

export default function About() {
  return (
    <PageTransition className="flex flex-col flex-1 pt-20">
      {/* Callout Section */}
      <section className="bg-navy text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        <div className="container mx-auto px-6 relative z-10">
          <FadeIn>
            <div className="max-w-4xl mx-auto text-center">
              <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Did You Know...</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight">
                Women own over <span className="text-primary">40%</span> of all US businesses, employing <span className="text-primary">12.8 million</span> workers.
              </h2>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-white text-foreground">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <FadeIn>
              <h1 className="text-5xl font-serif font-bold mb-8 text-navy text-center">Our Mission</h1>
              <div className="prose prose-lg md:prose-xl text-muted-foreground mx-auto">
                <p className="leading-relaxed">
                  Our mission is to amplify the voices and stories of women entrepreneurs — making them more visible to society through our podcast, <strong className="text-navy">Behind Her Biz</strong>. 
                </p>
                <p className="leading-relaxed mt-6">
                  We're also building a free financial literacy curriculum for youth, designed to give the next generation the essential tools, knowledge, and confidence they need to thrive in tomorrow's economy.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Core Values / Approach */}
      <section className="py-24 bg-muted border-t border-border">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <FadeIn>
              <h2 className="text-4xl font-serif font-bold text-navy mb-4">Why We Do It</h2>
              <div className="w-24 h-1.5 bg-primary mx-auto rounded-full" />
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <FadeIn delay={0.1}>
              <div className="bg-white p-8 rounded-2xl shadow-sm h-full border border-border/50">
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                  <Globe className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-3 text-navy">Visibility Matters</h3>
                <p className="text-muted-foreground">
                  You can't be what you can't see. By highlighting successful women founders, we provide real role models for aspiring young leaders.
                </p>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="bg-white p-8 rounded-2xl shadow-sm h-full border border-border/50">
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                  <BookOpen className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-3 text-navy">Financial Freedom</h3>
                <p className="text-muted-foreground">
                  Financial literacy is the foundation of independence. We believe every young person deserves access to practical financial education.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="bg-white p-8 rounded-2xl shadow-sm h-full border border-border/50">
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                  <Heart className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-3 text-navy">Community First</h3>
                <p className="text-muted-foreground">
                  This is a movement. We grow stronger together by sharing knowledge, resources, and support across generations.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Meet Team Teaser */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="container mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Run by passionate young women.</h2>
            <Link 
              href="/meet-the-team"
              className={cn(buttonVariants({ variant: "white", size: "lg" }), "px-8")}
            >
              Meet The Team
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}
