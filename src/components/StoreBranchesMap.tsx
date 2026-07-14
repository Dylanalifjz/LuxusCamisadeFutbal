import React, { useState } from 'react';
import { translations } from '../utils/translations';
import { MapPin, Phone, Clock, Navigation, Check, Compass, Car, Map, Sparkles } from 'lucide-react';

interface StoreBranchesMapProps {
  language: 'id' | 'en';
}

interface OutletsData {
  id: string;
  name: string;
  district: string;
  address: string;
  phone: string;
  hours: string;
  latitude: number;
  longitude: number;
  directionNotes: string;
}

export const StoreBranchesMap: React.FC<StoreBranchesMapProps> = ({ language }) => {
  const t = (key: keyof typeof translations['id']) => {
    return translations[language][key] || translations['id'][key];
  };

  const outlets: OutletsData[] = [
    {
      id: 'jakarta',
      name: t('jakartaBranch'),
      district: 'Pondok Indah',
      address: t('jakartaAddress'),
      phone: '+62 (021) 759-2024 (Ext. 401)',
      hours: t('hoursVal'),
      latitude: -6.2697,
      longitude: 106.7822,
      directionNotes: language === 'id' 
        ? 'Terletak di sayap kiri lantai satu PIM 2, berdekatan dengan eskalator utama dan butik olahraga internasional.' 
        : 'Located in the west wing of PIM 2, 1st floor, next to the main escalator and international sports stores.'
    },
    {
      id: 'depok',
      name: t('depokBranch'),
      district: 'Beji',
      address: t('depokAddress'),
      phone: '+62 (021) 293-8080',
      hours: t('hoursVal'),
      latitude: -6.3682,
      longitude: 106.8322,
      directionNotes: language === 'id' 
        ? 'Dekat halte Universitas Indonesia (UI), berhadapan langsung dengan pusat kuliner ikonik Margonda.' 
        : 'Near Universitas Indonesia (UI) bus stop, directly facing the iconic Margonda culinary center.'
    },
    {
      id: 'bogor',
      name: t('bogorBranch'),
      district: 'Cileungsi',
      address: t('bogorAddress'),
      phone: '+62 (021) 824-9123',
      hours: t('hoursVal'),
      latitude: -6.3982,
      longitude: 106.9622,
      directionNotes: language === 'id' 
        ? 'Ruko eksklusif di samping mall Cileungsi, memiliki area parkir luas untuk komunitas penggemar sepak bola.' 
        : 'Exclusive shophouse row next to Cileungsi Mall, with spacious parking suitable for football fan community meetups.'
    }
  ];

  const [activeOutlet, setActiveOutlet] = useState<OutletsData>(outlets[0]);
  const [userLocationInput, setUserLocationInput] = useState<string>('');
  const [routeSimulationResult, setRouteSimulationResult] = useState<string | null>(null);
  const [isSimulatingRoute, setIsSimulatingRoute] = useState<boolean>(false);

  const handleSimulateRoute = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userLocationInput.trim()) return;

    setIsSimulatingRoute(true);
    setRouteSimulationResult(null);

    // Short simulated delay for realistic feel
    setTimeout(() => {
      setIsSimulatingRoute(false);
      const distance = (Math.random() * 15 + 3).toFixed(1);
      const time = Math.round(parseFloat(distance) * 2.5);
      
      const routeDesc = language === 'id'
        ? `📍 Rute Tercepat Ditemukan: Dari "${userLocationInput.trim()}" menuju "${activeOutlet.name}" di ${activeOutlet.district} diperkirakan sejauh ${distance} km via jalan tol terdekat. Estimasi waktu tempuh: ${time} menit (Lalu lintas normal).`
        : `📍 Fastest Route Found: From "${userLocationInput.trim()}" to "${activeOutlet.name}" in ${activeOutlet.district} is approximately ${distance} km via the nearest toll road. Estimated travel time: ${time} minutes (Normal traffic flow).`;
      
      setRouteSimulationResult(routeDesc);
    }, 800);
  };

  return (
    <section id="outlet-map-section" className="bg-[#fcfbf9] border-t border-b border-gray-200 py-16 px-4 sm:px-6 lg:px-8 font-sans scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Compass className="w-5 h-5 text-[#c5a880] animate-spin-slow" />
            <span className="text-xs font-black tracking-widest text-[#8c7450] uppercase">{language === 'id' ? 'OUTLET RESMI KAMI' : 'OUR OFFICIAL OUTLETS'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#0f3e29] uppercase tracking-tight">
            {t('storeTitle')}
          </h2>
          <p className="text-xs text-gray-500 mt-2 font-semibold leading-relaxed">
            {t('storeDesc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Outlet Interactive Picker & Contact Cards (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
            
            {/* Quick Outlet Selector Buttons */}
            <div className="space-y-3">
              <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest block">
                {language === 'id' ? 'PILIH CABANG TOKO' : 'SELECT STORE BRANCH'}
              </span>
              
              <div className="flex flex-col gap-2">
                {outlets.map((outlet) => {
                  const isActive = activeOutlet.id === outlet.id;
                  return (
                    <button
                      key={outlet.id}
                      onClick={() => {
                        setActiveOutlet(outlet);
                        setRouteSimulationResult(null);
                        setUserLocationInput('');
                      }}
                      className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all text-left cursor-pointer ${
                        isActive
                          ? 'bg-white border-[#0f3e29] text-[#0f3e29] shadow-md ring-1 ring-[#0f3e29]'
                          : 'bg-white/40 border-gray-200 text-gray-700 hover:bg-white hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-xl ${isActive ? 'bg-[#0f3e29] text-white' : 'bg-gray-100 text-gray-400'}`}>
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-black uppercase tracking-wide text-black">
                            {outlet.name}
                          </h4>
                          <span className="text-[10px] text-gray-400 font-black uppercase block">
                            Kab. {outlet.district}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {isActive && <Check className="w-4 h-4 text-emerald-600 font-black" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Branch Specifications Card */}
            <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
                <span className="text-xl">🏪</span>
                <div>
                  <h3 className="text-xs font-black text-black uppercase tracking-wider">
                    {activeOutlet.name}
                  </h3>
                  <span className="text-[10px] font-mono font-bold text-gray-400">
                    GPS: {activeOutlet.latitude.toFixed(4)}, {activeOutlet.longitude.toFixed(4)}
                  </span>
                </div>
              </div>

              {/* Exact Details */}
              <div className="space-y-3 text-xs">
                
                {/* Full Address */}
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-extrabold text-[10px] uppercase text-gray-400 tracking-wider block">{language === 'id' ? 'Alamat Lengkap' : 'Full Address'}</span>
                    <p className="text-gray-700 font-medium leading-relaxed mt-0.5">{activeOutlet.address}</p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#c5a880] shrink-0" />
                  <div>
                    <span className="font-extrabold text-[10px] uppercase text-gray-400 tracking-wider block">{t('storePhone')}</span>
                    <p className="text-black font-black font-mono mt-0.5">{activeOutlet.phone}</p>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#c5a880] shrink-0" />
                  <div>
                    <span className="font-extrabold text-[10px] uppercase text-gray-400 tracking-wider block">{t('storeHours')}</span>
                    <p className="text-gray-700 font-semibold mt-0.5">{activeOutlet.hours}</p>
                  </div>
                </div>

                {/* Directions note */}
                <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-100/50 text-[11px] text-[#0f3e29]">
                  <span className="font-extrabold block">📌 {language === 'id' ? 'Lokasi Spesifik:' : 'Specific Spot:'}</span>
                  <p className="mt-0.5 font-semibold leading-relaxed text-[#145337]">{activeOutlet.directionNotes}</p>
                </div>

              </div>

            </div>

          </div>

          {/* Right Column: Google Maps Vector Simulation + Directions (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            
            {/* Simulated Vector Google Map Screen with precise Beji, Pondok Indah, and Cileungsi layouts */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl bg-neutral-900 border border-neutral-800 overflow-hidden shadow-md">
              
              {/* Grid map canvas */}
              <div className="absolute inset-0 opacity-[0.07] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
              
              {/* Map Layout Vector Elements */}
              <svg className="absolute inset-0 w-full h-full text-neutral-800" xmlns="http://www.w3.org/2000/svg">
                {/* Simulated Roads/Highways connecting Jakarta, Depok, and Bogor */}
                <path d="M-10,120 L500,240 L1000,180" stroke="#333" strokeWidth="6" fill="none" opacity="0.6" />
                <path d="M120,-20 L240,400 L300,600" stroke="#333" strokeWidth="8" fill="none" opacity="0.6" />
                <path d="M400,-10 C450,150 500,320 480,600" stroke="#444" strokeWidth="12" fill="none" opacity="0.5" />
                
                {/* Secondary pathways */}
                <path d="M100,50 L900,450" stroke="#222" strokeWidth="3" fill="none" opacity="0.4" />
                <path d="M0,350 L800,100" stroke="#222" strokeWidth="3" fill="none" opacity="0.4" />

                {/* Toll Road Highlights in green/blue */}
                <path d="M120,-20 L240,400 L300,600" stroke="#166534" strokeWidth="2" fill="none" strokeDasharray="4 4" opacity="0.8" />
                <path d="M-10,120 L500,240 L1000,180" stroke="#1e40af" strokeWidth="2" fill="none" strokeDasharray="4 4" opacity="0.8" />

                {/* Rivers and Parks representation */}
                <path d="M220,-20 C200,100 180,250 210,600" stroke="#083344" strokeWidth="14" fill="none" opacity="0.3" />
                <rect x="50" y="80" width="120" height="90" rx="10" fill="#064e3b" opacity="0.15" />
                <rect x="550" y="320" width="200" height="150" rx="15" fill="#064e3b" opacity="0.15" />
              </svg>

              {/* Watermark Logo */}
              <div className="absolute top-4 left-4 bg-black/75 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-neutral-700/50 text-[10px] font-black text-neutral-300 flex items-center gap-1.5 z-10 uppercase tracking-widest font-serif">
                <span>📍 LUXUS MAPS</span>
              </div>

              {/* Coordinates scale overlay (bottom left) */}
              <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md text-neutral-400 text-[9px] font-mono p-1.5 rounded border border-neutral-800 z-10">
                SCALE: 1 : 25,000 | 3 Outlets Loaded
              </div>

              {/* OUTLET MARKERS */}
              {outlets.map((outlet) => {
                const isActive = activeOutlet.id === outlet.id;
                
                // Set custom pixel placement on our vector grid
                let x = '50%';
                let y = '50%';
                if (outlet.id === 'jakarta') { x = '30%'; y = '25%'; }
                if (outlet.id === 'depok') { x = '45%'; y = '55%'; }
                if (outlet.id === 'bogor') { x = '75%'; y = '70%'; }

                return (
                  <div
                    key={outlet.id}
                    className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group transition-all duration-300 z-20"
                    style={{ left: x, top: y }}
                    onClick={() => {
                      setActiveOutlet(outlet);
                      setRouteSimulationResult(null);
                      setUserLocationInput('');
                    }}
                  >
                    {/* Glowing outer aura if active */}
                    {isActive && (
                      <span className="absolute -inset-4 rounded-full bg-emerald-500/20 animate-ping" />
                    )}

                    {/* Marker Pin */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-lg ${
                      isActive 
                        ? 'bg-emerald-500 text-white scale-125 border border-white' 
                        : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700 border border-neutral-600'
                    }`}>
                      <MapPin className="w-4 h-4" />
                    </div>

                    {/* Floating Label */}
                    <div className={`absolute left-1/2 -translate-x-1/2 top-10 whitespace-nowrap bg-black/90 backdrop-blur-md px-2.5 py-1 rounded-lg border text-[9px] font-black uppercase tracking-wider transition-all ${
                      isActive 
                        ? 'text-emerald-400 border-emerald-500 scale-100 opacity-100' 
                        : 'text-neutral-400 border-neutral-800 opacity-60 group-hover:opacity-100 scale-95'
                    }`}>
                      {outlet.district}
                    </div>
                  </div>
                );
              })}

              {/* Dynamic Map Pin Legend Card (top right) */}
              <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md p-3 rounded-xl border border-neutral-700/40 text-[10px] space-y-1.5 z-10 max-w-[150px] text-white">
                <span className="font-bold text-neutral-400 block uppercase tracking-wider">{language === 'id' ? 'Keterangan Cabang' : 'Outlet Legend'}</span>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 block" />
                  <span>Pondok Indah (MALL)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 block" />
                  <span>Beji (Depok UI)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 block" />
                  <span>Cileungsi (Bogor)</span>
                </div>
              </div>

            </div>

            {/* Directions Simulator Form */}
            <form onSubmit={handleSimulateRoute} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs space-y-3.5">
              <div className="flex items-center gap-2">
                <Car className="w-4 h-4 text-emerald-600" />
                <h3 className="text-xs font-black text-black uppercase tracking-wider">
                  🚗 {language === 'id' ? 'Simulasi Petunjuk Rute Jalan' : 'Simulate Ride Directions'}
                </h3>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={userLocationInput}
                  onChange={(e) => setUserLocationInput(e.target.value)}
                  placeholder={language === 'id' ? 'Masukkan alamat lokasi Anda saat ini (contoh: Stasiun Sudirman)' : 'Enter your starting point (e.g. Sudirman Station)'}
                  className="flex-1 bg-gray-50 text-black text-xs px-3 py-2.5 rounded-xl border border-gray-300 focus:border-[#0f3e29] focus:outline-none font-bold"
                />
                <button
                  type="submit"
                  disabled={isSimulatingRoute || !userLocationInput.trim()}
                  className="bg-[#0f3e29] hover:bg-[#145337] disabled:bg-gray-200 text-white font-black text-xs px-4 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Navigation className={`w-3.5 h-3.5 ${isSimulatingRoute ? 'animate-spin' : ''}`} />
                  <span>{language === 'id' ? 'Cari Rute' : 'Route'}</span>
                </button>
              </div>

              {/* simulated result screen */}
              {isSimulatingRoute && (
                <div className="text-[11px] text-gray-500 font-bold animate-pulse">
                  🔄 Calculating routing coordinates from Supabase spatial node network...
                </div>
              )}

              {routeSimulationResult && (
                <div className="bg-emerald-50/50 p-3.5 rounded-xl border border-emerald-100 text-[11px] text-emerald-950 font-bold leading-relaxed animate-fadeIn">
                  {routeSimulationResult}
                </div>
              )}
            </form>

          </div>

        </div>

      </div>
    </section>
  );
};
