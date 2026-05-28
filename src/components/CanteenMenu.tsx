import React, { useState } from 'react';
import { Star, Plus, Clock, MapPin, Search, ChevronRight, Check } from 'lucide-react';
import { Canteen, Dish, User, DishReview } from '../types';
import { useLanguage } from '../i18n';

interface CanteenProps {
  canteens: Canteen[];
  currentUser: User;
  onAddDishReview: (canteenId: string, dishId: string, review: Omit<DishReview, 'id' | 'time'>) => void;
  onTriggerAuth: () => void;
}

export default function CanteenMenu({ 
  canteens, 
  currentUser, 
  onAddDishReview, 
  onTriggerAuth 
}: CanteenProps) {
  const { language, t } = useLanguage();
  const [selectedCanteenId, setSelectedCanteenId] = useState(canteens[0]?.id || '');
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [rating, setRating] = useState(5);
  const [commentText, setCommentText] = useState('');
  const [dishCategory, setDishCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Finding currently selected canteen
  const currentCanteen = canteens.find(c => c.id === selectedCanteenId) || canteens[0];

  // Formatting categories for translation
  const dishCategories = {
    all: t('canteenCategoryAll'),
    meat: t('canteenCategoryMeat'),
    veg: t('canteenCategoryVeg'),
    staple: t('canteenCategoryStaple'),
    soup: t('canteenCategorySoup')
  };

  const getCanteenName = (c: Canteen) => language === 'ko' && c.nameKo ? c.nameKo : c.name;
  const getCanteenLocation = (c: Canteen) => language === 'ko' && c.locationKo ? c.locationKo : c.location;
  const getCanteenOpenHours = (c: Canteen) => language === 'ko' && c.openHoursKo ? c.openHoursKo : c.openHours;
  const getDishName = (d: Dish) => language === 'ko' && d.nameKo ? d.nameKo : d.name;

  // Filter dishes within current canteen
  const filteredDishes = currentCanteen?.dishes.filter(dish => {
    const matchesCategory = dishCategory === 'all' || dish.category === dishCategory;
    const nameStr = `${dish.name} ${dish.nameKo || ''}`.toLowerCase();
    const matchesSearch = nameStr.includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }) || [];

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser.isVerified) {
      onTriggerAuth();
      return;
    }
    if (!commentText.trim() || !selectedDish) return;

    onAddDishReview(currentCanteen.id, selectedDish.id, {
      author: currentUser.name,
      authorKo: currentUser.nameKo || currentUser.name,
      rating: rating,
      comment: commentText,
      commentKo: commentText,
      isVerified: true
    });

    // Keep active selected dish review modal/drawer updated locally
    const updatedReviews: DishReview[] = [
      {
        id: 'new-rev-' + Date.now(),
        author: currentUser.name,
        authorKo: currentUser.nameKo || currentUser.name,
        rating: rating,
        comment: commentText,
        commentKo: commentText,
        time: '刚刚',
        isVerified: true
      },
      ...selectedDish.reviews
    ];

    const updatedRating = parseFloat(
      (updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length).toFixed(1)
    );

    setSelectedDish({
      ...selectedDish,
      reviews: updatedReviews,
      rating: updatedRating
    });

    setCommentText('');
    setRating(5);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Top Banner Canteen Chooser */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
        
        {/* Left Side: Description and selector */}
        <div className="md:col-span-4 flex flex-col justify-between space-y-4">
          <div>
            <h2 className="font-bold text-slate-800 text-sm flex items-center gap-1">
              ✨ {t('canteenHeader')}
            </h2>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              {t('canteenDesc')}
            </p>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-550 uppercase tracking-wider">{t('canteenLabelChoose')}</label>
            <div className="flex flex-col gap-1.5">
              {canteens.map(c => (
                <button
                  key={c.id}
                  onClick={() => {
                    setSelectedCanteenId(c.id);
                    setSelectedDish(null);
                  }}
                  className={`w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-between transition-all ${
                    selectedCanteenId === c.id
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/40'
                  }`}
                >
                  <span className="truncate pr-2">{getCanteenName(c)}</span>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Current Canteen General Info Container */}
        <div id="canteen-hub-info" className="md:col-span-8 bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between">
          <div className="space-y-3">
            <span className="text-[10px] bg-blue-100 text-blue-700 font-bold px-2 py-0.5 rounded border border-blue-200/30">
              CJU Campus Food Spot
            </span>
            <h3 className="font-bold text-slate-800 text-sm">{getCanteenName(currentCanteen)}</h3>
            <div className="space-y-1.5 text-xs text-slate-600">
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span><b>{t('canteenPosition')}</b>{getCanteenLocation(currentCanteen)}</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span><b>{t('canteenHours')}</b>{getCanteenOpenHours(currentCanteen)}</span>
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-3 mt-4 text-[11px] text-slate-500 leading-relaxed">
            <span className="font-bold text-rose-600">{t('canteenTipTitle')}</span> 
            {t('canteenTipDesc')}
          </div>
        </div>

      </div>

      {/* Main Content Split: Dishes Grid on Left, Reviews Detail on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Dishes List (Left Side) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Filters Bar */}
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 animate-fade-in">
            <div className="flex gap-1 overflow-x-auto w-full sm:w-auto scrollbar-none pb-1 sm:pb-0">
              {Object.entries(dishCategories).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setDishCategory(key)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                    dishCategory === key
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-44 shrink-0">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder={t('canteenFilterSearch')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs bg-slate-50 pl-8 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>
          </div>

          {/* Dishes Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredDishes.length === 0 ? (
              <div className="col-span-full bg-white rounded-xl py-12 text-center text-slate-400 border border-slate-200 shadow-sm animate-fade-in">
                <p className="text-xs">{t('canteenNoDish')}</p>
              </div>
            ) : (
              filteredDishes.map((dish) => (
                <div 
                  key={dish.id}
                  onClick={() => setSelectedDish(dish)}
                  className={`bg-white rounded-xl border transition-all overflow-hidden cursor-pointer flex flex-col justify-between ${
                    selectedDish?.id === dish.id 
                      ? 'border-blue-600 shadow-md ring-2 ring-blue-500/10' 
                      : 'border-slate-200 shadow-sm hover:border-slate-350 hover:shadow-md'
                  }`}
                >
                  <div className="relative h-32 bg-slate-100">
                    <img 
                      src={dish.image} 
                      alt={getDishName(dish)} 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-2 left-2 bg-slate-900/60 backdrop-blur-xs text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                      {dishCategories[dish.category as keyof typeof dishCategories]}
                    </span>
                    <span className="absolute bottom-2 right-2 bg-blue-600 text-white font-bold text-xs px-2 py-0.5 rounded shadow-sm">
                      {language === 'ko' ? `${dish.price.toLocaleString()}원` : `￥${(dish.price / 160).toFixed(1)}`}
                    </span>
                  </div>

                  <div className="p-3.5 space-y-2">
                    <h3 className="font-bold text-slate-800 text-xs line-clamp-1">{getDishName(dish)}</h3>
                    
                    <div className="flex items-center justify-between text-[11px] pt-1.5 border-t border-slate-100">
                      <div className="flex items-center gap-1 text-slate-500">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span className="font-bold text-amber-500">{dish.rating}</span>
                        <span>({dish.reviews.length})</span>
                      </div>
                      <span className="text-[10px] text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded border border-blue-100/60">
                        {t('canteenReviewAction')}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

        </div>

        {/* Detailed Reviews Box (Right Side) */}
        <div id="dish-reviews-container" className="lg:col-span-5 space-y-4">
          
          {selectedDish ? (
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-4 animate-fade-in">
              
              {/* Review Dish Header */}
              <div className="flex gap-3 pb-3 border-b border-slate-200">
                <img 
                  src={selectedDish.image} 
                  alt={getDishName(selectedDish)} 
                  className="w-16 h-16 object-cover rounded-lg border border-slate-200 shrink-0" 
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h3 className="font-bold text-slate-800 text-xs">{getDishName(selectedDish)}</h3>
                  <div className="flex items-center gap-1.5 mt-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="font-bold text-slate-700 text-xs">{selectedDish.rating}</span>
                    <span className="text-[11px] text-slate-400">({selectedDish.reviews.length})</span>
                  </div>
                  <p className="text-[11px] text-blue-600 font-bold mt-1">
                    {t('canteenPriceLabel')} {language === 'ko' ? `${selectedDish.price.toLocaleString()}원` : `￥${(selectedDish.price / 160).toFixed(1)}`}
                  </p>
                </div>
              </div>

              {/* Submit Star Form */}
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-3">
                <h4 className="font-bold text-slate-700 text-xs">{t('canteenReviewSubtitle')}</h4>
                
                {currentUser.isVerified ? (
                  <form onSubmit={handleReviewSubmit} className="space-y-3">
                    
                    {/* Star ratings */}
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-slate-500 mr-2">{language === 'ko' ? '내 평점:' : '你的评分：'}</span>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setRating(s)}
                          className="focus:outline-none"
                        >
                          <Star className={`w-5 h-5 ${
                            s <= rating 
                              ? 'fill-amber-400 text-amber-400' 
                              : 'text-slate-300 hover:text-amber-400'
                          }`} />
                        </button>
                      ))}
                      <span className="text-xs font-bold text-amber-500 ml-2">
                        {rating === 5 ? (language === 'ko' ? '대박추천' : '极力指路') : 
                         rating === 4 ? (language === 'ko' ? '맛있음' : '物美价廉') : 
                         rating === 3 ? (language === 'ko' ? '평범함' : '味道一般') : 
                         rating === 2 ? (language === 'ko' ? '약간부족' : '美中不足') : (language === 'ko' ? '내돈내산 비추' : '非常踩雷')}
                      </span>
                    </div>

                    {/* Review text */}
                    <div>
                      <textarea
                        required
                        placeholder={t('canteenReviewTextarea')}
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        rows={2}
                        className="w-full text-xs p-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 resize-none text-slate-800"
                      />
                    </div>

                    <button
                      type="submit"
                      id="submit-dish-rating-btn"
                      className="w-full py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      {t('canteenReviewSubmitBtn')}
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-3 bg-white rounded-lg border border-slate-200">
                    <p className="text-[11px] text-slate-500">{t('canteenReviewNoAuth')}</p>
                    <button
                      type="button"
                      onClick={onTriggerAuth}
                      className="mt-2 text-xs font-bold text-blue-600 underline"
                    >
                      {t('canteenReviewGoAuth')}
                    </button>
                  </div>
                )}
              </div>

              {/* Reviews List */}
              <div className="space-y-3">
                <h4 className="font-bold text-slate-800 text-xs border-b border-slate-100 pb-2">{t('canteenReviewListHeader')}</h4>
                
                {selectedDish.reviews.length === 0 ? (
                  <p className="text-xs text-slate-400 italic text-center py-4">{t('canteenReviewEmpty')}</p>
                ) : (
                  <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                    {selectedDish.reviews.map((rev) => (
                      <div key={rev.id} className="p-3 bg-slate-50 rounded-lg space-y-1.5 border border-slate-200">
                        <div className="flex items-center justify-between text-[11px]">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-slate-700">{language === 'ko' && rev.authorKo ? rev.authorKo : rev.author}</span>
                            {rev.isVerified && (
                              <span className="bg-emerald-50 text-emerald-600 px-1 py-0.2 rounded text-[9px] font-bold border border-emerald-200/40">{t('verifiedUser')}</span>
                            )}
                          </div>
                          <span className="text-slate-400 text-[10px]">{rev.time}</span>
                        </div>

                        {/* Rating stars */}
                        <div className="flex items-center">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} className={`w-3 h-3 ${
                              s <= rev.rating 
                               ? 'fill-amber-400 text-amber-400' 
                               : 'text-slate-200'
                            }`} />
                          ))}
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed pt-0.5">
                          {rev.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          ) : (
            <div className="bg-slate-50 rounded-xl p-8 border border-slate-200 text-center text-slate-400 h-96 flex flex-col justify-center items-center">
              <svg className="w-12 h-12 text-slate-300 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <h3 className="font-bold text-slate-700 text-xs">{t('canteenSelectPrompt')}</h3>
              <p className="text-[11px] text-slate-550 mt-1 max-w-xs leading-relaxed">
                {t('canteenSelectPromptDesc')}
              </p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
