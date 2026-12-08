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
- Tuần 1 · Buổi 1: Nouns — lý thuyết + 4 exercises
- Tuần 1 · Buổi 2: chỗ chờ (cập nhật khi có BTVN)
- Part 5 bank + Mini mock có timer
- Tiến độ / checklist 2 giờ mỗi ngày / nhật ký lỗi sai (`localStorage`)

## Thêm buổi / tuần mới

1. Thêm lesson trong `src/data/weeks/week-XX.json` (`lessons[]`)
2. Hoặc tạo `week-XX.json` mới rồi import trong `src/data/weeks/index.ts`
