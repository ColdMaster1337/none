import React, { useState } from 'react';
import { 
  Heart, 
  MessageSquare, 
  Share2, 
  CheckCircle, 
  ShieldAlert, 
  Search, 
  Send,
  BellRing
} from 'lucide-react';
import { WeiboPost, User } from '../types';
import { useLanguage } from '../i18n';

interface SocialProps {
  posts: WeiboPost[];
  currentUser: User;
  onPostCreated: (post: Omit<WeiboPost, 'id' | 'likes' | 'comments' | 'time'>) => void;
  onLikePost: (id: string) => void;
  onAddComment: (postId: string, commentText: string) => void;
  onTriggerAuth: () => void;
}

export default function SocialFeed({ 
  posts, 
  currentUser, 
  onPostCreated, 
  onLikePost, 
  onAddComment, 
  onTriggerAuth 
}: SocialProps) {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCategory, setNewPostCategory] = useState<'learning' | 'life' | 'love' | 'help'>('life');
  const [newPostImage, setNewPostImage] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');

  // Post category translations
  const categoryMap = {
    all: t('socialCategoryAll'),
    learning: t('socialCategoryLearning'),
    life: t('socialCategoryLife'),
    love: t('socialCategoryLove'),
    help: t('socialCategoryHelp'),
  };

  const filteredPosts = posts.filter(post => {
    const matchesCategory = activeCategory === 'all' || post.category === activeCategory;
    const authorNameStr = `${post.authorName} ${post.authorNameKo || ''}`.toLowerCase();
    const contentStr = `${post.content} ${post.contentKo || ''}`.toLowerCase();
    const matchesSearch = contentStr.includes(searchQuery.toLowerCase()) || 
                          authorNameStr.includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser.isVerified) {
      alert(t('socialAuthAlert'));
      return;
    }
    if (!newPostContent.trim()) return;

    onPostCreated({
      authorName: anonymous ? (language === 'ko' ? '익명 과동문' : '匿名校友') : currentUser.name,
      authorNameKo: anonymous ? (language === 'ko' ? '익명 과동문' : '匿名校友') : (currentUser.nameKo || currentUser.name),
      authorType: currentUser.userType === 'unverified' ? 'student' : (currentUser.userType as any),
      authorDetails: anonymous ? (language === 'ko' ? '익명 실명인증됨' : '已实名匿名发布') : (currentUser.className || '在校生'),
      avatar: anonymous 
        ? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150' 
        : currentUser.avatar,
      isVerified: true,
      content: newPostContent,
      contentKo: newPostContent,
      image: newPostImage.trim() || undefined,
      category: newPostCategory,
    });

    setNewPostContent('');
    setNewPostImage('');
    setAnonymous(false);
  };

  const handlePostLike = (id: string) => {
    if (!currentUser.isVerified) {
      onTriggerAuth();
      return;
    }
    onLikePost(id);
  };

  const handleCommentSubmit = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser.isVerified) {
      onTriggerAuth();
      return;
    }
    if (!commentText.trim()) return;

    onAddComment(postId, commentText);
    setCommentText('');
    setActiveCommentPostId(null);
  };

  const getPostContent = (p: WeiboPost) => language === 'ko' && p.contentKo ? p.contentKo : p.content;
  const getPostAuthor = (p: WeiboPost) => language === 'ko' && p.authorNameKo ? p.authorNameKo : p.authorName;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
      
      {/* Left Columns - Feed List & Post Creator */}
      <div className="lg:col-span-8 space-y-6">
        
        {/* Verification Alert Banner */}
        {!currentUser.isVerified && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm animate-fade-in">
            <div className="flex items-start gap-3">
              <div className="p-1.5 bg-amber-100 text-amber-700 rounded-lg mt-0.5 sm:mt-0">
                <ShieldAlert className="w-5 h-5 shrink-0" />
              </div>
              <div>
                <h3 className="font-bold text-amber-900 text-sm">{t('socialWarningHeader')}</h3>
                <p className="text-amber-750 text-xs mt-1 leading-relaxed">
                  {t('socialWarningDesc')}
                </p>
              </div>
            </div>
            <button
              onClick={onTriggerAuth}
              id="verification-cta-btn"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition-all shadow-sm shrink-0"
            >
              {t('socialCtaAuthBtn')}
            </button>
          </div>
        )}

        {/* Post Form */}
        {currentUser.isVerified ? (
          <form onSubmit={handleCreatePost} className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm space-y-4 animate-fade-in">
            <div className="flex items-start gap-3">
              <img 
                src={currentUser.avatar} 
                className="w-10 h-10 rounded-full border border-slate-200 object-cover" 
                alt="currentUserAvatar" 
                referrerPolicy="no-referrer"
              />
              <div className="flex-1">
                <textarea
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  placeholder={`${language === 'ko' && currentUser.nameKo ? currentUser.nameKo : currentUser.name}${t('socialPostTextareaPlaceholder')}`}
                  rows={3}
                  className="w-full text-xs text-slate-800 placeholder-slate-400 bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-lg p-3 focus:outline-none focus:ring-0 resize-none transition-all font-semibold"
                />
              </div>
            </div>

            {/* Optional Image Input */}
            <div className="flex items-center gap-2 border-t border-slate-50 pt-3">
              <span className="text-[10px] text-slate-400 shrink-0 font-bold">IMAGE URL</span>
              <input
                type="url"
                placeholder={t('socialPostImagePlaceholder')}
                value={newPostImage}
                onChange={(e) => setNewPostImage(e.target.value)}
                className="flex-1 bg-transparent text-xs text-slate-600 placeholder-slate-400 focus:outline-none"
              />
            </div>

            {/* Form Actions */}
            <div className="flex flex-wrap items-center justify-between border-t border-slate-100 pt-3 gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                {/* Category Options */}
                <select
                  value={newPostCategory}
                  onChange={(e) => setNewPostCategory(e.target.value as any)}
                  className="bg-slate-150 hover:bg-slate-200 text-xs font-semibold text-slate-650 py-1 px-2.5 rounded-lg border-0 cursor-pointer focus:ring-1 focus:ring-blue-500 transition-colors pointer-events-auto"
                >
                  <option value="life">🎯 {t('socialPostCategoryLifeOption')}</option>
                  <option value="learning">📚 {t('socialPostCategoryLearningOption')}</option>
                  <option value="love">💕 {t('socialPostCategoryLoveOption')}</option>
                  <option value="help">🤝 {t('socialPostCategoryHelpOption')}</option>
                </select>
 
                {/* Anonymous Toggle */}
                <label className="flex items-center gap-1.5 text-xs text-slate-500 cursor-pointer hover:text-slate-700 select-none">
                  <input
                    type="checkbox"
                    checked={anonymous}
                    onChange={(e) => setAnonymous(e.target.checked)}
                    className="rounded text-blue-600 focus:ring-blue-500 border-slate-300 w-3.5 h-3.5"
                  />
                  <span>{t('socialPostAnonymousLabel')}</span>
                </label>
              </div>
 
              <button
                type="submit"
                id="submit-new-post-btn"
                className="bg-blue-600 text-white px-5 py-1.5 rounded-full text-xs font-bold shadow-sm hover:bg-blue-700 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                {t('socialPostActionBtn')}
              </button>
            </div>
          </form>
        ) : (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 text-center text-slate-500">
            <LockOverlayIcon />
            <p className="font-bold text-slate-700 text-xs mt-2">{t('socialPostLockedTitle')}</p>
            <p className="text-[11px] text-slate-400 mt-1 max-w-sm mx-auto leading-relaxed">
              {t('socialPostLockedDesc')}
            </p>
            <button
              onClick={onTriggerAuth}
              className="mt-3 px-4 py-1.5 bg-slate-250 hover:bg-slate-300 border border-slate-300 text-slate-700 font-semibold text-xs rounded-lg transition-all"
            >
              {t('socialPostLockedBtn')}
            </button>
          </div>
        )}
  
        {/* Search & Category Tabs */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex gap-1 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
            {Object.entries(categoryMap).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  activeCategory === key
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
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
              placeholder={t('socialFilterSearch')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs bg-slate-50 pl-8 pr-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white"
            />
          </div>
        </div>

        {/* Feed Posts */}
        <div id="posts-feed-container" className="space-y-3">
          {filteredPosts.length === 0 ? (
            <div className="bg-white rounded-xl py-12 text-center border border-slate-200 shadow-sm text-slate-400">
              <Search className="w-8 h-8 mx-auto text-slate-300 mb-2" />
              <p className="text-xs">{t('socialNoPosts')}</p>
              <button
                onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
                className="mt-2 text-blue-600 hover:underline text-xs font-semibold"
              >
                {language === 'ko' ? '초기화하고 모두 불러오기' : '恢复加载全部'}
              </button>
            </div>
          ) : (
            filteredPosts.map((post) => {
              const isStudent = post.authorType === 'student';
              const isAlumni = post.authorType === 'alumni';
              const authorLabelStr = isStudent ? (language === 'ko' ? '재학생' : '在校生') : isAlumni ? (language === 'ko' ? '졸업동문' : '校友') : (language === 'ko' ? '교직원' : '教师');
              const authorNameFinal = getPostAuthor(post);
              const authorDetailsFinal = language === 'ko' && post.authorDetailsKo ? post.authorDetailsKo : post.authorDetails;
              return (
                <div key={post.id} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-3 animate-fade-in antialiased">
                  
                  {/* Post Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img 
                        src={post.avatar} 
                        className="w-10 h-10 rounded-full border border-slate-200 object-cover shrink-0" 
                        alt={authorNameFinal} 
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-slate-800 text-xs">{authorNameFinal}</span>
                          {post.isVerified && (
                            <span className="flex items-center gap-0.5 text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded text-[9.5px] font-bold border border-blue-100">
                              ✓ {t('socialLabelVerified')}
                            </span>
                          )}
                          <span className={`text-[9.5px] font-bold px-1.5 py-0.5 rounded-sm ${
                            isStudent ? 'bg-blue-55 text-blue-700' :
                            isAlumni ? 'bg-amber-55 text-amber-700' : 'bg-emerald-55 text-emerald-700'
                          }`}>
                            {authorLabelStr}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5 font-medium">{authorDetailsFinal} · {post.time || '방금 전'}</p>
                      </div>
                    </div>

                    <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-100">
                      #{categoryMap[post.category as keyof typeof categoryMap] || post.category}
                    </span>
                  </div>

                  {/* Post Content */}
                  <div className="text-slate-700 text-xs leading-relaxed whitespace-pre-wrap font-semibold">
                    {getPostContent(post)}
                  </div>

                  {/* Post Image */}
                  {post.image && (
                    <div className="rounded-lg overflow-hidden max-h-80 border border-slate-200">
                      <img 
                        src={post.image} 
                        alt="Post attachment" 
                        className="w-full h-full object-cover" 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}

                  {/* Post Actions */}
                  <div className="flex items-center gap-6 border-t border-slate-100 pt-3 text-slate-500">
                    <button 
                      onClick={() => handlePostLike(post.id)}
                      className={`flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                        post.hasLiked ? 'text-rose-600 animate-pulse' : 'hover:text-rose-600'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${post.hasLiked ? 'fill-rose-650 text-rose-650 shrink-0' : ''}`} />
                      <span>{post.likes} {t('socialActLike')}</span>
                    </button>

                    <button 
                      onClick={() => {
                        setActiveCommentPostId(activeCommentPostId === post.id ? null : post.id);
                        setCommentText('');
                      }}
                      className="flex items-center gap-1.5 text-xs font-semibold hover:text-blue-600 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 shrink-0" />
                      <span>{post.comments.length} {t('socialActComment')}</span>
                    </button>

                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(`C-Connect Share: ${authorNameFinal}: ${getPostContent(post).substring(0, 40)}...`);
                        alert(language === 'ko' ? '텍스트가 복사되었습니다.' : '已复制动态分享文本！');
                      }}
                      className="flex items-center gap-1.5 text-xs font-semibold ml-auto hover:text-slate-800 transition-colors"
                    >
                      <span>{t('socialActShare')}</span>
                    </button>
                  </div>

                  {/* Comments Section */}
                  {activeCommentPostId === post.id && (
                    <div className="bg-slate-50 p-3 rounded-lg space-y-3 border border-slate-200 animate-fade-in">
                      {/* Add Comment Input */}
                      <form onSubmit={(e) => handleCommentSubmit(post.id, e)} className="flex items-center gap-2">
                        <input
                          type="text"
                          required
                          placeholder={currentUser.isVerified ? t('socialCommentPlaceholder') : t('socialCommentLockedPlaceholder')}
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                          disabled={!currentUser.isVerified}
                          className="flex-1 text-xs bg-white rounded-lg p-2.5 border border-slate-200 focus:outline-none focus:border-blue-500 disabled:bg-slate-100 disabled:text-slate-400 font-semibold"
                        />
                        <button
                          type="submit"
                          disabled={!currentUser.isVerified || !commentText.trim()}
                          className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-3.5 py-2 rounded-lg font-bold disabled:opacity-50 transition-all cursor-pointer whitespace-nowrap shrink-0 animate-fade-in"
                        >
                          {t('socialCommentSubmitBtn')}
                        </button>
                      </form>

                      {/* Comments List */}
                      <div className="space-y-2">
                        {post.comments.length === 0 ? (
                          <p className="text-xs text-slate-400 italic text-center py-2">{t('socialCommentEmpty')}</p>
                        ) : (
                          post.comments.map((comment) => {
                            const cAuthor = language === 'ko' && comment.authorKo ? comment.authorKo : comment.author;
                            const commentUserType = comment.userType === 'student' ? (language === 'ko' ? '학부생' : '学生') : (language === 'ko' ? '교원' : '教师');
                            return (
                              <div key={comment.id} className="flex gap-2 text-xs border-b border-slate-100 pb-2 last:border-0 last:pb-0 font-semibold leading-relaxed">
                                <img 
                                  src={comment.avatar} 
                                  className="w-7 h-7 rounded-full border border-slate-200 object-cover shrink-0" 
                                  alt="Comment author avatar" 
                                  referrerPolicy="no-referrer"
                                />
                                <div className="flex-1 bg-white p-2.5 rounded-lg border border-slate-200">
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1">
                                      <span className="font-bold text-slate-800 text-[11px]">{cAuthor}</span>
                                      <span className="text-[9.5px] text-slate-400 font-normal">({commentUserType})</span>
                                    </div>
                                    <span className="text-[10px] text-slate-400">{comment.time || '방금 전'}</span>
                                  </div>
                                  <p className="text-slate-700 mt-1 font-semibold">{language === 'ko' && comment.contentKo ? comment.contentKo : comment.content}</p>
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  )}

                </div>
              );
            })
          )}
        </div>

      </div>

      {/* Right Column - User Portal Status & Campus Guidelines */}
      <div className="lg:col-span-4 space-y-4">
        
        {/* User Card */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col items-center text-center animate-fade-in">
          <div className="relative">
            <img 
              src={currentUser.avatar} 
              alt="currentUserAvatar" 
              className="w-16 h-16 rounded-full ring-2 ring-blue-500 p-0.5 object-cover"
              referrerPolicy="no-referrer"
            />
            {currentUser.isVerified && (
              <span className="absolute bottom-0 right-0 p-1 bg-blue-600 text-white rounded-full border-2 border-white">
                ✓
              </span>
            )}
          </div>

          <h3 className="font-bold text-slate-800 mt-3 text-xs flex items-center gap-1 leading-none">
            {language === 'ko' && currentUser.nameKo ? currentUser.nameKo : currentUser.name}
            {currentUser.isVerified && (
              <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100/60 leading-none shrink-0">
                {t('verifiedUser')}
              </span>
            )}
          </h3>
          <p className="text-[11px] text-slate-400 mt-1 font-mono">
            {currentUser.isVerified 
               ? (language === 'ko' && currentUser.classNameKo ? currentUser.classNameKo : currentUser.className) 
               : t('sidebarAuthStatusUnver')}
          </p>

          <div className="w-full grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-slate-200">
            <div className="text-center">
              <span className="block font-bold text-slate-800 text-[10.5px] leading-relaxed">{t('sidebarLabelUserDetail')}</span>
              <span className="text-[10px] font-semibold text-blue-600 mt-0.5 block leading-none">
                {currentUser.isVerified ? t('sidebarLabelUserDetailVer') : t('sidebarLabelUserDetailUnver')}
              </span>
            </div>
            <div className="text-center">
              <span className="block font-bold text-slate-800 text-[10.5px] leading-relaxed">{t('sidebarLabelPermissions')}</span>
              <span className="text-[10px] font-semibold text-emerald-600 mt-0.5 block leading-none">
                {currentUser.isVerified ? t('sidebarLabelPermissionsVer') : t('sidebarLabelPermissionsUnver')}
              </span>
            </div>
          </div>

          {!currentUser.isVerified && (
            <button
              onClick={onTriggerAuth}
              className="mt-4 w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition-all shadow-sm cursor-pointer"
            >
              {t('sidebarActionVerifyBtn')}
            </button>
          )}
        </div>

        {/* Hot Topics / Trends */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm animate-fade-in">
          <h4 className="font-bold text-slate-800 text-xs flex items-center gap-1.5 mb-3">
            <BellRing className="w-4 h-4 text-blue-600" />
            {t('trendTitle')}
          </h4>
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-100 last:border-0 last:pb-0 font-semibold">
              <span className="text-slate-600 hover:text-blue-600 cursor-pointer truncate max-w-[200px]">{t('trendTopic1')}</span>
              <span className="text-slate-400 text-[10px] shrink-0 font-mono font-bold">12.5k</span>
            </div>
            <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-100 last:border-0 last:pb-0 font-semibold">
              <span className="text-slate-600 hover:text-blue-600 cursor-pointer truncate max-w-[200px]">{t('trendTopic2')}</span>
              <span className="text-slate-400 text-[10px] shrink-0 font-mono font-bold">9k</span>
            </div>
            <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-100 last:border-0 last:pb-0 font-semibold">
              <span className="text-slate-600 hover:text-blue-600 cursor-pointer truncate max-w-[200px]">{t('trendTopic3')}</span>
              <span className="text-slate-400 text-[10px] shrink-0 font-mono font-bold">8.5k</span>
            </div>
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-600 hover:text-blue-600 cursor-pointer truncate max-w-[200px]">{t('trendTopic4')}</span>
              <span className="text-slate-400 text-[10px] shrink-0 font-mono font-bold">5.6k</span>
            </div>
          </div>
        </div>

        {/* Community Guidelines */}
        <div className="bg-slate-900 text-white rounded-xl p-4 shadow-md space-y-3 animate-fade-in text-left">
          <h4 className="font-bold text-xs tracking-wide text-blue-400">💡 {t('rulesTitle')}</h4>
          <p className="text-[10px] text-slate-300 leading-relaxed font-semibold">
            {t('rulesIntro')}
          </p>
          <ul className="text-[9px] text-slate-300 space-y-1 my-2 list-disc pl-3 leading-relaxed font-semibold">
            <li>{t('rulesBullet1')}</li>
            <li>{t('rulesBullet2')}</li>
            <li>{t('rulesBullet3')}</li>
          </ul>
        </div>

      </div>
    </div>
  );
}

function LockOverlayIcon() {
  return (
    <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-2 shrink-0">
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    </div>
  );
}
