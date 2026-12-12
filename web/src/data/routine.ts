import type { DayRoutine } from '../types';

/** Lịch 2 giờ/ngày: nửa tuần cho buổi 1 + BTVN, nửa tuần cho buổi 2 + BTVN */
export const WEEKLY_ROUTINE: DayRoutine[] = [
  {
    day: 'Thứ 2',
    items: [
      { id: 'mon-class1', label: 'Ôn lại buổi học 1 (ghi chú / slide)', minutes: 40 },
      { id: 'mon-btvn1-theory', label: 'Đọc lý thuyết BTVN buổi 1 trên web', minutes: 30 },
      { id: 'mon-btvn1-ex1', label: 'Làm BTVN buổi 1 · Exercise 1', minutes: 30 },
      { id: 'mon-vocab', label: 'Flashcard 10 từ mới', minutes: 20 },
    ],
  },
  {
    day: 'Thứ 3',
    items: [
      { id: 'tue-btvn1-ex2', label: 'BTVN buổi 1 · Exercise 2–3', minutes: 50 },
      { id: 'tue-btvn1-ex4', label: 'BTVN buổi 1 · Exercise 4', minutes: 40 },
      { id: 'tue-extra', label: 'Luyện mở rộng: C/U hoặc word form', minutes: 20 },
      { id: 'tue-errors', label: 'Ôn lỗi sai', minutes: 10 },
    ],
  },
  {
    day: 'Thứ 4',
    items: [
      { id: 'wed-btvn1-retry', label: 'Làm lại toàn bộ BTVN buổi 1', minutes: 50 },
      { id: 'wed-part5', label: 'Part 5 ngắn (cùng chủ đề buổi 1)', minutes: 40 },
      { id: 'wed-prep2', label: 'Chuẩn bị / xem trước buổi 2', minutes: 20 },
      { id: 'wed-errors', label: 'Ôn lỗi sai', minutes: 10 },
    ],
  },
  {
    day: 'Thứ 5',
    items: [
      { id: 'thu-class2', label: 'Ôn lại buổi học 2 (ghi chú / slide)', minutes: 40 },
      { id: 'thu-btvn2-theory', label: 'Đọc lý thuyết BTVN buổi 2 trên web', minutes: 30 },
      { id: 'thu-btvn2-quiz', label: 'Làm BTVN buổi 2 (quiz)', minutes: 40 },
      { id: 'thu-errors', label: 'Ôn lỗi sai', minutes: 10 },
    ],
  },
  {
    day: 'Thứ 6',
    items: [
      { id: 'fri-btvn2-retry', label: 'Hoàn thành / làm lại BTVN buổi 2', minutes: 50 },
      { id: 'fri-mix', label: 'Ôn lẫn buổi 1 + buổi 2', minutes: 40 },
      { id: 'fri-wrong', label: 'Tổng kết lỗi tuần', minutes: 20 },
      { id: 'fri-buffer', label: 'Ghi chú từ mới', minutes: 10 },
    ],
  },
  {
    day: 'Thứ 7',
    items: [
      { id: 'sat-mock', label: 'Mini mock Part 5 (timer)', minutes: 50 },
      { id: 'sat-wrong', label: 'Chữa câu sai cả 2 buổi', minutes: 40 },
      { id: 'sat-checklist', label: 'Checklist tuần: đã nắm / chưa nắm', minutes: 20 },
      { id: 'sat-rest', label: 'Nghỉ ngắn', minutes: 10 },
    ],
  },
  {
    day: 'Chủ nhật',
    items: [
      { id: 'sun-light', label: 'Ôn nhẹ 2 buổi trong tuần', minutes: 40 },
      { id: 'sun-wrong', label: 'Chỉ làm lại câu đã sai', minutes: 40 },
      { id: 'sun-preview', label: 'Đọc trước BTVN tuần sau (nếu có)', minutes: 30 },
      { id: 'sun-rest', label: 'Nhật ký học', minutes: 10 },
    ],
  },
];

export const WEEK1_CHECKLIST = [
  { id: 'c-buoi1-done', label: 'Hoàn thành BTVN buổi 1 trên web ≥ 80%' },
  { id: 'c-cu', label: 'Phân biệt C vs U với danh từ buổi 1' },
  { id: 'c-word', label: 'Chọn đúng noun/verb theo vị trí trống' },
  { id: 'c-vocab20', label: 'Flashcard: đánh dấu ≥ 20 từ (Đang học/Đã thuộc)' },
  { id: 'c-extra1', label: 'Xong ≥ 2 bộ luyện mở rộng' },
  { id: 'c-buoi2-form', label: 'Nộp BTVN buổi 2 trên Google Form (hạn CN 13/12 · 13h)' },
  { id: 'c-buoi2-done', label: 'Hoàn thành quiz ôn buổi 2 trên web ≥ 80%' },
  { id: 'c-week-review', label: 'Ôn lại lỗi sai của cả 2 buổi trong tuần' },
];
