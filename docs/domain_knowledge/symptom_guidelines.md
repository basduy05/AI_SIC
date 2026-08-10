# Hướng Dẫn Phân Độc Triệu Chứng & Hướng Tẫn Chẩn Đoán Sơ Bộ (Symptom Guidelines)

Tài liệu này cung cấp bộ quy tắc và hướng dẫn nghiệp vụ y tế nhằm hỗ trợ hệ thống AI Chatbot phân loại triệu chứng, xác định mức độ rủi ro (Risk Indicator) và chuẩn hóa dữ liệu đầu vào.

---

## 1. Quy Trình Trích Xuất & Chuẩn Hóa Triệu Chứng (Symptom Extraction Pipeline)

1. **Thu thập đa hình thức (Multimodal Input):**
   - **Văn bản (Text):** Người dùng nhập mô tả triệu chứng qua chat.
   - **Âm thanh (Voice STT):** Mô tả qua giọng nói -> Chuyển thành văn bản qua Faster-Whisper.
   - **Tài liệu/Hình ảnh (OCR):** Tờ xét nghiệm/kết quả khám cũ -> Trích xuất chỉ số sinh học qua EasyOCR / PyMuPDF.

2. **Chuẩn hóa Từ vựng Y tế (Medical Entity Normalization):**
   - Ánh ánh các từ ngữ dân gian/tiếng địa phương về thuật ngữ y khoa chuẩn (tra cứu qua `data/medical_lexicon/symptom_synonyms.json`).
   - *Ví dụ:* "nhức cái đầu", "nặng đầu", "đau buốt đầu" $\rightarrow$ **Đau đầu (Headache)**.

---

## 2. Phân Loại Mức Độ Rủi Ro Y Tế (Risk Severity Assessment)

Hệ thống đánh giá mức độ cấp cứu/rủi ro dựa trên 4 cấp độ:

| Cấp độ Rủi ro | Mô tả & Dấu hiệu | Hành động gợi ý của Chatbot |
| :--- | :--- | :--- |
| **CRITICAL (Đỏ)** | Khó thở cấp, đau ngực lan ra tay trái, đột ngột yếu liệt nửa người, mất ý thức. | **CẢNH BÁO CẤP CỨU:** Đề nghị gọi 115 hoặc tới cơ sở y tế gần nhất ngay lập tức. Mở cuộc gọi khẩn cấp. |
| **HIGH (Cam)** | Sốt cao liên tục $>39^\circ C$ không hạ, ho ra máu, đau bụng dữ dội vùng ruột thừa. | **KHUYÊN KHÁM NGAY:** Gợi ý danh sách phòng khám/bệnh viện chuyên khoa gần nhất trong ngày. |
| **MEDIUM (Vàng)** | Ho kéo dài trên 2 tuần, đau dạ dày êm ả, mệt mỏi mạn tính, phát ban nhẹ. | **THEO DÕI & ĐẶT LỊCH:** Đề xuất đặt lịch khám chuyên khoa và đưa ra lời khuyên chăm sóc tại nhà. |
| **LOW (Xanh)** | Nghẹt mũi nhẹ, hắt hơi do thời tiết, trầy xước nhẹ ngoài da. | **TƯ VẤN TỰ CHĂM SÓC:** Đưa ra hướng dẫn dinh dưỡng, nghỉ ngơi và theo dõi thêm triệu chứng. |

---

## 3. Cấu Trúc Dữ Liệu Đầu Ra Dự Đoán (Output Schema Sample)

Mỗi phản hồi từ AI Engine sau khi phân tích triệu chứng sẽ bao gồm:
```json
{
  "extracted_symptoms": ["sốt_cao", "ho_khan", "đau_họng"],
  "risk_level": "MEDIUM",
  "matched_icd10": [
    {"code": "J00", "description": "Viêm mũi họng cấp tính (Cảm lạnh thông thường)"},
    {"code": "J11", "description": "Cúm, virus chưa xác định"}
  ],
  "confidence_score": 0.87,
  "recommended_action": "Nghỉ ngơi, uống đủ nước. Nếu sốt kéo dài trên 3 ngày cần đến gặp bác sĩ."
}
```
