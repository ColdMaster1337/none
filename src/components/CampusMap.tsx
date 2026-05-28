import React, { useState, useEffect } from 'react';
import { MapPin, Search, Phone, Bus, BookOpen, Clock, Award, Cloud, Sun, CloudRain, Snowflake, Wind, RefreshCw, ExternalLink } from 'lucide-react';
import { MapPlace, CampusLifeInfo } from '../types';
import { useLanguage } from '../i18n';

interface MapProps {
  places: MapPlace[];
  lifeInfo: CampusLifeInfo;
}

export default function CampusMap({ places, lifeInfo }: MapProps) {
  const { language, t } = useLanguage();
  const [selectedPlaceId, setSelectedPlaceId] = useState(places[0]?.id || '');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // weather states
  const [weather, setWeather] = useState<any>(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherError, setWeatherError] = useState<string | null>(null);

  const fetchWeather = async () => {
    setWeatherLoading(true);
    setWeatherError(null);
    try {
      const res = await fetch('/api/weather');
      if (!res.ok) throw new Error('Failed to fetch weather');
      const data = await res.json();
      setWeather(data);
    } catch (err: any) {
      console.error('Failed to load weather:', err);
      setWeatherError(err.message || 'Error');
    } finally {
      setWeatherLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  const getWeatherIcon = (cond: string, needUmbrella: boolean) => {
    const c = cond ? cond.toLowerCase() : '';
    if (needUmbrella || c.includes('rain') || c.includes('shower') || c.includes('drizzle')) return <CloudRain className="w-8 h-8 text-blue-500" />;
    if (c.includes('snow') || c.includes('freeze')) return <Snowflake className="w-8 h-8 text-sky-400" />;
    if (c.includes('cloud') || c.includes('overcast')) return <Cloud className="w-8 h-8 text-slate-400" />;
    if (c.includes('wind') || c.includes('storm')) return <Wind className="w-8 h-8 text-teal-500" />;
    return <Sun className="w-8 h-8 text-amber-500" />;
  };

  const getWeatherTheme = (cond: string, needUmbrella: boolean) => {
    if (needUmbrella) return {
      cardBg: "bg-blue-50/70 border-blue-200/65 shadow-sm",
      accentBadge: "bg-blue-600 text-white",
      statusText: language === 'ko' ? '강우・우산 필요 ☔' : '下雨・带好雨伞 ☔',
    };
    const c = cond ? cond.toLowerCase() : '';
    if (c.includes('snow')) return {
      cardBg: "bg-sky-50/70 border-sky-200/65 shadow-sm",
      accentBadge: "bg-sky-500 text-white",
      statusText: language === 'ko' ? '강설・우산 필요 ❄️' : '有降雪・带伞防寒 ❄️',
    };
    if (c.includes('cloud') || c.includes('overcast')) return {
      cardBg: "bg-slate-50/70 border-slate-200 shadow-sm",
      accentBadge: "bg-slate-550 text-white",
      statusText: language === 'ko' ? '날씨 흐림 ☁️' : '多云微凉 ☁️',
    };
    return {
      cardBg: "bg-amber-50/65 border-amber-200/50 shadow-sm",
      accentBadge: "bg-amber-500 text-white",
      statusText: language === 'ko' ? '맑음・우산 불필요 ☀️' : '晴空万里・无需带伞 ☀️',
    };
  };

  const weatherTheme = weather ? getWeatherTheme(weather.condition, weather.needUmbrella) : {
    cardBg: "bg-slate-50/65 border-slate-200 shadow-sm",
    accentBadge: "bg-slate-500 text-white",
    statusText: language === 'ko' ? '조회 중...' : '正在查询...'
  };

  const currentPlace = places.find(p => p.id === selectedPlaceId) || places[0];

  const placeTypes = {
    all: t('mapCategoryAll'),
    learning: t('mapCategoryLearning'),
    dormitory: t('mapCategoryDormitory'),
    canteen: t('mapCategoryCanteen'),
    facility: t('mapCategoryFacility')
  };

  const getPlaceName = (p: MapPlace) => language === 'ko' && p.nameKo ? p.nameKo : p.name;
  const getPlaceDesc = (p: MapPlace) => language === 'ko' && p.descriptionKo ? p.descriptionKo : p.description;
  const getPlaceTips = (p: MapPlace) => language === 'ko' && p.tipsKo ? p.tipsKo : p.tips;
  const getPlaceOpenHours = (p: MapPlace) => language === 'ko' && p.openHoursKo ? p.openHoursKo : p.openHours;

  const filteredPlaces = places.filter(place => {
    const matchesCategory = activeCategory === 'all' || place.type === activeCategory;
    const searchString = `${place.name} ${place.nameKo || ''} ${place.description} ${place.descriptionKo || ''}`.toLowerCase();
    const matchesSearch = searchString.includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Top Description and Filters */}
      <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
            🗺️ {t('mapTitle')}
          </h2>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            {t('mapDesc')}
          </p>
        </div>

        {/* Quick query */}
        <div className="relative w-full md:w-56 shrink-0">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder={t('mapSearchPlaceholder')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs bg-slate-50 pl-8 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white"
          />
        </div>
      </div>

      {/* Grid Layout map and Details split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Vector map visualization Canvas (Left Center Columns) */}
        <div className="lg:col-span-8 flex flex-col space-y-4">
          
          {/* Categories select tabs */}
          <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
            {Object.entries(placeTypes).map(([key, label]) => (
              <button
                key={key}
                onClick={() => { setActiveCategory(key); setSearchQuery(''); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  activeCategory === key
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-800 border border-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Map canvas screen */}
          <div className="relative aspect-[4/3] bg-gradient-to-br from-blue-50/50 via-slate-100 to-teal-50/40 rounded-xl border border-slate-200 shadow-inner overflow-hidden flex items-center justify-center">
            
            {/* Grid Pattern overlay */}
            <div className="absolute inset-0 bg-grid-slate-200/50 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] pointer-events-none"></div>

            {/* Simulated Lake on campus */}
            <div className="absolute top-[45%] left-[40%] w-[33%] h-[18%] bg-blue-100/75 border border-blue-200 rounded-full blur-0.5 flex items-center justify-center transform -rotate-12 pointer-events-none">
              <span className="text-[9.5px] font-bold text-blue-500/80 tracking-widest font-sans">
                {language === 'ko' ? '우암 호수' : '星月静湖 (校园湖)'}
              </span>
            </div>

            {/* Simulated Central Lawn on campus */}
            <div className="absolute top-[25%] left-[55%] w-[20%] h-[15%] bg-emerald-100/60 border border-emerald-200/40 rounded-lg blur-xs flex items-center justify-center pointer-events-none">
              <span className="text-[9px] font-bold text-emerald-600/70 tracking-widest pointer-events-none">
                {language === 'ko' ? '중앙 잔디광장' : '中央露天草坪'}
              </span>
            </div>

            {/* Simulated Road networks */}
            <div className="absolute left-[15%] right-[15%] top-[55%] h-1.5 bg-black/[0.04] rounded-full pointer-events-none"></div>
            <div className="absolute left-[50%] top-[10%] bottom-[10%] w-1.5 bg-black/[0.04] rounded-full pointer-events-none"></div>

            {/* Campus directions legend */}
            <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm px-2.5 py-1.5 rounded-lg border border-slate-200/70 text-[9px] font-semibold text-slate-500 flex flex-col pointer-events-none shadow-xs">
              <span className="font-bold text-slate-700">{t('mapLegendTitle')}</span>
              <span className="text-[8px] text-slate-400 mt-1">{t('mapLegendNorth')}</span>
              <span className="text-[8px] text-slate-400">{t('mapLegendSouth')}</span>
            </div>

            {/* Interaction pin nodes overlay */}
            {filteredPlaces.map((place) => {
              const isSelected = place.id === selectedPlaceId;
              const placeName = getPlaceName(place);
              return (
                <button
                  key={place.id}
                  onClick={() => setSelectedPlaceId(place.id)}
                  style={{ left: `${place.coordinates.x}%`, top: `${place.coordinates.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group z-10 transition-transform hover:scale-110 focus:outline-none"
                  title={placeName}
                >
                  <div className="relative flex flex-col items-center">
                    
                    {/* Hover Info Label */}
                    <span className={`absolute bottom-6 whitespace-nowrap bg-slate-900 text-white text-[9px] font-bold py-1 px-2 rounded-lg shadow-md transition-all opacity-0 group-hover:opacity-100 pointer-events-none ${
                       isSelected ? 'opacity-100 bg-blue-600' : ''
                    }`}>
                      {placeName}
                    </span>

                    {/* Animated Pin pulse background */}
                    {isSelected && (
                      <span className="absolute -inset-1 rounded-full bg-blue-500/30 animate-ping"></span>
                    )}

                    {/* Pin icon container */}
                    <div className={`p-1.5 rounded-full border shadow-sm transition-colors ${
                      isSelected 
                        ? 'bg-blue-600 border-blue-700 text-white' 
                        : place.type === 'learning' ? 'bg-amber-100 border-amber-200 text-amber-700' :
                          place.type === 'dormitory' ? 'bg-emerald-100 border-emerald-200 text-emerald-700' :
                          place.type === 'canteen' ? 'bg-rose-100 border-rose-200 text-rose-700' :
                          'bg-blue-50 border-blue-200 text-blue-700'
                    }`}>
                      <MapPin className="w-4 h-4" />
                    </div>

                  </div>
                </button>
              );
            })}

          </div>

          {/* Quick interactive search suggestions list */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-slate-800 text-xs mb-2">{t('mapLocateBtn')}</h4>
            <div className="flex flex-wrap gap-1.5">
              {filteredPlaces.map(place => {
                const placeName = getPlaceName(place);
                return (
                  <button
                    key={place.id}
                    onClick={() => setSelectedPlaceId(place.id)}
                    className={`px-3 py-1 text-[11px] font-semibold rounded-lg border transition-all ${
                      selectedPlaceId === place.id
                        ? 'bg-blue-50 border-blue-500 text-blue-700'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {placeName}
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Selected Landmark Details Panel (Right Columns) */}
        <div id="landmark-details-drawer" className="lg:col-span-4 space-y-4 animate-fade-in">
          
          {/* 🌤️ Cheongju Live Weather Card Grounded by Google Search */}
          <div className={`rounded-xl border p-4 transition-all duration-305 ${weatherTheme.cardBg}`}>
            <div className="flex items-center justify-between border-b pb-2.5 mb-2.5 border-slate-200/40">
              <div className="flex items-center gap-2">
                <span className="text-sm">🌤️</span>
                <div>
                  <h4 className="font-bold text-slate-800 text-[11px] uppercase tracking-wider">
                    {language === 'ko' ? '실시간 캠퍼스 기상' : '实时校区气象'}
                  </h4>
                  <p className="text-[9.5px] text-slate-400 font-semibold">
                    {language === 'ko' ? '청주 본교 구글 검색 연동' : '清州本校谷歌实时检索'}
                  </p>
                </div>
              </div>
              <button 
                onClick={fetchWeather}
                disabled={weatherLoading}
                className="p-1 hover:bg-black/5 disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
                title={language === 'ko' ? '기상 정보 새로고침' : '刷新气象数据'}
              >
                <RefreshCw className={`w-3 h-3 text-slate-500 ${weatherLoading ? 'animate-spin' : ''}`} />
              </button>
            </div>

            {weatherLoading ? (
              <div className="flex flex-col items-center justify-center py-5 space-y-2">
                <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <span className="text-[10px] text-slate-400 font-bold">
                  {language === 'ko' ? '실시간 기상 정보 검색 중...' : '正在检索最新天气...'}
                </span>
              </div>
            ) : weatherError ? (
              <div className="text-center py-3">
                <p className="text-[10px] text-rose-500 font-bold">
                  {language === 'ko' ? '날씨 조회를 실패했습니다.' : '无法连接气象台'}
                </p>
                <button onClick={fetchWeather} className="text-[9px] text-blue-500 font-bold underline mt-1 cursor-pointer">
                  {language === 'ko' ? '재시도' : '重试'}
                </button>
              </div>
            ) : weather ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    {getWeatherIcon(weather.condition, weather.needUmbrella)}
                    <div>
                      <div className="flex items-baseline gap-0.5">
                        <span className="text-xl font-black text-slate-800 tracking-tight">{weather.temperature}</span>
                        <span className="text-[11px] font-bold text-slate-500">°C</span>
                      </div>
                      <span className="text-[9px] font-bold text-slate-400 block leading-none mt-0.5">
                        {language === 'ko' ? `상태: ${weather.condition} | 습도: ${weather.humidity}` : `状态: ${weather.condition} | 湿度: ${weather.humidity}`}
                      </span>
                    </div>
                  </div>

                  <div className={`px-2 py-0.5 rounded-full text-[9px] font-bold shadow-xs ${weatherTheme.accentBadge}`}>
                    {weatherTheme.statusText}
                  </div>
                </div>

                <p className="text-[10.5px] text-slate-650 font-bold leading-normal bg-white/70 backdrop-blur-xs p-2 rounded-lg border border-white/55">
                  {language === 'ko' ? weather.descriptionKo : weather.descriptionZh}
                </p>

                <div className="flex items-center justify-between text-[8.5px] text-slate-400 font-bold border-t border-slate-200/30 pt-2">
                  <span>
                    {language === 'ko' ? `조회: ${weather.lastUpdated}` : `查询: ${weather.lastUpdated}`}
                  </span>
                  <div className="flex items-center gap-1">
                    <span>{language === 'ko' ? '출처:' : '来源:'}</span>
                    {weather.sources?.map((src: any, i: number) => (
                      <a 
                        key={i} 
                        href={src.uri} 
                        target="_blank" 
                        rel="noreferrer referrer" 
                        className="text-blue-500 hover:underline flex items-center gap-0.5"
                      >
                        {src.title.length > 10 ? src.title.slice(0, 10) + '...' : src.title}
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}

          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-4">
            
            <div className="flex items-center gap-1.5 border-b border-slate-100 pb-3">
              <div className="p-1.5 bg-blue-100 text-blue-700 rounded-lg shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-xs">{t('mapCardHeader')}</h3>
                <p className="text-[10px] text-slate-400">{t('mapCardSub')}</p>
              </div>
            </div>

            {currentPlace ? (
              <div className="space-y-4">
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-800 text-xs">{getPlaceName(currentPlace)}</h4>
                  
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded inline-block mt-1 ${
                    currentPlace.type === 'learning' ? 'bg-amber-50 text-amber-700 border border-amber-200/50' :
                    currentPlace.type === 'dormitory' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/50' :
                    currentPlace.type === 'canteen' ? 'bg-rose-50 text-rose-700 border border-rose-200/50' : 'bg-blue-50 text-blue-700 border border-blue-200/50'
                  }`}>
                    {placeTypes[currentPlace.type as keyof typeof placeTypes]}
                  </span>
                </div>

                <div className="space-y-2.5 text-xs text-slate-600 border-t border-slate-100 pt-3">
                  <p className="leading-relaxed text-slate-500">
                    {getPlaceDesc(currentPlace)}
                  </p>

                  <p className="flex items-center gap-1.5 text-slate-500">
                    <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                    <span><b>{t('mapCardOpen')}</b>{getPlaceOpenHours(currentPlace)}</span>
                  </p>

                  {currentPlace.departments && (
                    <div className="space-y-1">
                      <span className="font-bold text-slate-700 block">{t('mapCardEnter')}</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {(language === 'ko' && currentPlace.departmentsKo ? currentPlace.departmentsKo : currentPlace.departments).map((d, idx) => (
                          <span key={idx} className="bg-slate-100 text-slate-600 text-[10px] font-semibold px-2 py-0.5 rounded border border-slate-200">
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {currentPlace.tips && (
                    <div className="p-3 bg-blue-50/60 rounded-lg border border-blue-200/30">
                      <span className="font-bold text-blue-800 flex items-center gap-1 text-[11px] mb-1">
                        <Award className="w-3.5 h-3.5" />
                        {t('mapCardTips')}
                      </span>
                      <p className="text-[11px] text-blue-700 leading-relaxed font-semibold">
                        {getPlaceTips(currentPlace)}
                      </p>
                    </div>
                  )}
                </div>

              </div>
            ) : (
              <p className="text-xs text-slate-400 italic text-center py-10">{t('mapCardSelectPrompt')}</p>
            )}

          </div>

        </div>

      </div>

      {/* Expanded Campus Life Information dashboards (contacts, bus, library seats) */}
      <div id="life-dashboard-panels" className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Campus commuter bus */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
            <Bus className="w-4.5 h-4.5 text-blue-600 shrink-0" />
            <h4 className="font-bold text-slate-800 text-xs">{t('mapBusTitle')}</h4>
          </div>
          <div className="space-y-2">
            {lifeInfo.busSchedule.map((bus, idx) => {
              const busRoute = language === 'ko' && bus.routeKo ? bus.routeKo : bus.route;
              const busTime = language === 'ko' && bus.timeKo ? bus.timeKo : bus.time;
              return (
                <div key={idx} className="p-2.5 bg-slate-50/60 rounded-lg space-y-1 border border-slate-100">
                  <span className="text-xs font-bold text-slate-800 block leading-tight">{busRoute}</span>
                  <span className="text-[10px] text-blue-650 font-semibold font-mono block mt-1">{t('mapBusRoute')}{busTime}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Library seat indexes */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
            <BookOpen className="w-4.5 h-4.5 text-blue-600 shrink-0" />
            <h4 className="font-bold text-slate-800 text-xs">{t('mapLibrarySeatTitle')}</h4>
          </div>
          <div className="space-y-3">
            {lifeInfo.librarySeats.map((seat, idx) => {
              const floorText = language === 'ko' && seat.floorKo ? seat.floorKo : seat.floor;
              const usagePercent = Math.round((seat.occupied / seat.total) * 100);
              const isFull = usagePercent > 90;
              return (
                <div key={idx} className="space-y-1 text-xs">
                  <div className="flex justify-between text-slate-700">
                    <span className="font-semibold text-xs">{floorText}</span>
                    <span className="font-mono text-[10px] font-bold">{seat.occupied}/{seat.total} {t('mapLibrarySeatOcc')}</span>
                  </div>
                  
                  {/* Progress bar */}
                  <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-550 ${
                        isFull ? 'bg-rose-500' : usagePercent > 70 ? 'bg-amber-400' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${usagePercent}%` }}
                    ></div>
                  </div>

                  <div className="flex justify-between text-[10px]">
                    <span className="text-slate-400">{t('mapLibrarySeatUsage')}{usagePercent}%</span>
                    <span className={`font-bold ${isFull ? 'text-rose-600' : 'text-slate-400'}`}>
                      {isFull ? t('mapLibraryFullTrue') : t('mapLibraryFullFalse')}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Life Emergency hotline contacts */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
            <Phone className="w-4.5 h-4.5 text-blue-600 shrink-0" />
            <h4 className="font-bold text-slate-800 text-xs">{t('mapHotlineTitle')}</h4>
          </div>
          <div className="space-y-2">
            {lifeInfo.importantContacts.map((contact, idx) => {
              const depText = language === 'ko' && contact.departmentKo ? contact.departmentKo : contact.department;
              return (
                <div key={idx} className="p-2.5 bg-slate-50 hover:bg-slate-100/60 rounded-lg flex items-center justify-between transition-colors border border-slate-100">
                  <div className="max-w-[70%]">
                    <span className="text-xs font-semibold text-slate-700 block truncate">{depText}</span>
                    <span className="text-[11px] text-blue-600 font-mono font-bold select-all">{contact.phone}</span>
                  </div>
                  <button
                    onClick={() => alert(`${t('mapHotlineCallAlert')}${contact.phone}`)}
                    className="p-1 px-2.5 bg-blue-50 hover:bg-blue-100 border border-blue-200/50 rounded-md text-blue-600 text-[10px] font-bold shrink-0"
                  >
                    {t('mapHotlineCallBtn')}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
