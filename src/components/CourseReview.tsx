import React, { useState } from 'react';
import { Search, Star, CheckCircle, ThumbsUp } from 'lucide-react';
import { Course, CourseComment, User } from '../types';
import { useLanguage } from '../i18n';

interface CourseProps {
  courses: Course[];
  currentUser: User;
  onAddCourseComment: (courseId: string, comment: Omit<CourseComment, 'id' | 'likes'>) => void;
  onTriggerAuth: () => void;
}

export default function CourseReview({
  courses,
  currentUser,
  onAddCourseComment,
  onTriggerAuth
}: CourseProps) {
  const { language, t } = useLanguage();
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCollege, setActiveCollege] = useState('all');

  // Submit comment modal/drawer state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [academicYear, setAcademicYear] = useState('25학번');
  const [rating, setRating] = useState(5);
  const [interest, setInterest] = useState(5);
  const [gradingRelax, setGradingRelax] = useState(5);
  const [workload, setWorkload] = useState<'light' | 'medium' | 'heavy'>('light');
  const [feedbackText, setFeedbackText] = useState('');

  // Finding currently selected course details
  const selectedCourse = courses.find(c => c.id === selectedCourseId) || courses[0];

  const colleges = [
    { value: 'all', label: t('courseCollegeAll') },
    { value: '공과대학', label: language === 'ko' ? '공과대학' : '工科大学' },
    { value: '경상대학', label: language === 'ko' ? '경상대학' : '经商大学' },
    { value: '예술대학', label: language === 'ko' ? '예술대학' : '艺术大学' },
    { value: '보건의료', label: language === 'ko' ? '보건의료대학' : '保健医疗学院' },
  ];

  const getCourseName = (c: Course) => language === 'ko' && c.nameKo ? c.nameKo : c.name;
  const getCourseTeacher = (c: Course) => language === 'ko' && c.teacherKo ? c.teacherKo : c.teacher;
  const getCourseCollege = (c: Course) => language === 'ko' && c.collegeKo ? c.collegeKo : c.college;

  // Filters
  const filteredCourses = courses.filter(c => {
    const nameStr = `${c.name} ${c.nameKo || ''}`.toLowerCase();
    const teacherStr = `${c.teacher} ${c.teacherKo || ''}`.toLowerCase();
    const codeStr = c.code.toLowerCase();
    const matchesSearch = nameStr.includes(searchQuery.toLowerCase()) || 
                          teacherStr.includes(searchQuery.toLowerCase()) ||
                          codeStr.includes(searchQuery.toLowerCase());
                          
    const collegeStr = `${c.college} ${c.collegeKo || ''}`.toLowerCase();
    const matchesCollege = activeCollege === 'all' || collegeStr.includes(activeCollege.toLowerCase());
    return matchesSearch && matchesCollege;
  });

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser.isVerified) {
      alert(t('courseAuthAlert'));
      return;
    }
    if (!feedbackText.trim()) return;

    onAddCourseComment(selectedCourse.id, {
      author: currentUser.name,
      authorKo: currentUser.nameKo || currentUser.name,
      academicYear: `${currentUser.classNameKo || currentUser.className || '재학생'}`,
      rating: rating,
      interest: interest,
      gradingRelax: gradingRelax,
      workload: workload,
      feedback: feedbackText,
      feedbackKo: feedbackText
    });

    // Mirror review locally within state immediately
    const mockNewComment: CourseComment = {
      id: 'mock-cc-' + Date.now(),
      author: currentUser.name,
      authorKo: currentUser.nameKo || currentUser.name,
      academicYear: `${currentUser.classNameKo || currentUser.className || '24학번'}`,
      rating,
      interest,
      gradingRelax,
      workload,
      feedback: feedbackText,
      feedbackKo: feedbackText,
      likes: 0
    };

    const nextComments = [...selectedCourse.comments, mockNewComment];
    const nextAvgRating = parseFloat(
      (nextComments.reduce((sum, cc) => sum + cc.rating, 0) / nextComments.length).toFixed(1)
    );
    const nextAvgInterest = parseFloat(
      (nextComments.reduce((sum, cc) => sum + cc.interest, 0) / nextComments.length).toFixed(1)
    );
    const nextAvgGrading = parseFloat(
      (nextComments.reduce((sum, cc) => sum + cc.gradingRelax, 0) / nextComments.length).toFixed(1)
    );

    selectedCourse.comments = nextComments;
    selectedCourse.avgRating = nextAvgRating;
    selectedCourse.avgInterest = nextAvgInterest;
    selectedCourse.avgGrading = nextAvgGrading;

    // Reset forms
    setFeedbackText('');
    setRating(5);
    setInterest(5);
    setGradingRelax(5);
    setWorkload('light');
    setIsFormOpen(false);
  };

  const handleActionPreCheck = () => {
    if (!currentUser.isVerified) {
      onTriggerAuth();
    } else {
      setIsFormOpen(true);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Search Header Banner */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        
        {/* Left description details */}
        <div className="md:col-span-4 space-y-1">
          <h2 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
            📝 {t('courseHeader')}
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            {t('courseDesc')}
          </p>
        </div>

        {/* Input parameters search */}
        <div className="md:col-span-8 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder={t('courseSearchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs bg-slate-50 pl-8 pr-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white"
            />
          </div>

          <div className="flex gap-1 overflow-x-auto shrink-0 py-1 sm:py-0">
            {colleges.map((col) => (
              <button
                key={col.value}
                onClick={() => setActiveCollege(col.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  activeCollege === col.value
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {col.label}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Course Portal Body Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left panel: Courses Database Grid and summaries */}
        <div className="lg:col-span-5 space-y-4 max-h-[75vh] overflow-y-auto pr-1">
          
          <h3 className="font-bold text-slate-800 text-xs tracking-wider uppercase">
            {language === 'ko' ? `검색된 개설 교양과목 (${filteredCourses.length})` : `匹配到的公选备选课程库 (${filteredCourses.length})`}
          </h3>
          
          <div className="space-y-3">
            {filteredCourses.length === 0 ? (
              <div className="bg-white rounded-xl py-12 text-center text-slate-400 border border-slate-200 shadow-sm animate-fade-in">
                <p className="text-xs">{t('courseNoResults')}</p>
              </div>
            ) : (
              filteredCourses.map((course) => {
                const isSelected = course.id === selectedCourseId;
                return (
                  <div
                    key={course.id}
                    onClick={() => { setSelectedCourseId(course.id); setIsFormOpen(false); }}
                    className={`bg-white rounded-xl p-4 border transition-all cursor-pointer shadow-sm space-y-3 relative overflow-hidden ${
                      isSelected 
                        ? 'border-blue-600 shadow-md ring-2 ring-blue-500/10' 
                        : 'border-slate-200 hover:border-slate-350 hover:shadow-md'
                    }`}
                  >
                    
                    {/* Header info content */}
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <span className="text-[9px] uppercase font-semibold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200/40">
                          {course.code}
                        </span>
                        <h4 className="font-bold text-slate-800 text-xs">{getCourseName(course)}</h4>
                        <p className="text-[11px] text-slate-500">{getCourseTeacher(course)} · 💎 {course.credits} {t('courseCredits')}</p>
                      </div>

                      {/* Course General rating bubble */}
                      <div className="bg-blue-50 px-2.5 py-1 rounded border border-blue-250/30 text-center shrink-0">
                        <span className="block text-[9px] font-bold text-blue-400 uppercase leading-none">{t('courseRecommendTitle')}</span>
                        <span className="font-mono text-sm font-black text-blue-600 leading-tight">{course.avgRating}</span>
                      </div>
                    </div>

                    {/* Meta Indicators block */}
                    <div className="grid grid-cols-2 text-[10.5px] text-slate-500 pt-2 border-t border-slate-100 gap-2">
                      <p>{t('courseInterestLabel')} <b className="text-slate-800">{course.avgInterest}★</b></p>
                      <p>{t('courseGradingLabel')} <b className="text-slate-800">{course.avgGrading}★</b></p>
                    </div>

                    {/* Count index comments */}
                    <div className="flex items-center justify-between text-[11px] text-blue-650 font-bold font-mono">
                      <span>{t('courseReviewCountLabel')} ({course.comments.length})</span>
                      <span>{t('courseGoDetail')}➔</span>
                    </div>

                  </div>
                );
              })
            )}
          </div>

        </div>

        {/* Right Panel: Selected Course comments, workload statistics, and evaluations */}
        <div id="course-details-display" className="lg:col-span-7">
          
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-5">
            
            {/* Header outline course */}
            <div className="flex justify-between items-start border-b border-slate-200 pb-4">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-mono">{t('courseCodeLabel')} {selectedCourse?.code}</span>
                <h3 className="font-bold text-slate-800 text-sm leading-tight">{getCourseName(selectedCourse)}</h3>
                <p className="text-xs text-slate-500">
                  {t('courseProfessorLabel')} <b>{getCourseTeacher(selectedCourse)}</b> | {t('courseCollegeLabel')} {getCourseCollege(selectedCourse)}
                </p>
              </div>

              <div className="flex gap-2 text-center text-slate-800 shrink-0">
                <div className="bg-blue-50 p-2 rounded border border-blue-150/30 text-center">
                  <span className="text-[9px] text-slate-500 block">{t('courseTabInterestShort')}</span>
                  <span className="font-bold text-blue-600 text-xs font-mono">{selectedCourse?.avgInterest}★</span>
                </div>
                <div className="bg-emerald-50 p-2 rounded border border-emerald-150/30 text-center">
                  <span className="text-[9px] text-slate-500 block">{t('courseTabEasyShort')}</span>
                  <span className="font-bold text-emerald-600 text-xs font-mono">{selectedCourse?.avgGrading}★</span>
                </div>
              </div>
            </div>

            {/* Posting Form Conditional */}
            {isFormOpen ? (
              <form onSubmit={handleCommentSubmit} className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-4 animate-fade-in">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <h4 className="font-bold text-slate-700 text-xs">{t('courseFormHeading')}</h4>
                  <button 
                    type="button" 
                    onClick={() => setIsFormOpen(false)}
                    className="text-xs text-slate-400 hover:text-slate-600 font-bold"
                  >
                    {language === 'ko' ? '취소' : '取消'}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {/* Rating select */}
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">{t('courseFormRating')}</label>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star 
                          key={s} 
                          onClick={() => setRating(s)} 
                          className={`w-4 h-4 cursor-pointer ${s <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} 
                        />
                      ))}
                    </div>
                  </div>

                  {/* Rating interest select */}
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">{t('courseFormInterest')}</label>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star 
                          key={s} 
                          onClick={() => setInterest(s)} 
                          className={`w-4 h-4 cursor-pointer ${s <= interest ? 'fill-blue-400 text-blue-400' : 'text-slate-300'}`} 
                        />
                      ))}
                    </div>
                  </div>

                  {/* Rating grading select */}
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">{t('courseFormEasy')}</label>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star 
                          key={s} 
                          onClick={() => setGradingRelax(s)} 
                          className={`w-4 h-4 cursor-pointer ${s <= gradingRelax ? 'fill-emerald-400 text-emerald-400' : 'text-slate-300'}`} 
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  {/* Rating workload */}
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">{t('courseFormWorkload')}</label>
                    <select
                      value={workload}
                      onChange={(e) => setWorkload(e.target.value as any)}
                      className="w-full text-xs px-2.5 py-1.5 border rounded bg-white text-slate-600 focus:outline-none border-slate-200"
                    >
                      <option value="light">{t('courseFormWorkloadLight')}</option>
                      <option value="medium">{t('courseFormWorkloadMedium')}</option>
                      <option value="heavy">{t('courseFormWorkloadHeavy')}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">{t('courseFormSem')}</label>
                    <select
                      value={academicYear}
                      onChange={(e) => setAcademicYear(e.target.value)}
                      className="w-full text-xs px-2.5 py-1.5 border rounded bg-white text-slate-600 focus:outline-none border-slate-200"
                    >
                      <option value="25학번">{language === 'ko' ? '25학번 (재학생)' : '2025级'}</option>
                      <option value="24학번">{language === 'ko' ? '24학번 (재학생)' : '2024级'}</option>
                      <option value="23학번">{language === 'ko' ? '23학번 (선배)' : '2023级(学长)'}</option>
                      <option value="졸업자">{language === 'ko' ? '기졸업 동문선배' : '以往毕业学长学姐'}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">{t('courseFormAdviceLabel')}</label>
                  <textarea
                    required
                    rows={3}
                    placeholder={t('courseFormAdviceArea')}
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    className="w-full text-xs p-2 bg-white border border-slate-250 rounded-lg focus:outline-none focus:border-blue-500 resize-none text-slate-800"
                  />
                </div>

                <button
                  type="submit"
                  id="submit-course-review-comment"
                  className="w-full py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <CheckCircle className="w-4 h-4 font-bold" />
                  {t('courseReviewSubmitBtn')}
                </button>
              </form>
            ) : (
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-lg border border-slate-200">
                <div className="text-xs text-slate-500 leading-normal">
                  {t('courseReviewPrompt')}
                </div>
                <button
                  onClick={handleActionPreCheck}
                  id="write-course-comment-trigger"
                  className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg shadow-xs shrink-0"
                >
                  {t('courseReviewWriteBtn')}
                </button>
              </div>
            )}

            {/* List and comments feedback block */}
            <div className="space-y-4">
              <h4 className="font-bold text-slate-800 text-xs tracking-wider uppercase">{t('courseBoardHeader')} ({selectedCourse?.comments.length})</h4>
              
              {selectedCourse?.comments.length === 0 ? (
                <p className="text-xs text-slate-400 italic text-center py-10">{t('courseReviewBoardEmpty')}</p>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                  {selectedCourse?.comments.map((cc) => (
                    <div key={cc.id} className="p-3.5 bg-slate-50 rounded-lg border border-slate-200/80 space-y-3">
                      
                      {/* Name tags */}
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-slate-800">{language === 'ko' && cc.authorKo ? cc.authorKo : cc.author}</span>
                          <span className="bg-blue-50 text-blue-700 text-[10px] px-1.5 py-0.5 rounded font-mono font-bold border border-blue-100/30">
                            {cc.academicYear}
                          </span>
                          <span className="text-emerald-700 font-bold bg-emerald-50 px-1 py-0.5 rounded text-[9.5px] border border-emerald-150/40">
                            {language === 'ko' ? '학적매칭 완료' : '已完成教务比对'}
                          </span>
                        </div>

                        {/* Workload badge */}
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                          cc.workload === 'light' ? 'bg-emerald-100 text-emerald-850' :
                          cc.workload === 'medium' ? 'bg-amber-100 text-amber-850' : 'bg-rose-100 text-rose-850'
                        }`}>
                          {cc.workload === 'light' ? t('courseWorkloadLight') : 
                           cc.workload === 'medium' ? t('courseWorkloadMedium') : t('courseWorkloadHeavy')}
                        </span>
                      </div>

                      {/* Comment rating stars */}
                      <div className="flex items-center gap-4 text-[10.5px] text-slate-500 py-1 border-y border-slate-200/40">
                        <span className="flex items-center gap-0.5">{language === 'ko' ? '추천지수:' : '推荐量：'}<b className="text-slate-800">{cc.rating}★</b></span>
                        <span className="flex items-center gap-0.5">{language === 'ko' ? '흥미유발:' : '趣味性：'}<b className="text-slate-800">{cc.interest}/5</b></span>
                        <span className="flex items-center gap-0.5">{language === 'ko' ? '성적학점:' : '温和度：'}<b className="text-slate-800">{cc.gradingRelax}/5</b></span>
                      </div>

                      {/* Sentiment explanation */}
                      <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                        {language === 'ko' && cc.feedbackKo ? cc.feedbackKo : cc.feedback}
                      </p>

                      {/* Inline thumb action */}
                      <div className="flex justify-end pt-1">
                        <button
                          onClick={() => alert(language === 'ko' ? '피드백이 접수되었습니다.' : '已收到您对当前点评的真实顶踩反馈！')}
                          className="flex items-center gap-1 text-[10px] text-slate-400 hover:text-slate-600 font-bold"
                        >
                          <ThumbsUp className="w-3.5 h-3.5" />
                          <span>{t('courseReviewHelpCount')}({cc.likes})</span>
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
