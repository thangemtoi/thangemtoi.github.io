/* Thông tin kỳ thi: nội dung do Na tổng hợp từ nguồn chính thức, kiểm ngày 29/12/2026.
   [ĐK] = đã kiểm trên trang gốc; [CK] = chưa kiểm được trên trang gốc hôm nay; [SL] = suy luận. */
window.CHECKED = '29/12/2026';

window.EXAMS = {
ielts: {
  id: 'ielts', name: 'IELTS', color: '#d6203d',
  full: 'International English Language Testing System',
  org: 'British Council, IDP và Cambridge University Press & Assessment',
  lead: 'Hai dạng Academic (học thuật) và General Training (đời sống, việc làm). Bốn kỹ năng, thang điểm band 0–9, tổng thời gian khoảng 2 giờ 45 phút.',
  facts: [['Thang điểm','Band 0–9, bước 0.5'],['Tổng thời gian','≈ 2 giờ 45 phút'],['Hình thức','Giấy hoặc máy tính tại trung tâm'],['Hiệu lực','Khuyến nghị 2 năm [CK]']],
  format: [
    ['Listening','30 phút','4 phần, 40 câu','2 độc thoại + 2 hội thoại; điền form, trắc nghiệm, nối, điền sơ đồ'],
    ['Reading','60 phút','3 bài (Academic) hoặc 5–6 văn bản ngắn (GT), 40 câu','TRUE/FALSE/NOT GIVEN, nối tiêu đề, điền câu, trắc nghiệm'],
    ['Writing','60 phút','2 bài','Task 1: mô tả biểu đồ (Academic) hoặc viết thư (GT), tối thiểu 150 từ; Task 2: luận, tối thiểu 250 từ'],
    ['Speaking','11–14 phút','3 phần','Phần 1 giới thiệu, Phần 2 nói 1–2 phút theo thẻ (1 phút chuẩn bị), Phần 3 thảo luận']
  ],
  scoring: [
    'Nghe và Đọc: đếm số câu đúng trên 40 rồi quy ra band. Theo ielts.org, trung bình 16 câu đúng ≈ band 5, 23 ≈ 6, 30 ≈ 7, 35 ≈ 8 (Listening và Academic Reading); ngưỡng thay đổi nhẹ theo đề. [ĐK]',
    'Band tổng = trung bình 4 kỹ năng, làm tròn đến 0.5 gần nhất; số lẻ .25 làm tròn lên .5, .75 làm tròn lên số nguyên. [ĐK]',
    'Bài viết 20 từ trở xuống bị chấm band 1 ở cả hai Task (theo bộ mô tả band Writing, cập nhật 5/2023). [ĐK]'
  ],
  rubric: {
    writing: [
      ['Task Achievement / Task Response','Trả lời đủ các phần của đề, lập trường rõ, ý được phát triển và chứng minh. Band 7: các phần chính được giải quyết phù hợp, lập trường rõ; Band 6: có giải quyết nhưng chưa đều, kết luận có thể chưa rõ.'],
      ['Coherence & Cohesion','Tổ chức ý logic, có tiến trình; dùng phương tiện liên kết linh hoạt; chia đoạn hợp lý.'],
      ['Lexical Resource','Độ rộng và chính xác của từ vựng, kết hợp từ, văn phong. Band 7: có từ ít phổ biến, ý thức về collocation.'],
      ['Grammatical Range & Accuracy','Đa dạng cấu trúc phức, tỉ lệ câu không lỗi. Band 7: câu không lỗi xuất hiện thường xuyên.']
    ],
    speaking: [
      ['Fluency & Coherence','Nói liên tục, ít ngập ngừng, ý mạch lạc.'],
      ['Lexical Resource','Từ vựng rộng, diễn đạt lại được, dùng thành ngữ tự nhiên.'],
      ['Grammatical Range & Accuracy','Cấu trúc đa dạng, chính xác.'],
      ['Pronunciation','Phát âm rõ, trọng âm, ngữ điệu. Bốn tiêu chí có trọng số bằng nhau. [ĐK]']
    ]
  },
  validity: 'IELTS và các đối tác thường khuyến nghị kết quả có giá trị 2 năm; tổ chức tiếp nhận tự quy định. Na chưa mở được trang hiệu lực của IDP hôm nay. [CK]',
  recognition: [
    'Được hàng nghìn trường, nhà tuyển dụng, hiệp hội nghề nghiệp và cơ quan chính phủ chấp nhận; ielts.org có công cụ tra cứu theo tổ chức. [ĐK]',
    'Ví dụ: University of Melbourne yêu cầu IELTS Academic 6.5 (Viết 6.0, Nói 6.0, Đọc 6.0, Nghe 6.0) cho các bậc cử nhân như Arts, Commerce, Science. [ĐK 29/12/2026]'
  ],
  vn: [
    'Miễn thi Ngoại ngữ tốt nghiệp THPT 2026: IELTS từ 4.0 (British Council/IDP). [ĐK qua báo, chưa đối chiếu văn bản gốc]',
    'Bảng tham chiếu tuyển sinh/đào tạo thạc sĩ (phụ lục Thông tư 23/2021/TT-BGDĐT): IELTS 4.0–5.0 tương đương Bậc 3. [ĐK qua thông báo tuyển sinh ĐH Cần Thơ 2026]'
  ],
  official: [
    ['Thể thức thi (British Council)','https://takeielts.britishcouncil.org/take-ielts/test-format'],
    ['Bộ mô tả band Writing (ielts.org, PDF)','https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-writing-band-descriptors.pdf'],
    ['Cách chấm điểm chi tiết (ielts.org)','https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail'],
    ['IELTS và khung CEFR (ielts.org)','https://ielts.org/about-ielts/ielts-in-cefr-scale'],
    ['Tra cứu tổ chức chấp nhận IELTS','https://ielts.org/recognition'],
    ['Đề mẫu miễn phí và hướng dẫn (British Council)','https://takeielts.britishcouncil.org/prepare-test/understand-test-format']
  ]
},

toeic: {
  id: 'toeic', name: 'TOEIC', color: '#00857c',
  full: 'Test of English for International Communication',
  org: 'ETS (tại Việt Nam do IIG Việt Nam tổ chức)',
  lead: 'Bài thi tiếng Anh môi trường làm việc. Hai bài độc lập: Listening & Reading (10–990 điểm) và Speaking & Writing (mỗi kỹ năng 0–200).',
  facts: [['L&R','10–990 điểm, 2 giờ, 200 câu'],['Speaking','0–200, ≈ 20 phút, 11 câu'],['Writing','0–200, ≈ 60 phút, 8 câu'],['Hiệu lực','2 năm từ ngày thi [ĐK]']],
  format: [
    ['Listening','45 phút','100 câu, Part 1–4','Part 1 Tranh ảnh (6), Part 2 Hỏi–đáp (25), Part 3 Hội thoại (39), Part 4 Bài nói ngắn (30)'],
    ['Reading','75 phút','100 câu, Part 5–7','Part 5 Điền câu (30), Part 6 Điền đoạn văn (16), Part 7 Đọc hiểu (54)'],
    ['Speaking','≈ 20 phút','11 câu','Đọc to (Q1–2), Mô tả tranh (Q3–4), Trả lời câu hỏi (Q5–7), Trả lời dựa vào thông tin (Q8–10), Nêu ý kiến (Q11, 45 giây chuẩn bị, 60 giây nói)'],
    ['Writing','≈ 60 phút','8 câu','Viết câu theo tranh với 2 từ cho sẵn (Q1–5), Trả lời email (Q6–7, 10 phút/email), Luận nêu ý kiến (Q8, thường từ 300 từ)']
  ],
  scoring: [
    'Listening 5–495 và Reading 5–495, tổng 10–990. [ĐK]',
    'Số câu từng Part (6/25/39/30/30/16/54) theo cấu trúc phổ biến của ETS; trang ETS hôm nay chỉ nêu tổng 100 câu mỗi phần. [CK số từng Part]',
    'Speaking và Writing mỗi kỹ năng 0–200; thời gian chuẩn bị và trả lời từng câu Speaking theo ets.org. [ĐK]'
  ],
  rubric: {
    writing: [
      ['Q1–5 Câu theo tranh','Đúng ngữ pháp, dùng cả 2 từ cho sẵn, câu liên quan đến tranh.'],
      ['Q6–7 Trả lời email','Đủ các yêu cầu của email, tổ chức rõ, giọng điệu phù hợp.'],
      ['Q8 Luận ý kiến','Lập luận có lý do và ví dụ, tổ chức chặt, ngữ pháp và từ vựng đa dạng, chính xác.']
    ],
    speaking: [
      ['Đọc to','Phát âm, ngữ điệu và trọng âm.'],
      ['Mô tả tranh / trả lời','Nội dung liên quan, ngữ pháp, từ vựng, mạch lạc.'],
      ['Nêu ý kiến','Lập trường rõ, có lý do và ví dụ, trôi chảy.']
    ]
  },
  validity: 'Điểm TOEIC có thể được xác thực trong 2 năm kể từ ngày thi; ETS khuyên tổ chức coi điểm là còn giá trị trong khoảng thời gian này. [ĐK ets.org FAQ]',
  recognition: [
    'Dùng rộng rãi trong tuyển dụng, đánh giá nhân sự và chuẩn đầu ra nhiều trường đại học tại Việt Nam.',
    'Quy đổi CEFR tối thiểu theo ETS: Listening B1 275 / B2 400 / C1 490; Reading B1 275 / B2 385 / C1 455; Speaking B1 120 / B2 160 / C1 180; Writing B1 120 / B2 150 / C1 180. [ĐK]'
  ],
  vn: [
    'Miễn thi Ngoại ngữ tốt nghiệp THPT 2026: TOEIC 4 kỹ năng, Nghe 275, Đọc 275, Nói 120, Viết 120. [ĐK qua báo]',
    'Bảng tham chiếu thạc sĩ (phụ lục Thông tư 23/2021): Bậc 3 = TOEIC 4 kỹ năng Nghe 275–399, Đọc 275–384, Nói 120–159, Viết 120–149. Lưu ý: bảng yêu cầu đủ 4 kỹ năng, không nhận riêng L&R. [ĐK qua ĐH Cần Thơ]'
  ],
  official: [
    ['TOEIC Listening & Reading (ETS)','https://www.eu.ets.org/toeic/about/listening-reading.html'],
    ['TOEIC Speaking & Writing (ETS)','https://www.ets.org/toeic/about/speaking-writing.html'],
    ['Bảng quy đổi TOEIC – CEFR (ETS, PDF)','https://www.ets.org/pdfs/toeic/toeic-mapping-cefr-reference.pdf'],
    ['Câu hỏi thường gặp, hiệu lực điểm (ETS)','https://www.ets.org/toeic/test-takers/faq/test-taker-related-faq.html']
  ]
},

toefl: {
  id: 'toefl', name: 'TOEFL iBT', color: '#0a6fb8',
  full: 'Test of English as a Foreign Language, internet-based',
  org: 'ETS (tại Việt Nam do IIG Việt Nam tổ chức)',
  lead: 'Từ 21/01/2026, TOEFL iBT đổi thể thức: bài ngắn hơn (≈ 90 phút làm bài), Đọc và Nghe thích ứng nhiều tầng, điểm báo theo thang 1–6 gắn với CEFR, kèm điểm tương đương 0–120 trong 2 năm chuyển tiếp.',
  facts: [['Thang điểm mới','1–6, bước 0.5'],['Điểm tham chiếu','0–120 trong 2 năm chuyển tiếp'],['Thời gian','≈ 90 phút làm bài, nên dự trù 2 giờ'],['Hiệu lực','2 năm [CK]']],
  format: [
    ['Reading','≈ 30 phút','≈ 50 câu','Complete the Words (điền chữ còn thiếu), Read in Daily Life (văn bản đời sống), Read an Academic Passage'],
    ['Listening','≈ 29 phút','≈ 47 câu','Listen and Choose a Response, Conversation, Announcement, Academic Talk'],
    ['Writing','≈ 23 phút','12 câu','Build a Sentence (sắp xếp câu), Write an Email, Write for an Academic Discussion'],
    ['Speaking','≈ 8 phút','11 câu','Listen and Repeat (nghe và nhắc lại), Take an Interview (phỏng vấn, khoảng 45 giây/câu)']
  ],
  scoring: [
    'Mỗi kỹ năng 1–6; điểm tổng = trung bình 4 kỹ năng làm tròn đến 0.5 gần nhất (ví dụ trung bình 5.125 → 5). [ĐK]',
    'Số câu và thời gian là mức cơ sở; vì bài thích ứng nên số câu và thời gian có thể thay đổi. [ĐK]',
    'Số câu từng dạng trong Writing và Speaking (ví dụ 10 câu Build a Sentence) là suy luận từ tổng số câu, ETS không công bố chi tiết trên trang này. [SL]'
  ],
  rubric: {
    writing: [
      ['Build a Sentence','Chấm đúng/sai: câu phải đúng ngữ pháp và trật tự.'],
      ['Write an Email','Hoàn thành mục đích giao tiếp, đủ ý, giọng điệu phù hợp, ngôn ngữ chính xác.'],
      ['Academic Discussion','Đóng góp ý kiến có lập luận, liên hệ ý của người khác, từ vựng và cấu trúc đa dạng.']
    ],
    speaking: [
      ['Listen and Repeat','Phát âm, nhịp, độ chính xác khi nhắc lại.'],
      ['Take an Interview','Trôi chảy, rõ ràng, nội dung trả lời trực tiếp và có phát triển.']
    ]
  },
  convert: [
    ['6','C2','114+'],['5.5','C1','107+'],['5','C1','95+'],['4.5','B2','86+'],['4','B2','72+'],
    ['3.5','B1','58+'],['3','B1','44+'],['2.5','A2','34+'],['2','A2','24+'],['1.5','A1','12+'],['1','A1','0+']
  ],
  validity: 'ETS thường cho điểm TOEFL hiệu lực 2 năm; Na chưa mở được trang nêu điều này hôm nay. [CK]',
  recognition: [
    'Được chấp nhận bởi hơn 13.500 tổ chức tại hơn 160 quốc gia (theo ETS). [ĐK]',
    'Ví dụ: University of Melbourne yêu cầu TOEFL iBT 81 (Viết 19, Nói 19, Đọc 16, Nghe 16) theo thang cũ; trang chưa ghi mức thang 1–6. [ĐK 29/12/2026]'
  ],
  vn: [
    'Miễn thi Ngoại ngữ tốt nghiệp THPT 2026: TOEFL iBT từ 45. [ĐK qua báo]',
    'Bảng tham chiếu thạc sĩ: Bậc 3 = TOEFL iBT 30–45 (không nhận Home Edition). Các mức này theo thang 0–120 cũ; theo bảng ETS, 44+ tương ứng band 3 (B1) ở thang mới. Cơ sở đào tạo cần ra hướng dẫn cho chứng chỉ thi từ 21/01/2026. [SL]'
  ],
  official: [
    ['Cấu trúc bài thi mới (ETS)','https://www.ets.org/toefl/ibt/about/content/'],
    ['Bảng thang 1–6 và 0–120 (ETS, PDF)','https://www.mx.ets.org/content/dam/ets-org/pdfs/toefl/score-scale-update-2026.pdf'],
    ['Thay đổi từ tháng 1/2026 (ETS)','https://www.ets.org/toefl/teachers-advisors-agents/ibt/teaching/upcoming-updates-jan-2026.html'],
    ['So sánh điểm (ETS)','https://www.ets.org/toefl/score-users/ibt/compare-scores'],
    ['Vì sao chọn TOEFL (ETS)','https://www.ets.org/toefl/test-takers/ibt/about/why']
  ]
},

vstep: {
  id: 'vstep', name: 'VSTEP', color: '#b8860b',
  full: 'Vietnamese Standardized Test of English Proficiency (bậc 3–5)',
  org: 'Các đơn vị được Bộ GDĐT cho phép tổ chức thi theo Khung năng lực ngoại ngữ 6 bậc',
  lead: 'Bài thi đánh giá năng lực tiếng Anh bậc 3 đến bậc 5 theo Khung 6 bậc dùng cho Việt Nam (tương ứng B1–C1). Từ 15/4/2026, việc tổ chức thi theo Thông tư 09/2026/TT-BGDĐT.',
  facts: [['Thang điểm','0–10, quy ra bậc 3/4/5'],['Tổng thời gian','≈ 172 phút'],['Căn cứ','QĐ 729/QĐ-BGDĐT (2015), TT 09/2026'],['Hiệu lực','Không quy định cố định [ĐK]']],
  format: [
    ['Listening','≈ 40 phút','3 phần, 35 câu','Thông báo, hướng dẫn ngắn; hội thoại dài; bài giảng, bài nói'],
    ['Reading','60 phút','4 bài, 40 câu','4 bài đọc từ bậc 3 đến 5, tổng 1.900–2.500 từ, 10 câu/bài'],
    ['Writing','60 phút','2 bài','Task 1 thư/email ≥ 120 từ (1/3 điểm); Task 2 luận ≥ 250 từ (2/3 điểm)'],
    ['Speaking','12 phút','3 phần','Phần 1 tương tác xã hội (3–6 câu, 2 chủ đề); Phần 2 thảo luận giải pháp (1 phút chuẩn bị); Phần 3 phát triển chủ đề theo sơ đồ ý (1 phút chuẩn bị) và câu hỏi thêm']
  ],
  scoring: [
    'Điểm cuối cùng thang 10: 4.0–5.5 = Bậc 3 (B1), 6.0–8.0 = Bậc 4 (B2), 8.5–10 = Bậc 5 (C1); dưới 4.0 không xét bậc. [ĐK vstep.vnu.edu.vn]',
    'Mỗi kỹ năng quy về thang 10 (Nghe 35 câu, Đọc 40 câu, Viết, Nói); điểm cuối là trung bình 4 kỹ năng, làm tròn 0.5. [CK cách làm tròn]',
    'Từ 01/01/2027, mọi đơn vị tổ chức thi phải theo quy định mới của Thông tư 09/2026, trong đó có ngân hàng đề tối thiểu 70 đề. [ĐK qua báo]'
  ],
  rubric: {
    writing: [
      ['Task fulfilment','Mức độ hoàn thành yêu cầu đề, ý phát triển đầy đủ.'],
      ['Organization','Tổ chức bài viết, đoạn, liên kết logic.'],
      ['Vocabulary','Độ rộng, chính xác, phù hợp văn phong.'],
      ['Grammar','Đa dạng và chính xác cấu trúc.']
    ],
    speaking: [
      ['Grammar','Độ rộng và chính xác ngữ pháp.'],
      ['Vocabulary','Độ rộng và kiểm soát từ vựng.'],
      ['Pronunciation','Âm, trọng âm từ và câu, ngữ điệu.'],
      ['Fluency','Độ trôi chảy.'],
      ['Content','Nội dung và phát triển chủ đề.'],
      ['Coherence','Mạch lạc và liên kết.']
    ]
  },
  validity: 'Thông tư 09/2026/TT-BGDĐT không quy định thời hạn cố định cho chứng chỉ; cơ quan, đơn vị sử dụng tự quy định theo mục đích. Chứng chỉ do đơn vị được phép cấp là chứng chỉ thuộc hệ thống giáo dục quốc dân. [ĐK luatvietnam.vn]',
  recognition: [
    'Dùng cho chuẩn đầu ra đại học, tuyển sinh và đào tạo sau đại học, tuyển dụng và bồi dưỡng công chức, viên chức tại Việt Nam.',
    'Danh sách đơn vị được phép tổ chức thi do Bộ GDĐT công bố; các thông báo tuyển sinh dẫn tra cứu tại vqa.moet.gov.vn. [ĐK qua ĐH Cần Thơ]'
  ],
  vn: [
    'Miễn thi Ngoại ngữ tốt nghiệp THPT 2026: chứng chỉ tiếng Anh theo Khung 6 bậc từ Bậc 3 trở lên. [ĐK qua báo]',
    'Thông tư 09/2026/TT-BGDĐT (26/02/2026, hiệu lực 15/4/2026) thay Thông tư 23/2017, 24/2021 và 27/2021. Đơn vị đang tổ chức thi được thi và cấp chứng chỉ theo quy định cũ đến 31/12/2026. [ĐK]'
  ],
  official: [
    ['Định dạng đề VSTEP (ĐHQGHN)','https://vstep.vnu.edu.vn/test-format/'],
    ['Điểm và bậc (ĐHQGHN)','https://vstep.vnu.edu.vn/scores-levels/'],
    ['Định dạng đề bậc 3–5 (PDF)','https://vstep.vnu.edu.vn/files/uploads/2020/12/Dinh-dang-VSTEP.3-5.pdf'],
    ['Thông tư 09/2026 (tóm tắt, LuatVietnam)','https://luatvietnam.vn/tin-van-ban-moi/tu-15-4-2026-chung-chi-ngoai-ngu-tieng-viet-thuoc-he-thong-giao-duc-quoc-dan-186-107419-article.html'],
    ['Quy định mới về ngân hàng đề (Giáo dục Việt Nam)','https://giaoduc.net.vn/tu-nam-2027-don-vi-to-chuc-thi-vstep-phai-co-ngan-hang-cau-hoi-toi-thieu-70-de-post264067.gd']
  ]
}
};

