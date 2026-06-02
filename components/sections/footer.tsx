"use client";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] mt-20">
      <div className="max-w-7xl mx-auto px-4 py-8 md:px-6 lg:px-8">
        <p className="text-center text-sm text-white/30">
          © {new Date().getFullYear()} Desenvolvido com foco em performance e design.
        </p>
      </div>
    </footer>
  );
}
