// Nội dung bài. Mỗi buổi học thêm một ngày mới vào DAYS, bài cũ giữ nguyên.
// say: câu cho máy đọc (viết bằng chữ Hàn để đọc đúng). ans: đáp án hiển thị.
window.DAYS = [
{
  id: "d1",
  label: "Ngày 1",
  date: "CN 13/12/2026",
  title: "하루 일과 · Thời gian và từ để hỏi",
  book: "Sách EPS quyển 1, bài 5–6",
  goal: "Nghe là nhận ra giờ, thứ, ngày tháng; nhớ từ để hỏi; phân biệt 에 và 에서; nghe và chép được câu hỏi đáp như “어제 뭐 했어요? 몇 시에?”.",
  parts: [
    {
      id: "p1", type: "inkList", cols: 2,
      title: "Phần 1 · Nghe giờ, viết số",
      note: "Nghe rồi viết giờ bằng số, ví dụ 7:30. Giờ đọc bằng số thuần Hàn (한, 두, 세…), phút đọc bằng số Hán Hàn (십, 이십…). 반 = 30 phút.",
      items: [
        {say:"열두 시 반", ans:"12:30"},
        {say:"열두 시 사십오 분", ans:"12:45"},
        {say:"한 시 반", ans:"1:30"},
        {say:"두 시 십오 분", ans:"2:15"},
        {say:"세 시 사십오 분", ans:"3:45"},
        {say:"네 시 반", ans:"4:30"},
        {say:"다섯 시 이십 분", ans:"5:20"},
        {say:"여섯 시 반", ans:"6:30"},
        {say:"일곱 시 사십 분", ans:"7:40"},
        {say:"여덟 시 반", ans:"8:30"},
        {say:"아홉 시 십오 분", ans:"9:15"},
        {say:"열 시 반", ans:"10:30"},
        {say:"열한 시 사십오 분", ans:"11:45"},
        {say:"오전 일곱 시 반", ans:"7:30 sáng (오전)"},
        {say:"오후 세 시 반", ans:"3:30 chiều (오후)"},
        {say:"아침 여섯 시 십 분", ans:"6:10 sáng (아침)"},
        {say:"저녁 여덟 시 사십오 분", ans:"8:45 tối (저녁)"},
        {say:"밤 열한 시 반", ans:"11:30 đêm (밤)"},
        {say:"오후 두 시 오십오 분", ans:"2:55 chiều (오후)"},
        {say:"새벽 네 시 오십 분", ans:"4:50 rạng sáng (새벽)"}
      ]
    },
    {
      id: "p2", type: "inkList", cols: 1,
      title: "Phần 2 · Thứ, ngày, tháng",
      note: "Nghe cả cụm, viết lại bằng số và chữ Hàn, ví dụ 12월 13일 일요일. Chú ý: tháng 6 là 유월, tháng 10 là 시월.",
      items: [
        {say:"십삼일 일요일", ans:"13일 일요일"},
        {say:"일일 목요일", ans:"1일 목요일"},
        {say:"십오일 월요일", ans:"15일 월요일"},
        {say:"이십칠일 금요일", ans:"27일 금요일"},
        {say:"칠일 금요일", ans:"7일 금요일"},
        {say:"이십이일 수요일", ans:"22일 수요일"},
        {say:"십이월 십삼일 일요일", ans:"12월 13일 일요일"},
        {say:"유월 십오일 월요일", ans:"6월 15일 월요일"},
        {say:"시월 구일 금요일", ans:"10월 9일 금요일"},
        {say:"삼월 이십칠일 금요일", ans:"3월 27일 금요일"},
        {say:"오월 이십일 수요일", ans:"5월 20일 수요일"},
        {say:"시월 십칠일 토요일", ans:"10월 17일 토요일"},
        {say:"이월 십사일 토요일", ans:"2월 14일 토요일"},
        {say:"십일월 삼십일 월요일", ans:"11월 30일 월요일"},
        {say:"유월 육일 토요일", ans:"6월 6일 토요일"},
        {say:"오늘은 십이월 십삼일 일요일이에요.", ans:"오늘은 12월 13일 일요일이에요."},
        {say:"제 생일은 시월 십일이에요.", ans:"제 생일은 10월 10일이에요."},
        {say:"내일은 유월 이십육일 금요일이에요.", ans:"내일은 6월 26일 금요일이에요."},
        {say:"구월 십일일 금요일에 시장에 가요.", ans:"9월 11일 금요일에 시장에 가요."},
        {say:"십이월 이십사일 목요일에 친구를 만나요.", ans:"12월 24일 목요일에 친구를 만나요."}
      ]
    },
    {
      id: "p3", type: "choice",
      title: "Phần 3 · Từ để hỏi",
      note: "Bấm nghe câu hỏi, rồi chọn từ để hỏi đúng.",
      bank: [["뭐","cái gì"],["누구","ai"],["언제","khi nào"],["어디","ở đâu"],["몇","mấy"],["무슨","gì (+ danh từ)"],["어느","nào"]],
      opts: ["뭐","누구","언제","어디","몇","무슨","어느"],
      items: [
        {pre:"", post:" 시에 일어나요?", ans:"몇", say:"몇 시에 일어나요?"},
        {pre:"어제 ", post:" 했어요?", ans:"뭐", say:"어제 뭐 했어요?"},
        {pre:"", post:"에서 운동해요?", ans:"어디", say:"어디에서 운동해요?"},
        {pre:"생일이 ", post:"예요?", ans:"언제", say:"생일이 언제예요?"},
        {pre:"오늘이 ", post:" 요일이에요?", ans:"무슨", say:"오늘이 무슨 요일이에요?"},
        {pre:"", post:" 나라 사람이에요?", ans:"어느", say:"어느 나라 사람이에요?"},
        {pre:"이 사람은 ", post:"예요?", ans:"누구", say:"이 사람은 누구예요?"}
      ]
    },
    {
      id: "p4", type: "inkList", cols: 1, tall: true,
      title: "Phần 4 · Nghe và chép lại hỏi đáp",
      note: "Mỗi câu có 2 người nói: 가 hỏi, 나 trả lời. Nghe rồi chép lại cả hai câu. Nghe nhiều lần cũng được, cố gắng không mở chữ.",
      items: [
        {say:["지금 몇 시예요?","오후 세 시 반이에요."], ans:"가: 지금 몇 시예요?\n나: 오후 세 시 반이에요."},
        {say:["몇 시에 일어나요?","아침 여섯 시 반에 일어나요."], ans:"가: 몇 시에 일어나요?\n나: 아침 여섯 시 반에 일어나요."},
        {say:["어제 뭐 했어요?","공원에서 운동했어요."], ans:"가: 어제 뭐 했어요?\n나: 공원에서 운동했어요."},
        {say:["생일이 언제예요?","시월 구일이에요."], ans:"가: 생일이 언제예요?\n나: 10월 9일이에요."},
        {say:["오늘이 무슨 요일이에요?","일요일이에요."], ans:"가: 오늘이 무슨 요일이에요?\n나: 일요일이에요."},
        {say:["주말에 어디에 가요?","시장에 가요."], ans:"가: 주말에 어디에 가요?\n나: 시장에 가요."},
        {say:["몇 시에 퇴근해요?","저녁 여섯 시에 퇴근해요."], ans:"가: 몇 시에 퇴근해요?\n나: 저녁 여섯 시에 퇴근해요."},
        {say:["어느 나라 사람이에요?","베트남 사람이에요."], ans:"가: 어느 나라 사람이에요?\n나: 베트남 사람이에요."},
        {say:["어제 누구를 만났어요?","친구를 만났어요."], ans:"가: 어제 누구를 만났어요?\n나: 친구를 만났어요."},
        {say:["내일 몇 시에 회사에 가요?","여덟 시 반에 가요."], ans:"가: 내일 몇 시에 회사에 가요?\n나: 여덟 시 반에 가요."}
      ]
    },
    {
      id: "p5", type: "compose",
      title: "Phần 5 · Một ngày của Carlo",
      note: "Nhìn lịch, viết 6 câu với đuôi -(스)ㅂ니다. Ví dụ: 아침 7시에 일어납니다.",
      plan: [["7:00","일어나다"],["8:00","출근하다"],["12:00","점심을 먹다"],["18:00","퇴근하다"],["19:00","마트, 장을 보다"],["23:00","자다"]],
      ans: "아침 7시에 일어납니다.\n8시에 출근합니다.\n12시에 점심을 먹습니다.\n저녁 6시에 퇴근합니다.\n저녁 7시에 마트에서 장을 봅니다.\n밤 11시에 잡니다.",
      say: "아침 일곱 시에 일어납니다. 여덟 시에 출근합니다. 열두 시에 점심을 먹습니다. 저녁 여섯 시에 퇴근합니다. 저녁 일곱 시에 마트에서 장을 봅니다. 밤 열한 시에 잡니다."
    },
    {
      id: "p6", type: "choice",
      title: "Phần 6 · 에 hay 에서?",
      note: "",
      rule: [
        ["에서", "Nơi chốn + 에서 + động từ hành động: làm việc gì ở đâu.", "공원에서 운동해요. 식당에서 점심을 먹었어요."],
        ["에", "Nơi chốn + 에 + 있다 / 가다 / 오다: có mặt ở đâu, đi đâu, đến đâu.", "집에 있어요. 회사에 가요. 친구가 기숙사에 왔어요."]
      ],
      opts: ["에","에서"],
      items: [
        {pre:"공원", post:" 운동해요.", ans:"에서"},
        {pre:"회사", post:" 가요.", ans:"에"},
        {pre:"집", post:" 있어요.", ans:"에"},
        {pre:"식당", post:" 점심을 먹어요.", ans:"에서"},
        {pre:"기숙사", post:" 와요.", ans:"에"},
        {pre:"휴게실", post:" 쉬어요.", ans:"에서"},
        {pre:"마트", post:" 장을 봤어요.", ans:"에서"},
        {pre:"친구가 기숙사", post:" 왔어요.", ans:"에"},
        {pre:"도서관", post:" 한국어를 공부해요.", ans:"에서"},
        {pre:"내일 은행", post:" 가요.", ans:"에"},
        {pre:"방", post:" 텔레비전을 봐요.", ans:"에서"},
        {pre:"유수프 씨는 공원", post:" 있어요.", ans:"에"},
        {pre:"어제 영화관", post:" 영화를 봤어요.", ans:"에서"},
        {pre:"주말에 시장", post:" 가요?", ans:"에"},
        {pre:"카페", post:" 친구를 만나요.", ans:"에서"}
      ]
    }
  ]
},
{
  id: "d2",
  label: "Ngày 2",
  date: "T3 15/12/2026",
  title: "계절과 날씨 · Từ vựng mùa và thời tiết",
  book: "Sách EPS quyển 1, bài 7",
  goal: "Nghe là nhận ra và viết đúng từ vựng về mùa, thời tiết (봄, 여름, 가을, 겨울, 덥다, 춥다…); phân biệt 춥다 với 차갑다, 덥다 với 뜨겁다; nghe và chép được câu hỏi đáp “겨울은 어때요? 너무 추워요.”.",
  parts: [
    {
      id: "p1", type: "inkList", cols: 2,
      title: "Phần 1 · Nghe từ, viết chữ Hàn",
      note: "Nghe từ rồi viết bằng chữ Hàn. Chú ý 겨울 (mùa đông) đọc là “겨울”, không phải “거울”.",
      items: [
        {say:"계절", ans:"계절 · mùa"},
        {say:"날씨", ans:"날씨 · thời tiết"},
        {say:"봄", ans:"봄 · mùa xuân"},
        {say:"여름", ans:"여름 · mùa hè"},
        {say:"가을", ans:"가을 · mùa thu"},
        {say:"겨울", ans:"겨울 · mùa đông"},
        {say:"따뜻하다", ans:"따뜻하다 · ấm áp"},
        {say:"덥다", ans:"덥다 · nóng (trời)"},
        {say:"시원하다", ans:"시원하다 · mát mẻ"},
        {say:"춥다", ans:"춥다 · lạnh (trời)"},
        {say:"차갑다", ans:"차갑다 · lạnh (đồ vật, đồ uống)"},
        {say:"뜨겁다", ans:"뜨겁다 · nóng (đồ vật, đồ uống)"},
        {say:"쉽다", ans:"쉽다 · dễ"},
        {say:"어렵다", ans:"어렵다 · khó"},
        {say:"조금", ans:"조금 · một chút, hơi"},
        {say:"너무", ans:"너무 · quá, rất"}
      ]
    },
    {
      id: "p2", type: "choice",
      title: "Phần 2 · Nghe từ, chọn nghĩa",
      note: "Bấm nghe từ, rồi chọn nghĩa tiếng Việt đúng. Cẩn thận các cặp dễ nhầm: 춥다 / 차갑다, 덥다 / 뜨겁다.",
      opts: [],
      items: [
        {pre:"", post:"", say:"겨울", ans:"mùa đông", opts:["mùa thu","mùa đông","mùa hè","mùa xuân"]},
        {pre:"", post:"", say:"춥다", ans:"lạnh (trời)", opts:["lạnh (đồ vật)","nóng (trời)","lạnh (trời)","mát mẻ"]},
        {pre:"", post:"", say:"뜨겁다", ans:"nóng (đồ vật)", opts:["nóng (trời)","nóng (đồ vật)","ấm áp","lạnh (đồ vật)"]},
        {pre:"", post:"", say:"가을", ans:"mùa thu", opts:["mùa đông","mùa xuân","mùa thu","mùa hè"]},
        {pre:"", post:"", say:"시원하다", ans:"mát mẻ", opts:["ấm áp","mát mẻ","khó","lạnh (trời)"]},
        {pre:"", post:"", say:"차갑다", ans:"lạnh (đồ vật)", opts:["lạnh (trời)","nóng (đồ vật)","mát mẻ","lạnh (đồ vật)"]},
        {pre:"", post:"", say:"여름", ans:"mùa hè", opts:["mùa hè","mùa xuân","mùa đông","mùa thu"]},
        {pre:"", post:"", say:"덥다", ans:"nóng (trời)", opts:["nóng (đồ vật)","lạnh (trời)","nóng (trời)","dễ"]},
        {pre:"", post:"", say:"어렵다", ans:"khó", opts:["dễ","khó","quá, rất","ấm áp"]},
        {pre:"", post:"", say:"따뜻하다", ans:"ấm áp", opts:["mát mẻ","nóng (trời)","ấm áp","lạnh (trời)"]},
        {pre:"", post:"", say:"쉽다", ans:"dễ", opts:["khó","dễ","một chút","mùa"]},
        {pre:"", post:"", say:"날씨", ans:"thời tiết", opts:["mùa","thời tiết","mùa xuân","hôm nay"]}
      ]
    },
    {
      id: "p3", type: "inkList", cols: 1,
      title: "Phần 3 · Nghe câu ngắn, chép lại",
      note: "Nghe rồi chép lại cả câu. 덥다 → 더워요, 춥다 → 추워요, 차갑다 → 차가워요 (ㅂ đổi thành 우).",
      items: [
        {say:"너무 추워요.", ans:"너무 추워요."},
        {say:"조금 더워요.", ans:"조금 더워요."},
        {say:"가을은 시원해요.", ans:"가을은 시원해요."},
        {say:"봄은 따뜻해요.", ans:"봄은 따뜻해요."},
        {say:"물이 차가워요.", ans:"물이 차가워요."},
        {say:"커피가 뜨거워요.", ans:"커피가 뜨거워요."},
        {say:"한국어 공부가 쉬워요.", ans:"한국어 공부가 쉬워요."},
        {say:"영어 공부가 너무 어려워요.", ans:"영어 공부가 너무 어려워요."},
        {say:"겨울은 너무 추워요.", ans:"겨울은 너무 추워요."},
        {say:"여름은 너무 더워요.", ans:"여름은 너무 더워요."}
      ]
    },
    {
      id: "p4", type: "inkList", cols: 1, tall: true,
      title: "Phần 4 · Nghe và chép lại hỏi đáp",
      note: "가 hỏi, 나 trả lời. Nghe rồi chép lại cả hai câu. Nghe nhiều lần cũng được, cố gắng không mở chữ.",
      items: [
        {say:["무슨 계절이에요?","겨울이에요."], ans:"가: 무슨 계절이에요?\n나: 겨울이에요."},
        {say:["겨울은 어때요?","너무 추워요."], ans:"가: 겨울은 어때요?\n나: 너무 추워요."},
        {say:["주스는 어때요?","너무 차가워요."], ans:"가: 주스는 어때요?\n나: 너무 차가워요."},
        {say:["오늘은 날씨가 어때요?","너무 더워요."], ans:"가: 오늘은 날씨가 어때요?\n나: 너무 더워요."},
        {say:["가을은 날씨가 어때요?","시원해요."], ans:"가: 가을은 날씨가 어때요?\n나: 시원해요."},
        {say:["한국어 공부는 어때요?","조금 어려워요."], ans:"가: 한국어 공부는 어때요?\n나: 조금 어려워요."}
      ]
    }
  ]
},
{
  id: "d3",
  label: "Ngày 3",
  date: "T5 17/12/2026",
  title: "날씨와 ‘안’ · Thời tiết và câu phủ định",
  book: "Sách EPS quyển 1, bài 7 (trang 111–115)",
  goal: "Nghe và viết đúng từ vựng thời tiết (맑다, 흐리다, 비가 오다, 바람이 불다…); chia đúng đuôi 아요/어요; nói câu phủ định bằng 2 cách: 안 + động từ và động từ + 지 않아요; nhớ 공부 안 해요, không nói 안 공부해요.",
  parts: [
    {
      id: "p1", type: "inkList", cols: 2,
      title: "Phần 1 · Nghe từ thời tiết, viết chữ Hàn",
      note: "Nghe cụm từ rồi viết bằng chữ Hàn. Chú ý: 비가 오다 (mưa), 눈이 오다 (tuyết rơi), 바람이 불다 (gió thổi), 그치다 (tạnh, ngừng).",
      items: [
        {say:"날씨", ans:"날씨 · thời tiết"},
        {say:"날씨가 좋다", ans:"날씨가 좋다 · thời tiết đẹp"},
        {say:"날씨가 나쁘다", ans:"날씨가 나쁘다 · thời tiết xấu"},
        {say:"맑다", ans:"맑다 · trời trong, nắng ráo"},
        {say:"흐리다", ans:"흐리다 · trời âm u, nhiều mây"},
        {say:"바람이 불다", ans:"바람이 불다 · gió thổi"},
        {say:"비가 오다", ans:"비가 오다 · trời mưa"},
        {say:"비가 그치다", ans:"비가 그치다 · tạnh mưa"},
        {say:"눈이 오다", ans:"눈이 오다 · tuyết rơi"},
        {say:"눈이 그치다", ans:"눈이 그치다 · tuyết ngừng rơi"},
        {say:"많이", ans:"많이 · nhiều"},
        {say:"정말", ans:"정말 · thật sự, rất"},
        {say:"별로", ans:"별로 · không … lắm (đi với câu phủ định)"},
        {say:"여보세요?", ans:"여보세요? · A lô? (nghe điện thoại)"}
      ]
    },
    {
      id: "p2", type: "inkList", cols: 2,
      title: "Phần 2 · Nghe từ gốc, viết dạng 아요/어요",
      note: "Nghe động từ, tính từ ở dạng gốc (…다), rồi viết dạng đuôi 아요/어요. Ví dụ: 좋다 → 좋아요. Nhớ: 나쁘다 → 나빠요 (mất ㅡ), 흐리다 → 흐려요, 오다 → 와요, 덥다 → 더워요 (ㅂ đổi thành 우).",
      items: [
        {say:"좋다", ans:"좋아요"},
        {say:"나쁘다", ans:"나빠요"},
        {say:"맑다", ans:"맑아요"},
        {say:"흐리다", ans:"흐려요"},
        {say:"불다", ans:"불어요"},
        {say:"오다", ans:"와요"},
        {say:"그치다", ans:"그쳐요"},
        {say:"많다", ans:"많아요"},
        {say:"덥다", ans:"더워요"},
        {say:"춥다", ans:"추워요"},
        {say:"시원하다", ans:"시원해요"},
        {say:"따뜻하다", ans:"따뜻해요"}
      ]
    },
    {
      id: "p3", type: "inkList", cols: 1, tall: true,
      title: "Phần 3 · Nghe hỏi đáp “날씨가 어때요?”, chép lại",
      note: "가 hỏi, 나 trả lời. Nghe rồi chép lại cả hai câu. Nghe nhiều lần cũng được, cố gắng không mở chữ.",
      items: [
        {say:["오늘 날씨가 어때요?","날씨가 좋아요."], ans:"가: 오늘 날씨가 어때요?\n나: 날씨가 좋아요."},
        {say:["오늘 날씨가 어때요?","비가 와요."], ans:"가: 오늘 날씨가 어때요?\n나: 비가 와요."},
        {say:["지금 날씨가 어때요?","눈이 와요."], ans:"가: 지금 날씨가 어때요?\n나: 눈이 와요."},
        {say:["날씨가 어때요?","바람이 불어요."], ans:"가: 날씨가 어때요?\n나: 바람이 불어요."},
        {say:["오늘 날씨가 어때요?","조금 흐려요."], ans:"가: 오늘 날씨가 어때요?\n나: 조금 흐려요."},
        {say:["오늘은 날씨가 어때요?","맑아요."], ans:"가: 오늘은 날씨가 어때요?\n나: 맑아요."},
        {say:["하노이는 날씨가 어때요?","비가 많이 와요."], ans:"가: 하노이는 날씨가 어때요?\n나: 비가 많이 와요."},
        {say:["겨울은 날씨가 어때요?","정말 추워요."], ans:"가: 겨울은 날씨가 어때요?\n나: 정말 추워요."}
      ]
    },
    {
      id: "p4", type: "inkList", cols: 1, tall: true,
      title: "Phần 4 · Đổi sang câu phủ định, viết 2 cách",
      note: "Nghe câu, rồi viết câu phủ định theo 2 cách. Cách 1: 안 + động từ (비가 안 와요). Cách 2: động từ bỏ 다 + 지 않아요 (비가 오지 않아요). Với động từ “danh từ + 하다”, 안 đứng giữa: 공부 안 해요, 일 안 해요.",
      items: [
        {say:"비가 와요.", show:"비가 와요.", ans:"비가 안 와요.\n비가 오지 않아요."},
        {say:"눈이 와요.", show:"눈이 와요.", ans:"눈이 안 와요.\n눈이 오지 않아요."},
        {say:"날씨가 좋아요.", show:"날씨가 좋아요.", ans:"날씨가 안 좋아요.\n날씨가 좋지 않아요."},
        {say:"바람이 불어요.", show:"바람이 불어요.", ans:"바람이 안 불어요.\n바람이 불지 않아요."},
        {say:"추워요.", show:"추워요.", ans:"안 추워요.\n춥지 않아요."},
        {say:"커피를 마셔요.", show:"커피를 마셔요.", ans:"커피를 안 마셔요.\n커피를 마시지 않아요."},
        {say:"밥을 먹어요.", show:"밥을 먹어요.", ans:"밥을 안 먹어요.\n밥을 먹지 않아요."},
        {say:"한국어를 공부해요.", show:"한국어를 공부해요.", ans:"한국어를 공부 안 해요.\n한국어를 공부하지 않아요."},
        {say:"오늘은 일해요.", show:"오늘은 일해요.", ans:"오늘은 일 안 해요.\n오늘은 일하지 않아요."},
        {say:"주말에 운동해요.", show:"주말에 운동해요.", ans:"주말에 운동 안 해요.\n주말에 운동하지 않아요."}
      ]
    },
    {
      id: "p5", type: "choice",
      title: "Phần 5 · Chọn cách nói đúng",
      note: "Bấm chọn từ đúng để điền vào chỗ trống. Chú ý: 많이 đứng trước động từ (많이 와요), 많아요 đứng cuối câu (사람이 많아요). 별로 luôn đi với câu phủ định.",
      opts: [],
      items: [
        {pre:"오늘은 ", post:".", ans:"공부 안 해요", opts:["안 공부해요","공부 안 해요"]},
        {pre:"저는 주말에 ", post:".", ans:"일 안 해요", opts:["일 안 해요","안 일해요"]},
        {pre:"저는 커피를 ", post:".", ans:"안 마셔요", opts:["마셔 안 해요","안 마셔요"]},
        {pre:"눈이 ", post:".", ans:"오지 않아요", opts:["오지 않아요","안 오지 않아요"]},
        {pre:"오늘은 별로 ", post:".", ans:"안 더워요", opts:["더워요","안 더워요"]},
        {pre:"비가 ", post:" 와요.", ans:"많이", opts:["많아요","많이"]},
        {pre:"서울에 사람이 ", post:".", ans:"많아요", opts:["많이","많아요"]},
        {pre:"오늘은 날씨가 ", post:".", ans:"나빠요", opts:["나쁘어요","나빠요"]},
        {pre:"오늘은 하늘이 ", post:".", ans:"흐려요", opts:["흐려요","흐러요"]},
        {pre:"가: 비가 와요?  나: 아니요, ", post:".", ans:"비가 안 와요", opts:["비가 와요","비가 안 와요"]},
        {pre:"", post:" 투이 씨, 지금 날씨가 어때요?", ans:"여보세요?", opts:["안녕히 가세요.","여보세요?"]},
        {pre:"겨울은 ", post:" 추워요. (= 너무)", ans:"정말", opts:["정말","별로"]}
      ]
    },
    {
      id: "p6", type: "inkList", cols: 1, tall: true,
      title: "Phần 6 · Nghe và chép lại hỏi đáp phủ định",
      note: "가 hỏi, 나 trả lời “아니요, …”. Nghe rồi chép lại cả hai câu.",
      items: [
        {say:["눈이 와요?","아니요, 눈이 안 와요."], ans:"가: 눈이 와요?\n나: 아니요, 눈이 안 와요."},
        {say:["날씨가 좋아요?","아니요, 날씨가 안 좋아요."], ans:"가: 날씨가 좋아요?\n나: 아니요, 날씨가 안 좋아요."},
        {say:["바람이 불어요?","아니요, 바람이 안 불어요."], ans:"가: 바람이 불어요?\n나: 아니요, 바람이 안 불어요."},
        {say:["추워요?","아니요, 춥지 않아요."], ans:"가: 추워요?\n나: 아니요, 춥지 않아요."},
        {say:["커피를 마셔요?","아니요, 커피를 안 마셔요. 주스를 마셔요."], ans:"가: 커피를 마셔요?\n나: 아니요, 커피를 안 마셔요. 주스를 마셔요."},
        {say:["오늘 일해요?","아니요, 오늘은 일 안 해요."], ans:"가: 오늘 일해요?\n나: 아니요, 오늘은 일 안 해요."},
        {say:["많이 더워요?","아니요, 별로 안 더워요."], ans:"가: 많이 더워요?\n나: 아니요, 별로 안 더워요."},
        {say:["밥을 먹어요?","아니요, 밥을 안 먹어요. 빵을 먹어요."], ans:"가: 밥을 먹어요?\n나: 아니요, 밥을 안 먹어요. 빵을 먹어요."}
      ]
    }
  ]
},
{
  id: "d4",
  label: "Ngày 4",
  date: "T7 19/12/2026",
  title: "동사 복습 · Ôn động từ, 많이 · 정말 · 별로 · 그럼",
  book: "Sách EPS quyển 1, bài 6–7 (trang 115–116)",
  goal: "Chia đúng động từ ở thì hiện tại (아요/어요) và quá khứ (았어요/었어요); nói câu phủ định quá khứ 2 cách (안 씻었어요, 씻지 않았어요); dùng đúng 많이, 정말, 별로 với động từ; biết dùng 그럼 (vậy thì).",
  parts: [
    {
      id: "p1", type: "inkList", cols: 2,
      title: "Phần 1 · Nghe động từ, viết thì hiện tại và quá khứ",
      note: "Nghe động từ ở dạng gốc (…다), rồi viết 2 dạng: hiện tại 아요/어요 và quá khứ 았어요/었어요. Ví dụ: 씻다 → 씻어요 / 씻었어요. Nhớ: 보다 → 봐요 / 봤어요, 오다 → 와요 / 왔어요, 그치다 → 그쳐요 / 그쳤어요, …하다 → 해요 / 했어요.",
      items: [
        {say:"일어나다", ans:"일어나요 / 일어났어요 · thức dậy"},
        {say:"씻다", ans:"씻어요 / 씻었어요 · tắm rửa, rửa"},
        {say:"샤워하다", ans:"샤워해요 / 샤워했어요 · tắm (vòi sen)"},
        {say:"이를 닦다", ans:"이를 닦아요 / 이를 닦았어요 · đánh răng"},
        {say:"식사하다", ans:"식사해요 / 식사했어요 · dùng bữa"},
        {say:"출근하다", ans:"출근해요 / 출근했어요 · đi làm"},
        {say:"퇴근하다", ans:"퇴근해요 / 퇴근했어요 · tan làm"},
        {say:"게임하다", ans:"게임해요 / 게임했어요 · chơi game"},
        {say:"청소하다", ans:"청소해요 / 청소했어요 · dọn dẹp"},
        {say:"산책하다", ans:"산책해요 / 산책했어요 · đi dạo"},
        {say:"장을 보다", ans:"장을 봐요 / 장을 봤어요 · đi chợ"},
        {say:"친구를 만나다", ans:"친구를 만나요 / 친구를 만났어요 · gặp bạn"},
        {say:"비가 오다", ans:"비가 와요 / 비가 왔어요 · trời mưa"},
        {say:"비가 그치다", ans:"비가 그쳐요 / 비가 그쳤어요 · tạnh mưa"},
        {say:"눈이 오다", ans:"눈이 와요 / 눈이 왔어요 · tuyết rơi"},
        {say:"눈이 그치다", ans:"눈이 그쳐요 / 눈이 그쳤어요 · tuyết ngừng rơi"},
        {say:"바람이 불다", ans:"바람이 불어요 / 바람이 불었어요 · gió thổi"}
      ]
    },
    {
      id: "p2", type: "inkList", cols: 1, tall: true,
      title: "Phần 2 · Đổi sang câu phủ định quá khứ, viết 2 cách",
      note: "Nghe câu quá khứ, rồi viết câu phủ định theo 2 cách. Cách 1: 안 + động từ (안 씻었어요). Cách 2: động từ bỏ 다 + 지 않았어요 (씻지 않았어요). Với “danh từ + 하다”, 안 đứng giữa: 청소 안 했어요. Chỉ dùng MỘT cách trong một câu, không viết “안 씻지 않았어요”.",
      items: [
        {say:"어제 씻었어요.", show:"어제 씻었어요.", ans:"어제 안 씻었어요.\n어제 씻지 않았어요."},
        {say:"아침에 샤워했어요.", show:"아침에 샤워했어요.", ans:"아침에 샤워 안 했어요.\n아침에 샤워하지 않았어요."},
        {say:"이를 닦았어요.", show:"이를 닦았어요.", ans:"이를 안 닦았어요.\n이를 닦지 않았어요."},
        {say:"일곱 시에 일어났어요.", show:"일곱 시에 일어났어요.", ans:"일곱 시에 안 일어났어요.\n일곱 시에 일어나지 않았어요."},
        {say:"어제 출근했어요.", show:"어제 출근했어요.", ans:"어제 출근 안 했어요.\n어제 출근하지 않았어요."},
        {say:"주말에 청소했어요.", show:"주말에 청소했어요.", ans:"주말에 청소 안 했어요.\n주말에 청소하지 않았어요."},
        {say:"마트에서 장을 봤어요.", show:"마트에서 장을 봤어요.", ans:"마트에서 장을 안 봤어요.\n마트에서 장을 보지 않았어요."},
        {say:"친구를 만났어요.", show:"친구를 만났어요.", ans:"친구를 안 만났어요.\n친구를 만나지 않았어요."},
        {say:"어제 비가 왔어요.", show:"어제 비가 왔어요.", ans:"어제 비가 안 왔어요.\n어제 비가 오지 않았어요."},
        {say:"바람이 불었어요.", show:"바람이 불었어요.", ans:"바람이 안 불었어요.\n바람이 불지 않았어요."}
      ]
    },
    {
      id: "p3", type: "inkList", cols: 1,
      title: "Phần 3 · Nghe và chép câu có 많이, 정말, 별로, 그럼",
      note: "많이 (nhiều) và 정말 (thật sự, rất) đứng ngay trước động từ: 많이 먹어요, 정말 좋아해요. 별로 (không … lắm) luôn đi với câu phủ định: 별로 안 먹어요, 별로 없어요. 그럼 = vậy thì.",
      items: [
        {say:"많이 먹어요.", ans:"많이 먹어요. · Ăn nhiều."},
        {say:"주말에 많이 쉬어요.", ans:"주말에 많이 쉬어요. · Cuối tuần nghỉ ngơi nhiều."},
        {say:"숙제가 많이 있어요.", ans:"숙제가 많이 있어요. · Có nhiều bài tập."},
        {say:"돈이 많이 있어요.", ans:"돈이 많이 있어요. · Có nhiều tiền."},
        {say:"어제 비가 많이 왔어요.", ans:"어제 비가 많이 왔어요. · Hôm qua mưa nhiều."},
        {say:"저는 한국어를 정말 좋아해요.", ans:"저는 한국어를 정말 좋아해요. · Tôi rất thích tiếng Hàn."},
        {say:"정말 감사합니다.", ans:"정말 감사합니다. · Thật sự cảm ơn."},
        {say:"오늘은 정말 추워요.", ans:"오늘은 정말 추워요. · Hôm nay lạnh thật."},
        {say:"저는 아침을 별로 안 먹어요.", ans:"저는 아침을 별로 안 먹어요. · Tôi không ăn sáng mấy."},
        {say:"돈이 별로 없어요.", ans:"돈이 별로 없어요. · Không có nhiều tiền lắm."},
        {say:"어제 공부를 별로 안 했어요.", ans:"어제 공부를 별로 안 했어요. · Hôm qua không học mấy."},
        {say:"그럼 오늘은 집에서 쉬어요.", ans:"그럼 오늘은 집에서 쉬어요. · Vậy thì hôm nay nghỉ ở nhà đi."}
      ]
    },
    {
      id: "p4", type: "choice",
      title: "Phần 4 · Chọn cách nói đúng",
      note: "Bấm chọn từ đúng để điền vào chỗ trống. Chú ý: không dùng 안 và 지 않아요 cùng lúc; 별로 đi với câu phủ định; 많이 đứng trước động từ, 많아요 đứng cuối câu.",
      opts: [],
      items: [
        {pre:"저는 아침을 ", post:".", ans:"안 먹어요", opts:["안 먹지 않아요","안 먹어요"]},
        {pre:"어제 ", post:".", ans:"청소 안 했어요", opts:["안 청소했어요","청소 안 했어요"]},
        {pre:"저는 커피를 별로 ", post:".", ans:"안 좋아해요", opts:["좋아해요","안 좋아해요"]},
        {pre:"돈이 별로 ", post:".", ans:"없어요", opts:["있어요","없어요"]},
        {pre:"주말에 ", post:" 쉬었어요.", ans:"많이", opts:["많아요","많이"]},
        {pre:"숙제가 ", post:".", ans:"많아요", opts:["많이","많아요"]},
        {pre:"한국 음식을 ", post:" 좋아해요.", ans:"정말", opts:["정말","별로"]},
        {pre:"어제 비가 ", post:".", ans:"왔어요", opts:["와요","왔어요"]},
        {pre:"가: 오늘 비가 와요.  나: ", post:" 집에서 쉬어요.", ans:"그럼", opts:["그리고","그럼"]},
        {pre:"아침에 이를 ", post:".", ans:"닦았어요", opts:["닦았어요","닦었어요"]},
        {pre:"어제 친구를 ", post:".", ans:"만났어요", opts:["만나었어요","만났어요"]},
        {pre:"어제 바람이 ", post:".", ans:"불었어요", opts:["불았어요","불었어요"]}
      ]
    },
    {
      id: "p5", type: "inkList", cols: 1, tall: true,
      title: "Phần 5 · Nghe và chép lại hội thoại",
      note: "가 hỏi, 나 trả lời. Nghe rồi chép lại cả hai câu. Nghe nhiều lần cũng được, cố gắng không mở chữ.",
      items: [
        {say:["어제 많이 먹었어요?","아니요, 별로 안 먹었어요."], ans:"가: 어제 많이 먹었어요?\n나: 아니요, 별로 안 먹었어요."},
        {say:["여보세요? 지금 뭐 해요?","청소해요."], ans:"가: 여보세요? 지금 뭐 해요?\n나: 청소해요."},
        {say:["아침에 샤워했어요?","아니요, 샤워하지 않았어요."], ans:"가: 아침에 샤워했어요?\n나: 아니요, 샤워하지 않았어요."},
        {say:["주말에 뭐 했어요?","장을 봤어요. 그리고 친구를 만났어요."], ans:"가: 주말에 뭐 했어요?\n나: 장을 봤어요. 그리고 친구를 만났어요."},
        {say:["어제 게임 많이 했어요?","네, 정말 많이 했어요."], ans:"가: 어제 게임 많이 했어요?\n나: 네, 정말 많이 했어요."},
        {say:["오늘 비가 많이 와요.","그럼 집에서 쉬어요."], ans:"가: 오늘 비가 많이 와요.\n나: 그럼 집에서 쉬어요."}
      ]
    }
  ]
}
];

