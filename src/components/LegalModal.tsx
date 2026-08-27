import { X } from "lucide-react";
import { useEffect } from "react";

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    if (type) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [type]);

  if (!type) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm animate-in fade-in"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-3xl max-h-[85vh] bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900">
          <h2 className="text-xl font-display font-bold text-white">
            {type === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
          </h2>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto text-slate-300 text-sm leading-relaxed space-y-6">
          {type === 'privacy' ? (
            <>
              <p>Last updated: {new Date().toLocaleDateString()}</p>
              <section>
                <h3 className="text-white font-semibold text-base mb-2">1. Information Collection</h3>
                <p>We believe in data minimization. Our applications are designed to operate locally on your device whenever possible. We do not require account creation for most basic features, and we do not collect personally identifiable information unless explicitly provided by you (e.g., via a contact form).</p>
              </section>
              <section>
                <h3 className="text-white font-semibold text-base mb-2">2. Usage Data and Diagnostics</h3>
                <p>To improve our applications, we may collect anonymous, aggregated crash reports and usage statistics. This data is entirely decoupled from your identity and is used solely to identify bugs and improve performance.</p>
              </section>
              <section>
                <h3 className="text-white font-semibold text-base mb-2">3. Third-Party Services</h3>
                <p>Some of our apps may utilize third-party services (such as Google Play Services for billing). These services have their own privacy policies. We do not sell, rent, or trade your personal information to third parties.</p>
              </section>
              <section>
                <h3 className="text-white font-semibold text-base mb-2">4. Data Security</h3>
                <p>We implement industry-standard security measures to protect any data stored by our applications. Local data (such as passwords in our Vault app) is encrypted using modern cryptographic standards.</p>
              </section>
            </>
          ) : (
            <>
              <p>Last updated: {new Date().toLocaleDateString()}</p>
              <section>
                <h3 className="text-white font-semibold text-base mb-2">1. Acceptance of Terms</h3>
                <p>By downloading or using any application developed by Premium Digits, you agree to these terms. If you do not agree, please do not use our applications.</p>
              </section>
              <section>
                <h3 className="text-white font-semibold text-base mb-2">2. License to Use</h3>
                <p>We grant you a personal, non-exclusive, non-transferable, limited license to install and use our applications on devices that you own or control, strictly in accordance with these terms.</p>
              </section>
              <section>
                <h3 className="text-white font-semibold text-base mb-2">3. Prohibited Conduct</h3>
                <p>You agree not to reverse engineer, decompile, disassemble, or attempt to derive the source code of our applications. You must not use our apps for any illegal or unauthorized purpose.</p>
              </section>
              <section>
                <h3 className="text-white font-semibold text-base mb-2">4. Disclaimers</h3>
                <p>Our applications are provided "as is" and "as available". We disclaim all warranties, whether express or implied, including the implied warranties of merchantability, fitness for a particular purpose, and non-infringement.</p>
              </section>
              <section>
                <h3 className="text-white font-semibold text-base mb-2">5. Contact Information</h3>
                <p>If you have any questions about these Terms, please contact us at borngreatproperties@gmail.com.</p>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
