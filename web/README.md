# TOEIC K3 Practice Web

Website ôn tập TOEIC theo tuần (Vite + React + TypeScript).

## Chạy local

```bash
cd web
npm install
npm run dev
```

Mở URL Vite in ra (thường `http://localhost:5173`).

## Nội dung

- Mỗi tuần = **2 buổi học**, mỗi buổi có **BTVN riêng**
- Lộ trình **6 tuần · 12 buổi** (`week-01` … `week-06`)
- Tuần 1 · Buổi 1: Nouns — slide + lý thuyết + 4 exercises
- Tuần 1 · Buổi 2: Articles & Verbs — slide + Form + 3 quiz
- Tuần 2 · Buổi 3: Linking verbs, Adj & Adv — slide + Form + quiz
- Tuần 2 · Buổi 4: Subject-verb agreement — slide + Form + quiz
- Tuần 3 · Buổi 5: Simple present & pronouns — slide + Form + quiz (Phần 1–3)
- Tuần 3 · Buổi 6: Present continuous & prepositions — slide + Form + quiz 25 câu
- Buổi 7–12: chỗ chờ (cập nhật khi có slide/BTVN)
- Part 5 bank + Mini mock có timer
- Tiến độ / checklist 2 giờ mỗi ngày / nhật ký lỗi sai (`localStorage`)

## Thêm buổi / tuần mới

1. Điền lesson `upcoming` → `ready` trong `src/data/weeks/week-XX.json`
2. Thêm link `slideUrl` / `homeworkUrl` + theory + exercises
3. Ghi chú / đáp án vào `materials/buoi-N/`