// Luyện nghe theo giáo trình. Mỗi câu là một đoạn cắt từ file nghe của sách.
window.LESSONS = [
{
  id: "b7", name: "Bài 7 · 계절과 날씨",
  tracks: [
    { id: "t58", name: "Track 58 · Hội thoại 1", all: "audio/t58-all.mp3", lines: [
      {sp:"칼로", ko:"자야 씨는 무슨 계절을 좋아해요?", vi:"Jaya thích mùa nào?", a:"audio/t58-1.mp3"},
      {sp:"자야", ko:"저는 여름을 좋아해요.", vi:"Tôi thích mùa hè.", a:"audio/t58-2.mp3"},
      {sp:"칼로", ko:"몽골의 겨울은 어때요?", vi:"Mùa đông ở Mông Cổ thế nào?", a:"audio/t58-3.mp3"},
      {sp:"자야", ko:"몽골의 겨울은 너무 추워요.", vi:"Mùa đông ở Mông Cổ lạnh lắm.", a:"audio/t58-4.mp3"}
    ], qs: [
      {q:"자야 씨는 무슨 계절을 좋아해요?", vi:"Jaya thích mùa nào?", ans:"여름을 좋아해요."},
      {q:"몽골의 겨울은 날씨가 어때요?", vi:"Mùa đông ở Mông Cổ thời tiết thế nào?", ans:"너무 추워요."}
    ]},
    { id: "t60", name: "Track 60 · Hội thoại 2", all: "audio/t60-all.mp3", lines: [
      {sp:"다라", ko:"여보세요? 투이 씨, 하노이는 지금 날씨가 어때요?", vi:"A lô? Thủy ơi, bây giờ thời tiết ở Hà Nội thế nào?", a:"audio/t60-1.mp3"},
      {sp:"투이", ko:"비가 많이 와요. 서울에도 비가 와요?", vi:"Mưa nhiều lắm. Ở Seoul cũng mưa à?", a:"audio/t60-2.mp3"},
      {sp:"다라", ko:"아니요, 비가 안 와요.", vi:"Không, không mưa.", a:"audio/t60-3.mp3"},
      {sp:"투이", ko:"그럼 많이 더워요?", vi:"Vậy thì nóng lắm à?", a:"audio/t60-4.mp3"},
      {sp:"다라", ko:"오늘은 바람이 불어요. 별로 안 더워요.", vi:"Hôm nay có gió. Không nóng lắm.", a:"audio/t60-5.mp3"}
    ], qs: [
      {q:"하노이는 지금 날씨가 좋아요?", vi:"Bây giờ thời tiết ở Hà Nội có đẹp không?", ans:"아니요, 비가 많이 와요."},
      {q:"서울은 오늘 날씨가 어때요?", vi:"Hôm nay thời tiết ở Seoul thế nào?", ans:"비가 안 와요. 바람이 불어요. 별로 안 더워요."}
    ]}
  ]
},
{
  id: "b6", name: "Bài 6 · 하루 일과",
  tracks: [
    { id: "t53", name: "Track 53 · Hội thoại 1", all: "audio/t53-all.mp3", lines: [
      {sp:"진수", ko:"칼로 씨, 지금 몇 시입니까?", vi:"Carlo, bây giờ là mấy giờ?", a:"audio/t53-1.mp3"},
      {sp:"칼로", ko:"5시 반입니다.", vi:"5 giờ rưỡi.", a:"audio/t53-2.mp3"},
      {sp:"진수", ko:"몇 시에 집에 갑니까?", vi:"Mấy giờ bạn về nhà?", a:"audio/t53-3.mp3"},
      {sp:"칼로", ko:"저녁 8시에 집에 갑니다.", vi:"8 giờ tối tôi về nhà.", a:"audio/t53-4.mp3"}
    ]},
    { id: "t55", name: "Track 55 · Hội thoại 2", all: "audio/t55-all.mp3", lines: [
      {sp:"유진", ko:"유수프 씨, 어제 뭘 했습니까?", vi:"Yusuf, hôm qua bạn đã làm gì?", a:"audio/t55-1.mp3"},
      {sp:"유수프", ko:"마트에서 장을 봤습니다.", vi:"Tôi đã đi chợ ở siêu thị.", a:"audio/t55-2.mp3"},
      {sp:"유수프", ko:"그리고 친구를 만났습니다.", vi:"Và tôi đã gặp bạn.", a:"audio/t55-3.mp3"},
      {sp:"유수프", ko:"유진 씨는 뭘 했습니까?", vi:"Còn Yujin đã làm gì?", a:"audio/t55-4.mp3"},
      {sp:"유진", ko:"저는 공원에서 운동했습니다.", vi:"Tôi đã tập thể dục ở công viên.", a:"audio/t55-5.mp3"}
    ]},
    { id: "t57", name: "Track 57 · Nghe EPS-TOPIK (câu 1–4)", test: true, lines: [
      {sp:"1", ko:"여: 몇 시에 점심을 먹었습니까?\n남: 열두 시 반에 먹었습니다.", vi:"Câu 1: chọn tranh đúng (11:00 / 11:30 / 12:00 / 12:30).", a:"audio/t57-q1.mp3"},
      {sp:"2", ko:"남: 오늘 저녁에 뭐 합니까?\n여: 커피숍에서 친구를 만납니다.", vi:"Câu 2: chọn tranh đúng.", a:"audio/t57-q2.mp3"},
      {sp:"3", ko:"여: 오전에 뭐 했습니까?\n남: 공원에서 산책했습니다.", vi:"Câu 3: chọn tranh đúng.", a:"audio/t57-q3.mp3"},
      {sp:"4", ko:"남: 몇 시에 출근합니까?", vi:"Câu 4: chọn câu trả lời đúng. ① 매일 출근합니다 ② 버스로 출근합니다 ③ 아침 8시에 출근합니다 ④ 칼로 씨하고 같이 출근합니다.", a:"audio/t57-q4.mp3"}
    ]}
  ]
},
{
  id: "b5", name: "Bài 5 · 날짜와 요일",
  tracks: [
    { id: "t48", name: "Track 48 · Hội thoại 1", all: "audio/t48-all.mp3", lines: [
      {sp:"칼로", ko:"푸캄 씨, 주말에 뭐 해요?", vi:"Phukham, cuối tuần bạn làm gì?", a:"audio/t48-1.mp3"},
      {sp:"푸캄", ko:"토요일에 한국어를 공부해요.", vi:"Thứ Bảy tôi học tiếng Hàn.", a:"audio/t48-2.mp3"},
      {sp:"푸캄", ko:"일요일에 운동해요.", vi:"Chủ nhật tôi tập thể dục.", a:"audio/t48-3.mp3"},
      {sp:"칼로", ko:"오늘은 뭐 해요?", vi:"Hôm nay bạn làm gì?", a:"audio/t48-4.mp3"},
      {sp:"푸캄", ko:"오늘은 영화를 봐요.", vi:"Hôm nay tôi xem phim.", a:"audio/t48-5.mp3"}
    ], qs: [
      {q:"푸캄 씨는 매일 한국어를 배워요?", vi:"Phukham ngày nào cũng học tiếng Hàn à?", ans:"아니요, 토요일에 한국어를 공부해요."},
      {q:"푸캄 씨는 일요일에 뭐 해요?", vi:"Chủ nhật Phukham làm gì?", ans:"일요일에 운동해요."}
    ]},
    { id: "t50", name: "Track 50 · Hội thoại 2", all: "audio/t50-all.mp3", lines: [
      {sp:"프엉", ko:"생일이 언제예요?", vi:"Sinh nhật bạn là khi nào?", a:"audio/t50-1.mp3"},
      {sp:"다라", ko:"5월 20일이에요.", vi:"Ngày 20 tháng 5.", a:"audio/t50-2.mp3"},
      {sp:"프엉", ko:"생일에 뭐 했어요?", vi:"Vào sinh nhật bạn đã làm gì?", a:"audio/t50-3.mp3"},
      {sp:"다라", ko:"친구가 기숙사에 왔어요.", vi:"Bạn tôi đã đến ký túc xá.", a:"audio/t50-4.mp3"},
      {sp:"다라", ko:"케이크를 먹었어요.", vi:"Tôi đã ăn bánh kem.", a:"audio/t50-5.mp3"}
    ], qs: [
      {q:"다라 씨 생일은 언제예요?", vi:"Sinh nhật Dara là khi nào?", ans:"5월 20일이에요."},
      {q:"다라 씨는 생일에 뭐 했어요?", vi:"Vào sinh nhật Dara đã làm gì?", ans:"친구가 기숙사에 왔어요. 케이크를 먹었어요."}
    ]}
  ]
},
{
  id: "b4", name: "Bài 4 · 동작과 사물",
  tracks: [
    { id: "t45", name: "Track 45 · Hội thoại 2", all: "audio/t45-all.mp3", lines: [
      {sp:"프엉", ko:"왕민 씨, 지금 뭐 해요?", vi:"Wangmin, bây giờ bạn đang làm gì?", a:"audio/t45-1.mp3"},
      {sp:"왕민", ko:"저는 텔레비전을 봐요.", vi:"Tôi đang xem tivi.", a:"audio/t45-2.mp3"},
      {sp:"왕민", ko:"프엉 씨도 지금 텔레비전을 봐요?", vi:"Phương cũng đang xem tivi à?", a:"audio/t45-3.mp3"},
      {sp:"프엉", ko:"아니요. 저는 밥을 먹어요.", vi:"Không. Tôi đang ăn cơm.", a:"audio/t45-4.mp3"}
    ], qs: [
      {q:"왕민 씨는 지금 뭐 해요?", vi:"Wangmin bây giờ đang làm gì?", ans:"텔레비전을 봐요."},
      {q:"프엉 씨는 지금 텔레비전을 봐요?", vi:"Phương bây giờ đang xem tivi à?", ans:"아니요, 밥을 먹어요."}
    ]}
  ]
}
];
