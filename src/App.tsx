import React, { useState, useEffect } from 'react';
import { Jersey, CartItem, Order, JerseySize, CustomizationOption } from './types';
import { INITIAL_JERSEYS, INITIAL_SAMPLE_ORDER } from './data/jerseys';
import { Navbar } from './components/Navbar';
import { CookieBanner } from './components/CookieBanner';
import { NikeCategorySidebar } from './components/NikeCategorySidebar';
import { NikeFooter } from './components/NikeFooter';
import { JerseyCard } from './components/JerseyCard';
import { JerseyDetailModal } from './components/JerseyDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderDetailView } from './components/OrderDetailView';
import { OrderHistoryView } from './components/OrderHistoryView';
import { CancelModal } from './components/CancelModal';
import { BulkQuickOrderModal } from './components/BulkQuickOrderModal';
import { StoreBranchesMap } from './components/StoreBranchesMap';
import { formatRupiah } from './utils/formatters';
import { supabase } from './lib/supabase';
import { 
  Sparkles, 
  Shirt, 
  ShieldCheck, 
  PackageCheck, 
  HeartHandshake, 
  ChevronRight, 
  ArrowRight, 
  Tv, 
  Flame, 
  Truck, 
  RefreshCw, 
  UserCheck 
} from 'lucide-react';

