import React, { useState } from 'react';
// احذف أيقونات السوشيال ميديا من هنا وسيب الباقي زي ما هو
import { ShoppingCart, Search, Menu, ChevronDown, MapPin, Heart, User, Star, Plus, Minus, Phone, Mail, Clock, Truck, ShieldCheck } from 'lucide-react';
// بيانات وهمية للمنتجات
const mockProducts = [
  {
    id: 1,
    name: 'طماطم بلدي طازجة - 1 كيلو',
    price: 15,
    oldPrice: 20,
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=300&q=80',
    category: 'خضروات',
    rating: 4.5,
    discount: '25%'
  },
  {
    id: 2,
    name: 'حليب كامل الدسم المراعي - 1 لتر',
    price: 35,
    oldPrice: 38,
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=300&q=80',
    category: 'ألبان',
    rating: 4.8,
    discount: null
  },
  {
    id: 3,
    name: 'دجاج كامل مجمد - 1000 جم',
    price: 120,
    oldPrice: 150,
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=300&q=80',
    category: 'لحوم',
    rating: 4.2,
    discount: '20%'
  },
  {
    id: 4,
    name: 'تفاح أحمر مستورد - 1 كيلو',
    price: 65,
    oldPrice: 80,
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6faa6?auto=format&fit=crop&w=300&q=80',
    category: 'فواكه',
    rating: 4.7,
    discount: '18%'
  },
  {
    id: 5,
    name: 'خبز توست أبيض طازج',
    price: 25,
    oldPrice: null,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=300&q=80',
    category: 'مخبوزات',
    rating: 4.9,
    discount: null
  }
];

const categories = [
  { name: 'عروض اليوم', icon: '🔥', color: 'bg-red-100 text-red-600' },
  { name: 'خضار وفاكهة', icon: '🍎', color: 'bg-green-100 text-green-600' },
  { name: 'ألبان وأجبان', icon: '🧀', color: 'bg-yellow-100 text-yellow-600' },
  { name: 'لحوم وأسماك', icon: '🥩', color: 'bg-red-100 text-red-600' },
  { name: 'مخبوزات', icon: '🥐', color: 'bg-orange-100 text-orange-600' },
  { name: 'مشروبات', icon: '🥤', color: 'bg-blue-100 text-blue-600' },
];

