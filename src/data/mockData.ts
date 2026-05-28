import { WeiboPost, Canteen, MarketItem, LostFoundItem, CampusEvent, MapPlace, Course, CampusLifeInfo } from '../types';

export const INITIAL_WEIBO_POSTS: WeiboPost[] = [
  {
    id: 'post-1',
    authorName: '张明哲 / 장민철',
    authorNameKo: '장민철 (Zhang Mingzhe)',
    authorType: 'student',
    authorDetails: '2023级 计算机工学(留学生)',
    authorDetailsKo: '2023학번 컴퓨터공학과 (외국인 유학생)',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    isVerified: true,
    content: '今天在清大中央图书馆五楼发现一个超级治愈的自习位！靠窗的位置不仅可以看到漫山遍野的牛岩山（우암산）绿竹，而且充电插头特别多。顺便提一嘴，今天学校的CJUPort校园网似乎有点卡，不知道韩国和中国的小伙伴们有没有同感？🤔 #清州大学 #图书馆 #自习期末周',
    contentKo: '오늘 청주대 중앙도서관 5층에서 대박 힐링 자습 스팟을 발견했어요! 창가 자리라 푸릇푸릇한 우암산 전경이 한눈에 보이고 충전 콘센트가 정말 많아요. 그나저나 오늘 CJUPort 와이파이가 엄청 버벅이는데 다른 한국인, 중국인 학우분들도 그런가요? 🤔 #청주대학교 #중앙도서관 #기말고사',
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800',
    likes: 42,
    time: '2026-05-28 09:30',
    category: 'learning',
    comments: [
      {
        id: 'c-1',
        author: '김민주 / 金敏昭',
        authorKo: '김민주',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        content: '确实，五楼南侧靠窗视野真的绝了！今天网络确实不行，刚才看的韩语语法慕课一直在转圈。',
        contentKo: '맞아요, 5층 남쪽 창가 뷰 대박이죠! 오늘 인터넷 맛 간 거 맞음.. 방금 과제 동영상 보는데 계속 버퍼링 걸렸어요.',
        time: '5分钟前',
        timeKo: '5분 전',
        userType: '在校学生 (2022级)',
        userTypeKo: '재학생 (22학번)'
      },
      {
        id: 'c-2',
        author: '崔学长 / 최선배',
        authorKo: '최정우',
        avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150',
        content: '学弟学妹们，建议早点去，10点以后基本上就没座位了。',
        contentKo: '후배님들, 남관 열람실은 아침 10시 지나면 금방 꽉 차니까 조금 일찍 서두르는 걸 추천해요!',
        time: '2分钟前',
        timeKo: '2분 전',
        userType: '优秀校友 (2025届)',
        userTypeKo: '졸업동문 (25졸업)'
      }
    ]
  },
  {
    id: 'post-2',
    authorName: '박지현 / 朴智贤',
    authorNameKo: '박지현',
    authorType: 'alumni',
    authorDetails: '2024届 国际贸易学科 毕业生',
    authorDetailsKo: '2024년 졸업 일어일문/국제통상전공',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    isVerified: true,
    content: '时隔一年回母校探望恩师，顺便买了一杯正门手摇奶茶，老地方的味道依旧不变。看到刚入学的大一、留学生新生们朝气蓬勃在国际交流馆（국제교류관）办理签证的样子，真是感慨万千。大家都找到心仪的暑期实习了吗？国贸/物流方向有需要韩国和中国外企内推机会的可以后台给我发私信哦！💼 #清大内推 #温暖传递',
    contentKo: '졸업하고 거의 1년 만에 모교 와서 교수님 뵙고 정문 단골 커피 샀는데 역시 그대로네요. 국제교류관에서 하하호호 웃으며 비자 업무 보는 파릇파릇한 글로벌 신입생들 보니까 대학 시절 생각나서 마음이 찡해요. 다들 방학 인턴 구하셨나요? 무역/유통 분야 한중 기업 상시 추천 구인 있으니 필요하신 분들은 편하게 디엠(DM) 주세요! 💼 #청주대동문 #취업추천 #화이팅',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800',
    likes: 89,
    time: '2026-05-27 16:45',
    category: 'help',
    comments: [
      {
        id: 'c-3',
        author: '王晓彤 / 왕효동',
        authorKo: '왕소동 (유학생)',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
        content: '学姐！太需要内推了，刚来韩国两年在读大三，想求国贸或跨境供应链方向的实习机会，已经发私信啦，超级感谢恩德！',
        contentKo: '선배님! 안 그래도 무역이랑 한중 유통 쪽에 인턴 알아보고 있던 대3 유학생인데 다이렉트 메시지 드렸습니다! 정말 감사합니다!!',
        time: '15分钟前',
        timeKo: '15분 전',
        userType: '在校学生 (2023级)',
        userTypeKo: '재학생 (23학번)'
      }
    ]
  },
  {
    id: 'post-3',
    authorName: '韩宇镇 / 한우진',
    authorNameKo: '한우진',
    authorType: 'student',
    authorDetails: '2024级 演剧电影学科 (Arts)',
    authorDetailsKo: '2024학번 연극영화학부 연출전공',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
    isVerified: true,
    content: '夏夜晚风下的艺术大楼前草坪，乐团吉他社的小伙伴们正在即兴合唱，韩语歌中文歌混搭，氛围实在太治愈了。这就是我理想中的清州双语大学生活吧！✨ 摄影课拍照作业也有素材了，话说现场有人录了现场超清视频吗？求一份拿来修图！',
    contentKo: '선선한 여름 밤바람이 부는 예술대학 앞 둥근 잔디밭에서 통기타 동아리 친구들이 버스킹을 정기 하네요. 한중 발라드 메들리 낭만 가득합니다.. 이게 내가 꿈꾸던 낭만 가득 대학 생활이지! ✨ 영상 찍으신 학우분 혹시 고화질로 공유 부탁드립니다!',
    likes: 56,
    time: '2026-05-27 21:10',
    category: 'life',
    comments: []
  }
];

