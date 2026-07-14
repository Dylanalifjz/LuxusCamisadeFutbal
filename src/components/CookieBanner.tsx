import React, { useState, useEffect } from 'react';
import { CookieFilterPreferences } from '../types';
import { translations } from '../utils/translations';
import { Cookie, ShieldCheck, Check, X, Settings2, Lock } from 'lucide-react';

interface CookieBannerProps {
  onPreferencesSaved?: (prefs: CookieFilterPreferences) => void;
  language: 'id' | 'en';
}

const DEFAULT_PREFERENCES: CookieFilterPreferences = {
  essential: true,
  analytics: true,
  marketing: false,
  functional: true,
  performanceCookies: true,
};

export const CookieBanner: React.FC<CookieBannerProps> = ({ onPreferencesSaved, language }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [prefs, setPrefs] = useState<CookieFilterPreferences>(DEFAULT_PREFERENCES);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const t = (key: keyof typeof translations['id']) => {
    return translations[language][key] || translations['id'][key];
  };

  useEffect(() => {
    const saved = localStorage.getItem('jersey_cookie_filter_prefs');
    if (!saved) {
      setIsOpen(true);
    } else {
      try {
        setPrefs(JSON.parse(saved));
      } catch {
        setPrefs(DEFAULT_PREFERENCES);
      }
    }
  }, []);

  const savePreferences = (updated: CookieFilterPreferences) => {
    localStorage.setItem('jersey_cookie_filter_prefs', JSON.stringify(updated));
    setPrefs(updated);
    setIsOpen(false);
    setIsModalOpen(false);
    if (onPreferencesSaved) onPreferencesSaved(updated);

    setToastMessage(t('cookieToast'));
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAcceptAll = () => {
    const allOn: CookieFilterPreferences = {
      essential: true,
      analytics: true,
      marketing: true,
      functional: true,
      performanceCookies: true,
    };
    savePreferences(allOn);
  };

  const handleRejectNonEssential = () => {
    const essentialOnly: CookieFilterPreferences = {
      essential: true,
      analytics: false,
      marketing: false,
      functional: false,
      performanceCookies: false,
    };
    savePreferences(essentialOnly);
  };

  return (
    <>
      {/* Toast Confirmation */}
      {toastMessage && (
        <div className="fixed bottom-20 right-6 z-50 bg-[#0f3e29] text-white text-xs font-bold px-4 py-3 rounded-2xl shadow-2xl border border-[#c5a880] flex items-center gap-2 animate-bounce">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          {toastMessage}
        </div>
      )}

      {/* Floating Trigger Badge for Cookie Filter */}
      {!isOpen && (
        <button
          onClick={() => setIsModalOpen(true)}
          className="fixed bottom-4 left-4 z-40 bg-gray-900/95 hover:bg-black text-gray-200 border border-gray-700 hover:border-emerald-500 text-xs font-bold px-3.5 py-2 rounded-full shadow-2xl backdrop-blur-md flex items-center gap-2 transition-all hover:scale-105 cursor-pointer"
          title={t('cookieConfigure')}
        >
          <Cookie className="w-4 h-4 text-amber-400 animate-pulse" />
          <span>{language === 'id' ? 'Filter Cookie' : 'Cookie Filters'}</span>
        </button>
      )}

      {/* Cookie Banner at Bottom */}
      {isOpen && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-gray-950/95 border-t border-[#c5a880]/30 p-4 sm:p-6 backdrop-blur-xl shadow-2xl text-gray-200 animate-slideUp">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            
            <div className="flex items-start gap-3.5 max-w-3xl">
              <div className="p-2.5 bg-amber-500/10 text-amber-400 rounded-2xl border border-amber-500/20 shrink-0 mt-0.5">
                <Cookie className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-extrabold text-white flex items-center gap-2">
                  {t('cookieTitle')}
                </h4>
                <p className="text-[11px] text-gray-300 mt-1 leading-relaxed">
                  {t('cookieDesc')}
                </p>
              </div>
            </div>

            {/* Banner Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto shrink-0 pt-2 lg:pt-0">
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-bold px-4 py-2.5 rounded-xl border border-gray-700 flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Settings2 className="w-3.5 h-3.5 text-emerald-400" />
                {t('cookieConfigure')}
              </button>
              <button
                onClick={handleRejectNonEssential}
                className="bg-gray-900 hover:bg-gray-800 text-gray-300 text-xs font-bold px-4 py-2.5 rounded-xl border border-gray-700 transition-all cursor-pointer"
              >
                {t('cookieEssentialOnly')}
              </button>
              <button
                onClick={handleAcceptAll}
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold px-5 py-2.5 rounded-xl shadow-lg transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                {t('cookieAccept')}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Filter Cookie Detailed Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-gray-700 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-scaleUp text-left">
            
            {/* Modal Header */}
            <div className="p-5 bg-gray-950 border-b border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Settings2 className="w-5 h-5 text-emerald-400" />
                <h3 className="text-base font-extrabold text-white">{t('cookieTitle')}</h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-full hover:bg-gray-800 text-gray-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: Toggles */}
            <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
              
              <p className="text-xs text-gray-300 leading-relaxed">
                {language === 'id' 
                  ? 'Pilih jenis filter cookie yang ingin Anda izinkan. Cookie esensial wajib aktif untuk menyimpan item belanjaan jersey Anda.' 
                  : 'Toggle custom cookie filters you wish to allow. Essential cookies are required to store your jersey items in the cart.'}
              </p>

              {/* Toggle Items */}
              <div className="space-y-4">
                
                {/* Essential */}
                <div className="bg-gray-950/80 p-3.5 rounded-2xl border border-gray-800 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <Lock className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-xs font-bold text-white">{language === 'id' ? 'Cookie Esensial (Wajib Aktif)' : 'Essential Cookies (Required)'}</span>
                    </div>
                    <p className="text-[11px] text-gray-400 mt-0.5">{language === 'id' ? 'Menyimpan detail keranjang jersey dan session.' : 'Saves your cart list and session keys.'}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={true}
                    disabled
                    className="w-4 h-4 accent-emerald-600 cursor-not-allowed opacity-70"
                  />
                </div>

                {/* Functional */}
                <div className="bg-gray-950/80 p-3.5 rounded-2xl border border-gray-800 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-white">{language === 'id' ? 'Cookie Fungsionalitas Ukuran & Negara' : 'Functional Jersey & Size Cookies'}</span>
                    <p className="text-[11px] text-gray-400 mt-0.5">{language === 'id' ? 'Mengingat tim negara & filter ukuran pilihan terakhir Anda.' : 'Memorizes your selected national team & size filter.'}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={prefs.functional}
                    onChange={(e) => setPrefs({ ...prefs, functional: e.target.checked })}
                    className="w-4 h-4 accent-emerald-600 cursor-pointer"
                  />
                </div>

                {/* Analytics */}
                <div className="bg-gray-950/80 p-3.5 rounded-2xl border border-gray-800 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-white">{language === 'id' ? 'Cookie Analitik & Kinerja Toko' : 'Analytical & Store Performance Cookies'}</span>
                    <p className="text-[11px] text-gray-400 mt-0.5">{language === 'id' ? 'Mengukur performa loading halaman katalog jersey.' : 'Helps trace catalog load times and stats.'}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={prefs.analytics}
                    onChange={(e) => setPrefs({ ...prefs, analytics: e.target.checked })}
                    className="w-4 h-4 accent-emerald-600 cursor-pointer"
                  />
                </div>

                {/* Marketing */}
                <div className="bg-gray-950/80 p-3.5 rounded-2xl border border-gray-800 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-white">{language === 'id' ? 'Cookie Pemasaran & Diskon Borongan' : 'Marketing & Bulk Promo Cookies'}</span>
                    <p className="text-[11px] text-gray-400 mt-0.5">{language === 'id' ? 'Menampilkan notifikasi kode voucher diskon jersey aktif.' : 'Offers active code notifications for wholesale discounts.'}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={prefs.marketing}
                    onChange={(e) => setPrefs({ ...prefs, marketing: e.target.checked })}
                    className="w-4 h-4 accent-emerald-600 cursor-pointer"
                  />
                </div>

              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-gray-950 border-t border-gray-800 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-xs font-bold text-gray-400 hover:text-white cursor-pointer"
              >
                {language === 'id' ? 'Batal' : 'Cancel'}
              </button>
              <button
                onClick={() => savePreferences(prefs)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold px-5 py-2.5 rounded-xl transition-all shadow-lg cursor-pointer"
              >
                {t('cookieSave')}
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
