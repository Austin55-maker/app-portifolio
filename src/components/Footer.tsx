export function Footer({ onOpenLegal }: { onOpenLegal: (type: 'privacy' | 'terms') => void }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-xl">
              P
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-white">
              Premium Digits
            </span>
          </div>

          <div className="flex gap-8">
            <button onClick={() => onOpenLegal('privacy')} className="text-sm text-slate-400 hover:text-white transition-colors">
              Privacy Policy
            </button>
            <button onClick={() => onOpenLegal('terms')} className="text-sm text-slate-400 hover:text-white transition-colors">
              Terms of Service
            </button>
            <a href="mailto:borngreatproperties@gmail.com" className="text-sm text-slate-400 hover:text-white transition-colors">
              Contact
            </a>
          </div>
        </div>

        <div className="text-center md:text-left text-xs text-slate-500 border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 uppercase tracking-widest">
          <p>&copy; {currentYear} Premium Digits. All rights reserved.</p>
          <p>Designed for Android.</p>
        </div>
      </div>
    </footer>
  );
}
