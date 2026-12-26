/**
 * ============================================================
 * DỮ LIỆU HỌC VẤN — DỄ DÀNG CHỈNH SỬA
 * ============================================================
 */

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  major: string;
  faculty: string;
  cohort: string;
  period: string; // Ví dụ: '2024 – Dự kiến 2028' (bạn có thể sửa lại theo thực tế)
  location: string;
  status: string;
  description: string;
  coursework: string[];
  achievements: string[]; // Để mảng rỗng nếu chưa thêm thành tích
}

export const educationList: EducationItem[] = [
  {
    id: 'vnu-uet',
    school: 'Đại Học Công Nghệ - Đại Học Quốc Gia Hà Nội',
    degree: 'Cử nhân (Đang theo học)',
    major: 'Khoa học máy tính',
    faculty: 'Khoa Công nghệ thông tin',
    cohort: 'K69I',
    period: '2024 – Hiện tại (Tự chỉnh sửa nếu cần)',
    location: 'Hà Nội, Việt Nam',
    status: 'Đang theo học',
    description:
      'Tập trung xây dựng nền tảng khoa học máy tính, tư duy giải thuật và thực hành phát triển phần mềm kết hợp trí tuệ nhân tạo.',
    coursework: [
      'Object-Oriented Programming',
      'Data Structures and Algorithms',
      'Database Management',
      'Software Engineering',
      'Computer Networks',
      'Artificial Intelligence',
      'Machine Learning',
    ],
    achievements: [], // Thêm thành tích học tập tại đây khi cần
  },
];