export const INITIAL_CANTEENS: Canteen[] = [
  {
    id: 'canteen-1',
    name: '学生会馆主餐厅 (교내 학식당)',
    nameKo: '학생회관 1층 메인 학식당',
    location: '清州大学 正门北侧学生会馆一楼',
    locationKo: '청주대학교 학생회관동 1층 중앙',
    openHours: '08:00 - 19:30 (打光时间为14:00-16:30)',
    openHoursKo: '08:00 - 19:30 (브레이크 14:00-16:30)',
    dishes: [
      {
        id: 'dish-1-1',
        name: '招牌猪肉泡菜瓦罐汤',
        nameKo: '시그니처 삼겹 김치찌개 완뚝',
        price: 7500,
        image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=400',
        rating: 4.8,
        category: 'soup',
        reviews: [
          { id: 'rev-1-1-1', author: '张同学 / 장학우', authorKo: '장위안', rating: 5, comment: '猪肉分量很给力，汤底偏辣非常开胃，配上韩国大白米饭一绝，7500韩元性价比无毒！', commentKo: '돼지고기가 엄청 부드럽고 국물 칼칼해서 진짜 해장에 끝내줘요! 7500원이면 가성비 최강 수준입니다.', time: '2026-05-28 12:10', isVerified: true },
          { id: 'rev-1-1-2', author: '李学长 / 이선배', authorKo: '이현우', rating: 4, comment: '味道极其正宗，缺点是中午大批课间留学生和韩语语言生排队太可怕了，建议提前10分钟去。', commentKo: '맛은 보장하는데 12시 정각에 가면 교환학생들이랑 언어연구생들 줄이 너무 기니까 아싸리 일찍 가세요!', time: '2026-05-27 11:55', isVerified: true }
        ]
      },
      {
        id: 'dish-1-2',
        name: '石锅火山芝士拌饭',
        nameKo: '치즈 화산 돌솥비빔밥',
        price: 8000,
        image: 'https://images.unsplash.com/photo-1524312896821-3964955bca98?w=400',
        rating: 4.5,
        category: 'staple',
        reviews: [
          { id: 'rev-1-2-1', author: '刘同学 / 유학우', authorKo: '유리코', rating: 4.5, comment: '趁着石锅极烫的时候疯狂搅拌，芝士拉丝能拉一米高！里面的煎蛋也是金黄酥嫩。', commentKo: '돌솥 뜨거울 때 치즈랑 고추장 비벼 먹으면 극락.. 숟가락으로 박박 긁은 누룽지가 최고예요.', time: '2026-05-26 18:20', isVerified: true }
        ]
      },
      {
        id: 'dish-1-3',
        name: '韩式多汁黄金王猪排',
        nameKo: '경양식 왕돈까스 세트',
        price: 8500,
        image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400',
        rating: 4.2,
        category: 'meat',
        reviews: [
          { id: 'rev-1-3-1', author: '陈同学 / 진학우', authorKo: '진소윤', rating: 4, comment: '超级大！面积甚至比我脸还要大，酱汁微甜。送浓汤和爽口腌萝卜，稍微有点排队。', commentKo: '바삭바삭하고 한입 먹는 순간 추억 돋아요. 엄청 크고 수프까지 나와서 올 때마다 먹습니다.', time: '2026-05-25 12:40', isVerified: true }
        ]
      }
    ]
  },
  {
    id: 'canteen-2',
    name: '牛岩山宿城美食街 (우암골식당)',
    nameKo: '우암마을 기숙사 푸드코트',
    location: '清州大学 牛岩山宿舍区行政处负一层',
    locationKo: '청주대 우암마을 기숙사 관리동 B1층',
    openHours: '07:30 - 22:30 (配有深夜韩式炸鸡啤酒特区)',
    openHoursKo: '07:30 - 22:30 (야간 닭강정/피자 푸드세션 운영)',
    dishes: [
      {
        id: 'dish-2-1',
        name: '宿管阿姨家招牌拉面+紫菜包饭',
        nameKo: '이모네 라면 + 김밥 세트',
        price: 5500,
        image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400',
        rating: 4.6,
        category: 'staple',
        reviews: [
          { id: 'rev-2-1-1', author: '王同学 / 왕학우', authorKo: '왕준호', rating: 5, comment: '大深夜写完报告在宿舍楼下点一碗！辛拉面里加了打鸡蛋和大把豆芽，简直完美救命。', commentKo: '새벽에 시험 공부하다가 이모표 라면에 김밥 한 줄 먹으면 밤샘 가능.. 떡라면 강추합니다.', time: '2026-05-28 12:15', isVerified: true }
        ]
      },
      {
        id: 'dish-2-2',
        name: '韩式甜辣无骨大炸鸡杯',
        nameKo: '순살 닭강정 컵 대용량',
        price: 6500,
        image: 'https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=400',
        rating: 4.4,
        category: 'meat',
        reviews: [
          { id: 'rev-2-2-1', author: '徐学姐 / 서선배', authorKo: '서수민', rating: 4, comment: '甜甜辣辣的脆皮鸡块下面还铺满了油炸的拔丝年糕。两个人当零嘴极好！', commentKo: '치킨이 무마되고 양념이 찰싹 붙어있는데 떡튀김까지 존맛탱! 기숙사에서 영화 보면서 야식으로 추천.', time: '2026-05-27 08:10', isVerified: true }
        ]
      },
      {
        id: 'dish-2-3',
        name: '韩式传统暖心年糕饺子汤',
        nameKo: '따뜻한 떡만두국 명장포장',
        price: 7000,
        image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400',
        rating: 4.7,
        category: 'soup',
        reviews: [
          { id: 'rev-2-3-1', author: '李教授 / 이교수', authorKo: '이현우교수', rating: 5, comment: '饺子个头非常圆润，紫菜蛋花汤头很甘甜，极力推荐留学生初冬喝一碗，极有韩国地方年味。', commentKo: '만두 소가 아주 알차고 국물도 깔끔하고 자극적이지 않아서 외국 유학생들도 부담없이 아침으로 먹기 최적입니다.', time: '2026-05-28 13:02', isVerified: true }
        ]
      }
    ]
  }
];

