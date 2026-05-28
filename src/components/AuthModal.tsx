import React, { useState, useRef } from 'react';
import { ShieldCheck, Upload, X, GraduationCap, School, Check, UserCheck } from 'lucide-react';
import { User } from '../types';
import { useLanguage } from '../i18n';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVerify: (user: User) => void;
}

export default function AuthModal({ isOpen, onClose, onVerify }: AuthModalProps) {
  const { language, t } = useLanguage();
  const [userType, setUserType] = useState<'student' | 'alumni' | 'teacher'>('student');
  const [realName, setRealName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [college, setCollege] = useState('外国语学部');
  const [grade, setGrade] = useState('2024级');
  const [idCardFile, setIdCardFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [status, setStatus] = useState<'idle' | 'testing' | 'success'>('idle');

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setIdCardFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setIdCardFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!realName || !studentId) {
      alert(t('authAlertFields'));
      return;
    }

    setStatus('testing');

    // Simulate verification
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => {
        const verifiedUser: User = {
          id: 'user-' + Date.now(),
          name: realName,
          nameKo: realName + ' (인증)',
          userType: userType,
          className: userType === 'teacher' ? `${college} 教师` : `${grade} ${college}`,
          classNameKo: userType === 'teacher' ? `${college} 교수/교직원` : `${grade.replace('级', '학번')} ${college}`,
          studentId: studentId,
          isVerified: true,
          avatar: userType === 'student'
            ? 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150'
            : userType === 'alumni'
              ? 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150'
              : 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
        };
        onVerify(verifiedUser);
        onClose();
        // Reset
        setStatus('idle');
        setRealName('');
        setStudentId('');
        setIdCardFile(null);
      }, 1500);
    }, 1500);
  };

  return (
    <div id="auth-modal-overlay" className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div id="auth-modal-content" className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden border border-slate-100 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-blue-200" />
            <div>
              <h2 className="font-semibold text-sm">{t('authTitle')}</h2>
              <p className="text-[11px] text-blue-200">{t('authDesc')}</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-1 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {status === 'success' ? (
          <div className="p-8 flex flex-col items-center justify-center text-center flex-1">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-4 animate-bounce">
              <Check className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-base text-slate-800">
              {language === 'ko' ? '인증 성공!' : '认证通过'}
            </h3>
            <p className="text-slate-500 mt-2 text-xs max-w-xs leading-relaxed">
              {t('authAlertSuccess')}
            </p>
          </div>
        ) : status === 'testing' ? (
          <div className="p-8 flex flex-col items-center justify-center text-center flex-1">
            <div className="relative w-16 h-16 mb-4">
              <div className="absolute inset-0 rounded-full border-4 border-blue-100 animate-pulse"></div>
              <div className="absolute inset-0 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"></div>
            </div>
            <h3 className="font-semibold text-xs text-slate-800">
              {language === 'ko' ? '학적부 실시간 연동 매칭 중...' : '正在联网核验身份...'}
            </h3>
            <p className="text-slate-500 mt-2 text-[11px] leading-relaxed">
              {language === 'ko' 
                ? '보안망을 통해 교무처 안전 데이터베이스와 성명, 학번 정보를 안심 대조하고 있습니다...' 
                : '正在安全对接智慧校园教务数据库，比对姓名、编号及校园卡影像...'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 flex-1">
            
            {/* Identity Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                {t('authLabelType')}
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setUserType('student')}
                  className={`py-2 px-3 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    userType === 'student'
                      ? 'border-blue-600 bg-blue-50/50 text-blue-700'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <GraduationCap className="w-4 h-4 shrink-0" />
                  <span className="truncate">{language === 'ko' ? '재학생' : '在校学生'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setUserType('alumni')}
                  className={`py-2 px-3 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    userType === 'alumni'
                      ? 'border-blue-600 bg-blue-50/50 text-blue-700'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <School className="w-4 h-4 shrink-0" />
                  <span className="truncate">{language === 'ko' ? '졸업동문' : '往届校友'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setUserType('teacher')}
                  className={`py-2 px-3 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    userType === 'teacher'
                      ? 'border-blue-600 bg-blue-50/50 text-blue-700'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <UserCheck className="w-4 h-4 shrink-0" />
                  <span className="truncate">{language === 'ko' ? '교직원' : '在校教师'}</span>
                </button>
              </div>
            </div>

            {/* Input fields */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                  {t('authLabelName')}
                </label>
                <input
                  type="text"
                  required
                  placeholder={t('authPlaceholderName')}
                  value={realName}
                  onChange={(e) => setRealName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800 text-xs focus:outline-none focus:border-blue-500 focus:ring-0"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 truncate">
                  {userType === 'student' ? t('authLabelId') : userType === 'alumni' ? (language === 'ko' ? '학번/졸업번호' : '学籍卡编号/校友号') : (language === 'ko' ? '교번' : '教工号 (Faculty ID)')}
                </label>
                <input
                  type="text"
                  required
                  placeholder={userType === 'student' ? '20241234' : userType === 'alumni' ? 'XY09440' : 'T199823'}
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800 text-xs focus:outline-none focus:border-blue-500 focus:ring-0"
                />
              </div>
            </div>

            {/* Major/Grade selectors */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                  {language === 'ko' ? '소속 대학/학과' : '所属院系'}
                </label>
                <select
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800 text-xs bg-white focus:outline-none focus:border-blue-500 focus:ring-0"
                >
                  <option value="공과대학 컴퓨터공학과">{language === 'ko' ? '공과대학 컴퓨터공학과' : '工科大学计算机工学系'}</option>
                  <option value="경상대학 국제통상학과">{language === 'ko' ? '경상대학 국제통상학과' : '经商大学国际通商学系'}</option>
                  <option value="예술대학 연극영화학부">{language === 'ko' ? '예술대학 연극영화학부' : '艺术大学演剧电影学系'}</option>
                  <option value="보건의료과학대학 간호학과">{language === 'ko' ? '보건의료과학대학 간호학과' : '保健医疗学院护理系'}</option>
                  <option value="글로벌학부 한국어센터">{language === 'ko' ? '글로벌학부 한국어센터' : '全球化学部韩国语中心'}</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                  {userType === 'teacher' ? (language === 'ko' ? '직급' : '聘用类型') : (language === 'ko' ? '학번' : '入学年级')}
                </label>
                {userType === 'teacher' ? (
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800 text-xs bg-white focus:outline-none focus:border-blue-500 focus:ring-0"
                  >
                    <option value="专任教师">{language === 'ko' ? '전임교수' : '专任教师'}</option>
                    <option value="教授/副教授">{language === 'ko' ? '부교수/조교수' : '教授/副教授'}</option>
                    <option value="辅导员/教务秘书">{language === 'ko' ? '교무처 행정원' : '辅导员/教务'}</option>
                  </select>
                ) : (
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-800 text-xs bg-white focus:outline-none focus:border-blue-500 focus:ring-0"
                  >
                    <option value="2025级">{language === 'ko' ? '25학번 (신입생)' : '2025级 (大一)'}</option>
                    <option value="2024级">{language === 'ko' ? '24학번 (2학년)' : '2024级 (大二)'}</option>
                    <option value="2023级">{language === 'ko' ? '23학번 (3학년)' : '2023级 (大三)'}</option>
                    <option value="2022级">{language === 'ko' ? '22학번 (4학년)' : '2022级 (大四)'}</option>
                    <option value="2021届">{language === 'ko' ? '21학번 이전' : '2021届及以前'}</option>
                  </select>
                )}
              </div>
            </div>

            {/* Upload Student ID box (mandatory format) */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-2">
                {language === 'ko' ? '학생증 / 신분증 이미지 업로드 (선택)' : '上传校园卡 / 学生证 / 工作证影像（支持拖拽）'}
              </label>
              
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all flex flex-col items-center justify-center ${
                  isDragging 
                    ? 'border-blue-500 bg-blue-50' 
                    : idCardFile 
                      ? 'border-emerald-400 bg-emerald-50/50' 
                      : 'border-slate-200 hover:border-blue-400'
                }`}
              >
                <input
                  type="file"
                  id="id-card-upload-file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  className="hidden"
                />
                
                {idCardFile ? (
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </div>
                    <div id="upload-success-label">
                      <p className="text-xs font-semibold text-slate-700">
                        {language === 'ko' ? '파일 업로드 성공' : '已载入影像'}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{idCardFile.name} ({(idCardFile.size / 1024).toFixed(1)} KB)</p>
                    </div>
                    <span className="text-xs text-blue-600 underline font-semibold mt-2">{language === 'ko' ? '다시 업로드' : '重新上传'}</span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2 text-slate-500">
                    <Upload className="w-8 h-8 text-slate-400" />
                    <div>
                      <p className="text-xs font-semibold text-slate-700">
                        {language === 'ko' ? '이곳을 클릭하거나 파일 드래그' : '拖拽或点击上传证件照'}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-1">
                        {language === 'ko' ? 'PNG, JPG 등 이미지 지원. 개인정보는 클라이언트에만 암호화됩니다.' : '支持 PNG, JPG 等格式，确保文字面清晰可见'}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Checkbox agreement */}
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="authCheckedTermsAgreement"
                required
                className="mt-0.5 w-3.5 h-3.5 text-blue-600 border-slate-300 rounded focus:ring-0"
              />
              <label htmlFor="authCheckedTermsAgreement" className="text-[11px] text-slate-500 leading-tight">
                {t('authCheckLabel')}
              </label>
            </div>

            {/* Security Guarantee Reminder */}
            <div className="p-3 bg-slate-50 rounded-lg text-[10px] text-slate-500 leading-relaxed border border-slate-200">
              <span className="font-bold text-blue-700">🔒 {language === 'ko' ? '보안 데이터 보장' : '信息安全保障：'}</span>
              {language === 'ko' 
                ? '입력한 기밀 정보 및 학생증 증명 카드는 자체 프라이빗 로컬에서 비대칭 실시간 모의 확인 후 즉시 캐시 소멸되어 완전 안전합니다.' 
                : '您上传的证件影像仅在本机前端作为图片模拟校验比对，绝对不保存在云端后台，全力保障师生个人隐私学术净土安全。'}
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-50 border border-slate-200 transition-colors"
              >
                {language === 'ko' ? '취소' : '取消'}
              </button>
              <button
                type="submit"
                id="verify-submit-btn"
                className="flex-1 py-1.5 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-all flex items-center justify-center gap-1.5"
              >
                {t('authVerifySubmitBtn')}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
