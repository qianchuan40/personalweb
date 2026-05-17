export default function Footer() {
  return (
    <footer className="border-t border-border/40 mt-auto">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-6 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-muted">
        <span>&copy; {new Date().getFullYear()} QianChuan</span>
        <span>保持好奇，保持热爱。</span>
      </div>
    </footer>
  );
}