export const INITIAL_MARKET_ITEMS: MarketItem[] = [
  {
    id: 'market-1',
    title: '【中韩双语对照】《TOPIK II 韩语能力考真题解析+核心词汇》',
    titleKo: '【토픽 완벽대비】TOPIK II 역대 핵심 기출 및 단어장 세트',
    price: 15000,
    description: '基本全新，几乎没有任何涂鸦油笔划痕，里面附送我自己中韩双语手写的2026最新高频写作模板、句型折叠纸。清大外国人考级必备神器。可以约在国际交流馆或者中央图书馆自习室进行面交。',
    descriptionKo: '거의 새 책입니다. 볼펜 낙서나 흔적 전혀 없고, 제 성적이 고득점이어서 보증된 TOPIK 6급 작문 탬플릿 필기 유인물이 고스란히 동봉됩니다. 국제교류관 앞이나 중앙도서관 입구 거래 선호합니다.',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600',
    sellerName: '赵睿成 / 조예성',
    sellerNameKo: '조예성',
    sellerContact: 'kakao: topik_cju_boss (微信号同)',
    sellerType: 'student',
    time: '2026-05-28 10:15',
    category: 'books'
  },
  {
    id: 'market-2',
    title: '【宿舍好物】九成新静音冷热双门迷你小冰箱',
    titleKo: '【자취생 필수】소형 무소음 미니 냉장고 급처분 (성능 보장)',
    price: 45000,
    description: '因为马上大四本科毕业即将回国发展，低价转让这款陪伴过我一年多的静音保鲜小助手。放在牛岩宿舍里完全听不到压缩机噪音，冰箱保温保冷一绝，冰饮料、放面膜、蔬菜极度推荐。只能在牛岩山3舍寝室楼自提，带电梯方便推搬。',
    descriptionKo: '이번 학기에 졸업하고 본가 복귀 준비 중이라서 자취방 영혼의 짝꿍이었던 무소음 미니 냉장고 저렴하게 내놓습니다. 기숙사나 근처 원룸에서 쓰기 딱 좋고 얼음 잘 얼고 엄청 조용해요. 우암마을 기숙사 엘리베이터 있는 동으로 가지러 오셔야 합니다.',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600',
    sellerName: '温晓丽 / 온효려',
    sellerNameKo: '온효려',
    sellerContact: 'Tel / Kakaotalk: 010-4321-9876',
    sellerType: 'student',
    time: '2026-05-27 15:30',
    category: 'daily'
  },
  {
    id: 'market-3',
    title: '【办公利器】罗技 M720 Multi-Device 多模鼠标',
    titleKo: '로지텍 M720 무선 멀티 마우스 (기기 3대 동시 페어링)',
    price: 25000,
    description: '可同时配对3台笔记本/iPad/手机，按键极富弹性，反应顺滑几乎零延迟。因为买了MX Master 3S故将此平替神器转售，附赠全新全新南孚电池。在校内各教学楼直接面交。',
    descriptionKo: '아이패드, 맥북, 맥북프로 동시에 3개 연결해서 토글 사용하기 엄청 편합니다. 이번에 무소음 마우스 선물받아서 저렴하게 기부형식으로 방출합니다. 새 배터리 끼워 드려요.',
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600',
    sellerName: '崔教授 / 최교수',
    sellerNameKo: '최종인 교수',
    sellerContact: 'office: 청석관 203호',
    sellerType: 'teacher',
    time: '2026-05-26 19:10',
    category: 'electronics'
  }
];