const Header = ({ cartCount, setIsMobileMenuOpen }) => (
  <header className="bg-white shadow-sm sticky top-0 z-50">
    {/* شريط الإعلانات العلوي */}
    <div className="bg-green-600 text-white text-xs md:text-sm py-2 px-4 flex justify-between items-center">
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-1"><Phone size={14} /> 19000</span>
        <span className="hidden md:flex items-center gap-1"><Truck size={14} /> توصيل مجاني للطلبات فوق 500 جنيه</span>
      </div>
      <div className="flex items-center gap-4">
        <button className="hover:underline">تتبع طلبك</button>
        <button className="hover:underline">المساعدة</button>
        <span className="font-bold border-r border-green-500 pr-2 ml-2">العربية</span>
      </div>
    </div>

    {/* الرأس الرئيسي */}
    <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
      {/* الشعار */}
      <div className="flex items-center gap-2">
        <button 
          className="md:hidden p-2 text-gray-600"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={24} />
        </button>
        <div className="text-2xl md:text-3xl font-black text-green-600 tracking-tight flex items-center gap-2">
          <ShoppingCart size={32} className="text-green-500" />
          <span>ماركتنا</span>
        </div>
      </div>

      {/* شريط البحث */}
      <div className="hidden md:flex flex-1 max-w-2xl relative">
        <input 
          type="text" 
          placeholder="ابحث عن المنتجات، العلامات التجارية أو الأقسام..." 
          className="w-full py-3 px-4 pr-12 rounded-full border border-gray-300 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 bg-gray-50"
        />
        <Search className="absolute right-4 top-3 text-gray-400" size={24} />
        <button className="absolute left-2 top-1.5 bottom-1.5 bg-green-600 text-white px-6 rounded-full font-medium hover:bg-green-700 transition">
          بحث
        </button>
      </div>

      {/* أدوات المستخدم */}
      <div className="flex items-center gap-3 md:gap-6">
        <div className="hidden lg:flex items-center gap-2 cursor-pointer group">
          <div className="bg-gray-100 p-2 rounded-full group-hover:bg-green-100 transition">
            <User size={20} className="text-gray-600 group-hover:text-green-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">مرحباً بك</p>
            <p className="text-sm font-bold text-gray-800 flex items-center gap-1">تسجيل الدخول <ChevronDown size={14}/></p>
          </div>
        </div>
        
        <div className="hidden md:block w-px h-8 bg-gray-200"></div>

        <button className="relative p-2 text-gray-600 hover:text-green-600 transition">
          <Heart size={24} />
          <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full font-bold">2</span>
        </button>

        <button className="relative p-2 text-gray-600 hover:text-green-600 transition flex items-center gap-2 bg-gray-100 rounded-full px-4">
          <div className="relative">
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-green-600 text-white text-xs flex items-center justify-center rounded-full font-bold border-2 border-white">
                {cartCount}
              </span>
            )}
          </div>
          <span className="hidden md:block font-bold text-gray-800 ml-1">0.00 ج.م</span>
        </button>
      </div>
    </div>

    {/* شريط البحث للموبايل */}
    <div className="md:hidden px-4 pb-4 relative">
        <input 
          type="text" 
          placeholder="عن ماذا تبحث؟" 
          className="w-full py-2.5 px-4 pr-10 rounded-full border border-gray-300 focus:outline-none focus:border-green-500 bg-gray-50 text-sm"
        />
        <Search className="absolute right-7 top-3 text-gray-400" size={20} />
    </div>

    {/* قائمة الأقسام السفلية (Desktop) */}
    <div className="hidden md:block border-t border-gray-200">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-8 py-3">
          <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-green-700 transition">
            <Menu size={20} />
            تصفح كل الأقسام
          </button>
          
          <nav className="flex items-center gap-6 text-sm font-semibold text-gray-700">
            <a href="#" className="hover:text-green-600 transition">عروض اليوم</a>
            <a href="#" className="hover:text-green-600 transition">السوبر ماركت</a>
            <a href="#" className="hover:text-green-600 transition">الخضروات والفواكه</a>
            <a href="#" className="hover:text-green-600 transition">العناية الشخصية</a>
            <a href="#" className="hover:text-green-600 transition text-red-600">تخفيضات الصيف 🔥</a>
          </nav>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer hover:text-green-600">
          <MapPin size={18} />
          <span>التوصيل إلى: <strong className="text-gray-800">القاهرة، مدينة نصر</strong></span>
          <ChevronDown size={14} />
        </div>
      </div>
    </div>
  </header>
);

