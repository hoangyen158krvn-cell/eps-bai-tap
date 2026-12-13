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
      note: "Bấm nghe câu hỏi, rồi chọn từ để hỏi đúng. Đúng hiện xanh, sai hiện cam để chọn lại.",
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
}
];

// Luyện nghe theo giáo trình. Mỗi câu là một đoạn cắt từ file nghe của sách.
window.LESSONS = [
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
      {sp:"4", ko:"남: 몇 시에 출근합니까?", vi:"Câu 4: chọn câu trả lời đúng. ① 매일 출근합니다 ② 버스로 출근합니다 ③ 아침 8시에 출근합니다 ④ 칼로 씨하고 같이 출근합니다. Đáp án: ③", a:"audio/t57-q4.mp3"}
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
    ]},
    { id: "t50", name: "Track 50 · Hội thoại 2", all: "audio/t50-all.mp3", lines: [
      {sp:"프엉", ko:"생일이 언제예요?", vi:"Sinh nhật bạn là khi nào?", a:"audio/t50-1.mp3"},
      {sp:"다라", ko:"5월 20일이에요.", vi:"Ngày 20 tháng 5.", a:"audio/t50-2.mp3"},
      {sp:"프엉", ko:"생일에 뭐 했어요?", vi:"Vào sinh nhật bạn đã làm gì?", a:"audio/t50-3.mp3"},
      {sp:"다라", ko:"친구가 기숙사에 왔어요.", vi:"Bạn tôi đã đến ký túc xá.", a:"audio/t50-4.mp3"},
      {sp:"다라", ko:"케이크를 먹었어요.", vi:"Tôi đã ăn bánh kem.", a:"audio/t50-5.mp3"}
    ]}
  ]
}
];
