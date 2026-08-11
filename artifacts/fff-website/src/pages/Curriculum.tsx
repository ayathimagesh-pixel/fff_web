import { PageTransition, FadeIn } from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { BookOpen } from "lucide-react";

export default function Curriculum() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    toast({
      title: "Thank you!",
      description: "You've been added to our waitlist. We'll notify you when the curriculum launches.",
    });
    setEmail("");
  };

  return (
    <PageTransition className="flex flex-col flex-1 pt-20">
      <section className="min-h-[80vh] flex flex-col items-center justify-center bg-white text-center py-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <FadeIn>
            <div className="w-20 h-20 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-8">
              <BookOpen className="w-10 h-10" />
            </div>
            
            <h1 className="text-6xl md:text-7xl font-serif font-extrabold text-navy mb-6 tracking-tight">
              Coming Soon
            </h1>
            
            <div className="w-24 h-1.5 bg-primary mx-auto rounded-full mb-8" />
            
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-12">
              We're building a free, comprehensive financial literacy curriculum for the next generation of entrepreneurs. Check back soon!
            </p>

            <div className="bg-muted p-8 rounded-3xl border border-border">
              <h3 className="text-xl font-bold text-navy mb-4">Be the first to know</h3>
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <Input 
                  type="email" 
                  placeholder="Enter your email address" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white flex-1"
                  required
                />
                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  Get Notified
                </Button>
              </form>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}
