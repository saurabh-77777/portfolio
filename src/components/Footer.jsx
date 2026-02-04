export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gray-900 py-10 text-center text-gray-300">
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-600/10 blur-3xl animate-pulse" />
      </div>

      <div className="relative z-10">
        <p className="text-sm tracking-wide">
          © 2025 <span className="font-semibold text-white">Saurabh Kumar</span>. All rights
          reserved.
        </p>
        <p className="mt-3 text-sm text-gray-400">Crafted with curiosity, consistency, and code.</p>
        <p className="mt-4 animate-pulse text-sm font-medium text-indigo-400">
          Still learning. Still building. Still moving forward.
        </p>
      </div>
    </footer>
  );
}
