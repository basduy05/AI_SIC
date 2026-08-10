# Healthcare Multimodal Chatbot - Enterprise Architecture

Dự án Chatbot Y Tế Multimodal được thiết kế theo chuẩn Enterprise Grade sử dụng mô hình **Modular Monorepo Structure**.

## Cấu trúc tổng quan
- `apps/frontend`: Next.js 14 Web Application (App Router, Tailwind CSS, TypeScript)
- `apps/backend`: FastAPI Core REST & WebSocket Server
- `apps/ai_engine`: Subsystem xử lý AI/ML (STT Whisper, OCR PyMuPDF/EasyOCR, NER PhoBERT, Hybrid Classification)
- `data/`: Dữ liệu thô, dữ liệu chuẩn hóa, tập datasets và từ điển y khoa ICD-10
- `docs/`: Tài liệu kiến trúc, tài liệu nghiệp vụ y khoa và Swagger/OpenAPI spec
- `scripts/`: Script khởi tạo database và nạp dữ liệu
- `docker/`: Dockerfiles phục vụ triển khai Production

## Hướng dẫn khởi chạy nhanh (Local Development)

```bash
# 1. Khởi tạo môi trường
make setup

# 2. Khởi chạy tất cả dịch vụ qua Docker Compose
make dev

# 3. Nạp dữ liệu tri thức ban đầu
make seed

# 4. Chạy Unit Tests
make test
```
