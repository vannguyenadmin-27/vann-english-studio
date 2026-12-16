// =========================================================================
// LỘ TRÌNH HỌC TỪNG TUẦN — 3 CHẶNG · 24 TUẦN (B1 → B2+ BRAND MANAGER)
// Nguồn đối chứng: Kho sách gốc tại D:\1. ENGLISH (chỉ đọc)
// Quy tắc chu kỳ: ⭐ Kiểm tra tổng hợp sau mỗi 3 buổi · 📊 Đánh giá sau mỗi 12 buổi
// =========================================================================

window.VANN_ROADMAP = [
  {
    stageId: "stage-1",
    badge: "Chặng 1 · Tuần 1–8",
    title: "Chắc nền B1 · Xóa lỗi Việt–Anh & Chuẩn Phát âm",
    goal: "Bỏ thói quen dịch từng chữ Việt→Anh, viết Email/Chat tự nhiên, sửa dứt điểm âm cuối (-s/-d/-p), âm /θ/ và trọng âm từ dài.",
    weeks: [
      {
        weekId: "w1",
        weekNum: 1,
        title: "Email chuẩn quốc tế & Âm cuối căn bản",
        lessons: [
          {
            id: "s1-b01", num: 1, skill: "Viết", tab: "view-write",
            title: "Email bán-trang-trọng & Xóa lỗi 'please help + V'",
            goal: "Viết email mời/xác nhận rõ ràng, lịch sự; bỏ hẳn 'please help confirm', 'list down'.",
            source: "Express Series: English for Emails (Unit 1) & Market Leader Pre-Inter Writing File p.133"
          },
          {
            id: "s1-b02", num: 2, skill: "Nói & Phát âm", tab: "view-speak",
            title: "Giới thiệu công việc Brand Manager & Sửa âm /θ/ – trọng âm",
            goal: "Đọc chuẩn Thursday (/θ/), CA-te-go-ry, stra-TE-gic; giữ cấu trúc song song V-ing khi liệt kê.",
            source: "Pronunciation Pairs (âm /θ/ vs /t/) & Bài 00B"
          },
          {
            id: "s1-b03", num: 3, skill: "Đọc & Từ vựng", tab: "view-quiz", review3: true,
            title: "Đọc nhanh bài Marketing & ⭐ Kiểm tra tổng hợp 3 buổi (#1)",
            goal: "Nắm 8 cụm từ Email/Marketing đầu tiên + làm Quiz kiểm tra không lặp lỗi cũ.",
            source: "Market Leader Pre-Inter Unit 1 & 500 Collocation phổ biến"
          },
          {
            id: "s1-b04", num: 4, skill: "Nghe & Nói", tab: "view-speak",
            title: "BBC 6 Minute English & Khung nói PREP (1 phút)",
            goal: "Nghe 1 tập BBC 6-Min + tóm tắt quan điểm theo khung Ý chính → Lý do → Ví dụ → Chốt.",
            source: "D:\\1. ENGLISH\\3. IELTS - 4 Skills\\LISTENING\\BBC 6 minute English.zip"
          },
          {
            id: "s1-b05", num: 5, skill: "Thực chiến", tab: "view-write",
            title: "Xử lý Email / Chat công việc thật tuần 1",
            goal: "Dán 1 email/Slack thật trong tuần để AI sửa 2 mức & rút từ mới vào Flashcard.",
            source: "Thực chiến từ công việc thật của Vann"
          }
        ]
      },
      {
        weekId: "w2",
        weekNum: 2,
        title: "Họp team Marketing & Sửa âm cuối (-s/-z/-dz)",
        lessons: [
          {
            id: "s1-b06", num: 6, skill: "Nói & Phát âm", tab: "view-speak", review3: true,
            title: "Điều phối cuộc họp Marketing & ⭐ Kiểm tra 3 buổi (#2)",
            goal: "Dùng mượt 'The main aim...', 'I'm in favour of...', 'Let's get back to the point' + sửa âm cuối ads/tasks.",
            source: "Market Leader Pre-Inter Unit 4 (p.38–39) & Pronunciation Pairs"
          },
          {
            id: "s1-b07", num: 7, skill: "Viết", tab: "view-write",
            title: "Email tóm tắt sau cuộc họp (Meeting Recap)",
            goal: "Viết email recap ngắn gọn có bullet points, dùng đúng thì Hiện tại hoàn thành (has been approved).",
            source: "Express Series: English for Emails (Unit 2) & Market Leader Unit 4"
          },
          {
            id: "s1-b08", num: 8, skill: "Đọc & Từ vựng", tab: "view-vocab",
            title: "Cụm từ Marketing cốt lõi (Market Segment & Share)",
            goal: "Thành thạo và tự đặt câu với market segment, market share, consumer behaviour, sales forecast.",
            source: "Market Leader Pre-Inter Unit 7 (p.62–63)"
          },
          {
            id: "s1-b09", num: 9, skill: "Nghe & Nói", tab: "view-quiz", review3: true,
            title: "Phản biện lịch sự trong họp & ⭐ Kiểm tra 3 buổi (#3)",
            goal: "Dùng 'I'm afraid I don't agree...' + ôn trọn 14 câu Quiz & tạo 5 câu Quiz AI theo lỗi mới.",
            source: "Market Leader Pre-Inter Unit 4 p.39 & Quiz tổng hợp"
          },
          {
            id: "s1-b10", num: 10, skill: "Thực chiến", tab: "view-speak",
            title: "Đóng vai 1 phút: Thuyết trình kế hoạch Product Launch",
            goal: "Ghi âm thuyết trình 1 phút dùng từ vựng Unit 7 để AI nghe chấm phát âm & độ trôi chảy.",
            source: "Market Leader Pre-Inter Unit 7 (p.63 & p.68–69)"
          }
        ]
      },
      {
        weekId: "w3",
        weekNum: 3,
        title: "Bán hàng Online, Báo trễ & Đánh giá Chặng 12 buổi",
        lessons: [
          {
            id: "s1-b11", num: 11, skill: "Viết", tab: "view-write",
            title: "Email báo sự cố & Đề xuất giải pháp (propose + V-ing)",
            goal: "Báo trễ lịch chuyên nghiệp, dùng chắc chủ động vs bị động ('can replace it' ≠ 'can be replaced').",
            source: "Express Series: English for Emails (Unit 3) & Grammar in Use"
          },
          {
            id: "s1-b12", num: 12, skill: "Đánh giá", tab: "view-speak", review3: true, review12: true,
            title: "📊 ĐÁNH GIÁ ĐỊNH KỲ 12 BUỔI (#1) & Tinh chỉnh lộ trình",
            goal: "Làm 1 bài Viết + 1 bài Nói ghi âm + Quiz AI để đo tiến bộ thực tế 4 kỹ năng sau 12 buổi!",
            source: "Hệ thống đánh giá thích ứng (Adaptive Coach)"
          },
          {
            id: "s1-b13", num: 13, skill: "Đọc & Từ vựng", tab: "view-vocab",
            title: "Thương mại điện tử & Đa kênh bán lẻ (Multi-channel Retail)",
            goal: "Đọc bài 'Worry for retailers' + học cụm từ ngành bán lẻ (bricks-and-mortar, margin, dual pricing).",
            source: "Market Leader Pre-Inter Unit 2 (p.14–16)"
          },
          {
            id: "s1-b14", num: 14, skill: "Nghe & Nói", tab: "view-speak",
            title: "Thương lượng deadline & chi phí với Agency/Vendor",
            goal: "Dùng mẫu câu đàm phán ('We'd prefer to...', 'As long as...', 'How about...?') + sửa cặp âm /p/–/b/.",
            source: "Market Leader Pre-Inter Unit 2 (p.18–19) & Pronunciation Pairs"
          },
          {
            id: "s1-b15", num: 15, skill: "Thực chiến", tab: "view-quiz", review3: true,
            title: "Viết tin nhắn Slack/Teams xử lý gấp & ⭐ Kiểm tra 3 buổi (#5)",
            goal: "Nhắn đồng nghiệp nước ngoài tự nhiên, đúng cấu trúc 'need sb to V' + Quiz AI 5 câu.",
            source: "Thực chiến công việc + Quiz AI thích ứng"
          }
        ]
      },
      {
        weekId: "w4",
        weekNum: 4,
        title: "Giới thiệu Công ty, Sản phẩm & Ngữ điệu câu hỏi",
        lessons: [
          {
            id: "s1-b16", num: 16, skill: "Nói & Phát âm", tab: "view-speak",
            title: "Thuyết trình giới thiệu công ty/nhãn hàng + Ngữ điệu lên giọng",
            goal: "Dùng khung mở–thân–kết thuyết trình (First, Secondly, Next, To conclude) + lên giọng câu hỏi lịch sự.",
            source: "Market Leader Pre-Inter Unit 3 (p.27) & CD1"
          },
          {
            id: "s1-b17", num: 17, skill: "Viết", tab: "view-write",
            title: "Viết đề xuất ngắn (Short Proposal / Brief)",
            goal: "Trình bày mục tiêu, giải pháp, chi phí và lợi ích rõ ràng cho sếp duyệt.",
            source: "Market Leader Pre-Inter Unit 3 (p.29 & Writing File p.131)"
          },
          {
            id: "s1-b18", num: 18, skill: "Đọc & Từ vựng", tab: "view-quiz", review3: true,
            title: "Mô tả sản phẩm & Vòng đời sản phẩm + ⭐ Kiểm tra 3 buổi (#6)",
            goal: "Thành thạo design/test/launch/promote/modify/discontinue & tính từ mô tả sản phẩm.",
            source: "Market Leader Pre-Inter Unit 12 (p.106–107)"
          },
          {
            id: "s1-b19", num: 19, skill: "Nghe & Nói", tab: "view-speak",
            title: "BBC 6 Minute English & Sửa âm đuôi -ed (/t/, /d/, /ɪd/)",
            goal: "Nghe 1 tập đời sống + luyện đọc chuẩn đuôi -ed (checked /t/, approved /d/, targeted /ɪd/).",
            source: "BBC 6 Minute English & Pronunciation Pairs"
          },
          {
            id: "s1-b20", num: 20, skill: "Thực chiến", tab: "view-write",
            title: "Viết bài giới thiệu sản phẩm / Caption Social Media thật",
            goal: "Viết 1 bài post ra mắt sản phẩm bằng tiếng Anh và nâng cấp cùng AI.",
            source: "Thực chiến Marketing của Vann"
          }
        ]
      },
      {
        weekId: "w5",
        weekNum: 5,
        title: "Lập kế hoạch, Deadline & Quản lý áp lực công việc",
        lessons: [
          {
            id: "s1-b21", num: 21, skill: "Đọc & Từ vựng", tab: "view-vocab", review3: true,
            title: "Cụm từ Lập kế hoạch & ⭐ Kiểm tra 3 buổi (#7)",
            goal: "Dùng chắc: estimate costs, keep within a budget, meet a deadline, rearrange a schedule.",
            source: "Market Leader Pre-Inter Unit 8 (p.70–71)"
          },
          {
            id: "s1-b22", num: 22, skill: "Viết", tab: "view-write",
            title: "Email xin gia hạn deadline & cập nhật tiến độ dự án",
            goal: "Viết email khéo léo khi khối lượng việc lớn (heavy workload), dùng chuẩn Past Simple vs Present Perfect.",
            source: "Market Leader Pre-Inter Unit 5 (p.45–46) & English for Emails"
          },
          {
            id: "s1-b23", num: 23, skill: "Nói & Phát âm", tab: "view-speak",
            title: "Ngắt lời & làm rõ ý lịch sự khi họp + Cặp âm /iː/ vs /ɪ/",
            goal: "Dùng 'Sorry to interrupt...', 'What exactly do you mean by...?' + phân biệt âm dài/ngắn (sheet/shit, leave/live).",
            source: "Market Leader Pre-Inter Unit 8 (p.75) & Pronunciation Pairs"
          },
          {
            id: "s1-b24", num: 24, skill: "Đánh giá", tab: "view-speak", review3: true, review12: true,
            title: "📊 ĐÁNH GIÁ ĐỊNH KỲ 12 BUỔI (#2) — Chặng giữa Giai đoạn 1",
            goal: "Kiểm tra lại toàn bộ lỗi Việt–Anh & phát âm sau 24 buổi để quyết định tốc độ lên B2.",
            source: "Hệ thống đánh giá thích ứng (Adaptive Coach)"
          },
          {
            id: "s1-b25", num: 25, skill: "Thực chiến", tab: "view-write",
            title: "Thực chiến tuần 5: Báo cáo kế hoạch tháng bằng tiếng Anh",
            goal: "Viết bản tóm tắt kế hoạch tháng (plan/hope/expect/be going to) cho công việc Brand Manager.",
            source: "Market Leader Pre-Inter Unit 8 (p.74) & Công việc thật"
          }
        ]
      },
      {
        weekId: "w6",
        weekNum: 6,
        title: "Giao tiếp đối tác (Small Talk) & Quản lý team",
        lessons: [
          {
            id: "s1-b26", num: 26, skill: "Nghe & Nói", tab: "view-speak",
            title: "Small Talk chuyên nghiệp khi gặp đối tác & đồng nghiệp quốc tế",
            goal: "Bắt chuyện tự nhiên, giới thiệu người khác, mời ăn/uống & từ chối khéo léo.",
            source: "Market Leader Pre-Inter Unit 6 (p.54–55) & Unit 9 (p.83)"
          },
          {
            id: "s1-b27", num: 27, skill: "Đọc & Từ vựng", tab: "view-quiz", review3: true,
            title: "Động từ + Giới từ công sở & ⭐ Kiểm tra 3 buổi (#9)",
            goal: "Dùng chuẩn: report to/on, agree with/on, apologise to/for, deal with, delegate to.",
            source: "Market Leader Pre-Inter Unit 9 (p.80)"
          },
          {
            id: "s1-b28", num: 28, skill: "Viết", tab: "view-write",
            title: "Email cảm ơn đối tác & Follow-up sau cuộc gặp",
            goal: "Viết email follow-up ấm áp, chuyên nghiệp, nhắc lại điểm đã thống nhất.",
            source: "Express Series: English for Emails (Unit 4–5)"
          },
          {
            id: "s1-b29", num: 29, skill: "Nói & Phát âm", tab: "view-speak",
            title: "Phát âm cặp /ʃ/–/s/ & /tʃ/–/dʒ/ + Trình bày phong cách lãnh đạo",
            goal: "Nói tự nhiên về cách làm việc nhóm & sửa lỗi nhầm lẫn âm gió.",
            source: "Pronunciation Pairs & Market Leader Unit 9 (p.81)"
          },
          {
            id: "s1-b30", num: 30, skill: "Thực chiến", tab: "view-quiz", review3: true,
            title: "BBC 6 Minute English & ⭐ Kiểm tra 3 buổi (#10)",
            goal: "Nghe 1 tập giao tiếp đời sống + tạo 5 câu Quiz AI kiểm tra giới từ & small talk.",
            source: "BBC 6 Minute English & Quiz AI"
          }
        ]
      },
      {
        weekId: "w7",
        weekNum: 7,
        title: "Xử lý xung đột, Phản hồi (Feedback) & Câu điều kiện",
        lessons: [
          {
            id: "s1-b31", num: 31, skill: "Đọc & Từ vựng", tab: "view-vocab",
            title: "Xử lý bất đồng & Cụm từ giải quyết vấn đề",
            goal: "Học: jump to conclusions, move things forward, get in somebody's shoes, win-win scenario.",
            source: "Market Leader Pre-Inter Unit 10 (p.92)"
          },
          {
            id: "s1-b32", num: 32, skill: "Viết", tab: "view-write",
            title: "Email góp ý / phản hồi khéo léo (Constructive Feedback)",
            goal: "Dùng câu điều kiện loại 1 & 2 (If we..., we'll... / If we..., we'd...) để góp ý & thương lượng mềm mỏng.",
            source: "Market Leader Pre-Inter Unit 10 (p.94 & p.115)"
          },
          {
            id: "s1-b33", num: 33, skill: "Nói & Phát âm", tab: "view-quiz", review3: true,
            title: "Xoa dịu căng thẳng trong đàm phán & ⭐ Kiểm tra 3 buổi (#11)",
            goal: "Dùng 'I see your point of view', 'A compromise could be to...' + Quiz ôn câu điều kiện.",
            source: "Market Leader Pre-Inter Unit 10 (p.95)"
          },
          {
            id: "s1-b34", num: 34, skill: "Nghe & Nói", tab: "view-speak",
            title: "Đọc số liệu, % và doanh thu chuẩn quốc tế (Dealing with numbers)",
            goal: "Đọc mượt số lớn, phần trăm, ngân sách ($1.8M, 2.5%, 1/3) khi báo cáo Marketing.",
            source: "Market Leader Pre-Inter Unit 11 (p.103)"
          },
          {
            id: "s1-b35", num: 35, skill: "Thực chiến", tab: "view-write",
            title: "Viết email báo cáo số liệu chiến dịch Marketing thật",
            goal: "Tóm tắt kết quả KPI/doanh số & đề xuất tối ưu cho tháng sau.",
            source: "Thực chiến công việc của Vann"
          }
        ]
      },
      {
        weekId: "w8",
        weekNum: 8,
        title: "Tổng ôn Chặng 1 & Đánh giá tốt nghiệp B1+ lên B2",
        lessons: [
          {
            id: "s1-b36", num: 36, skill: "Đánh giá", tab: "view-speak", review3: true, review12: true,
            title: "📊 ĐÁNH GIÁ ĐỊNH KỲ 12 BUỔI (#3) — Tổng kiểm tra Nói & Phát âm",
            goal: "Ghi âm thuyết trình 2 phút tổng hợp để so sánh trực tiếp với Bài 00B ban đầu!",
            source: "So sánh đối chứng với Bài 00B"
          },
          {
            id: "s1-b37", num: 37, skill: "Viết", tab: "view-write",
            title: "Tổng kiểm tra Viết Email & Content (Không còn lỗi Việt–Anh)",
            goal: "Viết 1 email hoàn chỉnh + 1 đoạn chat Slack đạt chuẩn ≥85/100 điểm.",
            source: "Express Series: English for Emails & Adaptive Coach"
          },
          {
            id: "s1-b38", num: 38, skill: "Từ vựng", tab: "view-vocab",
            title: "Quét sạch 100% thẻ Flashcard Chặng 1",
            goal: "Ôn lại toàn bộ thẻ chưa thuộc & tự đặt câu thật cho các cụm khó nhất.",
            source: "Sổ tay Từ vựng & 500 Collocation"
          },
          {
            id: "s1-b39", num: 39, skill: "Quiz", tab: "view-quiz", review3: true,
            title: "⭐ Kiểm tra tổng hợp cuối Chặng 1 (Quiz AI chuyên sâu)",
            goal: "Tạo bộ Quiz AI mới từ toàn bộ lỗi cũ để xác nhận đã vượt ngưỡng B1+.",
            source: "Quiz AI thích ứng"
          },
          {
            id: "s1-b40", num: 40, skill: "Tổng kết", tab: "view-speak",
            title: "🎉 Chốt Chặng 1 & Mở khóa Chặng 2 (Brand Marketing B2)",
            goal: "Tổng kết tiến bộ 4 kỹ năng sau 8 tuần và bước sang sách chuyên ngành Marketing!",
            source: "Lộ trình B1 → B2+ của Vann"
          }
        ]
      }
    ]
  },
  {
    stageId: "stage-2",
    badge: "Chặng 2 · Tuần 9–16",
    title: "Tăng tốc B1+ → B2 · Brand Marketing & Thuyết trình",
    goal: "Thuyết trình 2–3 phút trôi chảy, đọc nhanh tài liệu chuyên ngành Marketing, viết content & chat sắc sảo với đồng nghiệp/đối tác quốc tế.",
    weeks: [
      {
        weekId: "w9", weekNum: 9, title: "Branding & Positioning (Định vị thương hiệu)",
        summary: "5 buổi: Từ vựng Brand identity/equity · Đọc case study Marketing · Viết Brand brief ngắn · Thuyết trình định vị 2 phút · BBC 6-Min.",
        source: "English for Marketing and Advertising (Unit 1–2) & Business Vocabulary in Use Intermediate"
      },
      {
        weekId: "w10", weekNum: 10, title: "Market Research & Customer Insights (Nghiên cứu thị trường)",
        summary: "5 buổi: Từ vựng survey/focus group/insight · Đọc báo cáo khách hàng · Viết email tóm tắt insight · Nói trình bày số liệu · ⭐ Kiểm tra 3 buổi.",
        source: "English for Marketing and Advertising & Business Vocabulary in Use Intermediate"
      },
      {
        weekId: "w11", weekNum: 11, title: "Advertising & Media Planning (Quảng cáo & Kênh truyền thông)",
        summary: "5 buổi: Từ vựng ATL/BTL/digital ads · Viết brief gửi Agency · Thảo luận phân bổ kênh · Luyện nối âm (linking sounds) · 📊 Đánh giá 12 buổi.",
        source: "English for Marketing and Advertising & Pronunciation Pairs"
      },
      {
        weekId: "w12", weekNum: 12, title: "Content Marketing & Storytelling (Viết Content cuốn hút)",
        summary: "5 buổi: Cấu trúc Hook–Story–CTA · Sửa bài content tiếng Anh thật · Collocation tạo cảm xúc · Thuyết trình ý tưởng sáng tạo · BBC 6-Min.",
        source: "English for Marketing and Advertising & 500 Collocation"
      },
      {
        weekId: "w13", weekNum: 13, title: "Pricing, Promotions & Retail Campaigns (Khuyến mãi & Bán lẻ)",
        summary: "5 buổi: Từ vựng discounting/margin/POSM · Đọc bài retail strategy · Viết email chốt CTKM · Phản biện hiệu quả ngân sách · ⭐ Kiểm tra 3 buổi.",
        source: "Business Vocabulary in Use Intermediate & English for Marketing"
      },
      {
        weekId: "w14", weekNum: 14, title: "PR, Crisis & Event Management (Truyền thông & Xử lý khủng hoảng)",
        summary: "5 buổi: Viết thông cáo/email phản hồi sự cố · Giao tiếp báo chí & đối tác · Ngữ điệu nhấn trọng tâm khi thuyết trình · 📊 Đánh giá 12 buổi.",
        source: "English for Marketing and Advertising & BBC 6 Minute English"
      },
      {
        weekId: "w15", weekNum: 15, title: "Pitching & Persuasion (Thuyết phục sếp & Client)",
        summary: "5 buổi: Cấu trúc bài pitch 3 phút · Xử lý câu hỏi khó (Q&A) · Viết executive summary · Sửa phát âm nâng cao · ⭐ Kiểm tra 3 buổi.",
        source: "4 Công thức trả lời mạch lạc & Business Vocabulary in Use Intermediate"
      },
      {
        weekId: "w16", weekNum: 16, title: "Tổng kết Chặng 2 — Chạm chuẩn B2 Thực chiến",
        summary: "5 buổi: Đánh giá toàn diện 4 kỹ năng B2 (Nghe BBC không cần phụ đề, Đọc tài liệu Marketing nhanh, Viết Email/Content mượt, Thuyết trình 3 phút tự tin).",
        source: "Đánh giá định kỳ & Chuẩn bị lên Chặng 3"
      }
    ]
  },
  {
    stageId: "stage-3",
    badge: "Chặng 3 · Tuần 17–24",
    title: "Nâng cấp B2 → B2+ / C1 · Tự nhiên như người bản xứ",
    goal: "Dùng collocation nâng cao, diễn đạt sắc sảo & tinh tế trong đàm phán, lãnh đạo nhóm, thuyết trình cấp quản lý và viết content chuyên sâu.",
    weeks: [
      {
        weekId: "w17", weekNum: 17, title: "Ngữ pháp sắc sảo B2 (Destination B2 — Phần 1)",
        summary: "5 buổi: Cấu trúc câu phức, đảo ngữ nhẹ, liên từ chuyển ý tinh tế giúp bài viết & thuyết trình lên tầm quản lý.",
        source: "Destination-B2-Grammar-and-Vocabulary.pdf"
      },
      {
        weekId: "w18", weekNum: 18, title: "Business Vocabulary Advanced — Chiến lược & Tăng trưởng",
        summary: "5 buổi: Từ vựng cấp quản lý về chiến lược kinh doanh, tăng trưởng bền vững & báo cáo ban giám đốc.",
        source: "Business_Vocabulary_In_Use_Advanced_2017.pdf"
      },
      {
        weekId: "w19", weekNum: 19, title: "English Collocations Advanced — Nói & Viết tự nhiên như bản xứ",
        summary: "5 buổi: Thay thế các cụm cơ bản bằng collocation B2+/C1 cực đắt trong email, bài pitch và content.",
        source: "Cambridge - English Collocations In Use [Advanced].pdf"
      },
      {
        weekId: "w20", weekNum: 20, title: "Đàm phán cấp cao & Xử lý tình huống phức tạp",
        summary: "5 buổi: Ngôn ngữ ngoại giao (hedging/diplomatic language), phản biện mềm dẻo & 📊 Đánh giá 12 buổi.",
        source: "Business Vocabulary in Use Advanced & Thực chiến công việc"
      },
      {
        weekId: "w21", weekNum: 21, title: "Thuyết trình truyền cảm hứng & Kể chuyện bằng dữ liệu",
        summary: "5 buổi: Nhịp điệu, điểm dừng (pausing), nhấn nhá giọng nói khi trình bày chiến lược Brand 3–5 phút.",
        source: "BBC 6 Minute English & Collocations in Use Advanced"
      },
      {
        weekId: "w22", weekNum: 22, title: "Viết Content & Thought Leadership tiếng Anh chuyên sâu",
        summary: "5 buổi: Viết bài chia sẻ góc nhìn ngành Retail/Marketing (LinkedIn post, báo cáo chiến lược, newsletter).",
        source: "Destination B2 & Collocations in Use Advanced"
      },
      {
        weekId: "w23", weekNum: 23, title: "Nghe hiểu tốc độ bản xứ & Phản xạ tranh luận không cần chuẩn bị",
        summary: "5 buổi: Phản xạ trả lời câu hỏi bất ngờ trong họp quốc tế + hoàn thiện 100% Sổ tay từ vựng cá nhân.",
        source: "BBC 6 Minute English & Destination C1-C2 (chọn lọc)"
      },
      {
        weekId: "w24", weekNum: 24, title: "🏆 Đánh giá tốt nghiệp B2+ — Tự tin làm việc môi trường quốc tế",
        summary: "5 buổi: Tổng đánh giá 4 kỹ năng B2+ (Thuyết trình 5 phút + Viết chiến lược + Đọc/Nghe tốc độ thực tế) & lập kế hoạch duy trì dài hạn.",
        source: "Toàn bộ hệ thống tự học của Vann"
      }
    ]
  }
];