export const INITIAL_LOST_FOUND_ITEMS: LostFoundItem[] = [
  {
    id: 'lf-1',
    type: 'lost',
    itemName: '中韩双语棕色小牛皮钱包 / 학생지갑',
    itemNameKo: '브라운 천연소가죽 카드 지갑 급히 찾아요',
    date: '2026-05-28 上午',
    dateKo: '2026.05.28 오전 시간대',
    location: '清州大学 新林综合教学楼（새빛관）201大教室 靠窗第一排',
    locationKo: '새빛관 (보건의료대 강의동) 201호 창가 앞줄 구석',
    contact: '010-8765-4321 (张同学 / 장호엽)',
    contactKo: '카카오톡: chang_cju (장호엽)',
    description: '钱包内塞了我自己的清大实体学生卡（名字：张浩叶）、一张国民银行Check卡、以及少量韩币现金。钱包正面有一个可爱的蓝色太空狗刺绣，这是我来韩国留学妈妈送我的生日礼物，丢了真的要心疼难受死！拾到的大神请一定一定联系我，必重金酬谢并请喝大杯冰美式！☕',
    descriptionKo: '지갑 내부에는 제 청주대학교 모바일 학생증 임시 사본 카드(성명: 장호엽), KB국민 체크카드, 한국 소액 지폐들이 들어있습니다. 파란색 강아지 캐릭터 브로치가 달린 브라운 지갑이에요. 엄마가 유학 첫날 선물해주신 소중한 보물입니다. 주우신 분 제발 카톡이나 전화 부탁드려요! 기프티콘이나 사례 두둑히 하겠습니다 ㅠㅠ',
    publisher: '张浩叶 / 장호엽',
    publisherKo: '장호엽',
    time: '2026-05-28 11:22',
    isResolved: false
  },
  {
    id: 'lf-2',
    type: 'found',
    itemName: 'iPad 哑光高级触控电容笔 (白)',
    itemNameKo: '아이패드 전용 무선 화이트 펜슬 습득',
    date: '2026-05-27 傍晚',
    dateKo: '2026.05.27 저녁 18:00경',
    location: '学生会馆1层 主食堂餐盒回收器台面',
    locationKo: '학생회관 1층 메인 학식 퇴식구 잔반 선반 옆',
    contact: 'Wechat: flower_cjulove (沈悠悠 / 심유유)',
    contactKo: 'kakao id: flower_cju_love',
    description: '下课去食堂大口刨大腕面的时候在退餐盘区域捡到的。上面戴了一个蓝色小兔子笔帽防护套。因为等了一会儿没有人来找，我又赶电车回寝室了就先带了回来。失主请加我微信或考高，并把你的iPad套和屏幕保护膜样式对一下就归还你！',
    descriptionKo: '학생회관에서 저녁 먹고 식반 반납하려는데 선반 위에 굴러다니길래 임시로 수거 보관 중입니다. 토끼 모양 하늘색 펜촉 캡이 씌워져 있습니다. 잃어버리신 분 본인 인증용으로 아이패드 기종 알려주시면 바로 챙겨다 드릴게요.',
    publisher: '沈悠悠 / 심유유',
    publisherKo: '심유유',
    time: '2026-05-27 18:30',
    isResolved: false
  }
];

