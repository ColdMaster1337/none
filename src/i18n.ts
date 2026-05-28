import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'zh' | 'ko';

export interface TranslationDict {
  [key: string]: {
    zh: string;
    ko: string;
  };
}

export const translations: TranslationDict = {
  // Common UI Header & Footer
  appName: {
    zh: 'CJU 校园通',
    ko: ' C-Connect'
  },
  appSlogan: {
    zh: '清州大学综合生活服务平台',
    ko: '청주대학교 종합 캠퍼스 커넥트'
  },
  subSlogan: {
    zh: '清州大学本校生专属互联港湾',
    ko: '청주대 학우들을 위한 실시간 소통 커뮤니티'
  },
  verifiedUser: {
    zh: '已认领',
    ko: '인증됨'
  },
  guestMode: {
    zh: '访客浏览模式',
    ko: '게스트 모드'
  },
  unverifiedWarning: {
    zh: '实名认证以解锁完整功能',
    ko: '실명 인증 후 전체 기능 사용 가능'
  },
  logoutBtn: {
    zh: '注销退出',
    ko: '로그아웃'
  },
  verifyBtn: {
    zh: '开始实名认证',
    ko: '학우 인증하기'
  },
  onlineUsers: {
    zh: '当前在线: 2,412 师生',
    ko: '현재 접속자: 2,412 명'
  },
  systemStatus: {
    zh: '系统状态: 运行良好',
    ko: '시스템 상태: 원활'
  },
  footerSecurityNotice: {
    zh: '本平台仅限实名师生使用，安全保障中',
    ko: '본 플랫폼은 청주대학교 학우 전용입니다.'
  },

  // Sidebar Menu Tabs
  tabSocial: {
    zh: '校友林下 (微博动态)',
    ko: '우암 광장 (캠퍼스 피드)'
  },
  tabCanteen: {
    zh: '食堂风味 (每日菜单评分)',
    ko: '오늘의 학식 (메뉴 평가)'
  },
  tabFlea: {
    zh: '二手旧街 (师生闲置互易)',
    ko: '벼룩시장 (중고 장터)'
  },
  tabCompass: {
    zh: '校志寻综 (失物招领 & 活动)',
    ko: '분실물 & 행사 (캠퍼스 라이프)'
  },
  tabMap: {
    zh: '校园经纬 (交互地图 & 生存)',
    ko: '캠퍼스 맵 (우암지도 & 정보)'
  },
  tabCourse: {
    zh: '选修评说 (往届选课学堂)',
    ko: '강의 꿀팁 (수강평/인기과정)'
  },
  menuTitle: {
    zh: '校园广场导航',
    ko: '캠퍼스 광장 네비게이션'
  },
  shieldTitle: {
    zh: '校园绿能认证盾',
    ko: '캠퍼스 그린 보안 인증인'
  },
  shieldDesc: {
    zh: '秉承《高等学校网络生态管理规范》，发布内容采用教务管理网实名加密归档，拒绝恶意外部广告。',
    ko: '대학 네트워크 생태 규범을 준수하며, 교무처 학적 시스템 기반의 실명 인증으로 클린한 커뮤니티를 보장합니다.'
  },

  // Auth Card
  authTitle: {
    zh: '教务实名身份核验',
    ko: '청주대학교 학적 실명인증'
  },
  authDesc: {
    zh: '请输入本校教务网登记的信息（学生证/教工号及注册名字）进行极简核验。',
    ko: '청주대학교 포털 교무처에 등록된 학번/교번 및 성명을 입력해주세요.'
  },
  authLabelName: {
    zh: '真实姓名',
    ko: '성명 (실명)'
  },
  authPlaceholderName: {
    zh: '请输入您的真实中文或英文名',
    ko: '이름을 입력하세요 (예: 홍길동)'
  },
  authLabelId: {
    zh: '学号 / 教工工号 (8位)',
    ko: '학번 / 교번 (8자리)'
  },
  authPlaceholderId: {
    zh: '请输入8位学号（如 20241234）',
    ko: '8자리 학번 입력 (예: 20241234)'
  },
  authLabelType: {
    zh: '身份类型',
    ko: '신분 구분'
  },
  authTypeStudent: {
    zh: '在校学生 (本科/研究生/留学生)',
    ko: '재학생 (학부/대학원/유학생)'
  },
  authTypeAlumni: {
    zh: '清州大学毕业生/校友',
    ko: '졸업생 / 동문'
  },
  authTypeTeacher: {
    zh: '清州大学教职员工',
    ko: '교직원 / 교수'
  },
  authCheckLabel: {
    zh: '本人同意关联学生身份并对言行后果负责',
    ko: '본인은 본교의 커뮤니티 규정을 준수할 것에 동의합니다'
  },
  authVerifySubmitBtn: {
    zh: '即刻进行系统一键校验',
    ko: '시스템 학적 즉시 연동'
  },
  authAlertFields: {
    zh: '请完整填写所有所需信息，并勾选同意条款协议！',
    ko: '모든 빈칸을 입력하고 동의서에 체크해주세요!'
  },
  authAlertSuccess: {
    zh: '恭喜！教务系统比对成功，您已认领清州大学实名专属绿能章！',
    ko: '축하합니다! 청주대학교 학적 인증이 성황리에 완료되었습니다!'
  },
  logoutConfirm: {
    zh: '确认退出当前认证身份，返回访客模式吗？',
    ko: '정말 인증을 해제하고 게스트 모드로 돌아가시겠습니까?'
  },

  // Social Feed (Weibo)
  feedBannerTitle: {
    zh: '🌸 清大校友林 (师生互联微博广场)',
    ko: '🌸 우암 대나무숲 (CJU 실시간 피드)'
  },
  feedBannerDesc: {
    zh: '清大留学生、中韩学子和在任教授的共同广场。实名关联，温情守护，记录首尔/清州圈的一点一滴。',
    ko: '청주대 유학생, 한국인 학우, 교수님들이 함께하는 열린 공간입니다. 우암산 아래 우리들의 특별한 하루.'
  },
  feedSearchPlaceholder: {
    zh: '搜索微博内容、标签、或发布人...',
    ko: '태그, 글 내용 또는 작성자 검색...'
  },
  feedCategoryAll: {
    zh: '全部动态',
    ko: '전체 피드'
  },
  feedCategoryLearning: {
    zh: '学术学术',
    ko: '학술/공부'
  },
  feedCategoryLife: {
    zh: '生活日常',
    ko: '일상생활'
  },
  feedCategoryHelp: {
    zh: '求助帮帮',
    ko: '도움/질문'
  },
  feedPublishTitle: {
    zh: '书写在清大的今日瞬间 📝',
    ko: '오늘 청주대에서 어떤 일이 있었나요? 📝'
  },
  feedPublishTextarea: {
    zh: '和两千多名清州大学在校及留学生学友分享新鲜事！可使用标签 #校园日常 #考试 增加曝光。',
    ko: '학우들과 소통할 이야기를 작성하세요! #청주대 #유학 생활 등 해시태그를 사용해보세요.'
  },
  feedPublishBtn: {
    zh: '发布图文动态',
    ko: '피드 게시하기'
  },
  feedPublishFormImage: {
    zh: '可选：插画插图 URL 地址 (Unsplash/Imgur...)',
    ko: '선택: 이미지 URL (Unsplash 등)'
  },
  feedPublishNoAuth: {
    zh: '⚠️ 访客模式仅限阅读，点击上方“开始实名认证”即可解锁发表功能！',
    ko: '⚠️ 현재 게스트 모드입니다. 실명 학적 인증을 하시면 게시글 작성 권한이 부여됩니다.'
  },
  feedLike: {
    zh: '赞',
    ko: '좋아요'
  },
  feedCommentTitle: {
    zh: '评论内容板块',
    ko: '댓글 작성 및 확인'
  },
  feedAddCommentPlaceholder: {
    zh: '撰写对学友的友好点评 (限300字)...',
    ko: '따뜻한 격려와 댓글 한마디를 나누세요...'
  },
  feedAddCommentBtn: {
    zh: '发送评论',
    ko: '등록'
  },

  // Canteen Menu
  canteenHeader: {
    zh: '✨ 清大校内食堂珍馐榜',
    ko: '✨ 청주대학교 맛집 가이드 - 학식 순위'
  },
  canteenDesc: {
    zh: '切换不同的校园食堂和生活便利餐点，阅览由中韩学子评选的今日佳肴！',
    ko: '캠퍼스 내 다양한 학생 식당의 일일 시그니처 메뉴와 실시간 리뷰를 확인하세요!'
  },
  canteenLabelChoose: {
    zh: '切换推荐食堂',
    ko: '식당 목록 선택'
  },
  canteenPosition: {
    zh: '位置：',
    ko: '위치: '
  },
  canteenHours: {
    zh: '营业：',
    ko: '운영시간: '
  },
  canteenTipTitle: {
    zh: '🥘 打分小贴士：',
    ko: '🥘 학식 평가 안내: '
  },
  canteenTipDesc: {
    zh: '为保证打分的公正真实，所有点赞、评分与评论均被系统打上“已实名”标签。非本校在校生的匿名账号无法作假评星，如有缺货、异物或其他饮食安全问题，请一键拨打下方生活热线！',
    ko: '신뢰성 있는 평점 관리를 위해 모든 평가는 실명 인증을 마친 학우들의 피드백으로만 기록됩니다. 위생 및 건의사항은 우암 맵의 핫라인으로 연락주세요.'
  },
  canteenFilterSearch: {
    zh: '搜索食堂好菜...',
    ko: '메뉴 이름 검색...'
  },
  canteenCategoryAll: {
    zh: '全部菜式',
    ko: '전체'
  },
  canteenCategoryMeat: {
    zh: '荤菜大餐',
    ko: '고기/메인'
  },
  canteenCategoryVeg: {
    zh: '小炒素菜',
    ko: '야채/반찬'
  },
  canteenCategorySoup: {
    zh: '滋补炖汤',
    ko: '국/탕류'
  },
  canteenCategoryStaple: {
    zh: '精美主食',
    ko: '면/밥/주식'
  },
  canteenNoDish: {
    zh: '该栏目暂无今日菜单录入',
    ko: '선택하신 카테고리에 오늘 등록된 메뉴가 없습니다.'
  },
  canteenReviewAction: {
    zh: '打分评价➔',
    ko: '상세 평가/리뷰➔'
  },
  canteenPriceLabel: {
    zh: '定价方案：',
    ko: '판매가: '
  },
  canteenRecPrice: {
    zh: '推荐价格：',
    ko: '추천 가격: '
  },
  canteenReviewSubtitle: {
    zh: '打分评菜（限实名师生）',
    ko: '메뉴 평가하기 (학우 전용)'
  },
  canteenReviewNoAuth: {
    zh: '实名身份核验后即可解锁对这道菜的星级评价！',
    ko: '실명 학적 인증 완료 시 맛집 별점 및 리뷰 작성이 가능합니다!'
  },
  canteenReviewGoAuth: {
    zh: '现在去实名认证➔',
    ko: '지금 바로 실명 인증하러 가기➔'
  },
  canteenReviewCommentLabel: {
    zh: '实感体验与评语',
    ko: '맛과 양, 위생 만족도 한마디'
  },
  canteenReviewTextarea: {
    zh: '如：鸡肉特别滑嫩滑口，排队一般但阿姨手太抖，建议大一避坑...',
    ko: '상세평을 작성해주세요 (예: 양도 많고 가성비 최고! 점심시간 웨이팅 있음...)'
  },
  canteenReviewSubmitBtn: {
    zh: '发表实名点评',
    ko: '실명 한마디 작성완료'
  },
  canteenReviewListHeader: {
    zh: '历史点评',
    ko: '학우들의 한마디 리뷰 역사'
  },
  canteenReviewEmpty: {
    zh: '暂无同学的历史点评，快写下对它的期待吧~',
    ko: '등록된 첫 평가가 없습니다. 첫 리뷰어가 되어보세요!'
  },
  canteenSelectPrompt: {
    zh: '选择左侧菜品',
    ko: '왼쪽 메뉴 클릭하기'
  },
  canteenSelectPromptDesc: {
    zh: '点击任意菜式，即可阅读往届学长和校内同学的评分、排队实感或避雷评论！',
    ko: '메뉴를 클릭하면 동문들과 학우들이 남긴 맛 보장 점수와 생생한 꿀팁을 확인할 수 있어요!'
  },

  // Flea Market
  fleaHeader: {
    zh: '🛒 乌岩山二手街 (清大闲置低价集市)',
    ko: '🛒 우암 중고장터 (청주대 소소한 나눔)'
  },
  fleaDesc: {
    zh: '留学生换届离校、学长学姐课本、宿舍冷冻冷藏小电器、单车滑板闲置，极速淘货免昂贵快递！',
    ko: '졸업생 전공 서적, 자취방 소형 가전, 생활용품, 자전거 드림까지! 청주대 캠퍼스 내 직거래 안전 장터입니다.'
  },
  fleaSearchPlaceholder: {
    zh: '搜索闲置物品、课本教材、电子产品...',
    ko: '전공 서적, 아이패드, 냉장고 등 물건 검색...'
  },
  fleaCategoryAll: {
    zh: '全部二手',
    ko: '전체 상품'
  },
  fleaCategoryBooks: {
    zh: '教材考试名著',
    ko: '전공/수험서'
  },
  fleaCategoryElectronics: {
    zh: '数码电子数码',
    ko: 'IT/가전제품'
  },
  fleaCategoryDaily: {
    zh: '寝室宿舍百货',
    ko: '원룸/생활잡화'
  },
  fleaCategorySports: {
    zh: '文体骑行运动',
    ko: '도서/스포츠'
  },
  fleaCategoryOthers: {
    zh: '其他物品类别',
    ko: '기타/무료나눔'
  },
  fleaNoItems: {
    zh: '暂无此分类的二手闲置',
    ko: '해당하는 카테고리의 매물이 없습니다.'
  },
  fleaPostTitle: {
    zh: '低价转让自己心爱的宝贝 📦',
    ko: '자원순환! 안쓰는 소중한 매물 등록하기 📦'
  },
  fleaPostLabelName: {
    zh: '宝贝名称',
    ko: '상품 제목'
  },
  fleaPostPlaceholderName: {
    zh: '如：九成新罗技鼠标 / 考研高数题级',
    ko: '예: 수강필수 전공책 팝니다 / 소형 에어프라이어'
  },
  fleaPostLabelPrice: {
    zh: '意向低价 (转让预算/韩元/人民币)',
    ko: '희망 판매가격 (원/KRW 또는 ￥)'
  },
  fleaPostLabelImage: {
    zh: '实拍美图 URL',
    ko: '실물 이미지 URL'
  },
  fleaPostLabelContact: {
    zh: '联系人备用微信 / Kakaotalk / 电话',
    ko: '구매용 연락처 (카카오톡 ID, 위챗 또는 폰번호)'
  },
  fleaPostLabelDesc: {
    zh: '宝贝细节及交易要求',
    ko: '상세 조건 및 설명 (거래 장소 등)'
  },
  fleaPostPlaceholderDesc: {
    zh: '新旧状况，配件是否齐备，可在哪个教学楼或宿舍面交。',
    ko: '사용상태, 하자여부, 직거래 선호위치를 포함해 꼼꼼히 적어주세요.'
  },
  fleaPostSubmitBtn: {
    zh: '确认送呈并上架二手街',
    ko: '장터에 매물 올리기'
  },
  fleaItemSeller: {
    zh: '发布学友：',
    ko: '판매 학우: '
  },
  fleaItemContact: {
    zh: '联系渠道：',
    ko: '연락망: '
  },
  fleaItemTime: {
    zh: '发布时间：',
    ko: '등록일자: '
  },

  // Lost & Found / Events (Compass)
  compassHeader: {
    zh: '🧳 清心互联：寻物启事 & 校园活动招募',
    ko: '🧳 우암 알림판: 분실물 센터 & 캠퍼스 소식'
  },
  compassDesc: {
    zh: '快速找回丢失在清大的耳机、一卡通、眼镜等；浏览即将举办的草坪社团派对和学术会议。',
    ko: '강의실에 두고 온 에어팟, 학생증, 우산 급구! 동아리 축제나 꿀특강 정보도 함께 공유해요.'
  },
  compassTabLf: {
    zh: '🔍 失物招领互济所',
    ko: '🔍 분失물 종합 센터'
  },
  compassTabEvents: {
    zh: '🎉 重磅校园活动公告',
    ko: '🎉 청주대 핫행사 소식'
  },
  compassSearchLfPlace: {
    zh: '搜索丢损物品、拾物地址...',
    ko: '물건 이름, 분실 장소로 검색...'
  },
  compassSearchEvPlace: {
    zh: '搜索校级活动及组委会...',
    ko: '교내 축제, 학회, 특강명 검색...'
  },
  compassLfLostBadge: {
    zh: '丢失寻主',
    ko: '찾아주세요(잃어버림)'
  },
  compassLfFoundBadge: {
    zh: '拾得招领',
    ko: '보관중(주웠어요)'
  },
  compassDate: {
    zh: '日期：',
    ko: '날짜: '
  },
  compassLocation: {
    zh: '地点：',
    ko: '장소: '
  },
  compassContact: {
    zh: '热线：',
    ko: '연락방법: '
  },
  compassStatusResolved: {
    zh: '🎉 已物归原主 / 已解决',
    ko: '🎉 주인 찾음 / 종결'
  },
  compassStatusPending: {
    zh: '🔍 寻找求助中...',
    ko: '🔍 주인을 애타게 찾는 중...'
  },
  compassResolveBtn: {
    zh: '切换解决状态',
    ko: '거래상태 변경'
  },
  compassNoLf: {
    zh: '暂时没有近期的寻物启事噢',
    ko: '현재 등록된 분실/습득 기록이 없습니다.'
  },
  compassPostLfTitle: {
    zh: '发起紧急寻物 / 归还招领 📢',
    ko: '분실물 / 습득물 빠른 게시 📢'
  },
  compassPostLfType: {
    zh: '启事类型',
    ko: '게시 유형'
  },
  compassPostLfLabelName: {
    zh: '物品描述',
    ko: '물품명'
  },
  compassPostLfPlaceholderName: {
    zh: '如：黑色小卡包（附粉色挂饰）',
    ko: '예: 흰색 다이노탱 에어팟 케이스'
  },
  compassPostLfLabelLoc: {
    zh: '遗失或拾得地点',
    ko: '분실/습득 위치'
  },
  compassPostLfPlaceholderLoc: {
    zh: '如：青石馆202教室前排',
    ko: '예: 중앙도서관 3층 세미나룸'
  },
  compassPostLfSubmitBtn: {
    zh: '确认提交全校广播',
    ko: '분실센터에 등재'
  },
  compassEvOrganizer: {
    zh: '发起组织：',
    ko: '주최: '
  },
  compassEvDate: {
    zh: '活动日期：',
    ko: '진행일시: '
  },
  compassEvJoinBtnTrue: {
    zh: '已预约活动席位 ✓',
    ko: '참가 신청 완료 ✓'
  },
  compassEvJoinBtnFalse: {
    zh: '立刻预约活动现场座位 ⚡',
    ko: '원터치 참가 신청하기 ⚡'
  },
  compassEvLikes: {
    zh: '赞同行星',
    ko: '응원해요'
  },
  compassEvParticipants: {
    zh: '预约：',
    ko: '신청자: '
  },
  compassNoEvents: {
    zh: '最近这一周还没有排期中的校园大派对哦',
    ko: '최근 예정된 교내 행사나 축제가 없습니다.'
  },
  compassPostEvTitle: {
    zh: '以社团/机构名义发表全校活动 🎪',
    ko: '동아리/학생단체 행사 제안 소집 🎪'
  },
  compassPostEvTextarea: {
    zh: '详情描述：包含社团提供的福利、门票、综合素质考评分，让内容具有吸引力！',
    ko: '상세 소개: 제공되는 혜택, 에코백/음료 증정 여부, 학점 연계 등을 홍보하세요!'
  },
  compassPostEvSubmitBtn: {
    zh: '公开发布招募召集群',
    ko: '행사 기획 게시하기'
  },

  // Map Component
  mapTitle: {
    zh: '🗺️ 清州大学智慧校园地图 & 新生生活指南',
    ko: '🗺️ 청주대학교 스마트 캠퍼스 맵'
  },
  mapDesc: {
    zh: '交互式点击建筑蓝图节点，快速定位教室、院委机关、宿舍楼和夜市食堂。配有班车时刻表、急救热线和自习室实时余座，新生极简生存手册！',
    ko: '교내 대학본부, 중앙도서관, 각 단과대 및 학생식당, 기숙사 위치를 인터랙티브하게 확인하세요. 스쿨버스 배차표 및 긴급 연락망 탑재!'
  },
  mapCategoryAll: {
    zh: '全部楼宇',
    ko: '전체 건물'
  },
  mapCategoryLearning: {
    zh: '教学科研楼',
    ko: '대학관/강의동'
  },
  mapCategoryDormitory: {
    zh: '在校学生公寓',
    ko: '우암/학생기숙사'
  },
  mapCategoryCanteen: {
    zh: '校内食堂/生活中心',
    ko: '학생식당/매점'
  },
  mapCategoryFacility: {
    zh: '公共服务建筑',
    ko: '행정/도서관/체육시설'
  },
  mapSearchPlaceholder: {
    zh: '轻点搜索教学楼、宿舍、医护点...',
    ko: '학생회관, 청석관, 도서관 등 검색...'
  },
  mapLegendTitle: {
    zh: '🧭 校园坐标系',
    ko: '🧭 우암산 이정표'
  },
  mapLegendNorth: {
    zh: '上：北区 (艺术学院/体育馆)',
    ko: '상: 북측 (예술대학/체육관 분야)'
  },
  mapLegendSouth: {
    zh: '下：南区 (行政大楼/正门区域)',
    ko: '하: 남측 (청석관/먹자골목 영역)'
  },
  mapLocateBtn: {
    zh: '一键定位地标建筑：',
    ko: '빠른 탐색 원터치 포지셔닝:'
  },
  mapCardHeader: {
    zh: '地标详细档案',
    ko: '캠퍼스 건물 상세 스펙'
  },
  mapCardSub: {
    zh: '核对地标院系分部与开放情况',
    ko: '오픈 시간 및 입주 행정학과 단과대 정보'
  },
  mapCardOpen: {
    zh: '开放：',
    ko: '오픈시간: '
  },
  mapCardEnter: {
    zh: '🏢 进驻学院与办事机构：',
    ko: '🏢 상주 학과 및 행정 기구 목록: '
  },
  mapCardTips: {
    zh: '避坑加分小知识：',
    ko: '⭐ 새내기를 위한 리얼 알짜 꿀팁: '
  },
  mapCardSelectPrompt: {
    zh: '轻戳地图图钉/按钮开始查档...',
    ko: '지도의 건물 핀이나 빠른 탐색 버튼을 클릭하세요...'
  },
  mapBusTitle: {
    zh: '🚌 校园电瓶班车时刻',
    ko: '🚌 교내 셔틀 스쿨버스 타임테이블'
  },
  mapBusRoute: {
    zh: '发车：',
    ko: '출발: '
  },
  mapLibrarySeatTitle: {
    zh: '📊 图书馆自习室饱和度',
    ko: '📊 우암도서관 열람실 실시간 열기'
  },
  mapLibrarySeatOcc: {
    zh: '座',
    ko: '석'
  },
  mapLibrarySeatUsage: {
    zh: '上座率 ',
    ko: '혼잡도 '
  },
  mapLibraryFullTrue: {
    zh: '十分紧缺',
    ko: '만석 임박'
  },
  mapLibraryFullFalse: {
    zh: '欢迎抢座',
    ko: '여유있음'
  },
  mapHotlineTitle: {
    zh: '📞 校内急救处与报修热线',
    ko: '📞 교내 원스톱 긴급 헬프 라인'
  },
  mapHotlineCallBtn: {
    zh: '模拟拨号',
    ko: '전화연결'
  },
  mapHotlineCallAlert: {
    zh: '正在拨号模拟系统呼叫: ',
    ko: '모바일 다이얼러 전송 시뮬레이션: '
  },

  // Course Review
  courseHeader: {
    zh: '📝 选修课程红黑榜分级查询',
    ko: '📝 인기 교양강의 평가 & 실시간 소식통'
  },
  courseDesc: {
    zh: '综合历届中国留学生和韩国本土学子评分，支持“趣味程度、给分轻松度、期末任务量”三维极简避坑指南。',
    ko: '교수님 성향, 과제 폭탄 여부, 꿀강부터 킬러강의까지 완벽 정밀 분석! 학점 수호자를 위한 지침서.'
  },
  courseSearchPlaceholder: {
    zh: '搜索选修课程名字、选课代码、授课授业名师...',
    ko: '과목명, 코드, 교수님 성함으로 강의 검색...'
  },
  courseCollegeAll: {
    zh: '所有选修院系',
    ko: '전체 단과대'
  },
  courseScoreRecommend: {
    zh: '推荐级',
    ko: '추천도'
  },
  courseScoreInterest: {
    zh: '趣味底色评分：',
    ko: '흥미도 평가: '
  },
  courseScoreInterestDetail: {
    zh: '趣味性：',
    ko: '흥미성: '
  },
  courseScoreGrading: {
    zh: '给分宽松评分：',
    ko: '학점 후함 평가: '
  },
  courseScoreGradingDetail: {
    zh: '温和度：',
    ko: '취득난이도: '
  },
  courseCountComments: {
    zh: '条反馈',
    ko: '개 피드백'
  },
  courseDetailTitle: {
    zh: '大学公共选修精品库 · 代号 ',
    ko: '교양/전공 필수 학수 카달로그 · 코드 '
  },
  courseDetailTeacher: {
    zh: '主讲讲授：',
    ko: '담당강사: '
  },
  courseDetailCollege: {
    zh: ' | 授业学科：',
    ko: ' | 개설 단과대: '
  },
  courseDetailSummaryInterest: {
    zh: '趣味极高',
    ko: '완전 흥미'
  },
  courseDetailSummaryGrading: {
    zh: '给分宽松',
    ko: '학점 수혜'
  },
  courseFormOpenTitle: {
    zh: '发表我的历史心得课评（实名关联）',
    ko: '솔직 수강평 작성 (학적 실명인증)'
  },
  courseFormCloseTxt: {
    zh: '对本课感悟极深？点亮实名徽章，为学弟学妹们指破选课迷障！',
    ko: '이번에 수강한 과목의 등대 역할을 해주세요! 학우 실명 토대로 보증되는 정보'
  },
  courseFormCloseBtn: {
    zh: '写心得体会',
    ko: '수강평 작성'
  },
  courseFormLabelInterest: {
    zh: '趣味性打分 (1-5☆)',
    ko: '꿀잼도 점수 (1-5☆)'
  },
  courseFormLabelGrading: {
    zh: '给分慷慨度 (1-5☆)',
    ko: '학점 후함 점수 (1-5☆)'
  },
  courseFormLabelWorkload: {
    zh: '课业任务硬度',
    ko: '실제 과제 난이도 / 로드량'
  },
  courseFormOptWorklight: {
    zh: '🍀 课业极轻 (不考、无作业)',
    ko: '🍀 아주 가벼움 (노시험, 일회성 퀴즈)'
  },
  courseFormOptWorkmed: {
    zh: '🍂 课业适中 (需签到、小论文)',
    ko: '🍂 보통 (에세이형 소과제, 출석체크)'
  },
  courseFormOptWorkheavy: {
    zh: '🌋 课业沉重 (开卷考、大团队)',
    ko: '🌋 매우 빡셈 (중간기말 장난아님, 팀플)'
  },
  courseFormLabelAuthorYear: {
    zh: '您的学届级别',
    ko: '수강 당시 내 학년'
  },
  courseFormTextareaPlaceholder: {
    zh: '如：董教授更注重讨论发言，期末提交一篇读书笔记就好了！建议想水学分的人避坑或冲一波！...',
    ko: '예: 교수님이 출석에 엄청 관대하세요. 대신 기말 시험 난이도가 높으니 수업 잘 들으세요...'
  },
  courseFormSubmit: {
    zh: '提交我对这门课的心得',
    ko: '수강평가 연동 게시'
  },
  courseReviewsListTitle: {
    zh: '学友体验评语 (教务比对已通过)',
    ko: '수강한 학우들의 리얼 후기 (학적 확인 인증됨)'
  },
  courseReviewsListEmpty: {
    zh: '暂无直系学长对于这门课的吐槽或高分推荐点评',
    ko: '아직 등재된 선배들의 후기가 없습니다.'
  },
  courseWorklight: {
    zh: '日常轻盈',
    ko: '과제적음'
  },
  courseWorkmed: {
    zh: '任务适中',
    ko: '보통'
  },
  courseWorkheavy: {
    zh: '学海无涯',
    ko: '과제폭탄'
  },
  courseLikesBtn: {
    zh: '对我有用',
    ko: '도움이 되었어요'
  },
  courseLikesAlert: {
    zh: '已收到您对当前点评的真实顶踩反馈！',
    ko: '해당 평가에 공감 피드백이 정상 반영되었습니다!'
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('cju_campus_lang');
    return (saved as Language) || 'zh';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('cju_campus_lang', lang);
  };

  const t = (key: string): string => {
    if (!translations[key]) {
      return key;
    }
    return translations[key][language];
  };

  return React.createElement(LanguageContext.Provider, { value: { language, setLanguage, t } }, children);
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
