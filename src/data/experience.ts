/**
 * ============================================================
 * DỮ LIỆU KINH NGHIỆM, THÀNH TỰU & SỞ THÍCH
 * ============================================================
 * Lưu ý: Các mục [TỰ ĐIỀN] là placeholder trung thực để bạn
 * dễ dàng cập nhật bằng hoạt động và thành tích thực tế.
 */

export interface ExperienceItem {
  id: string;
  title: string;
  category: 'Academic Projects' | 'Teamwork Experience' | 'Software Development Practice' | 'Research & Experimentation';
  role: string;
  period: string;
  description: string;
  highlights: string[];
  isPlaceholder?: boolean;
}

export const experienceList: ExperienceItem[] = [
  {
    id: 'academic-projects',
    title: '[TỰ ĐIỀN] Dự án học thuật & môn học',
    category: 'Academic Projects',
    role: '[TỰ ĐIỀN — Ví dụ: Developer / Team Member]',
    period: '[TỰ ĐIỀN — Thời gian]',
    description:
      'Tham gia xây dựng các đồ án và sản phẩm thử nghiệm trong chương trình Khoa học máy tính, áp dụng quy trình phân tích bài toán và triển khai mã nguồn.',
    highlights: [
      'AI Contract Risk Analyzer (NLP & Web)',
      'AI Family Nutrition Planner (AI & Healthcare)',
      'Fraud Detection System (Machine Learning)',
    ],
    isPlaceholder: true,
  },
  {
    id: 'teamwork-practice',
    title: '[TỰ ĐIỀN] Hoạt động làm việc nhóm',
    category: 'Teamwork Experience',
    role: '[TỰ ĐIỀN — Vai trò trong nhóm]',
    period: '[TỰ ĐIỀN — Thời gian]',
    description:
      'Phối hợp phân chia công việc, quản lý mã nguồn bằng Git/GitHub và rà soát tính năng cùng các thành viên khi thực hiện dự án.',
    highlights: [
      'Sử dụng Git/GitHub để quản lý phiên bản và cộng tác.',
      'Thống nhất yêu cầu, giao diện và luồng dữ liệu.',
    ],
    isPlaceholder: true,
  },
  {
    id: 'software-practice',
    title: '[TỰ ĐIỀN] Thực hành phát triển phần mềm',
    category: 'Software Development Practice',
    role: '[TỰ ĐIỀN — Tự học / Thực hành]',
    period: '[TỰ ĐIỀN — Thời gian]',
    description:
      'Luyện tập xây dựng giao diện web responsive với React & TypeScript, phát triển API với FastAPI và làm việc với cơ sở dữ liệu quan hệ.',
    highlights: [
      'Frontend hiện đại: HTML5, CSS3, ReactJS, TypeScript.',
      'Backend & Data: Python, FastAPI, Node.js, MySQL, SQLite.',
    ],
    isPlaceholder: true,
  },
  {
    id: 'research-ml',
    title: '[TỰ ĐIỀN] Nghiên cứu & Thử nghiệm AI / ML',
    category: 'Research & Experimentation',
    role: '[TỰ ĐIỀN — Nghiên cứu cá nhân / Nhóm]',
    period: '[TỰ ĐIỀN — Thời gian]',
    description:
      'Khám phá các thuật toán học máy cổ điển và hướng ứng dụng mô hình ngôn ngữ lớn (LLM/NLP) vào các bài toán thực tế.',
    highlights: [
      'Thử nghiệm Logistic Regression, Decision Tree, Random Forest, XGBoost.',
      'Tìm hiểu NLP và tích hợp LLM vào ứng dụng web.',
    ],
    isPlaceholder: true,
  },
];

export type AchievementCategory =
  | 'Certificates'
  | 'Awards'
  | 'Academic Achievements'
  | 'Competitions'
  | 'Online Courses';

export interface AchievementItem {
  id: string;
  category: AchievementCategory;
  title: string;
  issuer: string;
  date: string;
  description: string;
  url?: string;
}

/**
 * Thêm thành tựu thực tế của bạn vào mảng dưới đây.
 * Khi mảng rỗng, section sẽ hiển thị trạng thái trống tinh tế kèm các danh mục sẵn sàng cập nhật.
 */
export const achievementsList: AchievementItem[] = [];

export const achievementCategories: {
  key: AchievementCategory;
  label: string;
  icon: 'award' | 'trophy' | 'graduation' | 'sparkles' | 'book';
}[] = [
  { key: 'Certificates', label: 'Certificates', icon: 'award' },
  { key: 'Awards', label: 'Awards', icon: 'trophy' },
  { key: 'Academic Achievements', label: 'Academic Achievements', icon: 'graduation' },
  { key: 'Competitions', label: 'Competitions', icon: 'sparkles' },
  { key: 'Online Courses', label: 'Online Courses', icon: 'book' },
];

export interface InterestItem {
  id: string;
  title: string;
  description: string;
  icon: 'brain' | 'cpu' | 'code' | 'globe' | 'palette' | 'microscope' | 'puzzle';
}

export const interestsList: InterestItem[] = [
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    description: 'Ứng dụng AI và NLP để tự động hóa phân tích và hỗ trợ ra quyết định.',
    icon: 'brain',
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    description: 'Nghiên cứu mô hình học máy, xử lý dữ liệu và phát hiện bất thường.',
    icon: 'cpu',
  },
  {
    id: 'se',
    title: 'Software Engineering',
    description: 'Thiết kế kiến trúc rõ ràng, mã nguồn sạch và dễ bảo trì.',
    icon: 'code',
  },
  {
    id: 'web',
    title: 'Web Development',
    description: 'Xây dựng ứng dụng web tốc độ cao, tương thích mượt mà trên mọi thiết bị.',
    icon: 'globe',
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    description: 'Chú trọng bố cục thoáng, hệ thống thị giác đồng nhất và trải nghiệm người dùng.',
    icon: 'palette',
  },
  {
    id: 'research',
    title: 'Technology Research',
    description: 'Chủ động cập nhật công nghệ, công cụ và hướng tiếp cận mới trong ngành.',
    icon: 'microscope',
  },
  {
    id: 'problem-solving',
    title: 'Problem Solving',
    description: 'Phân tách vấn đề phức tạp thành các bước giải quyết logic và hiệu quả.',
    icon: 'puzzle',
  },
];