export const INITIAL_CAMPUS_EVENTS: CampusEvent[] = [
  {
    id: 'ev-1',
    title: '【中韩传统重逢】第十六届“우암”星月草坪民谣即兴音乐节',
    titleKo: '제16회 "우암의 봄" 한중 합동 캠퍼스 잔디밭 통기타 음악제',
    organizer: '清州大学 吉他吟唱社 & 国际中韩学生会文艺部联会',
    organizerKo: '청주대 중앙 통기타 동아리 & 한중 유학생 자치회',
    date: '2026-05-30',
    time: '19:00 - 21:30',
    location: '艺术馆(예술관)前阶梯圆形露天大草坪',
    locationKo: '예술대학 야외 원형 잔디극장 스테이지',
    description: '一年一度的星空草坪音乐会如约而至！今年我们将以“民谣与远方”为题，邀请8支校园原创乐队民谣歌手登台演出。现场提供免费的星光手持荧光棒及夏日特调无酒精气泡水，大家可以带上野餐垫与朋友们一起躺着仰望星空，倾听熟悉的旋律！',
    descriptionKo: '우암산의 시원한 밤하늘과 별빛을 가르는 정통 버스킹 축제! 한중 양국 학우들의 언어를 멜로디에 실어 낭만의 밤을 전합니다. 참가 시원한 슬러시, 야광 팔찌 및 팝콘이 선착순으로 무료 증정되며 피크닉 매트를 챙겨오시면 훨씬 야영처럼 즐길 수 있습니다!',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800',
    likes: 124,
    participants: 450,
    isJoined: false
  },
  {
    id: 'ev-2',
    title: '【学业进阶】AI大模型前沿：GPT与多模态在韩汉互译与软件中的实战学术研讨',
    titleKo: '【AI 인재특강】거대언어모델(LLM)과 생성형 AI의 비즈니스 혁신 기술 포럼',
    organizer: '清州大学 工科学院计算机软件系 & 创新创业孵化研究基地',
    organizerKo: '청주대학교 공과대학 컴퓨터공학과 & 산학협력단',
    date: '2026-06-03',
    time: '14:30 - 17:00',
    location: '青石学术报告厅 (청석학술기념관 301)',
    locationKo: '대표 본부동 청석기념관 301호 하이테크 대회의실',
    description: '本次研讨会将深入浅出地拆解最新生成式人工智能架构。针对中韩双语大跨度留学生环境，传授如何将AI融入科研论文撰写、代码重构、跨国出海项目。本次讲座计入全校学生综合素质研修学分，入场刷学生码即可，欢迎大家携带笔记本电脑。',
    descriptionKo: 'Chat GPT4 및 클라우드 생성형 AI가 이끄는 현재 IT 트렌드 지식을 속속들이 해부합니다. 한중 대학생들 실무 기사 작성, 졸업 논문 작성 효율성 및 코딩 혁신에 초점을 맞춥니다. 본 특강은 전공 마일리지 및 핵심 이수 학점 보조 점수가 반영되는 공식 인증 강좌입니다 (CJUPort 자동 태깅).',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
    likes: 64,
    participants: 180,
    isJoined: false
  }
];

