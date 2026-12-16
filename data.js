// =========================================================================
// DỮ LIỆU HỌC TẬP CÁ NHÂN HÓA CỦA VANN (Brand Manager — Retail)
// Đồng bộ từ: D:\1. ENGLISH\0. TU HOC TIENG ANH\
// Cập nhật lần cuối: 2026-12-16 (Sau Bài 00A & Bài 00B)
// =========================================================================

window.VANN_DATA = {
  profile: {
    name: "Vann",
    role: "Brand Manager · Retail",
    currentLevel: "B1+",
    targetLevel: "B2+",
    lastUpdated: "16/12/2026",
    lessonsCompleted: 2, // 00A + 00B
    nextLessonTitle: "Bài 01 — Viết Email công việc chuẩn quốc tế & Xóa lỗi Việt–Anh",
    review3Counter: 0, // 0/3 (bắt đầu đếm từ Bài 01)
    review12Counter: 0 // 0/12 (bắt đầu đếm từ Bài 01)
  },

  skills: [
    {
      id: "listening",
      name: "Nghe hiểu",
      en: "Listening",
      level: "B1+ vững",
      score: 76,
      color: "#0ea5e9",
      note: "Nắm ~90% ý chính & từ khóa công sở. Cần nghe sâu cụm thành ngữ."
    },
    {
      id: "reading",
      name: "Đọc chuyên ngành",
      en: "Reading",
      level: "B1+ / cận B2",
      score: 82,
      color: "#8b5cf6",
      note: "Đọc bài Marketing nhanh (~3 phút), hiểu chắc bối cảnh. Mở rộng từ B2."
    },
    {
      id: "writing",
      name: "Viết Email & Chat",
      en: "Writing",
      level: "B1 chắc",
      score: 64,
      color: "#f59e0b",
      note: "Ưu tiên #1: Bỏ mẫu câu Việt–Anh, chắc bị động, chia ngôi 3 & soát chính tả."
    },
    {
      id: "speaking",
      name: "Nói & Phát âm",
      en: "Speaking",
      level: "B1 chắc",
      score: 66,
      color: "#10b981",
      note: "Ưu tiên #1: Âm cuối (-s/-d/-p), âm /θ/, trọng âm từ dài & cấu trúc song song."
    }
  ],

  flashcards: [
    {
      id: "fc-1",
      phrase: "get a better idea of sth",
      ipa: "/ɡet ə ˈbe.tər aɪˈdɪə əv/",
      stress: "get a BE-tter i-DEA of",
      meaning: "Hiểu rõ hơn về điều gì (tình hình, điểm mạnh/yếu, kế hoạch)",
      example: "Evaluating your progress regularly helps you get a better idea of your strengths.",
      exampleVi: "Đánh giá tiến độ thường xuyên giúp bạn hiểu rõ hơn điểm mạnh của mình.",
      tag: "Bài 00A · Nghe",
      source: "Market Leader Pre-Inter, CD1 Track 03"
    },
    {
      id: "fc-2",
      phrase: "resistant to sth",
      ipa: "/rɪˈzɪs.tənt tuː/",
      stress: "re-ZIS-tant to",
      meaning: "Kháng cự / 'lờn' / khó bị thuyết phục bởi điều gì",
      example: "Target customers are becoming more resistant to traditional ads.",
      exampleVi: "Khách hàng mục tiêu ngày càng khó bị thuyết phục bởi quảng cáo truyền thống.",
      tag: "Bài 00A · Marketing",
      source: "Cambridge Dictionary",
      sourceUrl: "https://dictionary.cambridge.org/dictionary/english/resistant"
    },
    {
      id: "fc-3",
      phrase: "regain the top spot",
      ipa: "/rɪˈɡeɪn ðə tɒp spɒt/",
      stress: "re-GAIN the TOP spot",
      meaning: "Giành lại vị trí số 1 / dẫn đầu thị trường",
      example: "The brand launched a new campaign to regain the top spot in retail.",
      exampleVi: "Thương hiệu tung chiến dịch mới để giành lại vị trí dẫn đầu ngành bán lẻ.",
      tag: "Bài 00A · Marketing",
      source: "Market Leader Pre-Inter, Unit 7 (p.65)"
    },
    {
      id: "fc-4",
      phrase: "visuals",
      ipa: "/ˈvɪʒ.u.əlz/",
      stress: "VI-zhuals (luôn số nhiều)",
      meaning: "Hình ảnh thiết kế, banner, ấn phẩm truyền thông (chuẩn Marketing hơn 'images')",
      example: "The visuals for tomorrow's launch post will be delayed by two days.",
      exampleVi: "Hình ảnh thiết kế cho bài đăng ra mắt ngày mai sẽ bị trễ 2 ngày.",
      tag: "Bài 00A · Mở rộng",
      source: "Sửa bài Email 3A"
    },
    {
      id: "fc-5",
      phrase: "launch post",
      ipa: "/lɔːntʃ pəʊst/",
      stress: "LAUNCH post",
      meaning: "Bài đăng ra mắt chiến dịch / sản phẩm (tự nhiên hơn 'launching post')",
      example: "Alex just asked for the final content of our launch post.",
      exampleVi: "Alex vừa hỏi nội dung cuối cùng của bài đăng ra mắt.",
      tag: "Bài 00A · Mở rộng",
      source: "Sửa bài Chat 3B"
    },
    {
      id: "fc-6",
      phrase: "stay on schedule",
      ipa: "/steɪ ɒn ˈskedʒ.uːl/",
      stress: "stay on SCHE-dule",
      meaning: "Giữ đúng tiến độ, không bị trễ kế hoạch",
      example: "To stay on schedule, I propose swapping it with an approved post.",
      exampleVi: "Để giữ đúng tiến độ, tôi đề xuất đổi sang một bài đã được duyệt.",
      tag: "Bài 00A · Công sở",
      source: "Sửa bài Email 3A"
    },
    {
      id: "fc-7",
      phrase: "propose swapping A with B",
      ipa: "/prəˈpəʊz ˈswɒp.ɪŋ/",
      stress: "pro-POSE SWOP-ping (+ V-ing!)",
      meaning: "Đề xuất hoán đổi/thay thế A bằng B (lưu ý: sau propose dùng V-ing)",
      example: "I propose swapping Tuesday's post with the backup visual.",
      exampleVi: "Tôi đề xuất đổi bài đăng thứ Ba sang hình ảnh dự phòng.",
      tag: "Bài 00A · Ngữ pháp",
      source: "Cambridge Dictionary",
      sourceUrl: "https://dictionary.cambridge.org/dictionary/english/propose"
    },
    {
      id: "fc-8",
      phrase: "finalized and approved",
      ipa: "/ˈfaɪ.nəl.aɪzd ənd əˈpruːvd/",
      stress: "FI-na-lized and a-PROOVD",
      meaning: "Đã hoàn thiện bản cuối và được phê duyệt (chuẩn công sở hơn 'confirmed')",
      example: "The backup post is already finalized and approved by the team.",
      exampleVi: "Bài dự phòng đã được hoàn thiện và team phê duyệt xong rồi.",
      tag: "Bài 00A · Công sở",
      source: "Sửa bài Email 3A"
    },
    {
      id: "fc-9",
      phrase: "go ahead with sth",
      ipa: "/ɡəʊ əˈhed wɪð/",
      stress: "go a-HEAD with",
      meaning: "Tiến hành / bắt tay triển khai phương án nào đó",
      example: "Please let me know if you're happy for us to go ahead with this plan.",
      exampleVi: "Hãy cho tôi biết nếu bạn đồng ý để chúng tôi tiến hành phương án này.",
      tag: "Bài 00A · Email",
      source: "Sửa bài Email 3A"
    },
    {
      id: "fc-10",
      phrase: "jump on a quick call",
      ipa: "/dʒʌmp ɒn ə kwɪk kɔːl/",
      stress: "JUMP on a QUICK call",
      meaning: "Gọi nhanh một cuộc điện thoại / meeting để trao đổi",
      example: "Happy to jump on a quick call if you'd like to discuss further.",
      exampleVi: "Mình sẵn sàng gọi trao đổi nhanh nếu bạn muốn bàn thêm.",
      tag: "Bài 00A · Giao tiếp",
      source: "Sửa bài Email 3A"
    },
    {
      id: "fc-11",
      phrase: "Have you had a chance to look at...?",
      ipa: "/hæv juː hæd ə tʃæns tuː lʊk æt/",
      stress: "had a CHANCE to LOOK at",
      meaning: "'Bạn đã có dịp xem qua... chưa?' — Hỏi nhắc tiến độ cực lịch sự",
      example: "Hey Ben, have you had a chance to look at the draft I sent yesterday?",
      exampleVi: "Ben ơi, bạn đã kịp xem bản nháp mình gửi hôm qua chưa?",
      tag: "Bài 00A · Chat",
      source: "Sửa bài Chat 3B"
    },
    {
      id: "fc-12",
      phrase: "go live",
      ipa: "/ɡəʊ laɪv/",
      stress: "go LIVE",
      meaning: "Lên sóng / đăng tải chính thức (bài post, chiến dịch, website)",
      example: "We need Alex's approval before the campaign goes live.",
      exampleVi: "Chúng ta cần sếp Alex duyệt trước khi chiến dịch lên sóng.",
      tag: "Bài 00A · Marketing",
      source: "Cambridge Dictionary",
      sourceUrl: "https://dictionary.cambridge.org/dictionary/english/go-live"
    },
    {
      id: "fc-13",
      phrase: "retail sector",
      ipa: "/ˈriː.teɪl ˈsek.tər/",
      stress: "REE-tail SEK-ter",
      meaning: "Ngành bán lẻ (chuyên nghiệp hơn 'retail category' khi giới thiệu lĩnh vực)",
      example: "I'm a Brand Manager working in the retail sector.",
      exampleVi: "Tôi là Quản lý nhãn hàng làm việc trong ngành bán lẻ.",
      tag: "Bài 00B · Nói",
      source: "Sửa bài Nói 00B"
    },
    {
      id: "fc-14",
      phrase: "allocate budgets",
      ipa: "/ˈæl.ə.keɪt ˈbʌdʒ.ɪts/",
      stress: "A-lo-cate BU-dgets",
      meaning: "Phân bổ ngân sách",
      example: "My main tasks include building plans and allocating budgets.",
      exampleVi: "Nhiệm vụ chính của tôi gồm lập kế hoạch và phân bổ ngân sách.",
      tag: "Bài 00B · Brand",
      source: "Bài Nói 00B"
    },
    {
      id: "fc-15",
      phrase: "on a daily / weekly basis",
      ipa: "/ɒn ə ˈdeɪ.li ˈbeɪ.sɪs/",
      stress: "on a DAY-ly BAY-sis",
      meaning: "Hàng ngày / hàng tuần (tự nhiên hơn 'in a day or in a week')",
      example: "I align with my team on their priorities on a weekly basis.",
      exampleVi: "Tôi thống nhất các đầu việc ưu tiên với team hàng tuần.",
      tag: "Bài 00B · Mở rộng",
      source: "Sửa bài Nói 00B"
    },
    {
      id: "fc-16",
      phrase: "day-to-day priorities",
      ipa: "/ˌdeɪ.təˈdeɪ praɪˈɒr.ə.tiz/",
      stress: "day-to-DAY pri-O-ri-ties",
      meaning: "Các đầu việc ưu tiên hàng ngày",
      example: "I guide my team on their day-to-day priorities.",
      exampleVi: "Tôi định hướng cho team các công việc ưu tiên hàng ngày.",
      tag: "Bài 00B · Quản lý",
      source: "Sửa bài Nói 00B"
    },
    {
      id: "fc-17",
      phrase: "come up with ideas",
      ipa: "/kʌm ʌp wɪð aɪˈdɪəz/",
      stress: "come UP with i-DEAS",
      meaning: "Nghĩ ra / nảy ra ý tưởng (tự nhiên hơn 'create ideas')",
      example: "We brainstorm to come up with fresh ideas for the key visual.",
      exampleVi: "Chúng tôi họp ý tưởng để nghĩ ra hướng mới cho hình ảnh chủ đạo.",
      tag: "Bài 00B · Sáng tạo",
      source: "Sửa bài Nói 00B"
    },
    {
      id: "fc-18",
      phrase: "room for creativity",
      ipa: "/ruːm fɔːr ˌkriː.eɪˈtɪv.ə.ti/",
      stress: "ROOM for cre-a-TI-vi-ty",
      meaning: "Không gian để sáng tạo",
      example: "What I love about my role is that it gives me room for creativity.",
      exampleVi: "Điều tôi thích ở công việc này là nó cho tôi không gian sáng tạo.",
      tag: "Bài 00B · Nói",
      source: "Sửa bài Nói 00B"
    },
    {
      id: "fc-19",
      phrase: "doubt myself",
      ipa: "/daʊt maɪˈself/",
      stress: "DOUT my-SELF (chữ 'b' CÂM!)",
      meaning: "Nghi ngờ bản thân / mất tự tin vào khả năng của mình",
      example: "Sometimes I doubt myself when a campaign doesn't hit the KPI.",
      exampleVi: "Đôi khi tôi tự nghi ngờ bản thân khi chiến dịch không đạt KPI.",
      tag: "Bài 00B · Cảm xúc",
      source: "Cambridge Dictionary",
      sourceUrl: "https://dictionary.cambridge.org/dictionary/english/doubt"
    },
    {
      id: "fc-20",
      phrase: "hit a creative block",
      ipa: "/hɪt ə kriˈeɪ.tɪv blɒk/",
      stress: "HIT a cre-A-tive BLOCK",
      meaning: "Bị bí ý tưởng sáng tạo (cụm cực đắt cho dân Brand/Content!)",
      example: "I usually take a short walk whenever I hit a creative block.",
      exampleVi: "Tôi thường đi dạo một chút mỗi khi bị bí ý tưởng.",
      tag: "Bài 00B · Marketing",
      source: "Sửa bài Nói 00B"
    }
  ],

  quizzes: [
    {
      id: "q-1",
      category: "Sửa lỗi Việt–Anh",
      wrongSentence: "If you're OK with this solution, please help confirm in this email to proceed.",
      prompt: "Câu nào dưới đây tự nhiên và chuẩn công sở quốc tế nhất để thay cho 'please help confirm'?",
      options: [
        "Please help me confirm in this email to proceed.",
        "Could you please confirm by the end of today so we can proceed?",
        "Please help confirming this email so we proceed.",
        "If OK, help confirm in email to proceed."
      ],
      correctIndex: 1,
      explanation: "Người bản xứ không dùng 'please help + V' để nhờ sếp duyệt. Hãy dùng 'Could you please confirm... so we can proceed?' vừa lịch sự vừa chuyên nghiệp!",
      source: "Bài 00A · Email 3A"
    },
    {
      id: "q-2",
      category: "Chủ động vs. Bị động",
      wrongSentence: "We have another post which can be replaced on our fanpage and don't affact our plan.",
      prompt: "Chọn câu sửa đúng cả nghĩa chủ động lẫn chia động từ:",
      options: [
        "We have another post that can replace it and won't affect our plan.",
        "We have another post which can be replaced it and doesn't affect our plan.",
        "We have another post that can replacing it and don't affect our plan.",
        "We have another post which can replaced and won't affact our plan."
      ],
      correctIndex: 0,
      explanation: "'can be replaced' = có thể BỊ thay thế (ngược nghĩa!). Muốn nói bài mới thay thế cho bài cũ phải dùng chủ động 'can replace it', kèm 'won't affect' (chú ý chính tả affect!).",
      source: "Bài 00A · Email 3A"
    },
    {
      id: "q-3",
      category: "Cấu trúc 'need sb to V'",
      wrongSentence: "I need to list down highlighted part that we need Alex confirm.",
      prompt: "Chọn cách viết chuẩn ngữ pháp và tự nhiên nhất:",
      options: [
        "I need to list down the key points that we need Alex confirming.",
        "I need to list the key points that we need Alex to confirm.",
        "I need to list down key points that we need Alex confirm.",
        "I need list the key points that we need Alex to confirm."
      ],
      correctIndex: 1,
      explanation: "Cấu trúc bắt buộc: need + someone + TO + V ('need Alex to confirm'). Ngoài ra dùng 'list' hoặc 'highlight' gọn và chuẩn hơn 'list down'.",
      source: "Cambridge Dictionary — need",
      sourceUrl: "https://dictionary.cambridge.org/dictionary/english/need"
    },
    {
      id: "q-4",
      category: "Chia ngôi thứ 3 số ít",
      wrongSentence: "Alex've just asked me for the content of launching post.",
      prompt: "Chọn câu đúng ngữ pháp & dùng từ chuẩn Marketing:",
      options: [
        "Alex've just asked me for the launch post content.",
        "Alex has just asked me for the launch post content.",
        "Alex have just asked me for the launching post content.",
        "Alex is just asked me for the launch post content."
      ],
      correctIndex: 1,
      explanation: "Alex là ngôi thứ 3 số ít nên bắt buộc dùng 'Alex has' (hoặc viết tắt 'Alex's'), KHÔNG dùng 'Alex've'. Và 'launch post' tự nhiên hơn 'launching post'.",
      source: "Bài 00A · Chat 3B"
    },
    {
      id: "q-5",
      category: "Cấu trúc song song khi nói",
      wrongSentence: "My main tasks are making the plan, allocate budget, working with my team...",
      prompt: "Chọn câu có cấu trúc liệt kê song song (Parallel Structure) chính xác:",
      options: [
        "My main tasks are making plans, allocate budgets, and work with my team.",
        "My main tasks are make plans, allocating budgets, and working with my team.",
        "My main tasks are making plans, allocating budgets, and guiding my team.",
        "My main tasks are to making plans, allocating budgets, and guide my team."
      ],
      correctIndex: 2,
      explanation: "Khi liệt kê sau 'are', nếu mục đầu tiên dùng V-ing ('making') thì các mục sau đều phải dùng V-ing ('allocating', 'guiding') để câu nói mượt và chuẩn B2!",
      source: "Bài 00B · Nói Phần 2"
    },
    {
      id: "q-6",
      category: "Phân biệt từ dễ nhầm",
      wrongSentence: "Sometimes I fell down about myself when I get stuck.",
      prompt: "Muốn nói 'Đôi khi tôi tự nghi ngờ bản thân khi bị bí ý tưởng', câu nào chuẩn nhất?",
      options: [
        "Sometimes I fell down about myself when I get stuck.",
        "Sometimes I doubt myself when I hit a creative block.",
        "Sometimes I feel down myself when I hit a creative block.",
        "Sometimes I fall down about myself when I stuck."
      ],
      correctIndex: 1,
      explanation: "'fell down' là quá khứ của té ngã! Muốn nói 'nghi ngờ bản thân' hãy dùng 'doubt myself' (chữ 'b' câm: /daʊt/), kết hợp 'hit a creative block' siêu chất dân Marketing.",
      source: "Cambridge Dictionary — doubt",
      sourceUrl: "https://dictionary.cambridge.org/dictionary/english/doubt"
    },
    {
      id: "q-7",
      category: "Từ vựng Marketing thực chiến",
      wrongSentence: "Khách hàng ngày càng 'lờn' với quảng cáo truyền thống.",
      prompt: "Điền cụm từ chuẩn từ Bài 00A: 'Every target group is becoming more ______ traditional advertising.'",
      options: [
        "resistant to",
        "resistant with",
        "regaining to",
        "swapping with"
      ],
      correctIndex: 0,
      explanation: "'resistant TO something' = kháng cự / miễn nhiễm / khó bị thuyết phục bởi điều gì. Chú ý giới từ đi kèm luôn là 'to'!",
      source: "Cambridge Dictionary — resistant",
      sourceUrl: "https://dictionary.cambridge.org/dictionary/english/resistant"
    },
    {
      id: "q-8",
      category: "Ngữ pháp sau 'propose'",
      wrongSentence: "Đề xuất đổi bài đăng ngày mai sang một bài đã duyệt sẵn.",
      prompt: "Hoàn thành câu email chuẩn: 'To stay on schedule, I propose ______ it with an approved post.'",
      options: [
        "swap",
        "swapping",
        "to swapping",
        "swapped"
      ],
      correctIndex: 1,
      explanation: "Cấu trúc: 'propose + V-ing' (đề xuất làm gì). 'I propose swapping it with...' nghe cực kỳ gọn và chuyên nghiệp trong email!",
      source: "Cambridge Dictionary — propose",
      sourceUrl: "https://dictionary.cambridge.org/dictionary/english/propose"
    }
  ],

  pronunciationDrills: [
    {
      id: "pr-1",
      word: "category",
      ipa: "/ˈkæt.ə.ɡri/",
      stress: "CA-te-go-ry (nhấn âm 1!)",
      commonMistake: "Hay nhấn nhầm sang âm 2 (ca-TE-go-ry)",
      tip: "Đọc mạnh dứt khoát âm đầu 'CA', các âm sau lướt nhẹ nhanh.",
      sampleSentence: "I work in the retail category.",
      sourceUrl: "https://dictionary.cambridge.org/dictionary/english/category"
    },
    {
      id: "pr-2",
      word: "Thursday",
      ipa: "/ˈθɜːrz.deɪ/",
      stress: "THURS-day (âm /θ/)",
      commonMistake: "Dễ đọc nghiêng sang âm /t/ (Tursday)",
      tip: "Đặt nhẹ đầu lưỡi ra giữa 2 hàm răng trên–dưới, thổi luồng hơi mảnh (không rung cổ họng) rồi kéo lưỡi vào đọc 'ɜːrz'.",
      sampleSentence: "We need to launch the campaign before Thursday afternoon.",
      sourceUrl: "https://dictionary.cambridge.org/dictionary/english/thursday"
    },
    {
      id: "pr-3",
      word: "campaign",
      ipa: "/kæmˈpeɪn/",
      stress: "cam-PAIGN (nhấn âm 2, KHÔNG có 's'!)",
      commonMistake: "Dễ bị thêm dư âm /s/ thành 'campaigns' khi đọc số ít",
      tip: "Chữ 'g' câm. Kết thúc bằng âm mũi /n/ khép nhẹ, giữ lưỡi chạm chân răng trên và dừng lại — không xì hơi /s/.",
      sampleSentence: "We are launching a new marketing campaign.",
      sourceUrl: "https://dictionary.cambridge.org/dictionary/english/campaign"
    },
    {
      id: "pr-4",
      word: "ads",
      ipa: "/ædz/",
      stress: "ADZ (giữ âm /d/!)",
      commonMistake: "Rơi mất âm /d/ nghe thành 'as' (/æz/)",
      tip: "Chạm đầu lưỡi lên lợi trên để bật nhẹ âm /d/, sau đó mới rung nhẹ sang /z/.",
      sampleSentence: "Customers are resistant to traditional ads.",
      sourceUrl: "https://dictionary.cambridge.org/dictionary/english/ad"
    },
    {
      id: "pr-5",
      word: "sharp",
      ipa: "/ʃɑːrp/",
      stress: "SHARP (kết thúc bằng /p/)",
      commonMistake: "Hơi bật dư âm /t/ ở cuối thành 'sharpt'",
      tip: "Khép 2 môi lại và bật nhẹ 1 luồng hơi nhỏ cho âm /p/, không dùng đầu lưỡi.",
      sampleSentence: "The visuals look really sharp and fresh.",
      sourceUrl: "https://dictionary.cambridge.org/dictionary/english/sharp"
    },
    {
      id: "pr-6",
      word: "doubt",
      ipa: "/daʊt/",
      stress: "DOUT (chữ 'b' CÂM hoàn toàn!)",
      commonMistake: "Dễ đọc theo mặt chữ hoặc nhầm với 'down'",
      tip: "Quên chữ 'b' đi! Đọc y như 'đao' + bật nhẹ âm /t/ ở cuối.",
      sampleSentence: "Sometimes I doubt myself when I hit a creative block.",
      sourceUrl: "https://dictionary.cambridge.org/dictionary/english/doubt"
    },
    {
      id: "pr-7",
      word: "strategic",
      ipa: "/strəˈtiː.dʒɪk/",
      stress: "stra-TE-gic (nhấn âm 2!)",
      commonMistake: "Dễ ngắt rời từng âm khi nói nhanh",
      tip: "Âm đầu 'stra' đọc nhẹ nhanh, kéo dài và nhấn mạnh vào 'TEE' (/tiː/), kết thúc gọn 'dʒɪk'.",
      sampleSentence: "My role combines creativity and strategic thinking.",
      sourceUrl: "https://dictionary.cambridge.org/dictionary/english/strategic"
    },
    {
      id: "pr-8",
      word: "tasks",
      ipa: "/tæsks/",
      stress: "TASKS (đủ âm cuối -s)",
      commonMistake: "Rơi âm '-s' cuối khi nói cụm 'my main tasks are...'",
      tip: "Đọc 'task' + xì nhẹ thêm 1 âm /s/ mảnh ở cuối, nối mượt sang chữ 'are'.",
      sampleSentence: "My main tasks are planning and allocating budgets.",
      sourceUrl: "https://dictionary.cambridge.org/dictionary/english/task"
    }
  ],

  roadmap: [
    {
      phase: "Bài 00A & 00B",
      title: "Đánh giá đầu vào 4 kỹ năng",
      status: "done",
      desc: "Đã hoàn thành! Xác định rõ: Nghe B1+, Đọc B1+/B2-, Viết B1, Nói B1."
    },
    {
      phase: "Giai đoạn 1 (Tháng 1–2)",
      title: "Xóa lỗi Việt–Anh & Chuẩn hóa Phát âm cốt lõi",
      status: "current",
      desc: "Ưu tiên kéo Viết Email/Chat & Phát âm (-s/-d/-p, /θ/, trọng âm) lên ngang Nghe–Đọc. Kiểm tra tổng hợp mỗi 3 buổi."
    },
    {
      phase: "Giai đoạn 2 (Tháng 3–4)",
      title: "Tăng tốc B1+ → B2: Thuyết trình & Brand Marketing",
      status: "upcoming",
      desc: "Thuyết trình 2–3 phút theo khung PREP, đọc & viết content Marketing sắc sảo, phản biện tự tin trong cuộc họp."
    },
    {
      phase: "Giai đoạn 3 (Tháng 5+)",
      title: "Nâng cấp B2+ / C1 — Tự nhiên như người bản xứ",
      status: "upcoming",
      desc: "Collocation nâng cao (Business Vocabulary Advanced & Collocations Advanced)."
    }
  ],

  writingPrompts: [
    {
      id: "wp-1",
      title: "Email báo trễ tiến độ & đề xuất phương án",
      level: "B1 → B2 · Email",
      scenario: "Agency gửi bản thiết kế Key Visual cho chiến dịch cuối tháng bị trễ 2 ngày. Hãy viết email ngắn (5–7 câu) gửi sếp Alex để báo tình hình, đề xuất phương án dự phòng để giữ đúng lịch (stay on schedule) và xin duyệt trước 5 giờ chiều.",
      targetPhrases: ["visuals", "stay on schedule", "propose swapping", "go ahead with"]
    },
    {
      id: "wp-2",
      title: "Tin nhắn Slack/Teams nhắc đồng nghiệp duyệt bài",
      level: "B1 → B2 · Chat",
      scenario: "Nhắn đồng nghiệp nước ngoài tên Sam hỏi lịch sự xem bạn ấy đã xem bản nháp bài đăng ra mắt (launch post) bạn gửi hôm qua chưa, và nhờ góp ý trước 3 giờ chiều để kịp lên sóng (go live).",
      targetPhrases: ["Have you had a chance to look at", "launch post", "I'd really appreciate your feedback", "go live"]
    },
    {
      id: "wp-3",
      title: "Tự do: Dán Email / Chat / Content công việc thật của bạn",
      level: "Thực chiến 100%",
      scenario: "Bạn có email, tin nhắn hoặc đoạn content Marketing thật cần gửi hôm nay? Cứ gõ hoặc dán vào đây để AI sửa 2 mức và rút ra bài học từ chính công việc thật của bạn!",
      targetPhrases: []
    }
  ],

  speakingPrompts: [
    {
      id: "sp-1",
      title: "Thuyết trình ngắn 1 phút: Giới thiệu công việc Brand Manager",
      level: "Bài 00B · Phản xạ",
      scenario: "Nói lại bản nâng cấp giới thiệu công việc của bạn trong ngành bán lẻ (retail sector): nhiệm vụ chính (lập kế hoạch, phân bổ ngân sách, dẫn dắt team) và điều bạn yêu thích nhất. Chú ý sửa âm cuối (-s/-d/-p) và trọng âm CA-te-go-ry, stra-TE-gic!",
      focusErrors: ["CA-te-go-ry", "tasks / budgets / members", "I work (không nói I working)", "cấu trúc song song V-ing"]
    },
    {
      id: "sp-2",
      title: "Họp team Marketing: Đề xuất đổi hướng quảng cáo",
      level: "B1+ → B2 · Thuyết trình",
      scenario: "Trong cuộc họp 1 phút, hãy trình bày theo khung PREP (Ý chính → Lý do → Ví dụ → Chốt lại): Khách hàng đang ngày càng 'lờn' với quảng cáo truyền thống (resistant to traditional ads), bạn đề xuất thử KOL / nội dung kể chuyện (storytelling).",
      focusErrors: ["resistant to", "ads (/ædz/)", "campaign (/kæmˈpeɪn/ không có s)", "Thursday (/θ/)"]
    },
    {
      id: "sp-3",
      title: "Nói tự do về bất kỳ chủ đề công việc / đời sống nào",
      level: "Tự do 100%",
      scenario: "Bấm nút ghi âm và nói 30 giây – 2 phút về ngày hôm nay của bạn hoặc 1 ý tưởng chiến dịch bạn đang ấp ủ. AI sẽ nghe trực tiếp giọng bạn, bắt lỗi phát âm và sửa 2 mức!",
      focusErrors: ["Phát âm âm cuối", "Trọng âm từ dài", "Ngữ điệu tự nhiên"]
    }
  ],

  // Câu lệnh 1-chạm để Vann copy dán sang app Gemini Miễn phí trên điện thoại (luyện nói Live 24/24 không tốn token ở Antigravity!)
  aiTutorPrompt: `Hãy đóng vai gia sư tiếng Anh cá nhân của tôi (tên tôi là Vann, Brand Manager ngành Retail).
- Trình độ hiện tại: Nghe B1+, Đọc B1+/cận B2, Viết B1, Nói & Phát âm B1. Mục tiêu lên B2+ phục vụ công việc Marketing/Brand và giao tiếp hàng ngày.
- Quy tắc dạy BẮT BUỘC:
  1. Giải thích bằng tiếng Việt ngắn gọn, dễ hiểu; thực hành bằng tiếng Anh thực chiến công sở/Marketing.
  2. Khi sửa bài nói/viết của tôi, luôn gạch bỏ chỗ sai và sửa theo 2 mức: (1) Đúng ngữ pháp & (2) Tự nhiên, chuyên nghiệp hơn.
  3. Chú ý nhắc tôi sửa các lỗi hay mắc: mẫu câu Việt-Anh (please help confirm, list down), thiếu 'to' trong 'need sb to V', chia ngôi 3 số ít, cấu trúc song song khi liệt kê, âm cuối (-s/-d/-p), âm /θ/ và trọng âm từ dài (CA-te-go-ry, stra-TE-gic).
  4. Tuyệt đối KHÔNG bịa thông tin, nếu giải thích kiến thức mở rộng phải chính xác theo chuẩn Cambridge/Oxford (không dùng Wikipedia).
  5. Cuối buổi tổng hợp ngắn các từ vựng/cụm từ mở rộng hay rút ra từ phần sửa bài để tôi lưu lại.
Bây giờ hãy chào tôi bằng tiếng Anh thật thân thiện và hỏi hôm nay tôi muốn luyện nói tình huống Marketing nào hay muốn sửa email/content nào nhé!`
};
