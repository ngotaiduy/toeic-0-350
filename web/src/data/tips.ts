export interface TipSection {
  id: string;
  title: string;
  points: string[];
}

export const LEARN_TIPS: TipSection[] = [
  {
    id: 'study-loop',
    title: 'Vòng học mỗi ngày (ngoài BTVN)',
    points: [
      '20–30 phút: flashcard từ mới (Đánh dấu “Đã thuộc” khi nhớ được nghĩa + ví dụ).',
      '20–30 phút: 1 bộ luyện mở rộng (C/U, word form, marketing MCQ…).',
      '20–30 phút: BTVN buổi học gần nhất / ôn câu sai.',
      '10 phút: đọc lại tip của các từ vừa sai.',
    ],
  },
  {
    id: 'part5-noun',
    title: 'Mẹo Part 5 với danh từ',
    points: [
      'Nhìn từ đứng trước chỗ trống: a/an/the/my/good → thường cần DANH TỪ.',
      'Nhìn từ đứng trước: will / to / can / please → thường cần ĐỘNG TỪ.',
      'All / many / several + danh từ số nhiều (employees, campaigns).',
      'Các bẫy U không thêm -s: information, advice, equipment, furniture, news, progress, software, luggage.',
    ],
  },
  {
    id: 'vocab-memory',
    title: 'Cách nhớ từ TOEIC lâu hơn',
    points: [
      'Học theo “word family”: manage → manager → management.',
      'Luôn gắn 1 câu ví dụ ngắn (không chỉ dịch nghĩa).',
      'Gom theo chủ đề: Marketing, Office, Travel…',
      'Ôn lại từ “Đang học” trước khi thêm từ mới.',
    ],
  },
  {
    id: 'exam-ready',
    title: 'Khi nào tăng độ khó?',
    points: [
      'BTVN buổi hiện tại ≥ 80% và ổn định.',
      'Flashcard: ≥ 70% từ tuần hiện tại đánh dấu Đã thuộc.',
      'Luyện mở rộng + Part 5 ≥ 70% ở 2 lần liên tiếp → làm Mini mock.',
      'Mini mock ổn định quanh mục tiêu khóa → báo để đánh giá đăng ký thi.',
    ],
  },
];
