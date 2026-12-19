export interface SupplementalResource {
  id: string;
  title: string;
  description: string;
  url: string;
  actionLabel: string;
  topics?: string[];
}

export const SUPPLEMENTAL_RESOURCES: SupplementalResource[] = [
  {
    id: 'vocab-doc-k1',
    title: 'Từ vựng TOEIC theo chủ đề – TOEIC K1 (0-350)',
    description:
      'Tài liệu Google Doc tổng hợp từ vựng TOEIC nền tảng theo 14 chủ đề trọng tâm để tra cứu và ôn kèm các buổi học.',
    url: 'https://docs.google.com/document/d/1lpGVvwOA3OFhVklP412vEz43SS9O4zL1HxfJzutd4v4/edit?tab=t.0',
    actionLabel: 'Mở tài liệu từ vựng (Google Doc)',
    topics: [
      'Con người nơi làm việc',
      'Văn phòng và cơ sở vật chất',
      'Tuyển dụng và nhân sự',
      'Công việc hằng ngày và dự án',
      'Họp hành, sự kiện và lịch trình',
      'Lương và phúc lợi',
      'Kho hàng, đặt hàng và giao hàng',
      'Khách hàng, dịch vụ và quảng cáo',
      'Tài chính và kinh doanh',
      'Quy định và chính sách',
      'Đi lại và công tác',
      'Tính từ thường gặp',
      'Trạng từ thường gặp',
      'Cụm từ cố định',
    ],
  },
  {
    id: 'flashcard-k1',
    title: 'Flashcard TOEIC K1',
    description:
      'Bộ flashcard tương tác trên Claude Artifact giúp lật thẻ và ghi nhớ nhanh từ vựng khóa TOEIC 0–350.',
    url: 'https://claude.ai/artifact/HB8QgRXEBRey8x2G4Ej45x',
    actionLabel: 'Mở Flashcard TOEIC K1',
  },
];