const HeroSection = () => (
  <div className="container mx-auto px-4 py-6">
    <div className="flex flex-col md:flex-row gap-4 h-auto md:h-[400px]">
      {/* البانر الرئيسي */}
      <div className="flex-1 bg-gradient-to-r from-green-500 to-green-700 rounded-2xl relative overflow-hidden flex items-center p-8 md:p-12 text-white shadow-lg">
        <div className="relative z-10 w-full md:w-2/3">
          <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full mb-4 inline-block">عروض حصرية</span>
          <h1 className="text-3xl md:text-5xl font-black mb-4 leading-tight">مقاضيك الطازجة<br/>لحد باب بيتك</h1>
          <p className="text-green-100 text-sm md:text-lg mb-8 max-w-md">خصومات تصل إلى 40% على جميع المنتجات الطازجة والمعلبات لفترة محدودة.</p>
          <button className="bg-white text-green-700 px-8 py-3 rounded-full font-bold hover:bg-gray-50 transition shadow-md">
            تسوق العروض الآن
          </button>
        </div>
        {/* صورة زخرفية */}
        <div className="absolute left-0 bottom-0 opacity-50 md:opacity-100 transform translate-x-1/4 translate-y-1/4 w-64 md:w-96">
            <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=500&q=80" alt="Groceries" className="rounded-full blur-sm" />
        </div>
      </div>

      {/* بانرات جانبية */}
      <div className="hidden lg:flex flex-col gap-4 w-1/3">
        <div className="flex-1 bg-orange-100 rounded-2xl p-6 relative overflow-hidden group cursor-pointer shadow-sm border border-orange-200">
          <div className="relative z-10 w-2/3">
            <h3 className="text-xl font-bold text-orange-900 mb-2">لحوم طازجة</h3>
            <p className="text-sm text-orange-700 mb-4">جودة مضمونة 100%</p>
            <span className="text-orange-600 font-bold flex items-center gap-1 group-hover:gap-2 transition-all">اكتشف <span className="rotate-180 inline-block">➔</span></span>
          </div>
        </div>
        <div className="flex-1 bg-blue-100 rounded-2xl p-6 relative overflow-hidden group cursor-pointer shadow-sm border border-blue-200">
          <div className="relative z-10 w-2/3">
            <h3 className="text-xl font-bold text-blue-900 mb-2">أدوات تنظيف</h3>
            <p className="text-sm text-blue-700 mb-4">اشتري 1 واحصل على 1</p>
            <span className="text-blue-600 font-bold flex items-center gap-1 group-hover:gap-2 transition-all">اكتشف <span className="rotate-180 inline-block">➔</span></span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const CategoryCircles = () => (
  <div className="container mx-auto px-4 py-8">
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800">تسوق حسب القسم</h2>
    </div>
    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
      {categories.map((cat, index) => (
        <div key={index} className="flex flex-col items-center gap-3 min-w-[100px] snap-center cursor-pointer group">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl shadow-sm border-2 border-transparent group-hover:border-green-500 transition-all ${cat.color}`}>
            {cat.icon}
          </div>
          <span className="text-sm font-semibold text-gray-700 group-hover:text-green-600 text-center">{cat.name}</span>
        </div>
      ))}
    </div>
  </div>
);

const ProductCard = ({ product, onAddToCart }) => {
  const [qty, setQty] = useState(0);

  const handleAdd = () => {
    setQty(qty + 1);
    onAddToCart(1);
  };

  const handleRemove = () => {
    if (qty > 0) {
      setQty(qty - 1);
      onAddToCart(-1);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-4 border border-gray-200 hover:shadow-xl transition-shadow relative group flex flex-col h-full">
      {/* خصم / بادج */}
      {product.discount && (
        <div className="absolute top-4 right-4 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">
          خصم {product.discount}
        </div>
      )}
      
      <button className="absolute top-4 left-4 z-10 text-gray-300 hover:text-red-500 transition">
        <Heart size={22} className={product.id === 1 ? "fill-red-500 text-red-500" : ""} />
      </button>

      <div className="w-full h-48 mb-4 relative overflow-hidden rounded-xl">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      
      <div className="flex flex-col flex-1">
        <span className="text-xs text-gray-500 mb-1">{product.category}</span>
        <h3 className="font-semibold text-gray-800 text-sm md:text-base mb-2 line-clamp-2 leading-snug">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-1 mb-3">
          <Star size={14} className="fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-bold text-gray-700">{product.rating}</span>
          <span className="text-xs text-gray-400">(120)</span>
        </div>

        <div className="mt-auto flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg md:text-xl font-black text-green-600">{product.price} ج.م</span>
            </div>
            {product.oldPrice && (
              <span className="text-xs text-gray-400 line-through">{product.oldPrice} ج.م</span>
            )}
          </div>
          
          {qty === 0 ? (
            <button 
              onClick={handleAdd}
              className="bg-green-100 text-green-700 p-2 md:px-4 md:py-2 rounded-full md:rounded-xl font-bold hover:bg-green-600 hover:text-white transition flex items-center gap-1"
            >
              <span className="hidden md:block text-sm">أضف</span>
              <Plus size={20} />
            </button>
          ) : (
            <div className="flex items-center gap-3 bg-green-50 rounded-xl p-1 border border-green-200">
              <button onClick={handleRemove} className="bg-white text-green-600 w-8 h-8 rounded-lg shadow-sm flex items-center justify-center hover:bg-red-50 hover:text-red-600 transition">
                <Minus size={16} />
              </button>
              <span className="font-bold text-green-700 w-4 text-center">{qty}</span>
              <button onClick={handleAdd} className="bg-green-600 text-white w-8 h-8 rounded-lg shadow-sm flex items-center justify-center hover:bg-green-700 transition">
                <Plus size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ProductSection = ({ title, onAddToCart }) => (
  <div className="container mx-auto px-4 py-8">
    <div className="flex items-center justify-between mb-6 border-b border-gray-100 pb-4">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800 flex items-center gap-2">
        {title}
      </h2>
      <a href="#" className="text-green-600 font-semibold hover:underline text-sm flex items-center gap-1">
        عرض الكل <span className="rotate-180 inline-block">➔</span>
      </a>
    </div>
    
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
      {mockProducts.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  </div>
);

const Features = () => (
  <div className="bg-green-50 py-12 mt-12">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { icon: <Truck size={32} />, title: 'توصيل سريع', desc: 'في نفس اليوم' },
          { icon: <ShieldCheck size={32} />, title: 'دفع آمن', desc: 'طرق دفع متعددة وموثوقة' },
          { icon: <Star size={32} />, title: 'أفضل جودة', desc: 'منتجات طازجة ومضمونة' },
          { icon: <Clock size={32} />, title: 'دعم 24/7', desc: 'خدمة عملاء على مدار الساعة' },
        ].map((feature, i) => (
          <div key={i} className="flex flex-col items-center text-center gap-3">
            <div className="text-green-600 bg-white p-4 rounded-full shadow-sm">{feature.icon}</div>
            <h4 className="font-bold text-gray-800">{feature.title}</h4>
            <p className="text-sm text-gray-500">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Footer = () => (
  <footer className="bg-gray-900 text-white pt-16 pb-8">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* معلومات عن الشركة */}
        <div>
          <div className="text-3xl font-black text-white mb-6 flex items-center gap-2">
            <ShoppingCart size={32} className="text-green-500" />
            <span>ماركتنا</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            ماركتنا هو وجهتك الأولى للتسوق الإلكتروني للمنتجات الغذائية. نقدم لك أجود المنتجات بأفضل الأسعار مع خدمة توصيل سريعة وموثوقة.
          </p>
          <div className="flex gap-4">
            <svg className="w-6 h-6 text-gray-400 hover:text-green-600 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            <svg className="w-6 h-6 text-gray-400 hover:text-green-600 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            <svg className="w-6 h-6 text-gray-400 hover:text-green-600 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
          </div>
        </div>

        {/* روابط سريعة */}
        <div>
          <h4 className="text-lg font-bold mb-6 border-b border-gray-700 pb-2 inline-block">روابط هامة</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><a href="#" className="hover:text-green-400 transition">من نحن</a></li>
            <li><a href="#" className="hover:text-green-400 transition">سياسة الخصوصية</a></li>
            <li><a href="#" className="hover:text-green-400 transition">الشروط والأحكام</a></li>
            <li><a href="#" className="hover:text-green-400 transition">الأسئلة الشائعة</a></li>
            <li><a href="#" className="hover:text-green-400 transition">تتبع طلبك</a></li>
          </ul>
        </div>

        {/* الأقسام */}
        <div>
          <h4 className="text-lg font-bold mb-6 border-b border-gray-700 pb-2 inline-block">أهم الأقسام</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><a href="#" className="hover:text-green-400 transition">الخضروات والفواكه</a></li>
            <li><a href="#" className="hover:text-green-400 transition">الألبان والأجبان</a></li>
            <li><a href="#" className="hover:text-green-400 transition">اللحوم والأسماك</a></li>
            <li><a href="#" className="hover:text-green-400 transition">المخبوزات والحلويات</a></li>
            <li><a href="#" className="hover:text-green-400 transition">العناية الشخصية</a></li>
          </ul>
        </div>

        {/* تواصل معنا */}
        <div>
          <h4 className="text-lg font-bold mb-6 border-b border-gray-700 pb-2 inline-block">تواصل معنا</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li className="flex items-center gap-3">
              <MapPin size={20} className="text-green-500" />
              <span>القاهرة، مدينة نصر، شارع مكرم عبيد</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={20} className="text-green-500" />
              <span dir="ltr">+20 123 456 7890</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={20} className="text-green-500" />
              <span>support@marketna.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-500 text-sm text-center md:text-right">
          © {new Date().getFullYear()} ماركتنا. جميع الحقوق محفوظة.
        </p>
        <div className="flex gap-4 opacity-50">
           {/* ايقونات دفع وهمية بسيطة */}
           <div className="bg-white text-blue-800 px-2 py-1 rounded font-bold text-xs">VISA</div>
           <div className="bg-white text-red-600 px-2 py-1 rounded font-bold text-xs">MasterCard</div>
           <div className="bg-white text-blue-500 px-2 py-1 rounded font-bold text-xs">PayPal</div>
        </div>
      </div>
    </div>
  </footer>
);

export default function SupermarketApp() {
  const [cartCount, setCartCount] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleAddToCart = (amount) => {
    setCartCount(prev => Math.max(0, prev + amount));
  };

  return (
    <div dir="rtl" className="min-h-screen bg-gray-50 font-sans text-right">
      
      {/* قائمة الجوال الجانبية */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="relative w-4/5 max-w-sm bg-white h-full flex flex-col shadow-2xl">
            <div className="p-4 bg-green-600 text-white flex justify-between items-center">
              <span className="text-xl font-bold">القائمة</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-white p-2">✕</button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-4">
                <a href="#" className="block font-bold text-lg border-b pb-2 text-red-600">عروض اليوم 🔥</a>
                <a href="#" className="block font-bold text-gray-800 border-b pb-2">الخضروات والفواكه</a>
                <a href="#" className="block font-bold text-gray-800 border-b pb-2">الألبان والأجبان</a>
                <a href="#" className="block font-bold text-gray-800 border-b pb-2">اللحوم والدواجن</a>
              </div>
            </div>
          </div>
        </div>
      )}

      <Header cartCount={cartCount} setIsMobileMenuOpen={setIsMobileMenuOpen} />
      
      <main className="pb-12">
        <HeroSection />
        <CategoryCircles />
        
        {/* أقسام المنتجات */}
        <ProductSection title="عروض الأسبوع 🔥" onAddToCart={handleAddToCart} />
        
        {/* بانر إعلاني وسطي */}
        <div className="container mx-auto px-4 py-8">
            <div className="bg-yellow-100 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-center justify-between border border-yellow-200 shadow-sm relative overflow-hidden">
                <div className="relative z-10 mb-4 md:mb-0">
                    <h3 className="text-2xl md:text-3xl font-black text-yellow-900 mb-2">احصل على خصم 50 ج.م على أول طلب!</h3>
                    <p className="text-yellow-800">استخدم كود الخصم <strong className="bg-white px-2 py-1 rounded text-green-600 mx-1">WELCOME50</strong> عند الدفع.</p>
                </div>
                <button className="relative z-10 bg-yellow-500 text-white px-8 py-3 rounded-full font-bold hover:bg-yellow-600 transition shadow-md whitespace-nowrap">
                    تسخ الكود وتسوق
                </button>
            </div>
        </div>

        <ProductSection title="المنتجات الطازجة 🥬" onAddToCart={handleAddToCart} />
        
        <Features />
      </main>

      <Footer />
    </div>
  );
}