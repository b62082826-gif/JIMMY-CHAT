# minimal

Independent AI chat platform: static web frontend, Rust API, C++ engine.

**Status: Phase 1.** There is no AI model yet, so the app does not generate replies.

## Works now
- Create, rename, delete and search conversations (stored in the browser)
- Dark / light theme, English / Thai, copy message, responsive sidebar
- Server status via `GET /api/v1/health`, which calls into C++ through CXX

## Not yet
Chat and conversation APIs, SQLite, Markdown, code highlighting, regenerate, stop,
attachments, rate limiting, authentication, AI model.

## ทดสอบในเครื่อง
ต้องมี Rust (stable), คอมไพเลอร์ C++17 (Windows ใช้ MSVC Build Tools) และ CMake (ถ้าจะเทสต์ C++ แยก)

Frontend (ใช้เว็บเซิร์ฟเวอร์ตัวไหนก็ได้ที่พอร์ต 5500 เช่น Live Server ใน VS Code):

    npx serve -l 5500 apps/web

Backend:

    cd apps/api
    cargo test
    cargo run

จากนั้นเปิด http://localhost:5500 → Settings → API address ใส่ `http://127.0.0.1:8080/api/v1`

C++ อย่างเดียว:

    cmake --preset default
    cmake --build --preset default
    ctest --preset default

## ตั้งค่า GitHub Pages
1. ไปที่ repo → **Settings → Pages**
2. ตรง **Source** เลือก **GitHub Actions**
3. ไปแท็บ **Actions** แล้วกด **Run workflow** (หรือ push ใหม่)
4. เว็บจะอยู่ที่ `https://USERNAME.github.io/JIMMY-CHAT/`

## Backend configuration

| Variable | Default |
|----------|---------|
| `MINIMAL_BIND` | `127.0.0.1:8080` |
| `MINIMAL_ALLOWED_ORIGINS` | `http://localhost:5500,http://127.0.0.1:5500` |

สำหรับเว็บจริง ให้รัน backend หลัง HTTPS และตั้ง `MINIMAL_ALLOWED_ORIGINS=https://USERNAME.github.io`
(ใส่แค่ origin ไม่ต้องมี path) ดูตัวอย่างใน `.env.example`

## คำสั่ง Git

repo นี้ถูกตั้งค่าไว้แล้ว ถ้าจะเริ่มจากโฟลเดอร์เปล่า:

    git init -b main
    git add .
    git commit -m "Phase 1: repository and architecture"
    git remote add origin https://github.com/USERNAME/JIMMY-CHAT.git
    git push -u origin main

## Folder layout
    apps/web/   static frontend (index.html, src/styles, src/scripts, public/assets)
    apps/api/   Rust API (Axum)
    engine/     C++17 engine, built into the API by apps/api/build.rs
    database/   migrations and seeds (empty until Phase 5)
    docs/       architecture notes

## Docs
[Architecture](docs/ARCHITECTURE.md) · [Rust/C++ integration](docs/RUST_CPP_INTEGRATION.md) · [Engine](engine/README.md)

## License
MIT