export const CAMPUS_MAP_PLACES: MapPlace[] = [
  {
    id: 'p-1',
    name: '青石馆 (清大行政总部)',
    nameKo: '청석관 (본관 - 대학본부)',
    type: 'facility',
    coordinates: { x: 50, y: 35 },
    description: '清州大学的历史行政主楼与心脏，采用经典青石雕砌，是清州著名的近代建筑遗产。校长室、教务处及核心管理部门均在此办公。',
    descriptionKo: '청주대학교의 상징적 대표 석조 랜드마크! 정문을 드러서자마자 산자락을 배경으로 웅장하게 서 있는 행정 본관입니다.',
    departments: ['校长办公室', '教务处行政办', '学生支援福利窗口'],
    departmentsKo: ['총장 비서실', '교무처 학적과', '학생 종합 민원실'],
    openHours: '09:00 - 18:00',
    openHoursKo: '09:00 - 18:00 (월-금)',
    tips: '大门楼梯前是全校新生拍摄合影留念的御用第一热区！大厅配有自动考语/在学证明等全自动打印终端，支持外币卡扫码。',
    tipsKo: '본관 계단 앞은 전교생 공식 인증샷 단골 야경 촬영 터입니다. 1층 안내소 좌측 무인 서류 기계에서 중영한 자격증명 수수료 출력이 빨라요.'
  },
  {
    id: 'p-2',
    name: '新林综合教学楼 (새빛관)',
    nameKo: '새빛관 (보건의료과학대학 / 종합교양강의동)',
    type: 'learning',
    coordinates: { x: 35, y: 25 },
    description: '一栋现代化的大型综合教学科研大楼，配有最先进的阶梯教室、医学模拟病房以及多媒体语言中心。核心基础课程多在此进行。',
    descriptionKo: '보건의료 전공학과 및 인문사회 다수 학과가 사용하는 대규모 현대식 종합식 강의동입니다. 초현대식 시청각 자습 시설 완비.',
    departments: ['外国语学部', '保健医疗科学系', '教养教育本部课管理处'],
    departmentsKo: ['교양학부 교육연구동', '보건의료과학 대학 행정실', '인재개발센터'],
    openHours: '08:00 - 22:30',
    openHoursKo: '08:00 - 22:30',
    tips: '本楼每层配有带过滤纯净温水的直饮水器。一楼西侧有极大的多媒体机房。由于有电梯群，上早八大课时建议提早5分钟防止电梯拥堵。',
    tipsKo: '강의실 사방이 탁 트여 있어 통풍이 잘 되고 온수 음용수가 층별로 있습니다. 엘리베이터 승마 정체구간으로 9시 정각 전에는 무조건 서둘러 이동을 권유.'
  },
  {
    id: 'p-3',
    name: '牛岩村留学生公寓 (우암마을 3舍)',
    nameKo: '우암마을 학생 기숙사 (우암3동)',
    type: 'dormitory',
    coordinates: { x: 20, y: 65 },
    description: '坐落在牛岩山脚下、空气清新风景绝美的在校生宿城，配备高品质2人间和4人间，地暖和独立卫浴设施齐全，给海外留学生家一般的温馨体验。',
    descriptionKo: '우암산 맑은 산림욕을 누릴 수 있는 본교 핵심 도미토리 랜드마크! 온돌 시스템과 독립 위생실이 아주 깔끔하게 구획되어 있습니다.',
    openHours: '24小时 (23:30 以后实施自动夜防门禁)',
    openHoursKo: '24시간 (23:30 이후 카드키 태그 보안 작동 통금운영)',
    tips: '3号楼地下一层配有全自动共享冷烘洗衣机、便利店和包裹代收柜，非常适合懒人同学生活！',
    tipsKo: '지하 무인 기숙사 전용 빨래방(코인워시&건조기 완비)이 매우 훌륭합니다. 이마트24 시그니처 픽업 락커도 있습니다.'
  },
  {
    id: 'p-4',
    name: '国际交流馆 (세종학당)',
    nameKo: '국제교류관 (세종학당 및 한국어센터)',
    type: 'facility',
    coordinates: { x: 80, y: 70 },
    description: '清州大学留学生事务的纽带，也是中韩文化交流的大本营。设有语言研修班（世宗学堂）、外国人服务柜台及汉语/韩语角。',
    descriptionKo: '유학생 복지 관리, 외국어 어학교육 및 이민 행정 업무를 통합 관리하는 다문화 우정 타운 허브입니다.',
    departments: ['国际事务合作部', '外国人留学生支援中心', '签证出入境代理部', '韩语沙龙'],
    departmentsKo: ['국제교류부 행정팀', '한국어 교육 센터 지원단', '비자 관리실', '글로벌 라운지'],
    openHours: '09:00 - 18:00',
    openHoursKo: '09:00 - 18:00 (정오 점심시간 제외)',
    tips: '这里不仅能办理外国人登录证、比对签证材料，一层还设有免费自取的大型中韩求学指南和韩国本地美食通折页哦！非常周到。',
    tipsKo: '외국인등록증 통합 신청 지원과 아르바이트 신청, 해외 대학 공동 복수학위 문의 가능. 유학생 상담 선생님들이 매우 상냥하십니다.'
  },
  {
    id: 'p-5',
    name: '学生会馆主食堂 (교내 식당)',
    nameKo: '학생회관 종합 학생식당 (학식)',
    type: 'canteen',
    coordinates: { x: 25, y: 55 },
    description: '食堂主打大众韩餐、滋补牛肉汤、泡菜排骨锅、大份拉面等。高性价比和稳定的口味是它连续多年被评为全校最受欢迎饮食点的原因。',
    descriptionKo: '청석인들이 아침 가성비 백반과 점심 전골 요리를 먹기 위해 매일 방문하는 대형 푸드 코트입니다. 대청결 청정 주방 안심 인증.',
    openHours: '08:00 - 19:30',
    openHoursKo: '08:00 - 19:30',
    tips: '韩餐窗口的阿姨盛肉给得巨多！推荐这里的招牌猪肉泡菜汤（7500韩元），暖呼呼的超下饭！一卡通可以直接刷机器付款。',
    tipsKo: '돈까스와 찌개Window의 회전율이 무척 빠릅니다. 가마솥 순두부 찌개도 매콤달달 일품이어서 유학생들 마음을 사로잡고 있습니다.'
  },
  {
    id: 'p-6',
    name: '牛岩宿城夜市大排档 (기숙사식당)',
    nameKo: '기숙사식당 & 야간 전용 푸드 트럭 존',
    type: 'canteen',
    coordinates: { x: 75, y: 58 },
    description: '除早晚餐外，深夜会摇身一变为特色韩国炸鸡、关东煮和拉面的宵夜专场。这里永远充满着清大青年写策划、搞创作的活力喧喧。',
    descriptionKo: '우암마을 주민들의 밤을 비추는 고칼로리 힐링 캠프! 야식 전문 마스터와 편의점이 연합하여 매콤 쫄깃 분식 축제가 진행됩니다.',
    openHours: '07:30 - 23:00',
    openHoursKo: '07:30 - 23:00 (Late Night 10:30 Last Order)',
    tips: '每天晚上9点半之后是自习党下大课的吃鸡黄金时段，不仅能直接用外卖软件订自提，常驻阿姨还会时不时给中外留学生加荷包蛋和年糕片！',
    tipsKo: '컵라면 코너에 보온 온수가 상시 순환되어 자습하고 먹기에 기가 막힙니다. 밤 10시 이후 계란 서비스가 있는 정통 기숙사식 맛집.'
  },
  {
    id: 'p-7',
    name: '智能中央图书馆 (스마트 도서관)',
    nameKo: '중앙도서관 (스마트 ICT 도서관)',
    type: 'facility',
    coordinates: { x: 50, y: 60 },
    description: '清州大学引以为傲的超大型高科技智能图书馆，拥有海量中韩学术藏书，配有VR阅读体验舱、双人影音自习室与环形静音学习港。',
    descriptionKo: '압도적인 좌석 규모와 풍부한 학술 DB, 프라이빗 스터디 디바이스를 소유한 스마트 미래형 도서 복합 문화 갤러리입니다.',
    openHours: '08:00 - 22:00 (电子自习区与考试前常态24小时运转)',
    openHoursKo: '08:00 - 22:00 (시험기간 일반 시험실 24시 연장)',
    tips: '手机上下载清大官方CJUPort APP，亮出虚拟条形码即可刷闸通关。四楼湖景静音独立舱是全校抢手第一，必须在APP上早九点提前预约席位！',
    tipsKo: '포털 모바일 학생증을 키오스크나 게이트에 스캔하여 출입. 4층 우암산 사계절 탁 터진 무인 캡슐형 1인 스터디 박스는 전교 가 최고 티어입니다.'
  },
  {
    id: 'p-8',
    name: '艺术馆 & 特色大剧场',
    nameKo: '예술대학 & 대극장 (한류 무비 팩토리)',
    type: 'facility',
    coordinates: { x: 85, y: 40 },
    description: '在韩流发展史中颇具威名的殿堂系馆，诞生了多位韩国演艺一线的导演、知名荧幕巨星。拥有先进的配音厅、动作捕捉摄影棚和大剧场。',
    descriptionKo: '글로벌 엔터테인먼트 한류를 개척한 영화영상, 무대연출, 디자인학 전공이 밀집한 크리에이티브 공간이며 대형 퍼포먼스 강당입니다.',
    openHours: '09:00 - 21:00',
    openHoursKo: '09:00 - 21:00 (행사 상황 상 가변 적용)',
    tips: '每年大中型话剧节和服装秀均在此免费公演！留学生不仅能现场凭票领伴手礼，还能时不时在大剧场偶遇到回母校探班慰问的一线明星前辈！',
    tipsKo: '패션디자인 쇼와 졸업 단편영화 영사 상영 주간(CJU Movie Day)은 청주 지역 시민들에게도 개방되는 거대 잔치입니다.'
  }
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'c-1',
    name: '心理学与高校生活 (中韩双语推荐)',
    nameKo: '심리학과 대학생활 (한·중 글로벌 교양)',
    code: 'PSY-1012',
    teacher: '陆晴 教授 / 마은희 교수',
    teacherKo: '마은희 교수 (Prof. Ma Eun-hee)',
    credits: 2,
    college: '人文社会科学大学',
    collegeKo: '인문사회과학대학',
    avgRating: 4.8,
    avgInterest: 4.9,
    avgGrading: 4.7,
    comments: [
      {
        id: 'cc-1-1',
        author: '刘浩晨 / 유학선배',
        authorKo: '유호현 (유학생)',
        academicYear: '2023级(大三中韩学长)',
        academicYearKo: '23학번 (3학년 중한 선배)',
        rating: 5,
        interest: 5,
        gradingRelax: 5,
        workload: 'light',
        feedback: '强烈安利！马教授讲课特别温柔，中韩文对照PPT极其细心。会重点围绕心理拖延症、寝室多元文化冲突等留学生痛点展开讨论。没有硬性的期末大闭卷，写一篇2000字关于自我认同的调查日记就能得A！冲就完事！',
        feedbackKo: '완강 강력 추천! 마은희 교수님 수업 진짜 따뜻해요. 한국인이랑 외국인 섞여서 수강하는데, 토론 분위기도 유쾌하고 중간고사 없고 기말에 자가 분석 일기 한 편 작성하면 전원 성적 혜택급으로 퍼주십니다.',
        likes: 28
      },
      {
        id: 'cc-1-2',
        author: '任雪莉 / 임학학우',
        authorKo: '임지선',
        academicYear: '2022级(大四学姐)',
        academicYearKo: '22학번 (4학년 학우)',
        rating: 5,
        interest: 4,
        gradingRelax: 4,
        workload: 'light',
        feedback: '基本上不需要硬背任何公式，每节课听得都让人挺有收获的。只要认真写心得，分数真的很漂亮，可以说是人文科学必选避雷课！',
        feedbackKo: '지루하게 이론만 외우는 심리학이 아니고 학우들과 소통하는 실습형이 많아서 편안하게 들었습니다. 적극 추천합니다.',
        likes: 12
      }
    ]
  },
  {
    id: 'c-2',
    name: '经典物理与宇宙力学掠影',
    nameKo: '고전물리학과 우주 공학의 이해',
    code: 'AST-2090',
    teacher: '董自明 院士团队 / 최동훈 교수팀',
    teacherKo: '최동훈 교수 (Prof. Choi Dong-hoon)',
    credits: 3,
    college: '工科与尖端科学技术理工大学',
    collegeKo: '공학 및 자연과학 대학교',
    avgRating: 4.2,
    avgInterest: 4.7,
    avgGrading: 3.5,
    comments: [
      {
        id: 'cc-2-1',
        author: '陈一川 / 진선배',
        authorKo: '진일우 (상위 학년)',
        academicYear: '2021级(毕业学长)',
        academicYearKo: '21학번 (졸업 동문)',
        rating: 4,
        interest: 5,
        gradingRelax: 2,
        workload: 'heavy',
        feedback: '讲授黑洞物理、相对论和宇宙飞船力学。物理狂热者听完犹如经历一万次浪漫旅行！但是！！期末有绝对硬核的闭卷高等数学公式应用核算题。如果你数学或逻辑推算底子比较薄，不推荐来这里躺，极易翻车，但真的能学到真核技术！',
        feedbackKo: '우주의 탄생과 특수상대성이론 등을 한 눈에 조망할 수 있어 강의 흡입력은 단연 압도적입니다! 하지만, 중간기말 물리 정통 유도 계산 필기 비중이 꽤 있어서 진득하게 고진감래로 공부하지 않으면 성적 잘 받기가 힘듭니다 ㅠㅠ 학구열 높다면 최고!',
        likes: 35
      }
    ]
  },
  {
    id: 'c-3',
    name: '中韩新媒体微电影摄影美学与剪辑',
    nameKo: '한중 비주얼미디어 사진예술 및 동영상 편집',
    code: 'ART-3005',
    teacher: '张晓蕾 副教授 / 장미영 부교수',
    teacherKo: '장미영 교수 (Prof. Jang Mi-young)',
    credits: 2,
    college: '艺术与时尚设计学院',
    collegeKo: '예술대학 연극영화학부',
    avgRating: 4.6,
    avgInterest: 4.8,
    avgGrading: 4.2,
    comments: [
      {
        id: 'cc-3-1',
        author: '沈星杰 / 심성일',
        authorKo: '심성일',
        academicYear: '2023级(大三演导系学长)',
        academicYearKo: '23학번 (3학년 사진학도)',
        rating: 5,
        interest: 5,
        gradingRelax: 4,
        workload: 'medium',
        feedback: '最棒的是可以跟身边的韩国/中国学友组建跨界微电影创意剧组。张教授非常耐心地传授单反高级画面构图、PR和Final Cut Pro剪辑特效。期终大作业是在大礼堂放映一部3分钟自制文艺片，那场面绝对精彩燃爆。',
        feedbackKo: '이 수업 덕분에 연극영화과 기자재도 대여해서 영화 한 편을 제작해봤습니다. 다국적 학우들이 공동 조를 이뤄 제작하며 교수님의 테크니컬 피드백이 정밀하고 유도적입니다. 대학생활 중 가장 기억에 남는 강의.',
        likes: 19
      }
    ]
  }
];

