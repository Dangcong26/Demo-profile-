import photo1 from '../assets/gallery/photo-1.jpg';
import photo2 from '../assets/gallery/photo-2.jpg';
import photo3 from '../assets/gallery/photo-3.jpg';
import photo4 from '../assets/gallery/photo-4.jpg';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tag: string;
  orientation: 'portrait' | 'landscape';
}

export const galleryPhotos: GalleryItem[] = [
  {
    id: 'memory-01',
    src: photo1,
    alt: 'Kỷ niệm sân trường với chong chóng sắc màu',
    caption: 'Khoảnh khắc sân trường',
    tag: '01',
    orientation: 'portrait',
  },
  {
    id: 'memory-02',
    src: photo2,
    alt: 'Chụp kỷ niệm cùng bó hoa trước bảng lớp',
    caption: 'Kỷ niệm bảng lớp',
    tag: '02',
    orientation: 'portrait',
  },
  {
    id: 'memory-03',
    src: photo3,
    alt: 'Ảnh kỷ niệm trong trang phục lễ phục tốt nghiệp',
    caption: 'Dấu ấn tuổi học trò',
    tag: '03',
    orientation: 'portrait',
  },
  {
    id: 'memory-04',
    src: photo4,
    alt: 'Ảnh tập thể lớp cùng chong chóng đầy màu sắc',
    caption: 'Kỷ niệm tập thể lớp',
    tag: '04',
    orientation: 'landscape',
  },
];
