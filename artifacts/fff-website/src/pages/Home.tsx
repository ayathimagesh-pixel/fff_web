import { PageTransition, FadeIn } from "@/components/PageTransition";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Sparkles, TrendingUp, Users } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <PageTransition className="flex flex-col flex-1">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-magenta text-white pt-20 pb-24 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-navy/20 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
              <Sparkles className="w-4 h-4 text-white" />
              <span className="text-sm font-bold tracking-wider uppercase">A Movement For Change</span>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.1}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-extrabold tracking-tight max-w-5xl mx-auto leading-[1.1] mb-8 text-navy drop-shadow-sm">
              Financial Futures Foundation
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <p className="text-xl md:text-2xl font-medium max-w-3xl mx-auto leading-relaxed text-white/90 mb-12">
              Together, let's increase the visibility of women entrepreneurs and help the next generation become financially literate.
            </p>
          </FadeIn>
          
          <FadeIn delay={0.3} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link 
              href="/get-involved" 
              className={cn(buttonVariants({ size: "lg", variant: "navy" }), "w-full sm:w-auto group")}
            >
              Join The Movement
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/about"
              className={cn(buttonVariants({ size: "lg", variant: "outline" }), "w-full sm:w-auto border-white text-white hover:bg-white hover:text-magenta")}
            >
              Our Mission
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-24 bg-cream text-navy">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">What We Do</h2>
              <div className="w-24 h-1.5 bg-primary mx-auto rounded-full" />
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <FadeIn delay={0.1}>
              <Link href="/podcast" className="block group">
                <div className="bg-muted p-10 rounded-2xl h-full border border-border transition-all duration-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-1">
                  <div className="w-16 h-16 bg-primary text-white rounded-xl flex items-center justify-center mb-6">
                    <Users className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold mb-4 group-hover:text-primary transition-colors">Amplify Voices</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Through our podcast "Behind Her Biz," we share the authentic stories, struggles, and triumphs of real women entrepreneurs.
                  </p>
                  <span className="text-primary font-bold inline-flex items-center">
                    Listen Now <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </FadeIn>

            <FadeIn delay={0.2}>
              <Link href="/curriculum" className="block group">
                <div className="bg-muted p-10 rounded-2xl h-full border border-border transition-all duration-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-1">
                  <div className="w-16 h-16 bg-navy text-white rounded-xl flex items-center justify-center mb-6">
                    <TrendingUp className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold mb-4 group-hover:text-navy transition-colors">Build Literacy</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Developing a free, comprehensive financial literacy curriculum to equip the next generation with the tools to thrive.
                  </p>
                  <span className="text-navy font-bold inline-flex items-center">
                    View Curriculum <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-navy text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 -skew-x-12 transform translate-x-20" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 max-w-2xl mx-auto">
              Ready to make an impact?
            </h2>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Whether you want to help develop our curriculum, share your entrepreneurial story, or support our cause, there's a place for you here.
            </p>
            <Link 
              href="/get-involved"
              className={cn(buttonVariants({ size: "lg" }), "bg-primary text-white hover:bg-primary/90 text-lg px-8")}
            >
              Get Involved Today
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}
