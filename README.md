# TOEIC 0 → 350

Website ôn tập TOEIC K3 (0→350): BTVN theo buổi học trên lớp + học thêm tiếng Anh nghề cho Frontend Dev làm website.

## Website online

Sau khi GitHub Actions deploy xong:

**https://ngotaiduy.github.io/toeic-0-350/**

## Chạy local

```bash
cd web
npm install
npm run dev
```

## Cấu trúc

- `web/` — app Vite + React
- `materials/buoi-1` … `buoi-12` — slide / export BTVN từng buổi
- Mỗi tuần = 2 buổi (`web/src/data/weeks/week-XX.json`), lộ trình 6 tuần · 12 buổi
