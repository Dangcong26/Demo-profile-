/**
 * ============================================================
 * THÔNG TIN CÁ NHÂN — DỄ DÀNG CHỈNH SỬA TẠI ĐÂY
 * ============================================================
 * Lưu ý: Không tự bịa thông tin chưa có. Các trường để chuỗi rỗng ''
 * hoặc null sẽ hiển thị trạng thái placeholder an toàn trên giao diện.
 */

export interface SocialLink {
  id: 'github' | 'linkedin' | 'facebook';
  label: string;
  handle: string;
  url: string | null; // null nếu chưa cung cấp
}

export interface PersonalInfo {
  siteName: string;
  monogram: string;
  fullName: string;
  greeting: string;
  headline: string;
  typingRoles: string[];
  birthDate: string; // DD/MM/YYYY
  birthISO: string; // YYYY-MM-DD (dùng để tự tính tuổi)
  university: string;
  universityShort: string;
  major: string;
  faculty: string;
  cohort: string;
  address: string;
  email: string;
  phone: string;
  /**
   * Link ảnh đại diện trực tiếp từ Google Drive (thumbnail endpoint ổn định hơn uc?export=view).
   * Đảm bảo file trên Google Drive được bật quyền "Bất kỳ ai có liên kết đều xem được".
   * Bạn cũng có thể thay bằng đường dẫn ảnh local trong `src/assets/` (ví dụ import avatar from '../assets/avatar.jpg').
   */
  avatarUrl: string;
  avatarSourceUrl: string;
  heroIntro: string;
  about: {
    personalIntro: string[];
    personality: string[];
    careerGoals: string[];
  };
  socials: SocialLink[];
  /**
   * Cấu hình tích hợp gửi email thật cho Contact Form (tùy chọn).
   * - Formspree: tạo form tại formspree.io rồi đặt `VITE_CONTACT_ENDPOINT` trong file `.env`.
   * - Khi để trống, form sẽ KHÔNG giả lập gửi thành công mà thông báo rõ chưa kết nối backend.
   */
  contactEndpoint: string;
}

export const personalInfo: PersonalInfo = {
  siteName: 'CongHai',
  monogram: 'CH',
  fullName: 'Đặng Danh Công',
  greeting: "Hello, I'm",
  headline: 'Computer Science Student / Aspiring Software Developer',
  typingRoles: [
    'Computer Science Student',
    'Aspiring Software Developer',
    'AI & Machine Learning Enthusiast',
    'Full-Stack Web Builder',
  ],
  birthDate: '26/10/2006',
  birthISO: '2006-10-26',
  university: 'Đại Học Công Nghệ - Đại Học Quốc Gia Hà Nội',
  universityShort: 'VNU-UET',
  major: 'Khoa học máy tính',
  faculty: 'Công nghệ thông tin',
  cohort: 'K69I',
  address: 'Phường Từ Liêm, Hà Nội',
  email: 'dcong2k6@gmail.com',
  phone: '0978147106',
  avatarUrl: 'https://drive.google.com/thumbnail?id=1tgScvc3IWZdr8cHFAdNnpt1ODrHBfmEu&sz=w1000',
  avatarSourceUrl: 'https://drive.google.com/file/d/1tgScvc3IWZdr8cHFAdNnpt1ODrHBfmEu/view?usp=drive_link',
  heroIntro:
    'Sinh viên Khoa học máy tính (K69I) tại VNU-UET. Đam mê xây dựng phần mềm chỉn chu và khám phá cách Artificial Intelligence & Machine Learning giải quyết các bài toán thực tế.',
  about: {
    personalIntro: [
      'Tôi là Đặng Danh Công, sinh viên ngành Khoa học máy tính — Khoa Công nghệ thông tin, khóa K69I tại Đại Học Công Nghệ - Đại Học Quốc Gia Hà Nội.',
      'Tôi yêu thích lập trình, công nghệ và quá trình biến một ý tưởng từ bản phác thảo thành sản phẩm hoạt động thực tế.',
    ],
    personality: [
      'Có tinh thần tự học, chủ động tìm hiểu công nghệ mới và giữ thái độ trách nhiệm với từng dòng code cũng như tiến độ của nhóm.',
      'Ưa thích cách tiếp cận rõ ràng, có hệ thống và tôn trọng trải nghiệm người dùng khi phối hợp làm việc nhóm.',
    ],
    careerGoals: [
      'Phát triển vững vàng nền tảng Software Engineering kết hợp ứng dụng Artificial Intelligence và Machine Learning vào bài toán thực tiễn.',
      'Hướng tới việc xây dựng các sản phẩm phần mềm có tính ứng dụng cao, giao diện tinh tế và kiến trúc dễ mở rộng.',
    ],
  },
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'Dangcong26',
      url: 'https://github.com/Dangcong26',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'Chưa cập nhật',
      url: null, // Thay bằng link LinkedIn của bạn, ví dụ: 'https://linkedin.com/in/...'
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'dangdanhcong261006',
      url: 'https://web.facebook.com/dangdanhcong261006/',
    },
  ],
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT ?? '',
};

/** Tính tuổi hiện tại dựa trên birthISO */
export function calculateAge(birthISO: string): number {
  const [y, m, d] = birthISO.split('-').map(Number);
  const now = new Date();
  let age = now.getFullYear() - y;
  const passed =
    now.getMonth() + 1 > m ||
    (now.getMonth() + 1 === m && now.getDate() >= d);
  if (!passed) age -= 1;
  return age;
}