/* Bảng quy đổi tổng hợp. Cột IELTS theo cách hiểu phổ biến của bảng ielts.org (band 5 nằm giữa B1 và B2) [CK hình gốc];
   TOEFL theo bảng ETS 2026 [ĐK]; TOEIC theo ETS [ĐK]; VSTEP theo ĐHQGHN [ĐK]; VN theo Khung 6 bậc. */
window.CONVERT = [
  ['C2','Bậc 6','8.5–9.0','6','—','—'],
  ['C1','Bậc 5','7.0–8.0','5–5.5 (95+)','L 490 · R 455 · S 180 · W 180','8.5–10'],
  ['B2','Bậc 4','5.5–6.5','4–4.5 (72+)','L 400 · R 385 · S 160 · W 150','6.0–8.0'],
  ['B1','Bậc 3','4.0–5.0','3–3.5 (44+)','L 275 · R 275 · S 120 · W 120','4.0–5.5'],
  ['A2','Bậc 2','—','2–2.5 (24+)','L 110 · R 115 · S 90 · W 70','—'],
  ['A1','Bậc 1','—','1–1.5','L 60 · R 60 · S 50 · W 30','—']
];

window.SOURCES = [
  ['British Council – IELTS test format','https://takeielts.britishcouncil.org/take-ielts/test-format'],
  ['ielts.org – IELTS scoring in detail','https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail'],
  ['ielts.org – Writing band descriptors (PDF)','https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-writing-band-descriptors.pdf'],
  ['ETS – TOEIC Listening & Reading','https://www.eu.ets.org/toeic/about/listening-reading.html'],
  ['ETS – TOEIC Speaking & Writing','https://www.ets.org/toeic/about/speaking-writing.html'],
  ['ETS – TOEIC CEFR mapping (PDF)','https://www.ets.org/pdfs/toeic/toeic-mapping-cefr-reference.pdf'],
  ['ETS – TOEIC FAQ (hiệu lực điểm)','https://www.ets.org/toeic/test-takers/faq/test-taker-related-faq.html'],
  ['ETS – TOEFL iBT content','https://www.ets.org/toefl/ibt/about/content/'],
  ['ETS – TOEFL score scale update 2026 (PDF)','https://www.mx.ets.org/content/dam/ets-org/pdfs/toefl/score-scale-update-2026.pdf'],
  ['ETS – Why TOEFL','https://www.ets.org/toefl/test-takers/ibt/about/why'],
  ['ĐHQGHN – VSTEP test format','https://vstep.vnu.edu.vn/test-format/'],
  ['ĐHQGHN – VSTEP scores & levels','https://vstep.vnu.edu.vn/scores-levels/'],
  ['LuatVietnam – Thông tư 09/2026/TT-BGDĐT','https://luatvietnam.vn/tin-van-ban-moi/tu-15-4-2026-chung-chi-ngoai-ngu-tieng-viet-thuoc-he-thong-giao-duc-quoc-dan-186-107419-article.html'],
  ['Giáo dục Việt Nam – Ngân hàng đề VSTEP từ 2027','https://giaoduc.net.vn/tu-nam-2027-don-vi-to-chuc-thi-vstep-phai-co-ngan-hang-cau-hoi-toi-thieu-70-de-post264067.gd'],
  ['Zing – 22 chứng chỉ miễn thi Ngoại ngữ THPT 2026','https://lifestyle.zingnews.vn/22-chung-chi-duoc-mien-thi-ngoai-ngu-tot-nghiep-2026-post1644913.html'],
  ['ĐH Cần Thơ – Thông báo tuyển sinh thạc sĩ 2026 đợt 2 (bảng tham chiếu)','https://gs.ctu.edu.vn/images/upload/Tuyensinh/2026/Dot2/ThongbaotuyensinhThSnam2026dot2.pdf'],
  ['University of Melbourne – Undergraduate English requirements','https://study.unimelb.edu.au/how-to-apply/english-language-requirements/undergraduate-english-language-requirements']
];
