/**
 * ============================================================
 * DỮ LIỆU KỸ NĂNG — 6 NHÓM THEO YÊU CẦU (KHÔNG TỰ THÊM KỸ NĂNG,
 * KHÔNG TỰ ĐẶT PHẦN TRĂM)
 * ============================================================
 */

export type SkillAccent = 'indigo' | 'violet' | 'cyan';

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: 'code' | 'layout' | 'server' | 'database' | 'brain' | 'wrench';
  accent: SkillAccent;
  bentoSpan: 'half' | 'quarter';
  items: {
    name: string;
  }[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Ngôn ngữ nền tảng cho thuật toán, web và AI/ML',
    icon: 'code',
    accent: 'indigo',
    bentoSpan: 'half',
    items: [
      { name: 'C++' },
      { name: 'Python' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'SQL' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning',
    subtitle: 'Kiến thức học máy và các mô hình phân loại đã thử nghiệm',
    icon: 'brain',
    accent: 'violet',
    bentoSpan: 'half',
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
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Xây dựng giao diện web responsive',
    icon: 'layout',
    accent: 'cyan',
    bentoSpan: 'quarter',
    items: [
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'ReactJS' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Phát triển REST API & dịch vụ máy chủ',
    icon: 'server',
    accent: 'indigo',
    bentoSpan: 'quarter',
    items: [
      { name: 'Node.js' },
      { name: 'FastAPI' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Thiết kế và truy vấn cơ sở dữ liệu',
    icon: 'database',
    accent: 'cyan',
    bentoSpan: 'quarter',
    items: [
      { name: 'MySQL' },
      { name: 'SQLite' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    subtitle: 'Quản lý mã nguồn, IDE và thiết kế',
    icon: 'wrench',
    accent: 'violet',
    bentoSpan: 'quarter',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Visual Studio Code' },
      { name: 'Figma' },
    ],
  },
];
