import { Link } from "wouter"

export function Footer() {
  return (
    <footer className="bg-navy text-white pt-16 pb-8 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/fff-logo.png" alt="Financial Futures Foundation Logo" className="h-20 w-20 object-contain drop-shadow-md shrink-0" />
              <span className="font-serif font-bold text-xl">Financial Futures Foundation</span>
            </div>
            <p className="text-white/70 max-w-xs text-sm leading-relaxed">
              Empowering the next generation of women entrepreneurs through visibility and financial literacy.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-primary">Explore</h4>
            <div className="flex flex-col gap-3 text-sm">
              <Link href="/about" className="text-white/70 hover:text-white transition-colors">About Us</Link>
              <Link href="/podcast" className="text-white/70 hover:text-white transition-colors">Behind Her Biz</Link>
              <Link href="/curriculum" className="text-white/70 hover:text-white transition-colors">Curriculum</Link>
              <Link href="/meet-the-team" className="text-white/70 hover:text-white transition-colors">Meet The Team</Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-primary">Action</h4>
            <div className="flex flex-col gap-3 text-sm">
              <Link href="/get-involved" className="text-white/70 hover:text-white transition-colors">Get Involved</Link>
              <a href="#" className="text-white/70 hover:text-white transition-colors">Donate</a>
              <a href="mailto:financialfuturesfoundation217@gmail.com" className="text-white/70 hover:text-white transition-colors">Contact Us</a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Financial Futures Foundation. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
