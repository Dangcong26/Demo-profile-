/**
 * ============================================================
 * DỮ LIỆU KỸ NĂNG — KHÔNG TỰ ĐẶT PHẦN TRĂM
 * ============================================================
 */

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: 'code' | 'globe' | 'brain' | 'wrench';
  accent: 'blue' | 'cyan' | 'purple' | 'indigo';
  items: {
    name: string;
    note?: string;
  }[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Ngôn ngữ nền tảng cho thuật toán, backend và frontend',
    icon: 'code',
    accent: 'blue',
    items: [
      { name: 'C++' },
      { name: 'Python' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'SQL' },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    subtitle: 'Xây dựng ứng dụng web hiện đại từ giao diện tới API',
    icon: 'globe',
    accent: 'cyan',
    items: [
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'ReactJS' },
      { name: 'Node.js' },
      { name: 'FastAPI' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Mô hình học máy và nền tảng trí tuệ nhân tạo',
    icon: 'brain',
    accent: 'purple',
    items: [
      { name: 'Machine Learning' },
      { name: 'Deep Learning' },
      { name: 'Logistic Regression' },
      { name: 'Decision Tree' },
      { name: 'Random Forest' },
      { name: 'XGBoost' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    subtitle: 'Công cụ quản lý mã nguồn, cơ sở dữ liệu và thiết kế',
    icon: 'wrench',
    accent: 'indigo',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Visual Studio Code' },
      { name: 'MySQL' },
      { name: 'SQLite' },
      { name: 'Figma' },
    ],
  },
];
