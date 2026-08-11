import { Link } from "wouter";
import { buttonVariants } from "@/components/ui/button";
import { PageTransition, FadeIn } from "@/components/PageTransition";
import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <PageTransition className="flex flex-col flex-1 items-center justify-center pt-20 pb-20 bg-muted">
      <div className="container mx-auto px-6 text-center">
        <FadeIn>
          <div className="w-24 h-24 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-8">
            <AlertCircle className="w-12 h-12" />
          </div>
          <h1 className="text-6xl font-serif font-bold text-navy mb-4">404</h1>
          <h2 className="text-2xl font-bold text-navy mb-6">Page Not Found</h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-8">
            The page you are looking for doesn't exist or has been moved. 
          </p>
          <Link href="/" className={cn(buttonVariants({ size: "lg" }), "px-8")}>
            Return Home
          </Link>
        </FadeIn>
      </div>
    </PageTransition>
  );
}
