import React, { useState } from 'react';
import { 
  PlusCircle, 
  Search, 
  MapPin, 
  Calendar, 
  Phone, 
  Heart, 
  Users, 
  CheckCircle, 
  BookmarkCheck,
  Megaphone
} from 'lucide-react';
import { LostFoundItem, CampusEvent, User } from '../types';
import { useLanguage } from '../i18n';

interface LostFoundProps {
  lostFoundList: LostFoundItem[];
  eventsList: CampusEvent[];
  currentUser: User;
  onAddLostFound: (item: Omit<LostFoundItem, 'id' | 'time' | 'isResolved'>) => void;
  onAddEvent: (event: Omit<CampusEvent, 'id' | 'likes'>) => void;
  onToggleResolveLostFound: (id: string) => void;
  onLikeEvent: (id: string) => void;
  onJoinEvent: (id: string) => void;
  onTriggerAuth: () => void;
}

export default function LostAndFound({
  lostFoundList,
  eventsList,
  currentUser,
  onAddLostFound,
  onAddEvent,
  onToggleResolveLostFound,
  onLikeEvent,
  onJoinEvent,
  onTriggerAuth
}: LostFoundProps) {
  const { language, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'lostfound' | 'events'>('lostfound');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Sub form selector within drawer
  const [formType, setFormType] = useState<'lost' | 'found' | 'event'>('lost');

  // Fields for lost and found
  const [lfItemName, setLfItemName] = useState('');
  const [lfDate, setLfDate] = useState('');
  const [lfLocation, setLfLocation] = useState('');
  const [lfContact, setLfContact] = useState('');
  const [lfDescription, setLfDescription] = useState('');
  const [lfImage, setLfImage] = useState('');

  // Fields for events
  const [evTitle, setEvTitle] = useState('');
  const [evOrganizer, setEvOrganizer] = useState('');
  const [evDate, setEvDate] = useState('');
  const [evTime, setEvTime] = useState('');
  const [evLocation, setEvLocation] = useState('');
  const [evDescription, setEvDescription] = useState('');
  const [evImage, setEvImage] = useState('');

  const handlePublishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser.isVerified) {
      alert(t('lostAuthAlert'));
      return;
    }

    if (formType === 'lost' || formType === 'found') {
      if (!lfItemName || !lfLocation || !lfContact || !lfDescription) {
        alert(t('authAlertFields'));
        return;
      }
      onAddLostFound({
        type: formType,
        itemName: lfItemName,
        itemNameKo: lfItemName,
        date: lfDate || '오늘',
        dateKo: lfDate || '오늘',
        location: lfLocation,
        locationKo: lfLocation,
        image: lfImage.trim() || undefined,
        contact: lfContact,
        description: lfDescription,
        descriptionKo: lfDescription,
        publisher: currentUser.name,
        publisherKo: currentUser.nameKo || currentUser.name
      });
      // Clear forms
      setLfItemName('');
      setLfDate('');
      setLfLocation('');
      setLfContact('');
      setLfDescription('');
      setLfImage('');
      setIsFormOpen(false);
      setActiveTab('lostfound');
    } else {
      if (!evTitle || !evOrganizer || !evLocation || !evDescription) {
        alert(t('authAlertFields'));
        return;
      }
      onAddEvent({
        title: evTitle,
        titleKo: evTitle,
        organizer: evOrganizer,
        organizerKo: evOrganizer,
        date: evDate || '일정 미정',
        dateKo: evDate || '일정 미정',
        time: evTime || '시간 미정',
        timeKo: evTime || '시간 미정',
        location: evLocation,
        locationKo: evLocation,
        description: evDescription,
        descriptionKo: evDescription,
        image: evImage.trim() || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
        participants: 12,
        isJoined: false
      });
      // Clear forms
      setEvTitle('');
      setEvOrganizer('');
      setEvDate('');
      setEvTime('');
      setEvLocation('');
      setEvDescription('');
      setEvImage('');
      setIsFormOpen(false);
      setActiveTab('events');
    }
  };

  const filteredLostFound = lostFoundList.filter(item => {
    const query = searchQuery.toLowerCase();
    const nameStr = `${item.itemName} ${item.itemNameKo || ''}`.toLowerCase();
    const descStr = `${item.description} ${item.descriptionKo || ''}`.toLowerCase();
    const locStr = `${item.location} ${item.locationKo || ''}`.toLowerCase();
    return nameStr.includes(query) || descStr.includes(query) || locStr.includes(query);
  });

  const filteredEvents = eventsList.filter(ev => {
    const query = searchQuery.toLowerCase();
    const titleStr = `${ev.title} ${ev.titleKo || ''}`.toLowerCase();
    const orgStr = `${ev.organizer} ${ev.organizerKo || ''}`.toLowerCase();
    const descStr = `${ev.description} ${ev.descriptionKo || ''}`.toLowerCase();
    return titleStr.includes(query) || orgStr.includes(query) || descStr.includes(query);
  });

  const handleActionCheck = () => {
    if (!currentUser.isVerified) {
      onTriggerAuth();
    } else {
      setIsFormOpen(true);
    }
  };

  const getLfItemName = (it: LostFoundItem) => language === 'ko' && it.itemNameKo ? it.itemNameKo : it.itemName;
  const getLfLocation = (it: LostFoundItem) => language === 'ko' && it.locationKo ? it.locationKo : it.location;
  const getLfDate = (it: LostFoundItem) => language === 'ko' && it.dateKo ? it.dateKo : it.date;
  const getLfDescription = (it: LostFoundItem) => language === 'ko' && it.descriptionKo ? it.descriptionKo : it.description;
  const getLfPublisher = (it: LostFoundItem) => language === 'ko' && it.publisherKo ? it.publisherKo : it.publisher;

  const getEvTitle = (ev: CampusEvent) => language === 'ko' && ev.titleKo ? ev.titleKo : ev.title;
  const getEvOrganizer = (ev: CampusEvent) => language === 'ko' && ev.organizerKo ? ev.organizerKo : ev.organizer;
  const getEvLocation = (ev: CampusEvent) => language === 'ko' && ev.locationKo ? ev.locationKo : ev.location;
  const getEvDate = (ev: CampusEvent) => language === 'ko' && ev.dateKo ? ev.dateKo : ev.date;
  const getEvTime = (ev: CampusEvent) => language === 'ko' && ev.timeKo ? ev.timeKo : ev.time;
  const getEvDescription = (ev: CampusEvent) => language === 'ko' && ev.descriptionKo ? ev.descriptionKo : ev.description;

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Tab bar header and direct actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm animate-fade-in">
        
        {/* Toggle tabs and labels */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => { setActiveTab('lostfound'); setIsFormOpen(false); }}
            className={`py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'lostfound'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <BookmarkCheck className="w-4 h-4 shrink-0" />
            {t('lostfoundTab')}
          </button>
          
          <button
            onClick={() => { setActiveTab('events'); setIsFormOpen(false); }}
            className={`py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'events'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <Megaphone className="w-4 h-4 shrink-0" />
            {t('eventsTab')}
          </button>
        </div>

        {/* Action input & trigger */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-48">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder={activeTab === 'lostfound' ? t('lostSearchPlaceholder') : t('eventSearchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs bg-slate-50 pl-8 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white"
            />
          </div>

          <button
            onClick={handleActionCheck}
            id="register-lf-trigger-btn"
            className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg flex items-center gap-1.5 shrink-0 transition-colors shadow-xs"
          >
            <PlusCircle className="w-4 h-4" />
            {t('lostPublishBtn')}
          </button>
        </div>

      </div>

      {/* Main Container Layout split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Publish form overlay drawer */}
        {isFormOpen && (
          <div className="lg:col-span-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-4 animate-fade-in">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-800 text-xs">{t('lostFormHeader')}</h3>
              <button 
                onClick={() => setIsFormOpen(false)}
                className="text-xs text-slate-400 hover:text-slate-600 font-bold"
              >
                {language === 'ko' ? '접기/취소' : '收起取消'}
              </button>
            </div>

            {/* Selection of Sub type */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">{t('lostFormTypeLabel')}</label>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => setFormType('lost')}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                    formType === 'lost' ? 'bg-amber-100 text-amber-850 border border-amber-350' : 'bg-slate-50 text-slate-550'
                  }`}
                >
                  {t('lostTypeLost')}
                </button>
                <button
                  type="button"
                  onClick={() => setFormType('found')}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                    formType === 'found' ? 'bg-emerald-100 text-emerald-850 border border-emerald-300' : 'bg-slate-50 text-slate-550'
                  }`}
                >
                  {t('lostTypeFound')}
                </button>
                <button
                  type="button"
                  onClick={() => setFormType('event')}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                    formType === 'event' ? 'bg-blue-100 text-blue-850 border border-blue-300' : 'bg-slate-50 text-slate-550'
                  }`}
                >
                  {t('lostTypeEvent')}
                </button>
              </div>
            </div>

            {/* Render form conditionally */}
            <form onSubmit={handlePublishSubmit} className="space-y-4">
              {formType === 'lost' || formType === 'found' ? (
                // Lost Found input fields
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">{t('lostFormLfItemName')}</label>
                    <input
                      type="text"
                      required
                      placeholder="iPad Air Magic Keyboard, wallet..."
                      value={lfItemName}
                      onChange={(e) => setLfItemName(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 mb-1">{t('lostFormLfDate')}</label>
                      <input
                        type="text"
                        placeholder="2026-05-28"
                        value={lfDate}
                        onChange={(e) => setLfDate(e.target.value)}
                        className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 mb-1">{t('lostFormLfLoc')}</label>
                      <input
                        type="text"
                        required
                        placeholder="Library, Cheongseok-gwan..."
                        value={lfLocation}
                        onChange={(e) => setLfLocation(e.target.value)}
                        className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">{t('lostFormLfContact')}</label>
                    <input
                      type="text"
                      required
                      placeholder={language === 'ko' ? '학번, 이메일 혹은 카카오' : '微信、学号或电话，仅同学登录后可见'}
                      value={lfContact}
                      onChange={(e) => setLfContact(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">{t('lostFormLfDesc')}</label>
                    <textarea
                      required
                      rows={3}
                      placeholder={t('lostFormLfDescPlaceholder')}
                      value={lfDescription}
                      onChange={(e) => setLfDescription(e.target.value)}
                      className="w-full text-xs p-2 rounded-lg text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none border border-slate-200"
                    />
                  </div>
                </div>
              ) : (
                // Events input fields
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">{t('lostFormEvTitle')}</label>
                    <input
                      type="text"
                      required
                      placeholder="Campus concert, academic forum..."
                      value={evTitle}
                      onChange={(e) => setEvTitle(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 mb-1">{t('lostFormEvOrganizer')}</label>
                      <input
                        type="text"
                        required
                        placeholder="Department, club name..."
                        value={evOrganizer}
                        onChange={(e) => setEvOrganizer(e.target.value)}
                        className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 mb-1">{t('lostFormEvLoc')}</label>
                      <input
                        type="text"
                        required
                        placeholder="Main hall, playground..."
                        value={evLocation}
                        onChange={(e) => setEvLocation(e.target.value)}
                        className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 mb-1">{t('lostFormEvDate')}</label>
                      <input
                        type="text"
                        placeholder="2026-05-30"
                        value={evDate}
                        onChange={(e) => setEvDate(e.target.value)}
                        className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 mb-1">{t('lostFormEvTime')}</label>
                      <input
                        type="text"
                        placeholder="18:30 - 20:30"
                        value={evTime}
                        onChange={(e) => setEvTime(e.target.value)}
                        className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">{t('lostFormEvPoster')}</label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={evImage}
                      onChange={(e) => setEvImage(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">{t('lostFormEvDesc')}</label>
                    <textarea
                      required
                      rows={3}
                      placeholder={t('lostFormEvDescPlaceholder')}
                      value={evDescription}
                      onChange={(e) => setEvDescription(e.target.value)}
                      className="w-full text-xs p-2 rounded-lg text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none border border-slate-200"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                id="submit-action-announcement"
                className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition-all shadow-xs flex items-center justify-center gap-1"
              >
                <CheckCircle className="w-4 h-4" />
                {t('lostFormSubmitBtn')}
              </button>
            </form>

          </div>
        )}

        {/* Dynamic Display lists */}
        <div className={`${isFormOpen ? 'lg:col-span-8' : 'lg:col-span-12'} space-y-4`}>
          
          {activeTab === 'lostfound' ? (
            
            // Render Lost Found Cards
            <div id="lost-found-container" className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredLostFound.length === 0 ? (
                <div className="col-span-full bg-white rounded-xl py-12 text-center text-slate-400 border border-slate-200 shadow-sm animate-fade-in">
                  <p className="text-sm">{t('lostNoResults')}</p>
                </div>
              ) : (
                filteredLostFound.map((item) => (
                  <div 
                    key={item.id} 
                    className={`bg-white rounded-xl p-4 border shadow-sm flex flex-col justify-between space-y-3 transition-all ${
                      item.isResolved 
                        ? 'opacity-60 bg-slate-50 border-slate-200 shadow-none' 
                        : item.type === 'lost' 
                          ? 'border-amber-200 hover:border-amber-300' 
                          : 'border-emerald-200 hover:border-emerald-300'
                    }`}
                  >
                    <div>
                      {/* Top Header Labels */}
                      <div className="flex items-center justify-between">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                          item.type === 'lost' 
                            ? 'bg-amber-100 text-amber-800' 
                            : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {item.type === 'lost' ? t('lostTypeLost') : t('lostTypeFound')}
                        </span>

                        <span className="text-[10px] text-slate-400 font-semibold">
                          {t('lostPublishTimeLabel')} {item.time ? item.time.split(' ')[0] : '오늘'}
                        </span>
                      </div>

                      {/* Info lines */}
                      <div className="mt-3 space-y-1">
                        <h4 className="font-bold text-slate-800 text-xs flex items-center gap-1.5 leading-tight">
                          {getLfItemName(item)}
                          {item.isResolved && <span className="bg-slate-200 text-slate-500 font-bold text-[9px] px-1.5 py-0.5 rounded border border-slate-300">{t('lostResolvedLabel')}</span>}
                        </h4>
                        <p className="text-xs text-slate-600 font-semibold flex items-center gap-1 leading-snug">
                          <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                          <span>{t('lostLocationLabel')}{getLfLocation(item)}</span>
                        </p>
                        <p className="text-xs text-slate-600 font-semibold flex items-center gap-1 leading-snug">
                          <Calendar className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                          <span>{t('lostDateLabel')}{getLfDate(item)}</span>
                        </p>
                      </div>

                      {/* Description */}
                      <p className="text-[11px] text-slate-500 mt-2 leading-relaxed bg-slate-50 p-2. rounded-lg border border-slate-200/50">
                        {getLfDescription(item)}
                      </p>
                    </div>

                    {/* Bottom contact block */}
                    <div className="border-t border-slate-150 pt-2.5 space-y-2">
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span>{t('lostPublisherLabel')} <b>{getLfPublisher(item)}</b> ({t('verifiedUser')})</span>
                        
                        {/* If publisher is current user, allow toggling resolve status */}
                        {currentUser.isVerified && item.publisher === currentUser.name && (
                          <button
                            onClick={() => onToggleResolveLostFound(item.id)}
                            className="text-blue-600 font-bold text-[10px] hover:underline"
                          >
                            {language === 'ko' ? '상태 변경' : `标记为${item.isResolved ? '寻物中' : '已找回'}`}
                          </button>
                        )}
                      </div>

                      {/* Secure locked contact box */}
                      <div className="bg-slate-50 p-2 rounded-lg flex items-center justify-between border border-slate-200">
                        <div className="flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5 text-slate-400" />
                          {currentUser.isVerified ? (
                            <span className="text-xs font-mono font-bold text-slate-700 select-all">{item.contact}</span>
                          ) : (
                            <span className="text-[10px] text-slate-400 italic">{t('lostContactLocked')}</span>
                          )}
                        </div>

                        {currentUser.isVerified && (
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(item.contact);
                              alert(language === 'ko' ? '복사되었습니다.' : '已复制联系人信息到剪切板！');
                            }}
                            className="text-[10px] font-bold text-blue-600 hover:underline"
                          >
                            {language === 'ko' ? '복사' : '复制'}
                          </button>
                        )}
                      </div>
                    </div>

                  </div>
                ))
              )}
            </div>
            
          ) : (
            
            // Render Campus Events
            <div id="events-grid-container" className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredEvents.length === 0 ? (
                <div className="col-span-full bg-white rounded-xl py-12 text-center text-slate-400 border border-slate-200 shadow-sm animate-fade-in">
                  <p className="text-sm">{t('eventNoResults')}</p>
                </div>
              ) : (
                filteredEvents.map((ev) => {
                  const evTitle = getEvTitle(ev);
                  const evOrganizer = getEvOrganizer(ev);
                  const evLocation = getEvLocation(ev);
                  const evDate = getEvDate(ev);
                  const evTime = getEvTime(ev);
                  const evDescription = getEvDescription(ev);
                  return (
                    <div key={ev.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-all antialiased animate-fade-in">
                      
                      {/* Header Image */}
                      {ev.image && (
                        <div className="relative h-40 bg-slate-100 shrink-0">
                          <img 
                            src={ev.image} 
                            alt={evTitle} 
                            className="w-full h-full object-cover" 
                            referrerPolicy="no-referrer"
                          />
                          <span className="absolute top-2 left-2 bg-slate-900/60 backdrop-blur-xs text-[9px] text-white font-bold px-1.5 py-0.5 rounded">
                            {language === 'ko' ? '캠퍼스 소식' : '校园推广'}
                          </span>
                        </div>
                      )}

                      <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                        
                        {/* Event description */}
                        <div className="space-y-2">
                          <span className="text-[9.5px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-100/60">
                            {t('eventOrganizerLabel')} {evOrganizer}
                          </span>
                          
                          <h4 className="font-bold text-slate-800 text-xs leading-snug hover:text-blue-600 cursor-pointer">
                            {evTitle}
                          </h4>

                          <div className="space-y-1 text-slate-500 text-[11px] leading-snug">
                            <p className="flex items-center gap-1 font-semibold">
                              <Calendar className="w-3.5 h-3.5 text-slate-400" />
                              <span>{t('eventTimeLabel')}{evDate} {evTime}</span>
                            </p>
                            <p className="flex items-center gap-1 font-semibold">
                              <MapPin className="w-3.5 h-3.5 text-slate-400" />
                              <span>{t('eventLocationLabel')}{evLocation}</span>
                            </p>
                          </div>

                          <p className="text-[11px] text-slate-400 line-clamp-3 leading-relaxed mt-1">
                            {evDescription}
                          </p>
                        </div>

                        {/* Interactive block */}
                        <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
                          
                          <div className="flex items-center gap-3 text-slate-500 text-xs font-bold">
                            <button 
                              onClick={() => onLikeEvent(ev.id)}
                              className={`flex items-center gap-1 hover:text-rose-600 transition-colors ${
                                ev.hasLiked ? 'text-rose-650' : ''
                              }`}
                            >
                              <Heart className={`w-3.5 h-3.5 ${ev.hasLiked ? 'fill-rose-650 text-rose-650' : ''}`} />
                              <span>{ev.likes}</span>
                            </button>

                            <span className="flex items-center gap-1 text-[11px] text-slate-400">
                              <Users className="w-3.5 h-3.5 text-slate-400" />
                              <span>{ev.participants} {t('eventParticipantsCount')}</span>
                            </span>
                          </div>

                          <button
                            onClick={() => {
                              if (!currentUser.isVerified) {
                                onTriggerAuth();
                                return;
                              }
                              onJoinEvent(ev.id);
                            }}
                            className={`px-3 py-1 rounded text-xs font-bold transition-all ${
                              ev.isJoined 
                                ? 'bg-emerald-100 text-emerald-700' 
                                : 'bg-blue-600 text-white hover:bg-blue-700 hover:scale-[1.02]'
                            }`}
                          >
                            {ev.isJoined ? t('eventJoinedTrue') : t('eventJoinBtn')}
                          </button>

                        </div>

                      </div>

                    </div>
                  );
                })
              )}
            </div>

          )}

        </div>

      </div>

    </div>
  );
}
