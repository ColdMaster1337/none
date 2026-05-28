import React, { useState } from 'react';
import { ShoppingBag, Search, PlusCircle, User, ShieldAlert, BadgeCheck, Check } from 'lucide-react';
import { MarketItem, User as CurrentUser } from '../types';
import { useLanguage } from '../i18n';

interface MarketProps {
  items: MarketItem[];
  currentUser: CurrentUser;
  onPostItem: (item: Omit<MarketItem, 'id' | 'time'>) => void;
  onTriggerAuth: () => void;
}

export default function FleaMarket({
  items,
  currentUser,
  onPostItem,
  onTriggerAuth
}: MarketProps) {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isPosting, setIsPosting] = useState(false);

  // New posting form states
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState<'books' | 'electronics' | 'daily' | 'sports' | 'others'>('daily');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [contact, setContact] = useState('');

  const marketCategories = {
    all: t('marketCategoryAll'),
    books: t('marketCategoryBooks'),
    electronics: t('marketCategoryElectronics'),
    daily: t('marketCategoryDaily'),
    sports: t('marketCategorySports'),
    others: t('marketCategoryOthers')
  };

  const filteredItems = items.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const titleStr = `${item.title} ${item.titleKo || ''}`.toLowerCase();
    const descStr = `${item.description} ${item.descriptionKo || ''}`.toLowerCase();
    const matchesSearch = titleStr.includes(searchQuery.toLowerCase()) || 
                          descStr.includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handlePostItemSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser.isVerified) {
      alert(t('marketAuthAlert'));
      return;
    }
    if (!title || !price || !contact || !description) {
      alert(t('authAlertFields'));
      return;
    }

    onPostItem({
      title,
      price: parseFloat(price) || 0,
      description,
      image: image.trim() || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600',
      sellerName: currentUser.name,
      sellerNameKo: currentUser.nameKo || currentUser.name,
      sellerContact: contact,
      sellerType: currentUser.userType === 'teacher' ? 'teacher' : 'student',
      category
    });

    // Reset forms
    setTitle('');
    setPrice('');
    setCategory('daily');
    setDescription('');
    setImage('');
    setContact('');
    setIsPosting(false);
  };

  const handleActionPreCheck = () => {
    if (!currentUser.isVerified) {
      onTriggerAuth();
    } else {
      setIsPosting(true);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Top Banner Warnings */}
      <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl flex flex-col md:flex-row items-center justify-between gap-5 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="p-1.5 bg-emerald-100 text-emerald-700 rounded-lg shrink-0">
            <ShieldAlert className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-bold text-emerald-900 text-sm">🔒 {t('marketProtectedHeader')}</h3>
            <p className="text-emerald-700 text-xs mt-1 leading-relaxed">
              {t('marketProtectedDesc')}
            </p>
          </div>
        </div>

        <button
          onClick={handleActionPreCheck}
          id="post-sell-item-trigger"
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg transition-all shadow-sm flex items-center gap-1.5 shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          {t('marketPublishBtn')}
        </button>
      </div>

      {/* Main Grid View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Post Form Drawer Panel (Conditional display, shifts content on layout grid) */}
        {isPosting && (
          <div className="lg:col-span-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-4 animate-fade-in">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-800 text-xs">{t('marketFormTitle')}</h3>
              <button 
                onClick={() => setIsPosting(false)}
                className="text-xs text-slate-400 hover:text-slate-600 font-bold"
              >
                {language === 'ko' ? '접기/취소' : '收起取消'}
              </button>
            </div>

            <form onSubmit={handlePostItemSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">{t('marketFormItemName')}</label>
                <input
                  type="text"
                  required
                  placeholder={t('marketFormItemNamePlaceholder')}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">
                    {language === 'ko' ? '희망 장터가 (원)' : '期望转让价 (元/KRW)'}
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="20000"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">{t('marketFormCategory')}</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg text-slate-800 bg-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="books">📚 {t('marketCategoryBooks')}</option>
                    <option value="electronics">💻 {t('marketCategoryElectronics')}</option>
                    <option value="daily">🏠 {t('marketCategoryDaily')}</option>
                    <option value="sports">⚽ {t('marketCategorySports')}</option>
                    <option value="others">📦 {t('marketCategoryOthers')}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">{t('marketFormImage')}</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/... "
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">{t('marketFormContact')}</label>
                <input
                  type="text"
                  required
                  placeholder={language === 'ko' ? '예: 카카오 ID 혹은 연락처' : '例如：微信 ID 或 电话号码'}
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">{t('marketFormDesc')}</label>
                <textarea
                  required
                  rows={3}
                  placeholder={t('marketFormDescPlaceholder')}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-emerald-500 resize-none"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsPosting(false)}
                  className="flex-1 py-1.5 text-xs font-semibold text-slate-500 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors border border-slate-300"
                >
                  {language === 'ko' ? '취소' : '取消'}
                </button>
                <button
                  type="submit"
                  id="submit-market-item-btn"
                  className="flex-1 py-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors flex items-center justify-center gap-1"
                >
                  <Check className="w-3.5 h-3.5" />
                  {t('marketSubmitBtn')}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Listings List Panel */}
        <div className={`${isPosting ? 'lg:col-span-8' : 'lg:col-span-12'} space-y-4`}>
          
          {/* Filter and search bars */}
          <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex gap-1 overflow-x-auto w-full sm:w-auto scrollbar-none pb-1 sm:pb-0">
              {Object.entries(marketCategories).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setActiveCategory(key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                    activeCategory === key
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-500 lg:hover:bg-slate-50'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-48 shrink-0">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder={t('marketSearchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs bg-slate-50 pl-8 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>
          </div>

          {/* Grid display cards */}
          <div id="market-grid-container" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {filteredItems.length === 0 ? (
              <div className="col-span-full bg-white rounded-xl py-16 text-center text-slate-400 border border-slate-200 shadow-sm animate-fade-in">
                <ShoppingBag className="w-10 h-10 mx-auto text-slate-300 mb-2" />
                <p className="text-sm font-semibold">{t('marketEmptyTitle')}</p>
                <p className="text-xs text-slate-400 mt-1">{t('marketEmptyDesc')}</p>
              </div>
            ) : (
              filteredItems.map(item => {
                const itemTitle = language === 'ko' && item.titleKo ? item.titleKo : item.title;
                const itemDesc = language === 'ko' && item.descriptionKo ? item.descriptionKo : item.description;
                const sellerName = language === 'ko' && item.sellerNameKo ? item.sellerNameKo : item.sellerName;
                return (
                  <div key={item.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
                    
                    <div className="relative h-44 bg-slate-100 animate-fade-in">
                      <img 
                        src={item.image} 
                        alt={itemTitle} 
                        className="w-full h-full object-cover" 
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-2 left-2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
                        {marketCategories[item.category as keyof typeof marketCategories]}
                      </span>
                      <span className="absolute bottom-2 right-2 bg-yellow-400 text-slate-950 font-black text-xs px-2 py-1 rounded-lg shadow-sm border border-yellow-300">
                        {language === 'ko' ? `${item.price.toLocaleString()}원` : `￥${(item.price / 160).toFixed(0)}`}
                      </span>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-1.5">
                        <h4 className="font-bold text-slate-800 text-xs line-clamp-1 hover:text-emerald-600 cursor-pointer" title={itemTitle}>
                          {itemTitle}
                        </h4>
                        <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed h-8">
                          {itemDesc}
                        </p>
                      </div>

                      <div className="border-t border-slate-100 pt-3 space-y-2">
                        <div className="flex items-center justify-between text-[10px]">
                          <div className="flex items-center gap-1 text-slate-600">
                            <User className="w-3.5 h-3.5 text-slate-400" />
                            <span className="font-bold">{sellerName}</span>
                            <span className="text-slate-400">({item.sellerType === 'teacher' ? (language === 'ko' ? '교수/교직원' : '教师') : (language === 'ko' ? '학생' : '同学')})</span>
                          </div>
                          <span className="text-slate-400 text-[10px] font-mono">{item.time || '방금 전'}</span>
                        </div>

                        {/* Secured identity display */}
                        <div className="p-1.5 bg-emerald-50 rounded flex items-center justify-between border border-emerald-100">
                          <div className="flex items-center gap-1 font-bold text-[10px] text-emerald-700">
                            <BadgeCheck className="w-3.5 h-3.5 shrink-0" />
                            <span>{t('marketSellerVerified')}</span>
                          </div>
                        </div>

                        {/* Secured Seller Contact Block */}
                        <div className="bg-slate-50 p-2 rounded-lg border border-slate-200 flex flex-col gap-1">
                          <span className="text-[9px] uppercase font-bold text-slate-400">{t('marketSellerContactLabel')}</span>
                          {currentUser.isVerified ? (
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-mono font-bold text-slate-700 select-all">{item.sellerContact}</span>
                              <button
                                onClick={() => {
                                  navigator.clipboard.writeText(item.sellerContact);
                                  alert(language === 'ko' ? '연락처가 성공적으로 복사되었습니다.' : '联系方式已成功复制，快联系同学面交吧！');
                                }}
                                className="text-[10px] font-bold text-blue-600 hover:underline"
                              >
                                {language === 'ko' ? '복사' : '复制'}
                              </button>
                            </div>
                          ) : (
                            <span className="text-[10px] font-medium text-slate-500 italic">{t('marketSellerContactLocked')}</span>
                          )}
                        </div>

                      </div>
                    </div>

                  </div>
                );
              })
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
