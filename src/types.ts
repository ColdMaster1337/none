export interface User {
  id: string;
  name: string;
  nameKo?: string;
  avatar: string;
  userType: 'student' | 'alumni' | 'teacher' | 'unverified';
  className?: string; // e.g. "2022级 计算机科学"
  classNameKo?: string;
  studentId?: string; // for verification
  isVerified: boolean;
}

export interface Comment {
  id: string;
  author: string;
  authorKo?: string;
  avatar: string;
  content: string;
  contentKo?: string;
  time: string;
  timeKo?: string;
  userType: string;
  userTypeKo?: string;
}

export interface WeiboPost {
  id: string;
  authorName: string;
  authorNameKo?: string;
  authorType: 'student' | 'alumni' | 'teacher';
  authorDetails: string; // e.g. "2021级 软件工程"
  authorDetailsKo?: string;
  avatar: string;
  isVerified: boolean;
  content: string;
  contentKo?: string;
  image?: string;
  likes: number;
  comments: Comment[];
  hasLiked?: boolean;
  time: string;
  category: 'learning' | 'life' | 'love' | 'help' | 'notice';
}

export interface DishReview {
  id: string;
  author: string;
  authorKo?: string;
  rating: number; // 1 to 5
  comment: string;
  commentKo?: string;
  time: string;
  isVerified: boolean;
}

export interface Dish {
  id: string;
  name: string;
  nameKo?: string;
  price: number;
  image: string;
  rating: number; // calculatedavg
  reviews: DishReview[];
  category: 'meat' | 'veg' | 'soup' | 'staple';
}

export interface Canteen {
  id: string;
  name: string;
  nameKo?: string;
  location: string;
  locationKo?: string;
  openHours: string;
  openHoursKo?: string;
  dishes: Dish[];
}

export interface MarketItem {
  id: string;
  title: string;
  titleKo?: string;
  price: number;
  description: string;
  descriptionKo?: string;
  image: string;
  sellerName: string;
  sellerNameKo?: string;
  sellerContact: string; // WeChat or Phone
  sellerType: 'student' | 'teacher';
  time: string;
  category: 'books' | 'electronics' | 'daily' | 'sports' | 'others';
}

export interface LostFoundItem {
  id: string;
  type: 'lost' | 'found';
  itemName: string;
  itemNameKo?: string;
  date: string;
  dateKo?: string;
  location: string;
  locationKo?: string;
  image?: string;
  contact: string;
  contactKo?: string;
  description: string;
  descriptionKo?: string;
  publisher: string;
  publisherKo?: string;
  time: string;
  isResolved: boolean;
}

export interface CampusEvent {
  id: string;
  title: string;
  titleKo?: string;
  organizer: string;
  organizerKo?: string;
  date: string;
  dateKo?: string;
  time: string;
  timeKo?: string;
  location: string;
  locationKo?: string;
  description: string;
  descriptionKo?: string;
  image?: string;
  likes: number;
  hasLiked?: boolean;
  participants: number;
  isJoined?: boolean;
}

export interface MapPlace {
  id: string;
  name: string;
  nameKo?: string;
  type: 'learning' | 'dormitory' | 'canteen' | 'facility';
  coordinates: { x: number; y: number }; // Percentage coordinate on svg layout
  description: string;
  descriptionKo?: string;
  departments?: string[];
  departmentsKo?: string[];
  openHours?: string;
  openHoursKo?: string;
  tips?: string;
  tipsKo?: string;
}

export interface CourseComment {
  id: string;
  author: string;
  authorKo?: string;
  academicYear: string; // e.g. "2024级学长"
  academicYearKo?: string;
  rating: number;
  interest: number; // 1 to 5
  gradingRelax: number; // 1 to 5
  workload: 'light' | 'medium' | 'heavy';
  feedback: string;
  feedbackKo?: string;
  likes: number;
  hasLiked?: boolean;
}

export interface Course {
  id: string;
  name: string;
  nameKo?: string;
  code: string;
  teacher: string;
  teacherKo?: string;
  credits: number;
  college: string;
  collegeKo?: string;
  avgRating: number;
  avgInterest: number;
  avgGrading: number;
  comments: CourseComment[];
}

export interface CampusLifeInfo {
  busSchedule: { route: string; routeKo?: string; time: string; timeKo?: string }[];
  importantContacts: { department: string; departmentKo?: string; phone: string }[];
  librarySeats: { floor: string; floorKo?: string; occupied: number; total: number }[];
}
