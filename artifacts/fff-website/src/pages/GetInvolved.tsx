import { PageTransition, FadeIn } from "@/components/PageTransition";
import { Button, buttonVariants } from "@/components/ui/button";
import { ExternalLink, GraduationCap, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function GetInvolved() {
  return (
    <PageTransition className="flex flex-col flex-1 pt-20">
      {/* Hero */}
      <section className="py-24 bg-white border-b border-border text-center">
        <div className="container mx-auto px-6">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-navy mb-6">Join The Movement</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Financial Futures Foundation is built on community. Whether you have hours to give, a story to share, or skills to lend, we need you.
            </p>
            {/* Placeholder link for the form */}
            <a 
              href="https://docs.google.com/forms/d/e/1FAIpQLSe-jH-iioW22gtSdl6SqpRKgnvq7SW19d8b_p2bdoW-CYQtDA/viewform" 
              target="_blank" 
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "lg" }), "bg-primary text-white hover:bg-primary/90 text-lg px-8 h-14")}
            >
              Sign Up to Volunteer <ExternalLink className="ml-2 w-5 h-5" />
            </a>
 
          </FadeIn>
        </div>
      </section>

      {/* Volunteer Opportunities */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <FadeIn>
              <h2 className="text-3xl font-serif font-bold text-navy mb-12 text-center">How You Can Help</h2>
            </FadeIn>

            <div className="grid md:grid-cols-2 gap-8">
              <FadeIn delay={0.1}>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-border h-full">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-navy mb-3">Curriculum Development</h3>
                  <p className="text-muted-foreground mb-6">
                    Help us research, write, and review our financial literacy curriculum. If you have a background in finance, education, or just a passion for learning, your input is invaluable.
                  </p>
                  <div className="inline-flex items-center text-sm font-bold text-primary bg-primary/10 px-4 py-2 rounded-full">
                    Earn Community Service Hours
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-border h-full">
                  <div className="w-12 h-12 bg-navy/10 text-navy rounded-full flex items-center justify-center mb-6">
                    <Share2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-navy mb-3">Promotion & Outreach</h3>
                  <p className="text-muted-foreground mb-6">
                    Help spread the word! We need ambassadors to share our podcast, connect us with schools, and grow our social media presence.
                  </p>
                  <div className="inline-flex items-center text-sm font-bold text-primary bg-primary/10 px-4 py-2 rounded-full">
                    Earn Volunteer Hours
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Callout */}
      <section className="py-24 bg-navy text-white text-center">
        <div className="container mx-auto px-6">
          <FadeIn>
            <h2 className="text-4xl font-serif font-bold mb-6">Have another idea?</h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
              We are always open to partnerships, guest speakers for the podcast, and creative ways to collaborate.
            </p>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-navy">
              <a href="mailto:financialfuturesfoundation217@gmail.com">Contact Us</a>
            </Button>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}
