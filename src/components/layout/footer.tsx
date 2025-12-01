export function Footer() {
  return (
    <footer className="bg-background border-t border-border/40 py-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} UNKOM.DEV. All rights reserved.
          </p>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
            LinkedIn
          </a>
          <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
            Telegram
          </a>
          <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
