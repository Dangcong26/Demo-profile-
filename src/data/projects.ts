/**
 * ============================================================
 * DỮ LIỆU DỰ ÁN — KHÔNG TỰ BỊA SỐ LIỆU HAY KẾT QUẢ ĐÁNH GIÁ
 * ============================================================
 */

import contractImg from '../assets/project-contract-analyzer.jpg';
import nutritionImg from '../assets/project-nutrition-planner.jpg';
import fraudImg from '../assets/project-fraud-detection.jpg';

export type ProjectCategory = 'All' | 'AI / NLP' | 'Healthcare AI' | 'Machine Learning';

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  domain: string;
  category: Exclude<ProjectCategory, 'All'>;
  shortDescription: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  models?: string[];
  role: string;
  githubUrl: string | null; // Thay bằng URL repo thật khi sẵn sàng
  demoUrl: string | null; // Thay bằng URL live demo thật khi sẵn sàng
  details: {
    overview: string;
    problemStatement: string;
    objectives: string[];
    mainFeatures: string[];
    responsibilities: string;
    implementationProcess: string[];
    results: string; // Trung thực, không tự tạo số liệu
  };
}

export const projectCategories: ProjectCategory[] = [
  'All',
  'AI / NLP',
  'Healthcare AI',
  'Machine Learning',
];

