export interface TipSection {
  id: string;
  title: string;
  points: string[];
}

export const LEARN_TIPS: TipSection[] = [
  {
    id: 'study-loop',
    title: 'Vòng học mỗi ngày (Frontend Dev)',
    points: [
      'BTVN trên lớp: làm đúng + hiểu giải thích (ưu tiên trước).',
      '20–30 phút: flashcard từ IT/web (feature, deploy, feedback…).',
      '20–30 phút: 1 bộ luyện mở rộng (C/U, word form, web MCQ).',
      '10 phút: ôn câu sai — đặc biệt các danh từ U (software, information, feedback).',
    ],
  },
  {
    id: 'part5-noun',
    title: 'Mẹo Part 5 với danh từ',
    points: [
      'Trước chỗ trống là a/an/the/my/good → thường cần DANH TỪ.',
      'Trước chỗ trống là will / to / can / please → thường cần ĐỘNG TỪ.',
      'All / many / several + danh từ số nhiều (developers, features, bugs).',
      'Bẫy U không thêm -s: information, advice, equipment, software, feedback, documentation, maintenance, progress.',
    ],
  },
  {
    id: 'vocab-memory',
    title: 'Nhớ từ theo công việc làm web',
    points: [
      'Học word family: develop → developer → development; deploy → deployment.',
      'Gắn ví dụ với việc thật: fix bug, deploy update, read documentation.',
      'Gom tag: Frontend / Web / Dev / Office.',
      'Ôn từ “Đang học” trước khi thêm từ mới.',
    ],
  },
  {
    id: 'class-vs-job',
    title: 'BTVN lớp vs học theo nghề',
    points: [
      'BTVN/slide trên lớp: bám đúng khóa K3 (grammar + đề bài giáo viên).',
      'Phần Học thêm / Từ vựng / Luyện thêm trên web: ưu tiên tiếng Anh nghề Frontend & làm website.',
      'Khi gửi BTVN buổi mới: mình vẫn đưa đủ bài lớp, rồi bổ sung ví dụ IT nếu hợp.',
    ],
  },
  {
    id: 'exam-ready',
    title: 'Khi nào tăng độ khó?',
    points: [
      'BTVN buổi hiện tại ≥ 80% và ổn định.',
      'Flashcard: ≥ 70% từ đánh dấu Đã thuộc.',
      'Luyện mở rộng + Part 5 ≥ 70% ở 2 lần liên tiếp → Mini mock.',
      'Mini mock ổn định quanh mục tiêu khóa → báo để đánh giá đăng ký thi.',
    ],
  },
];
