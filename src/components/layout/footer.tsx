export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} AestheticMark. All rights reserved.
          </p>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
             <p className="text-sm text-muted-foreground">Majestic & Professional Aesthetics</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