export const projectsList: ProjectItem[] = [
  {
    id: 'ai-contract-risk-analyzer',
    code: 'PROJECT 01',
    title: 'AI Contract Risk Analyzer',
    domain: 'Artificial Intelligence / Natural Language Processing / Web Development',
    category: 'AI / NLP',
    shortDescription:
      'Hệ thống hỗ trợ phân tích hợp đồng cho thuê bất động sản, nhận diện và đánh giá các điều khoản có nguy cơ rủi ro.',
    image: contractImg,
    imageAlt: 'Minh họa hệ thống AI phân tích hợp đồng cho thuê bất động sản',
    technologies: ['React', 'TypeScript', 'FastAPI', 'Python', 'NLP'],
    role: '[TỰ ĐIỀN]',
    githubUrl: null,
    demoUrl: null,
    details: {
      overview:
        'Hệ thống ứng dụng xử lý ngôn ngữ tự nhiên (NLP) và giao diện web hiện đại nhằm hỗ trợ người dùng rà soát hợp đồng cho thuê bất động sản, làm nổi bật các điều khoản cần lưu ý.',
      problemStatement:
        'Hợp đồng cho thuê bất động sản thường dài, chứa nhiều thuật ngữ pháp lý và dễ khiến người thuê bỏ sót các điều khoản bất lợi hoặc tiềm ẩn rủi ro.',
      objectives: [
        'Hỗ trợ tiếp nhận và phân tích nội dung hợp đồng nhanh chóng hơn so với đọc thủ công hoàn toàn.',
        'Nhận diện các điều khoản có nguy cơ rủi ro và trình bày trực quan cho người dùng.',
        'Xây dựng luồng làm việc rõ ràng giữa giao diện React/TypeScript và backend FastAPI.',
      ],
      mainFeatures: [
        'Tiếp nhận nội dung hợp đồng cần kiểm tra trên giao diện web.',
        'Phân tích và đánh dấu các điều khoản có dấu hiệu rủi ro bằng NLP.',
        'Tổng hợp thông tin đánh giá rõ ràng để người dùng tham khảo trước khi ký kết.',
      ],
      responsibilities: '[TỰ ĐIỀN — Ví dụ: Vai trò cụ thể của bạn trong Frontend / Backend / NLP]',
      implementationProcess: [
        'Khảo sát bài toán và xác định nhóm điều khoản thường phát sinh rủi ro trong hợp đồng thuê.',
        'Thiết kế kiến trúc hệ thống gồm frontend React/TypeScript và API backend bằng Python/FastAPI.',
        'Tích hợp quy trình xử lý văn bản và đánh giá điều khoản bằng NLP.',
        'Hoàn thiện giao diện hiển thị kết quả và kiểm thử luồng sử dụng.',
      ],
      results: '[TỰ ĐIỀN — Chưa cung cấp số liệu hoặc kết quả đánh giá cụ thể]',
    },
  },
  {
    id: 'ai-family-nutrition-planner',
    code: 'PROJECT 02',
    title: 'AI Family Nutrition Planner',
    domain: 'AI / Healthcare / Web Development',
    category: 'Healthcare AI',
    shortDescription:
      'Hệ thống phân tích thông tin dinh dưỡng và hỗ trợ đề xuất thực đơn dựa trên nhu cầu của từng thành viên trong gia đình.',
    image: nutritionImg,
    imageAlt: 'Minh họa hệ thống AI lập kế hoạch dinh dưỡng cho gia đình',
    technologies: ['React', 'TypeScript', 'Python', 'FastAPI', 'MySQL', 'LLM'],
    role: '[TỰ ĐIỀN]',
    githubUrl: null,
    demoUrl: null,
    details: {
      overview:
        'Ứng dụng web kết hợp mô hình ngôn ngữ lớn (LLM) và cơ sở dữ liệu MySQL nhằm hỗ trợ phân tích thông tin dinh dưỡng và xây dựng thực đơn phù hợp cho các thành viên trong gia đình.',
      problemStatement:
        'Mỗi thành viên trong gia đình có thể trạng và nhu cầu dinh dưỡng khác nhau, khiến việc cân đối bữa ăn hằng ngày tốn nhiều thời gian.',
      objectives: [
        'Quản lý thông tin và nhu cầu dinh dưỡng của từng thành viên trên một hệ thống thống nhất.',
        'Hỗ trợ gợi ý thực đơn dựa trên dữ liệu dinh dưỡng và ngữ cảnh người dùng.',
        'Đảm bảo giao diện dễ sử dụng và lưu trữ dữ liệu có cấu trúc với MySQL.',
      ],
      mainFeatures: [
        'Quản lý hồ sơ nhu cầu dinh dưỡng cho từng thành viên trong gia đình.',
        'Phân tích thông tin bữa ăn và gợi ý thực đơn thông qua LLM.',
        'Lưu trữ dữ liệu thực đơn và hồ sơ người dùng bằng MySQL qua backend FastAPI.',
      ],
      responsibilities: '[TỰ ĐIỀN — Ví dụ: Vai trò cụ thể của bạn trong Frontend / Backend / Database / LLM]',
      implementationProcess: [
        'Phân tích nghiệp vụ lập kế hoạch bữa ăn và thiết kế lược đồ cơ sở dữ liệu MySQL.',
        'Xây dựng API backend bằng Python/FastAPI và tích hợp LLM cho chức năng gợi ý thực đơn.',
        'Phát triển giao diện người dùng responsive bằng React và TypeScript.',
        'Kiểm thử luồng dữ liệu từ nhập hồ sơ đến hiển thị thực đơn đề xuất.',
      ],
      results: '[TỰ ĐIỀN — Chưa cung cấp số liệu hoặc kết quả đánh giá cụ thể]',
    },
  },
  {
    id: 'fraud-detection-system',
    code: 'PROJECT 03',
    title: 'Fraud Detection System',
    domain: 'Machine Learning / Data Science',
    category: 'Machine Learning',
    shortDescription:
      'Nghiên cứu và thử nghiệm các thuật toán Machine Learning nhằm phát hiện giao dịch có dấu hiệu gian lận.',
    image: fraudImg,
    imageAlt: 'Minh họa hệ thống Machine Learning phát hiện gian lận giao dịch',
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'XGBoost'],
    models: ['Logistic Regression', 'Decision Tree', 'Random Forest', 'XGBoost'],
    role: '[TỰ ĐIỀN]',
    githubUrl: null,
    demoUrl: null,
    details: {
      overview:
        'Dự án tập trung nghiên cứu quy trình xây dựng và so sánh các thuật toán học máy có giám sát để nhận diện các giao dịch bất thường có dấu hiệu gian lận.',
      problemStatement:
        'Phát hiện giao dịch gian lận là bài toán quan trọng trong tài chính, đòi hỏi khai thác đặc trưng dữ liệu hiệu quả và thử nghiệm nhiều mô hình phân loại.',
      objectives: [
        'Thực hiện tiền xử lý và phân tích dữ liệu giao dịch bằng Python và Pandas.',
        'Huấn luyện và thử nghiệm các mô hình Logistic Regression, Decision Tree, Random Forest và XGBoost.',
        'Rút ra kinh nghiệm thực hành về quy trình xây dựng pipeline Machine Learning.',
      ],
      mainFeatures: [
        'Làm sạch và chuẩn bị dữ liệu phục vụ huấn luyện mô hình.',
        'Triển khai thử nghiệm 4 thuật toán: Logistic Regression, Decision Tree, Random Forest và XGBoost.',
        'Tổ chức mã nguồn thử nghiệm rõ ràng bằng Scikit-learn và XGBoost.',
      ],
      responsibilities: '[TỰ ĐIỀN — Ví dụ: Vai trò cụ thể của bạn trong xử lý dữ liệu / huấn luyện / đánh giá mô hình]',
      implementationProcess: [
        'Khám phá cấu trúc dữ liệu giao dịch và tiền xử lý bằng Pandas.',
        'Chia tập dữ liệu và thiết lập pipeline huấn luyện với Scikit-learn.',
        'Huấn luyện lần lượt Logistic Regression, Decision Tree, Random Forest và XGBoost.',
        'Tổng hợp kết quả thử nghiệm để đối chiếu giữa các hướng tiếp cận.',
      ],
      results: '[TỰ ĐIỀN — Chưa cung cấp số liệu hoặc kết quả đánh giá cụ thể]',
    },
  },
];