export default function App() {
  const [jerseys, setJerseys] = useState<Jersey[]>(INITIAL_JERSEYS);
  const [databaseStatus, setDatabaseStatus] = useState<'local' | 'connecting' | 'supabase' | 'error'>('local');

  useEffect(() => {
    async function loadJerseysFromSupabase() {
      if (!supabase) {
        setDatabaseStatus('local');
        return;
      }

      setDatabaseStatus('connecting');
      try {
        const { data, error } = await supabase
          .from('jerseys')
          .select('*')
          .order('id');

        if (error) {
          throw error;
        }

        if (data && data.length > 0) {
          const mapped: Jersey[] = data.map((row: any) => ({
            id: row.id,
            country: row.country,
            code: row.code,
            flagEmoji: row.flag_emoji,
            brand: row.brand as any,
            gender: row.gender as any,
            badge: row.badge || undefined,
            edition: row.edition,
            subCategoryTitle: row.sub_category_title || undefined,
            confederation: row.confederation as any,
            imageUrl: row.image_url,
            description: row.description,
            sizePrices: row.size_prices,
            sizes: row.sizes,
            popularPlayer: row.popular_player || undefined,
            material: row.material,
            isAuthentic: row.is_authentic,
          }));
          setJerseys(mapped);
          setDatabaseStatus('supabase');
        } else {
          setDatabaseStatus('supabase');
        }
      } catch (err) {
        console.error('Failed to fetch from Supabase:', err);
        setDatabaseStatus('error');
      }
    }

    loadJerseysFromSupabase();
  }, []);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [language, setLanguage] = useState<'id' | 'en'>('id');

  const handleScrollToBranches = () => {
    setActiveTab('home');
    setSelectedOrder(null);
    setTimeout(() => {
      const el = document.getElementById('outlet-map-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };
  const [orders, setOrders] = useState<Order[]>([INITIAL_SAMPLE_ORDER]);
  
  const [activeTab, setActiveTab] = useState<'home' | 'catalog' | 'orders' | 'bulk'>('catalog');
  const [selectedJersey, setSelectedJersey] = useState<Jersey | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [checkoutDiscount, setCheckoutDiscount] = useState<number>(0);
  const [checkoutPromoCode, setCheckoutPromoCode] = useState<string>('');

  const [isCancelModalOpen, setIsCancelModalOpen] = useState<boolean>(false);
  const [cancelTargetOrderId, setCancelTargetOrderId] = useState<string>('');

  const [isBulkModalOpen, setIsBulkModalOpen] = useState<boolean>(false);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [confederationFilter, setConfederationFilter] = useState<string>('ALL');
  const [genderFilter, setGenderFilter] = useState<string>('ALL'); // ALL, Men, Women, Kids
  const [selectedBrand, setSelectedBrand] = useState<string>('ALL'); // ALL, Nike, Adidas, Puma, Jordan
  const [selectedSizeFilter, setSelectedSizeFilter] = useState<string>('ALL');
  const [activeSubCategory, setActiveSubCategory] = useState<string>('ALL');

  // Trigger Cookie Filter modal externally
  const [triggerCookieModal, setTriggerCookieModal] = useState<boolean>(false);

  // Filter jerseys
  const filteredJerseys = jerseys.filter((j) => {
    const matchesConfed = confederationFilter === 'ALL' || j.confederation === confederationFilter;
    const matchesGender =
      genderFilter === 'ALL' ||
      (genderFilter === 'Dewasa' && (j.gender === 'Men' || j.gender === 'Women')) ||
      (genderFilter === 'Kids' && j.gender === 'Kids') ||
      j.gender === genderFilter;
    const matchesBrand = selectedBrand === 'ALL' || j.brand === selectedBrand;
    const matchesSize = selectedSizeFilter === 'ALL' || j.sizes.includes(selectedSizeFilter as any);
    const matchesSearch =
      searchQuery === '' ||
      j.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.edition.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.code.toLowerCase().includes(searchQuery.toLowerCase());

    const isLongSleeveJersey = (item: Jersey) => {
      const titleLower = (item.subCategoryTitle || '').toLowerCase();
      const descLower = (item.description || '').toLowerCase();
      const materialLower = (item.material || '').toLowerCase();
      return (
        titleLower.includes('long-sleeve') ||
        titleLower.includes('long sleeve') ||
        titleLower.includes('lengan panjang') ||
        descLower.includes('lengan panjang') ||
        descLower.includes('long sleeve') ||
        materialLower.includes('lengan panjang') ||
        materialLower.includes('long sleeve')
      );
    };

    let matchesSubCategory = true;
    if (activeSubCategory === 'long-sleeve') {
      matchesSubCategory = isLongSleeveJersey(j);
    } else if (activeSubCategory === 'short-sleeve') {
      matchesSubCategory = !isLongSleeveJersey(j);
    }

    return matchesConfed && matchesGender && matchesBrand && matchesSize && matchesSearch && matchesSubCategory;
  });

  // Cart Handlers
  const handleAddToCart = (
    jersey: Jersey,
    size: JerseySize,
    unitPrice: number,
    quantity: number,
    customization?: CustomizationOption
  ) => {
    const cartItemId = `${jersey.id}-${size}-${customization?.playerName || 'default'}-${customization?.sleevePatch || 'nopatch'}`;
    
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === cartItemId);
      if (existing) {
        return prevCart.map((item) =>
          item.id === cartItemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prevCart,
        {
          id: cartItemId,
          jersey,
          size,
          unitPrice,
          quantity,
          customization,
        },
      ];
    });

    setSelectedJersey(null);
    setIsCartOpen(true);
  };

  const handleBuyNow = (
    jersey: Jersey,
    size: JerseySize,
    unitPrice: number,
    quantity: number,
    customization?: CustomizationOption
  ) => {
    handleAddToCart(jersey, size, unitPrice, quantity, customization);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleUpdateCartQuantity = (cartItemId: string, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === cartItemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((i) => i.id !== cartItemId));
  };

  const handleProceedToCheckout = (discountAmount: number, promoCode: string) => {
    setCheckoutDiscount(discountAmount);
    setCheckoutPromoCode(promoCode);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderCreated = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setIsCheckoutOpen(false);
    setSelectedOrder(newOrder);
    setActiveTab('orders');
  };

  const handleOpenCancelModal = (orderId: string) => {
    setCancelTargetOrderId(orderId);
    setIsCancelModalOpen(true);
  };

  const handleConfirmCancelOrder = (orderId: string, reason: string, notes: string) => {
    setOrders((prevOrders) =>
      prevOrders.map((ord) => {
        if (ord.id === orderId) {
          return {
            ...ord,
            status: 'Cancelled',
            cancellation: {
              cancelledAt: new Date().toISOString(),
              reason,
              cancelledBy: 'Customer',
              notes,
            },
          };
        }
        return ord;
      })
    );

    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder((prev) =>
        prev
          ? {
              ...prev,
              status: 'Cancelled',
              cancellation: {
                cancelledAt: new Date().toISOString(),
                reason,
                cancelledBy: 'Customer',
                notes,
              },
            }
          : null
      );
    }
  };

  const handlePayOrder = (orderId: string) => {
    setOrders((prevOrders) =>
      prevOrders.map((ord) => (ord.id === orderId ? { ...ord, status: 'Paid' } : ord))
    );
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder((prev) => (prev ? { ...prev, status: 'Paid' } : null));
    }
  };

  const pendingOrdersCount = orders.filter((o) => o.status === 'Pending').length;

  return (
    <div className="min-h-screen bg-[#FCFBF9] text-black font-sans antialiased flex flex-col selection:bg-[#0f3e29] selection:text-white">
      
      {/* Navbar (Always light-themed now) */}
      <Navbar
        cartItemCount={cart.reduce((acc, i) => acc + i.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        activeTab={activeTab}
        setActiveTab={(tab) => {
          if (tab === 'bulk') {
            setIsBulkModalOpen(true);
          } else {
            setActiveTab(tab);
            if (tab === 'catalog') setSelectedOrder(null);
          }
        }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        pendingOrdersCount={pendingOrdersCount}
        genderFilter={genderFilter}
        setGenderFilter={setGenderFilter}
        selectedBrand={selectedBrand}
        setSelectedBrand={setSelectedBrand}
        onOpenCookieFilter={() => setTriggerCookieModal(!triggerCookieModal)}
        language={language}
        setLanguage={setLanguage}
        onScrollToBranches={handleScrollToBranches}
      />



      {/* Main Content View */}
      <main className="flex-1 pb-16">
        
        {/* If an Order Detail View is selected */}
        {selectedOrder ? (
          <OrderDetailView
            order={selectedOrder}
            onBack={() => setSelectedOrder(null)}
            onOpenCancelModal={handleOpenCancelModal}
            onPayOrder={handlePayOrder}
            language={language}
          />
        ) : activeTab === 'orders' ? (
          /* Order History / Orders Tab */
          <OrderHistoryView
            orders={orders}
            onSelectOrder={(order) => setSelectedOrder(order)}
            onOpenCancelModal={handleOpenCancelModal}
            onPayOrder={handlePayOrder}
            onCreateNewOrderClick={() => setActiveTab('catalog')}
          />
        ) : activeTab === 'home' ? (
          
          /* =========================================================
             1. HALAMAN UTAMA (HOME PAGE) - NIKE.COM INSPIRED
             ========================================================= */
          <div className="animate-fadeIn">
            
            {/* Top Promo Scroll Ticker */}
            <div className="bg-[#0f3e29] text-[#FCFBF9] text-[11px] py-3 text-center font-bold uppercase tracking-[0.2em] px-4 border-b border-[#c5a880]/20 flex items-center justify-center gap-2">
              <span className="text-[#c5a880] font-serif">✨ LUXUS EXCLUSIVE:</span>
              <span>DISKON Rp 100.000 + GRATIS ONGKIR SE-INDONESIA! KODE:</span>
              <span className="text-[#c5a880] font-extrabold underline decoration-[#c5a880]/50 underline-offset-4">GARUDAPRIDE</span>
            </div>

            {/* GRAND HERO BANNER */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="relative rounded-3xl overflow-hidden bg-gray-100 aspect-[16/9] md:aspect-[21/9] flex items-center shadow-md">
                
                {/* Background Hero Image */}
                <img 
                  src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=1400" 
                  alt="Stadium Pitch Banner" 
                  className="absolute inset-0 w-full h-full object-cover opacity-85"
                />
                
                {/* Overlay Vignette */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
                
                {/* Content */}
                <div className="relative z-10 max-w-2xl text-white pl-6 sm:pl-12 pr-6">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black bg-white/20 backdrop-blur-md text-white border border-white/30 uppercase tracking-widest mb-4">
                    <Flame className="w-3.5 h-3.5 text-amber-400" />
                    Offical Kit Launch
                  </span>
                  <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-none uppercase mb-4">
                    CHOOSE YOUR <br />
                    <span className="text-amber-400 font-black">NATION'S PRIDE</span>
                  </h1>
                  <p className="text-gray-200 text-xs sm:text-sm leading-relaxed mb-6 max-w-lg">
                    Sambut gelaran akbar Piala Dunia 2026 dengan jersey tim nasional jagoanmu. Tersedia pilihan lengkap kualitas Authentic Player Issue & Stadium Replica dengan harga transparan per ukuran.
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => {
                        setActiveTab('catalog');
                        setGenderFilter('ALL');
                      }}
                      className="bg-white hover:bg-gray-100 text-black font-black text-xs sm:text-sm px-6 py-3 rounded-full transition-all shadow-md uppercase tracking-wider flex items-center gap-2"
                    >
                      <span>Belanja Koleksi</span>
                      <ArrowRight className="w-4 h-4 text-black" />
                    </button>
                    <button
                      onClick={() => setIsBulkModalOpen(true)}
                      className="bg-black/80 hover:bg-black text-white border border-white/30 font-black text-xs sm:text-sm px-6 py-3 rounded-full transition-all uppercase tracking-wider flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <span>Paket Grosir</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* TRENDING NOW SECTION (CAROUSEL GRID) */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black uppercase text-black tracking-tight flex items-center gap-2">
                    <Flame className="w-5 h-5 text-red-500" />
                    Hot Releases & Trending
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">Jersey tim nasional yang paling banyak dicari saat ini.</p>
                </div>
                <button
                  onClick={() => {
                    setActiveTab('catalog');
                    setConfederationFilter('ALL');
                  }}
                  className="text-xs font-black underline underline-offset-4 hover:text-gray-600 transition-all flex items-center gap-1"
                >
                  <span>Lihat Semua ({jerseys.length})</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Grid of Hot Trending Products (First 4 jerseys from database) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {jerseys.slice(3, 7).map((jersey) => (
                  <div key={jersey.id} className="relative group">
                    <JerseyCard
                      jersey={jersey}
                      onSelectJersey={(j) => setSelectedJersey(j)}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* CURATED GRID CATEGORY (Dewasa, Anak) */}
            <div className="bg-gray-50 border-y border-gray-200 py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-xl sm:text-2xl font-black uppercase text-black tracking-tight mb-6">
                  Pilih Berdasarkan Kategori
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Category Dewasa */}
                  <div 
                    onClick={() => {
                      setActiveTab('catalog');
                      setGenderFilter('Dewasa');
                    }}
                    className="relative group rounded-2xl overflow-hidden aspect-[4/3] md:aspect-[16/10] bg-gray-200 shadow-xs cursor-pointer"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=800" 
                      alt="Dewasa Collection" 
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-6 left-6 text-white">
                      <h3 className="text-lg font-black uppercase tracking-wider">{language === 'id' ? 'Koleksi Dewasa (Adult)' : 'Adult Collection'}</h3>
                      <p className="text-xs text-gray-200 mb-2 font-medium">{language === 'id' ? 'Koleksi jersey pria & wanita kualitas tanding premium dan potongan ergonomis.' : 'Premium match quality jerseys for men & women.'}</p>
                      <span className="inline-flex items-center gap-1 bg-white text-black font-black text-[10px] px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                        {language === 'id' ? 'Belanja Dewasa' : 'Shop Adult'} <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>

                  {/* Category Kids */}
                  <div 
                    onClick={() => {
                      setActiveTab('catalog');
                      setGenderFilter('Kids');
                    }}
                    className="relative group rounded-2xl overflow-hidden aspect-[4/3] md:aspect-[16/10] bg-gray-200 shadow-xs cursor-pointer"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1541032580310-58782fe49039?auto=format&fit=crop&q=80&w=800" 
                      alt="Kids Collection" 
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-6 left-6 text-white">
                      <h3 className="text-lg font-black uppercase tracking-wider">{language === 'id' ? 'Koleksi Anak (Kids)' : 'Kids Collection'}</h3>
                      <p className="text-xs text-gray-200 mb-2 font-medium">{language === 'id' ? 'Bahan lembut tahan cuci, set lengkap timnas untuk si buah hati.' : 'Soft durable fabric kits for kids.'}</p>
                      <span className="inline-flex items-center gap-1 bg-white text-black font-black text-[10px] px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                        {language === 'id' ? 'Belanja Anak' : 'Shop Kids'} <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* INTERACTIVE CUSTOM NAME JERSEY SPOTLIGHT */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-10 flex flex-col lg:flex-row items-center gap-10 shadow-xs">
                
                {/* Left Preview */}
                <div className="flex-1 text-center lg:text-left space-y-4">
                  <span className="inline-flex items-center gap-1 text-[10px] font-black bg-indigo-50 text-indigo-700 border border-indigo-100 px-3 py-1 rounded-full uppercase tracking-widest">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                    Interactive Customizer
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-black leading-tight">
                    Cetak Nama & <br className="hidden sm:inline" />
                    Nomor Punggung Sendiri!
                  </h2>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed max-w-md">
                    Dapatkan kebebasan penuh mencetak nama kustom Anda (Maksimal 12 karakter) dan nomor punggung favorit (Maksimal 2 digit) dengan font official klub/negara resmi seharga <span className="font-bold text-black">Rp 50.000 saja</span>.
                  </p>

                  <div className="pt-4 flex flex-wrap justify-center lg:justify-start gap-4">
                    <button
                      onClick={() => {
                        // Pre-select Indonesia home jersey for details
                        const indo = jerseys.find((j) => j.country === 'Indonesia') || jerseys[0];
                        setSelectedJersey(indo);
                      }}
                      className="bg-black hover:bg-gray-800 text-white font-black text-xs sm:text-sm px-6 py-3 rounded-full transition-all shadow-md uppercase tracking-wider"
                    >
                      Kustomisasi Jersey Sekarang
                    </button>
                  </div>
                </div>

                {/* Right Interactive Mockup Render */}
                <div className="w-full max-w-sm shrink-0 bg-gray-50 border border-gray-100 rounded-2xl p-6 flex flex-col items-center shadow-xs">
                  <div className="relative w-full aspect-square bg-white border border-gray-200 rounded-xl flex items-center justify-center overflow-hidden p-6">
                    {/* Back of jersey rendering preview */}
                    <div className="absolute inset-0 bg-red-600 flex flex-col items-center justify-center text-white font-bold p-4">
                      {/* Collar */}
                      <div className="absolute top-0 w-24 h-6 bg-white rounded-b-full opacity-90" />
                      
                      {/* Name */}
                      <div className="text-2xl tracking-widest font-black uppercase text-white mt-4 drop-shadow-sm font-sans select-none">
                        GARUDA
                      </div>
                      
                      {/* Number */}
                      <div className="text-8xl font-black text-white font-mono leading-none my-2 drop-shadow-md select-none">
                        10
                      </div>

                      {/* Flag Patch preview */}
                      <div className="absolute bottom-4 flex items-center gap-1.5 bg-black/30 px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider">
                        <span>🇮🇩 INDONESIA</span>
                      </div>
                    </div>
                  </div>

                  <div className="w-full text-center mt-4">
                    <span className="text-xs font-black text-gray-800">Preview: Timnas Indonesia Home Jersey Back</span>
                    <span className="block text-[10px] text-gray-400 mt-0.5">Suhu & Press Kualitas Juara Dunia</span>
                  </div>
                </div>

              </div>
            </div>

            {/* MAP OF STORE OUTLETS */}
            <StoreBranchesMap language={language} />

            {/* VALUE PROPOSITIONS (TRUST BADGES) */}
            <div className="bg-[#f5f5f5] py-12 border-t border-gray-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                <div className="bg-white p-5 rounded-2xl border border-gray-200 flex items-start gap-4 shadow-xs">
                  <div className="p-3 bg-gray-50 rounded-xl shrink-0">
                    <ShieldCheck className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h4 className="font-black text-black text-sm uppercase tracking-wider mb-1">Authentic Spec</h4>
                    <p className="text-gray-500 text-[11px] leading-relaxed">Bahan kain Dri-FIT ADV & HEAT.RDY kualitas tanding atlet issue terbaik.</p>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-gray-200 flex items-start gap-4 shadow-xs">
                  <div className="p-3 bg-gray-50 rounded-xl shrink-0">
                    <PackageCheck className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h4 className="font-black text-black text-sm uppercase tracking-wider mb-1">Multi-Size Order</h4>
                    <p className="text-gray-500 text-[11px] leading-relaxed">Mendukung pembelian satuan maupun paket lengkap borongan grosir multi-size.</p>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-gray-200 flex items-start gap-4 shadow-xs">
                  <div className="p-3 bg-gray-50 rounded-xl shrink-0">
                    <HeartHandshake className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h4 className="font-black text-black text-sm uppercase tracking-wider mb-1">Bebas Pembatalan</h4>
                    <p className="text-gray-500 text-[11px] leading-relaxed">Sistem transparan mendukung pembatalan pesanan berstatus pending secara instan.</p>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-gray-200 flex items-start gap-4 shadow-xs">
                  <div className="p-3 bg-gray-50 rounded-xl shrink-0">
                    <Truck className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h4 className="font-black text-black text-sm uppercase tracking-wider mb-1">Realtime Track</h4>
                    <p className="text-gray-500 text-[11px] leading-relaxed">Pantau terus status pembayaran, pengemasan, dan pengiriman JNE Express.</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        ) : (
          
          /* =========================================================
             2. KATALOG JERSEY VIEW - BRIGHT THEME WITH NIKE SIDEBAR
             ========================================================= */
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-fadeIn text-black">
            
            {/* Breadcrumbs */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-black mb-6 font-semibold">
              <span className="text-black font-black uppercase tracking-wider text-sm">
                JERSEY {selectedBrand !== 'ALL' ? selectedBrand : ''} {genderFilter !== 'ALL' ? (genderFilter === 'Dewasa' ? (language === 'id' ? 'DEWASA' : 'ADULT') : (language === 'id' ? 'ANAK-ANAK' : 'KIDS')) : (language === 'id' ? 'ANTAR NEGARA' : 'INTERNATIONAL')}
              </span>
              <span className="text-black font-mono text-[11px] bg-gray-100 px-2 py-0.5 rounded-full border border-gray-200 ml-1.5 font-bold">
                ({filteredJerseys.length} Produk)
              </span>
            </div>

            {/* Catalog Page Layout: Left Category Sidebar + Right Grid */}
            <div className="flex flex-col lg:flex-row items-start gap-8">
              
              {/* Left Nike Category & Filter Sidebar (Pure bright) */}
              <NikeCategorySidebar
                totalCount={filteredJerseys.length}
                genderFilter={genderFilter}
                setGenderFilter={setGenderFilter}
                selectedBrand={selectedBrand}
                setSelectedBrand={setSelectedBrand}
                confederationFilter={confederationFilter}
                setConfederationFilter={setConfederationFilter}
                selectedSizeFilter={selectedSizeFilter}
                setSelectedSizeFilter={setSelectedSizeFilter}
                activeSubCategory={activeSubCategory}
                setActiveSubCategory={setActiveSubCategory}
                onOpenCookieFilter={() => setTriggerCookieModal(!triggerCookieModal)}
              />

              {/* Right Main Product Content Area */}
              <div className="flex-1 w-full space-y-8">
                
                {/* Filter Bar & Quick Pills */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-200 pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-base font-black text-black uppercase tracking-tight flex items-center gap-2">
                        <Shirt className="w-5 h-5 text-black" />
                        Produk Jersey Antar Negara
                      </h3>
                      {databaseStatus === 'connecting' && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black font-mono bg-amber-50 text-amber-700 border border-amber-200 uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                          SUPABASE: CONNECTING
                        </span>
                      )}
                      {databaseStatus === 'local' && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black font-mono bg-gray-50 text-gray-600 border border-gray-200 uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                          LOCAL MODE
                        </span>
                      )}
                      {databaseStatus === 'error' && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black font-mono bg-red-50 text-red-700 border border-red-200 uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                          SUPABASE ERROR
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 font-medium mt-1">
                      Pilih ukuran dan opsi kustomisasi nama/nomor punggung.
                    </p>
                  </div>

                  {/* Removed Confederation Filter Pills as requested */}
                </div>

                {/* Jersey Grid */}
                {filteredJerseys.length === 0 ? (
                  <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center text-gray-500 shadow-xs">
                    <p className="text-base font-black text-black uppercase">Jersey Tidak Ditemukan</p>
                    <p className="text-xs text-gray-400 mt-1">Coba sesuaikan filter gender, brand, konfederasi, atau ukuran di sidebar kiri.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredJerseys.map((jersey) => (
                      <JerseyCard
                        key={jersey.id}
                        jersey={jersey}
                        onSelectJersey={(j) => setSelectedJersey(j)}
                      />
                    ))}
                  </div>
                )}

              </div>

            </div>

          </div>
        )}

      </main>

      {/* Nike Footer (Shared Across Views) */}
      <NikeFooter />

      {/* Detail & Size Price Modal (Fully interactive) */}
      <JerseyDetailModal
        jersey={selectedJersey}
        onClose={() => setSelectedJersey(null)}
        language={language}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        discountAmount={checkoutDiscount}
        promoCode={checkoutPromoCode}
        onOrderCreated={handleOrderCreated}
      />

      {/* Cancel Confirmation Modal */}
      <CancelModal
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        orderId={cancelTargetOrderId}
        onConfirmCancel={handleConfirmCancelOrder}
      />

      {/* Bulk Quick Order Generator Modal */}
      <BulkQuickOrderModal
        isOpen={isBulkModalOpen}
        onClose={() => setIsBulkModalOpen(false)}
        jerseys={jerseys}
        onGenerateBulkOrder={(bulkOrder) => {
          setOrders((prev) => [bulkOrder, ...prev]);
          setSelectedOrder(bulkOrder);
          setActiveTab('orders');
        }}
      />

      {/* Cookie Filter Banner & Preference Modal */}
      <CookieBanner key={String(triggerCookieModal)} language={language} />

    </div>
  );
}
