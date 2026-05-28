import { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  Soup, 
  ShoppingBag, 
  Compass, 
  Map as MapIcon, 
  Award, 
  ShieldCheck, 
  LogOut,
  ChevronRight,
  Sparkles,
  BellRing
} from 'lucide-react';

import { User, WeiboPost, Canteen, MarketItem, LostFoundItem, CampusEvent, Course } from './types';
import { 
  INITIAL_WEIBO_POSTS, 
  INITIAL_CANTEENS, 
  INITIAL_MARKET_ITEMS, 
  INITIAL_LOST_FOUND_ITEMS, 
  INITIAL_CAMPUS_EVENTS, 
  CAMPUS_MAP_PLACES, 
  INITIAL_COURSES, 
  CAMPUS_LIFE_INFO 
} from './data/mockData';

import AuthModal from './components/AuthModal';
import SocialFeed from './components/SocialFeed';
import CanteenMenu from './components/CanteenMenu';
import FleaMarket from './components/FleaMarket';
import LostAndFound from './components/LostAndFound';
import CampusMap from './components/CampusMap';
import CourseReview from './components/CourseReview';
import { useLanguage } from './i18n';

export default function App() {
  const { language, setLanguage, t } = useLanguage();

  // --- STATE PERSISTENCE ---
  const [currentUser, setCurrentUser] = useState<User>(() => {
    const saved = localStorage.getItem('campus_current_user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore fallback */ }
    }
    return {
      id: 'unverified-guest',
      name: '本校访客学友',
      nameKo: '게스트 학우',
      userType: 'unverified',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      isVerified: false
    };
  });

  const [posts, setPosts] = useState<WeiboPost[]>(() => {
    const saved = localStorage.getItem('campus_weibo_posts');
    return saved ? JSON.parse(saved) : INITIAL_WEIBO_POSTS;
  });

  const [canteens, setCanteens] = useState<Canteen[]>(() => {
    const saved = localStorage.getItem('campus_canteens');
    return saved ? JSON.parse(saved) : INITIAL_CANTEENS;
  });

  const [marketItems, setMarketItems] = useState<MarketItem[]>(() => {
    const saved = localStorage.getItem('campus_market_items');
    return saved ? JSON.parse(saved) : INITIAL_MARKET_ITEMS;
  });

  const [lostFoundList, setLostFoundList] = useState<LostFoundItem[]>(() => {
    const saved = localStorage.getItem('campus_lostbound_items');
    return saved ? JSON.parse(saved) : INITIAL_LOST_FOUND_ITEMS;
  });

  const [eventsList, setEventsList] = useState<CampusEvent[]>(() => {
    const saved = localStorage.getItem('campus_events');
    return saved ? JSON.parse(saved) : INITIAL_CAMPUS_EVENTS;
  });

  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem('campus_courses');
    return saved ? JSON.parse(saved) : INITIAL_COURSES;
  });

  const [activeSection, setActiveSection] = useState<'social' | 'canteen' | 'flea' | 'compass' | 'map' | 'course'>('social');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('campus_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('campus_weibo_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('campus_canteens', JSON.stringify(canteens));
  }, [canteens]);

  useEffect(() => {
    localStorage.setItem('campus_market_items', JSON.stringify(marketItems));
  }, [marketItems]);

  useEffect(() => {
    localStorage.setItem('campus_lostbound_items', JSON.stringify(lostFoundList));
  }, [lostFoundList]);

  useEffect(() => {
    localStorage.setItem('campus_events', JSON.stringify(eventsList));
  }, [eventsList]);

  useEffect(() => {
    localStorage.setItem('campus_courses', JSON.stringify(courses));
  }, [courses]);

  // --- ACTIONS ---
  const handleVerify = (verifiedUser: User) => {
    setCurrentUser(verifiedUser);
  };

  const handleLogout = () => {
    if (window.confirm(t('logoutConfirm'))) {
      setCurrentUser({
        id: 'unverified-guest',
        name: '本校访客学友',
        nameKo: '게스트 학우',
        userType: 'unverified',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
        isVerified: false
      });
    }
  };

  // Weibo actions
  const handlePostCreated = (newPostData: Omit<WeiboPost, 'id' | 'likes' | 'comments' | 'time'>) => {
    const newPost: WeiboPost = {
      ...newPostData,
      id: 'post-' + Date.now(),
      likes: 0,
      comments: [],
      time: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };
    setPosts([newPost, ...posts]);
  };

  const handleLikePost = (postId: string) => {
    setPosts(prevPosts => prevPosts.map(post => {
      if (post.id === postId) {
        const hasLiked = !post.hasLiked;
        return {
          ...post,
          hasLiked,
          likes: hasLiked ? post.likes + 1 : post.likes - 1
        };
      }
      return post;
    }));
  };

  const handleAddComment = (postId: string, commentText: string) => {
    setPosts(prevPosts => prevPosts.map(post => {
      if (post.id === postId) {
        const newComment = {
          id: 'c-' + Date.now(),
          author: currentUser.name,
          authorKo: currentUser.nameKo || currentUser.name,
          avatar: currentUser.avatar,
          content: commentText,
          contentKo: commentText,
          time: language === 'ko' ? '방금 전' : '刚刚',
          userType: currentUser.userType === 'student' ? 'student' : currentUser.userType === 'alumni' ? 'alumni' : 'teacher'
        };
        return {
          ...post,
          comments: [...post.comments, newComment]
        };
      }
      return post;
    }));
  };

  // Canteen actions
  const handleAddDishReview = (canteenId: string, dishId: string, reviewData: any) => {
    setCanteens(prevCanteens => prevCanteens.map(cant => {
      if (cant.id === canteenId) {
        const nextDishes = cant.dishes.map(dish => {
          if (dish.id === dishId) {
            const newReview = {
              ...reviewData,
              id: 'rev-' + Date.now(),
              time: new Date().toISOString().replace('T', ' ').slice(0, 16)
            };
            const updatedReviews = [newReview, ...dish.reviews];
            const avgRating = parseFloat(
              (updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length).toFixed(1)
            );
            return {
              ...dish,
              reviews: updatedReviews,
              rating: avgRating
            };
          }
          return dish;
        });
        return { ...cant, dishes: nextDishes };
      }
      return cant;
    }));
  };

  // Marketplace actions
  const handlePostItem = (newItemData: any) => {
    const newItem: MarketItem = {
      ...newItemData,
      id: 'item-' + Date.now(),
      time: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };
    setMarketItems([newItem, ...marketItems]);
  };

  // Lost & found / events actions
  const handleAddLostFound = (newItemData: any) => {
    const newItem: LostFoundItem = {
      ...newItemData,
      id: 'lf-' + Date.now(),
      time: new Date().toISOString().replace('T', ' ').slice(0, 16),
      isResolved: false
    };
    setLostFoundList([newItem, ...lostFoundList]);
  };

  const handleAddEvent = (newEventData: any) => {
    const newEvent: CampusEvent = {
      ...newEventData,
      id: 'ev-' + Date.now(),
      likes: 0
    };
    setEventsList([newEvent, ...eventsList]);
  };

  const handleToggleResolveLostFound = (id: string) => {
    setLostFoundList(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, isResolved: !item.isResolved };
      }
      return item;
    }));
  };

  const handleLikeEvent = (id: string) => {
    setEventsList(prev => prev.map(ev => {
      if (ev.id === id) {
        const hasLiked = !ev.hasLiked;
        return {
          ...ev,
          hasLiked,
          likes: hasLiked ? ev.likes + 1 : ev.likes - 1
        };
      }
      return ev;
    }));
  };

  const handleJoinEvent = (id: string) => {
    setEventsList(prev => prev.map(ev => {
      if (ev.id === id) {
        const isJoined = !ev.isJoined;
        return {
          ...ev,
          isJoined,
          participants: isJoined ? ev.participants + 1 : ev.participants - 1
        };
      }
      return ev;
    }));
  };

  // Course actions
  const handleAddCourseComment = (courseId: string, commentData: any) => {
    setCourses(prev => prev.map(c => {
      if (c.id === courseId) {
        const newComm = {
          ...commentData,
          id: 'comm-' + Date.now(),
          likes: 0
        };
        const nextComments = [...c.comments, newComm];
        const nextAvg = parseFloat(
          (nextComments.reduce((sum, cc) => sum + cc.rating, 0) / nextComments.length).toFixed(1)
        );
        const nextInterest = parseFloat(
          (nextComments.reduce((sum, cc) => sum + cc.interest, 0) / nextComments.length).toFixed(1)
        );
        const nextGrading = parseFloat(
          (nextComments.reduce((sum, cc) => sum + cc.gradingRelax, 0) / nextComments.length).toFixed(1)
        );
        return {
          ...c,
          comments: nextComments,
          avgRating: nextAvg,
          avgInterest: nextInterest,
          avgGrading: nextGrading
        };
      }
      return c;
    }));
  };

  return (
    <div className="min-h-screen bg-slate-55 flex flex-col font-sans select-none antialiased">
      
      {/* 🚀 Portal Upper Header */}
      <header className="h-14 bg-white border-b border-slate-200 sticky top-0 z-40 select-none flex items-center animate-fade-in shadow-xs">
        <div className="max-w-7xl w-full mx-auto px-4 flex items-center justify-between">
          
          {/* Logo Name & Slogans */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-black text-lg shadow-xs">
              C
            </div>
            <div>
              <h1 className="text-[13.5px] font-black tracking-tight text-blue-900 flex items-center gap-1.5 leading-none">
                {t('appName')} <span className="font-normal text-slate-300">|</span> <span className="text-slate-600 text-xs font-bold">{t('appSlogan')}</span>
                <span className="text-[9px] font-black tracking-widest bg-blue-500 text-white px-1.5 py-0.5 rounded-sm line-height-none">
                  CJU ONLY
                </span>
              </h1>
              <p className="text-[9.5px] text-slate-400 mt-1 font-bold">{t('subSlogan')}</p>
            </div>
          </div>

          {/* Bilingual Selector & Verification States */}
          <div className="flex items-center gap-3">
            
            {/* Language switch capsules */}
            <div className="bg-slate-100 p-0.5 rounded-lg flex items-center border border-slate-200">
              <button
                onClick={() => setLanguage('zh')}
                className={`text-[10px] uppercase font-bold px-2 py-1 rounded transition-all ${
                  language === 'zh'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                中
              </button>
              <button
                onClick={() => setLanguage('ko')}
                className={`text-[10px] uppercase font-bold px-2 py-1 rounded transition-all ${
                  language === 'ko'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                한
              </button>
            </div>

            {/* Status card block */}
            {currentUser.isVerified ? (
              <div className="flex items-center gap-1.5 bg-green-50 border border-green-200 p-1 px-3 rounded-full shrink-0">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></div>
                <span className="text-[10.5px] font-semibold text-green-700">
                  {t('verifiedUser')}: {language === 'ko' && currentUser.nameKo ? currentUser.nameKo : currentUser.name} ({currentUser.userType === 'student' ? (language === 'ko' ? '학부생' : '在校同学') : (language === 'ko' ? '교원' : '在任教职')})
                </span>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-1.5 bg-slate-50 border border-slate-200 p-1 px-3 rounded-full shrink-0 select-none">
                <div className="w-1.5 h-1.5 bg-slate-450 rounded-full"></div>
                <span className="text-[10.5px] font-medium text-slate-500">{t('guestMode')}</span>
              </div>
            )}

            {/* Verification trigger button */}
            {currentUser.isVerified ? (
              <button
                onClick={handleLogout}
                className="p-1 px-2 hover:bg-slate-100 text-slate-650 border border-slate-205 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 shrink-0 cursor-pointer"
                title="logout"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{t('logoutBtn')}</span>
              </button>
            ) : (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                id="unverified-state-trigger-btn"
                className="p-1.5 px-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black rounded-lg transition-all shadow-sm flex items-center gap-1.5 animate-pulse shrink-0 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-blue-200" />
                {t('verifyBtn')}
              </button>
            )}

          </div>

        </div>
      </header>

      {/* Main Framework Viewport */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 md:py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
        
        {/* Navigation Sidebar Panel */}
        <aside className="lg:col-span-3 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-3.5 shadow-sm space-y-1 sticky top-20">
            
            <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-3 px-3">
              {t('menuTitle')}
            </div>

            <div className="space-y-1">
              
              {/* Category buttons list */}
              <button
                onClick={() => setActiveSection('social')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-all text-left ${
                  activeSection === 'social'
                    ? 'bg-blue-50 text-blue-700 font-bold border border-blue-100'
                    : 'text-slate-600 hover:bg-slate-50 font-semibold'
                }`}
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>{t('tabSocial')}</span>
                {activeSection === 'social' && <ChevronRight className="w-3.5 h-3.5 ml-auto shrink-0 text-blue-650" />}
              </button>

              <button
                onClick={() => setActiveSection('canteen')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-all text-left ${
                  activeSection === 'canteen'
                    ? 'bg-blue-50 text-blue-700 font-bold border border-blue-100'
                    : 'text-slate-600 hover:bg-slate-50 font-semibold'
                }`}
              >
                <Soup className="w-4 h-4 shrink-0" />
                <span>{t('tabCanteen')}</span>
                {activeSection === 'canteen' && <ChevronRight className="w-3.5 h-3.5 ml-auto shrink-0 text-blue-650" />}
              </button>

              <button
                onClick={() => setActiveSection('flea')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-all text-left ${
                  activeSection === 'flea'
                    ? 'bg-blue-50 text-blue-700 font-bold border border-blue-100'
                    : 'text-slate-600 hover:bg-slate-50 font-semibold'
                }`}
              >
                <ShoppingBag className="w-4 h-4 shrink-0" />
                <span>{t('tabFlea')}</span>
                {activeSection === 'flea' && <ChevronRight className="w-3.5 h-3.5 ml-auto shrink-0" />}
              </button>

              <button
                onClick={() => setActiveSection('compass')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-all text-left ${
                  activeSection === 'compass'
                    ? 'bg-blue-50 text-blue-700 font-bold border border-blue-100'
                    : 'text-slate-600 hover:bg-slate-50 font-semibold'
                }`}
              >
                <Compass className="w-4 h-4 shrink-0" />
                <span>{t('tabCompass')}</span>
                {activeSection === 'compass' && <ChevronRight className="w-3.5 h-3.5 ml-auto shrink-0" />}
              </button>

              <button
                onClick={() => setActiveSection('map')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-all text-left ${
                  activeSection === 'map'
                    ? 'bg-blue-50 text-blue-700 font-bold border border-blue-100'
                    : 'text-slate-600 hover:bg-slate-50 font-semibold'
                }`}
              >
                <MapIcon className="w-4 h-4 shrink-0" />
                <span>{t('tabMap')}</span>
                {activeSection === 'map' && <ChevronRight className="w-3.5 h-3.5 ml-auto shrink-0" />}
              </button>

              <button
                onClick={() => setActiveSection('course')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-all text-left ${
                  activeSection === 'course'
                    ? 'bg-blue-50 text-blue-700 font-bold border border-blue-100'
                    : 'text-slate-600 hover:bg-slate-50 font-semibold'
                }`}
              >
                <Award className="w-4 h-4 shrink-0" />
                <span>{t('tabCourse')}</span>
                {activeSection === 'course' && <ChevronRight className="w-3.5 h-3.5 ml-auto shrink-0" />}
              </button>

            </div>

            <div className="pt-4 mt-2">
              <div className="bg-blue-600 text-white p-3 rounded-lg shadow-xs relative overflow-hidden text-left">
                <div className="relative z-10 space-y-1">
                  <h4 className="text-xs font-bold flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-blue-200" />
                    {t('shieldTitle')}
                  </h4>
                  <p className="text-[10px] leading-relaxed font-semibold opacity-90">
                    {t('shieldDesc')}
                  </p>
                </div>
                <div className="absolute -right-4 -bottom-4 text-5xl opacity-15">🛡️</div>
              </div>
            </div>

          </div>
        </aside>

        {/* Core Portals Container Viewport */}
        <main className="lg:col-span-9 animate-fade-in">
          
          {/* Active section switcher */}
          {activeSection === 'social' && (
            <SocialFeed 
              posts={posts} 
              currentUser={currentUser}
              onPostCreated={handlePostCreated}
              onLikePost={handleLikePost}
              onAddComment={handleAddComment}
              onTriggerAuth={() => setIsAuthModalOpen(true)}
            />
          )}

          {activeSection === 'canteen' && (
            <CanteenMenu 
              canteens={canteens}
              currentUser={currentUser}
              onAddDishReview={handleAddDishReview}
              onTriggerAuth={() => setIsAuthModalOpen(true)}
            />
          )}

          {activeSection === 'flea' && (
            <FleaMarket
              items={marketItems}
              currentUser={currentUser}
              onPostItem={handlePostItem}
              onTriggerAuth={() => setIsAuthModalOpen(true)}
            />
          )}

          {activeSection === 'compass' && (
            <LostAndFound
              lostFoundList={lostFoundList}
              eventsList={eventsList}
              currentUser={currentUser}
              onAddLostFound={handleAddLostFound}
              onAddEvent={handleAddEvent}
              onToggleResolveLostFound={handleToggleResolveLostFound}
              onLikeEvent={handleLikeEvent}
              onJoinEvent={handleJoinEvent}
              onTriggerAuth={() => setIsAuthModalOpen(true)}
            />
          )}

          {activeSection === 'map' && (
            <CampusMap
              places={CAMPUS_MAP_PLACES}
              lifeInfo={CAMPUS_LIFE_INFO}
            />
          )}

          {activeSection === 'course' && (
            <CourseReview
              courses={courses}
              currentUser={currentUser}
              onAddCourseComment={handleAddCourseComment}
              onTriggerAuth={() => setIsAuthModalOpen(true)}
            />
          )}

        </main>

      </div>

      {/* Verification Auth Modal Overlay */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onVerify={handleVerify}
      />

      {/* Humble Footer */}
      <footer className="h-10 bg-white border-t border-slate-200 px-6 flex items-center justify-between text-[11px] text-slate-500 shrink-0 select-none">
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
          <div className="flex space-x-4 items-center font-semibold">
            <span>{t('onlineUsers')}</span>
            <span>|</span>
            <span>{t('systemStatus')}</span>
            <span>|</span>
            <span className="hover:text-blue-600 cursor-help" onClick={() => { alert('Cheongju University Digital Information Hub v1.2.0'); }}>청주대학교 CJU v1.2.0</span>
          </div>
          <div className="flex space-x-3 items-center font-bold">
            <span className="text-green-600">●</span>
            <span>{t('footerSecurityNotice')}</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
