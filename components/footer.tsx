"use client";

export function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-slate-800">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-slate-400">
          <p className="text-slate-400 text-center mt-8">
            © {new Date().getFullYear()} Ishaq — Built with React & Tailwind CSS
          </p>
        </p>
      </div>
    </footer>
  );
}