export const CAMPUS_LIFE_INFO: CampusLifeInfo = {
  busSchedule: [
    { 
      route: '【清大北环线】牛岩山宿城 ➔ 学生会馆 ➔ 新林综合教学楼', 
      routeKo: '우암마을 기숙사 ➔ 학생회관 ➔ 새빛관 강의동 (교내 셔틀)', 
      time: '07:15 - 22:30 (大课间每 10 分钟一班循环发车)', 
      timeKo: '07:15 - 22:30 (매 10분 간격 정밀 순환)' 
    },
    { 
      route: '【首尔/高速专线】清大正门广场 ➔ 忠北清州高速汽车站/城铁站', 
      routeKo: '본교 정문앞 대합실 ➔ 청주 시내 고속버스터미널 및 오송역 커뮤터', 
      time: '07:45 - 18:30 (大课前及周末急缓发，每 20 分钟一班)', 
      timeKo: '07:45 - 18:30 (매 20분 간격 운행, 주말 한정 편수 확대)' 
    },
    { 
      route: '【双休日外宿大巴】清大宿城直挂首尔江南区/宏大站', 
      routeKo: '주말 특별 수송 버스: 청주대 대강당 ➔ 서울 강남 / 홍대입구', 
      time: '周五及周日限时发：09:00 / 14:00 / 18:00', 
      timeKo: '금요일 야간 및 일요일 저녁 편도: 09:00 / 14:00 / 18:00 정각' 
    }
  ],
  importantContacts: [
    { department: '韩国清州大学医院急诊急救及中韩生服专线', departmentKo: '청주대학교 혜민校병의원 응급센터 및 헬프데스크', phone: '043-229-8114' },
    { department: '校保卫处与牛岩警局涉外报警热线', departmentKo: '캠퍼스 종합 안전 상황 경비실 (통역 즉각 연동)', phone: '043-229-8112' },
    { department: '宿管总局水电急修及在校暖炕报备中心', departmentKo: '우암마을 남녀기숙사 행정실 물품 온돌 보수 창구', phone: '043-229-7988' },
    { department: '中央图书馆学术研讨及电子预约故障技术部', departmentKo: '스마트 도서관 리소스 도서 연체 및 좌석 대여 키오스크 오작', phone: '043-229-7114' }
  ],
  librarySeats: [
    { floor: '图书馆二楼 (中韩文化历史与开架藏书阅览区)', floorKo: '우암도서관 2층 (동양학/문학 서적 열람광장)', occupied: 145, total: 200 },
    { floor: '图书馆三楼 (科技自修与电子数据库大厅)', floorKo: '우암도서관 3층 (IT 디지털 복합 학술 대강당)', occupied: 178, total: 180 },
    { floor: '图书馆四楼 (新媒体交互大厅&双人咖啡自备静音区)', floorKo: '우암도서관 4층 (노트북 소음 타이핑 테라스 데스크)', occupied: 62, total: 90 },
    { floor: '图书馆五楼 (牛岩漫山竹景观独立双人静音舱)', floorKo: '우암도서관 5층 (프라이빗 정독실 우암산 전경석)', occupied: 112, total: 120 }
  ]
};
