interface FooterProps {
  brandName: string;
  footerNotice: string;
}

export function Footer({ brandName, footerNotice }: FooterProps) {
  return (
    <footer className="mt-12 sm:mt-16 border-t border-sand-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm text-ink-muted">
        <span className="font-serif font-semibold text-ink-secondary">
          {brandName}
        </span>
        <p>{footerNotice}</p>
      </div>
    </footer>
  );
}
