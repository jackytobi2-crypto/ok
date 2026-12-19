import type { McqQuestion } from './questions';

export const CHAPTER_2_PART_A: McqQuestion[] = [
  // ===== VẬT CHẤT VÀ Ý THỨC (Câu 1–25, trang 41–46) =====
  {
    id: 201,
    chapter: 2,
    originalNumber: 1,
    page: 41,
    topic: 'Vật chất và ý thức',
    question: 'Đặc điểm chung của quan niệm duy vật về vật chất thời kỳ cổ đại là:',
    options: [
      { key: 'a', text: 'Đồng nhất vật chất với nguyên tử.' },
      { key: 'b', text: 'Đồng nhất vật chất với khối lượng.' },
      { key: 'c', text: 'Tìm nguồn gốc của thế giới ở những dạng vật chất cụ thể.' },
      { key: 'd', text: 'Đồng nhất vật chất với ý thức.' },
    ],
    imageAnswer: 'c',
    explanation:
      'Các nhà duy vật thời cổ đại (như Talét, Anaximen, Hêraclít, Ngũ hành...) đều giải thích thế giới bằng những dạng vật chất cụ thể, cảm tính như nước, lửa, không khí, kim – mộc – thủy – hỏa – thổ.',
    whyNotOthers:
      '“Đồng nhất vật chất với khối lượng” là đặc trưng thời cận đại (Niutơn); “nguyên tử” chỉ là một quan điểm nổi bật (Đêmôcrít) chứ không phải điểm chung của mọi nhà duy vật cổ đại; “đồng nhất với ý thức” là duy tâm.',
    memoryTip: 'Duy vật cổ đại = gắn vật chất với “dạng cụ thể, cảm tính” (nước, lửa, khí...).',
  },
  {
    id: 202,
    chapter: 2,
    originalNumber: 2,
    page: 41,
    topic: 'Vật chất và ý thức',
    question: 'Đâu KHÔNG PHẢI là đặc điểm của quan niệm duy vật về vật chất của thời kỳ cận đại?',
    options: [
      { key: 'a', text: 'Chịu sự tác động mạnh mẽ của phương pháp tư duy siêu hình.' },
      { key: 'b', text: 'Chịu sự tác động mạnh mẽ của phương pháp tư duy biện chứng.' },
      { key: 'c', text: 'Đồng nhất vật chất với khối lượng.' },
      { key: 'd', text: 'Đồng nhất vật chất với nguyên tử.' },
    ],
    imageAnswer: 'b',
    explanation:
      'Thời kỳ cận đại (thế kỷ XVII–XVIII), chủ nghĩa duy vật phát triển dưới ảnh hưởng của cơ học cổ điển nên mang nặng tính siêu hình, máy móc — KHÔNG phải tư duy biện chứng.',
    whyNotOthers:
      'Ba đặc điểm còn lại đều đúng với duy vật cận đại: chịu ảnh hưởng siêu hình, đồng nhất vật chất với khối lượng (Niutơn) và coi nguyên tử là phần tử nhỏ nhất không thể phân chia.',
    memoryTip: 'Duy vật cận đại = siêu hình + khối lượng + nguyên tử → KHÔNG có “biện chứng”.',
  },
  {
    id: 203,
    chapter: 2,
    originalNumber: 3,
    page: 42,
    topic: 'Vật chất và ý thức',
    question: 'Quan niệm cho rằng, vật chất là phức hợp của những cảm giác của con người của trường phái triết học nào?',
    options: [
      { key: 'a', text: 'Chủ nghĩa duy tâm khách quan.' },
      { key: 'b', text: 'Chủ nghĩa duy tâm chủ quan.' },
      { key: 'c', text: 'Chủ nghĩa duy vật biện chứng.' },
      { key: 'd', text: 'Chủ nghĩa duy vật siêu hình.' },
    ],
    imageAnswer: 'b',
    explanation:
      'Coi sự vật, vật chất chỉ là “phức hợp của những cảm giác” là luận điểm kinh điển của chủ nghĩa duy tâm chủ quan (tiêu biểu: G.Béccli, E.Makhơ).',
    whyNotOthers:
      'Duy tâm khách quan coi thế giới do “ý niệm tuyệt đối” ngoài con người tạo ra; còn cả hai trường phái duy vật đều khẳng định vật chất tồn tại khách quan độc lập với cảm giác.',
    memoryTip: 'Thấy cụm “phức hợp cảm giác” → chọn ngay Duy tâm chủ quan.',
  },
  {
    id: 204,
    chapter: 2,
    originalNumber: 4,
    page: 42,
    topic: 'Vật chất và ý thức',
    question: 'Đâu KHÔNG PHẢI là tính chất của vật chất?',
    options: [
      { key: 'a', text: 'Tồn tại khách quan.' },
      { key: 'b', text: 'Có thể cảm giác được.' },
      { key: 'c', text: 'Vận động tự thân.' },
      { key: 'd', text: 'Không liên quan gì đến ý thức.' },
    ],
    imageAnswer: 'd',
    explanation:
      'Vật chất tồn tại độc lập với ý thức nhưng KHÔNG tách rời tuyệt đối hay “không liên quan gì” đến ý thức: vật chất quyết định ý thức và chịu sự tác động trở lại của ý thức qua thực tiễn.',
    whyNotOthers:
      'Tồn tại khách quan, có thể gây nên cảm giác (trực tiếp hoặc gián tiếp) và vận động tự thân đều là các thuộc tính cơ bản của vật chất.',
    memoryTip: 'Độc lập ≠ Không liên quan! Vật chất và ý thức luôn tác động biện chứng với nhau.',
  },
  {
    id: 205,
    chapter: 2,
    originalNumber: 5,
    page: 42,
    topic: 'Vật chất và ý thức',
    question: 'Ăngghen cho rằng, vận động là phương thức tồn tại của vật chất, điều này có nghĩa là gì?',
    options: [
      { key: 'a', text: 'Vận động là sự di chuyển vị trí của các vật thể trong không gian.' },
      { key: 'b', text: 'Vận động của vật chất biểu hiện rất đa dạng, phong phú.' },
      { key: 'c', text: 'Các hình thức vận động của vật chất có mối liên hệ với nhau.' },
      { key: 'd', text: 'Vật chất tồn tại bằng cách vận động, thông qua vận động để biểu hiện sự tồn tại của nó.' },
    ],
    imageAnswer: 'd',
    explanation:
      '“Phương thức tồn tại” nghĩa là cách thức mà vật chất tồn tại và bộc lộ bản chất của mình: không có vật chất không vận động và không có vận động phi vật chất.',
    whyNotOthers:
      'Ý “di chuyển vị trí” chỉ là vận động cơ học (quá hẹp); hai ý “đa dạng, phong phú” và “có mối liên hệ” nói về đặc điểm của các hình thức vận động, chưa giải thích nghĩa “phương thức tồn tại”.',
    memoryTip: 'Phương thức tồn tại = cách tồn tại → “tồn tại bằng cách vận động”.',
  },
  {
    id: 206,
    chapter: 2,
    originalNumber: 6,
    page: 42,
    topic: 'Vật chất và ý thức',
    question: 'Định nghĩa vật chất được V.I. Lênin viết trong tác phẩm nào?',
    options: [
      { key: 'a', text: 'Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán.' },
      { key: 'b', text: 'Bút ký triết học.' },
      { key: 'c', text: 'Nhà nước và cách mạng.' },
      { key: 'd', text: 'Sáng kiến vĩ đại.' },
    ],
    imageAnswer: 'a',
    explanation:
      'Định nghĩa kinh điển về vật chất của V.I.Lênin được nêu trong tác phẩm “Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán” (xuất bản năm 1909).',
    whyNotOthers:
      '“Bút ký triết học” nổi tiếng với con đường biện chứng của nhận thức chân lý; “Nhà nước và cách mạng” bàn về chính trị; “Sáng kiến vĩ đại” bàn về định nghĩa giai cấp.',
    memoryTip: 'Nhớ tác phẩm: Định nghĩa vật chất → CNDV & CN kinh nghiệm phê phán (1909).',
  },
  {
    id: 207,
    chapter: 2,
    originalNumber: 7,
    page: 42,
    topic: 'Vật chất và ý thức',
    question: 'V.I. Lênin đã dùng phương pháp nào để định nghĩa phạm trù vật chất?',
    options: [
      { key: 'a', text: 'Mô tả nhiều đối tượng vật chất cụ thể để rút ra cái chung của chúng.' },
      { key: 'b', text: 'Chỉ ra các bộ phận, yếu tố hợp thành cấu trúc của vật chất.' },
      { key: 'c', text: 'Đặt phạm trù vật chất đối lập với phạm trù ý thức trên phương diện nhận thức luận cơ bản.' },
      { key: 'd', text: 'Quy phạm trù vật chất về khái niệm khác có phạm vi bao quát rộng hơn.' },
    ],
    imageAnswer: 'c',
    explanation:
      'Vì vật chất là phạm trù rộng lớn nhất nên không thể định nghĩa theo cách thông thường (quy về khái niệm rộng hơn). Lênin đã đặt nó đối lập với ý thức trên phương diện nhận thức luận cơ bản để vạch ra thuộc tính thực tại khách quan.',
    whyNotOthers:
      'Không thể quy vật chất về khái niệm rộng hơn vì nó đã rộng nhất; cũng không thể liệt kê hết dạng vật chất cụ thể hay cấu trúc vật lý vì khoa học luôn phát hiện thêm.',
    memoryTip: 'Phạm trù rộng nhất → định nghĩa bằng cách ĐỐI LẬP với ý thức.',
  },
  {
    id: 208,
    chapter: 2,
    originalNumber: 8,
    page: 42,
    topic: 'Vật chất và ý thức',
    question: 'Ý nghĩa định nghĩa vật chất của V.I. Lênin đối với khoa học là ở chỗ:',
    options: [
      { key: 'a', text: 'Chỉ ra quan niệm về vật chất của các nhà khoa học cụ thể là sai lầm.' },
      { key: 'b', text: 'Định hướng cho sự phát triển của khoa học trong việc nghiên cứu về vật chất: vật chất và ý thức đồng nhất với nhau.' },
      { key: 'c', text: 'Định hướng cho sự phát triển của khoa học trong việc nghiên cứu về vật chất: vật chất là vô cùng, vô tận, không sinh ra và không mất đi.' },
      { key: 'd', text: 'Giúp cho các nhà khoa học thấy được vật chất là vô hình, không thể nhìn thấy bằng mắt thường.' },
    ],
    imageAnswer: 'c',
    explanation:
      'Định nghĩa của Lênin cổ vũ các nhà khoa học tự nhiên tin tưởng đi sâu khám phá thế giới vật chất vô cùng, vô tận mà không rơi vào khủng hoảng hay duy tâm khi phát hiện hạt nhỏ hơn nguyên tử.',
    whyNotOthers:
      'Vật chất và ý thức KHÔNG đồng nhất nhau; khoa học cụ thể không sai lầm hoàn toàn mà chỉ có giới hạn lịch sử; và vật chất không phải lúc nào cũng “vô hình”.',
    memoryTip: 'Ý nghĩa khoa học = vật chất vô cùng, vô tận → mở đường cho khám phá mới.',
  },
  {
    id: 209,
    chapter: 2,
    originalNumber: 9,
    page: 43,
    topic: 'Vật chất và ý thức',
    question: 'Tìm ra nhận định đúng:',
    options: [
      { key: 'a', text: 'V.I. Lênin đã giải quyết vấn đề cơ bản của triết học trên lập trường duy vật siêu hình và khả tri luận.' },
      { key: 'b', text: 'V.I. Lênin đã giải quyết vấn đề cơ bản của triết học trên lập trường duy vật biện chứng và bất khả tri luận.' },
      { key: 'c', text: 'V.I. Lênin đã giải quyết vấn đề cơ bản của triết học trên lập trường duy vật siêu hình và thuyết khả tri.' },
      { key: 'd', text: 'V.I. Lênin đã giải quyết vấn đề cơ bản của triết học trên lập trường duy vật biện chứng và khả tri luận.' },
    ],
    imageAnswer: 'd',
    explanation:
      'Lênin giải quyết trọn vẹn cả hai mặt vấn đề cơ bản: mặt 1 trên lập trường duy vật biện chứng (thực tại khách quan có trước) và mặt 2 trên lập trường khả tri luận (con người hoàn toàn nhận thức được thế giới qua cảm giác).',
    whyNotOthers:
      'Các phương án khác sai vì ghép nhầm với “siêu hình” hoặc “bất khả tri luận”.',
    memoryTip: 'Lênin = Duy vật biện chứng (mặt 1) + Khả tri luận (mặt 2).',
  },
  {
    id: 210,
    chapter: 2,
    originalNumber: 10,
    page: 43,
    topic: 'Vật chất và ý thức',
    question: 'Lựa chọn nhận định đúng:',
    options: [
      { key: 'a', text: 'Nguồn gốc của sự vận động là do ý thức tinh thần, tư tưởng quyết định.' },
      { key: 'b', text: 'Vận động là kết quả do “cái hích của Thượng đế” tạo ra.' },
      { key: 'c', text: 'Nguồn gốc của vận động là do sự tương tác hay sự tác động ở bên ngoài sự vật, hiện tượng.' },
      { key: 'd', text: 'Nguồn gốc của vận động là ở trong bản thân sự vật, hiện tượng, do sự tác động của các mặt, các yếu tố trong sự vật, hiện tượng gây ra.' },
    ],
    imageAnswer: 'd',
    explanation:
      'Vận động là sự “tự thân vận động”: nguồn gốc của vận động nằm ngay bên trong bản thân sự vật, do sự tương tác, đấu tranh giữa các mặt, các yếu tố nội tại của sự vật đó.',
    whyNotOthers:
      '“Ý thức tinh thần” là duy tâm; “cái hích của Thượng đế” là duy tâm tôn giáo/máy móc (Niutơn); “tác động bên ngoài” là quan điểm siêu hình.',
    memoryTip: 'Vận động = TỰ THÂN (nguồn gốc ở bên trong sự vật).',
  },
  {
    id: 211,
    chapter: 2,
    originalNumber: 11,
    page: 43,
    topic: 'Vật chất và ý thức',
    question: 'Chủ nghĩa duy vật biện chứng quan niệm:',
    options: [
      { key: 'a', text: 'Vận động là tuyệt đối, đứng im là tương đối, tạm thời.' },
      { key: 'b', text: 'Đứng im là tuyệt đối, vận động là tương đối.' },
      { key: 'c', text: 'Vận động và đứng im là tương đối, phát triển là tuyệt đối.' },
      { key: 'd', text: 'Vận động và đứng im chỉ là tương đối, tạm thời.' },
    ],
    imageAnswer: 'a',
    explanation:
      'Mọi sự vật đều luôn vận động (tuyệt đối, vĩnh viễn); đứng im chỉ là một trạng thái đặc biệt của vận động trong một mối quan hệ và khoảng thời gian xác định nên mang tính tương đối, tạm thời.',
    whyNotOthers:
      'Các phương án coi đứng im là tuyệt đối hoặc phủ nhận tính tuyệt đối của vận động đều trái với phép biện chứng duy vật.',
    memoryTip: 'Vận động = TUYỆT ĐỐI; Đứng im = TƯƠNG ĐỐI, TẠM THỜI.',
  },
  {
    id: 212,
    chapter: 2,
    originalNumber: 12,
    page: 43,
    topic: 'Vật chất và ý thức',
    question: 'Chọn mệnh đề KHÔNG ĐÚNG theo quan điểm của chủ nghĩa duy vật biện chứng về lao động và ý thức:',
    options: [
      { key: 'a', text: 'Con người là sinh vật duy nhất biết sử dụng công cụ lao động.' },
      { key: 'b', text: 'Con người là sinh vật duy nhất có phản ánh ý thức.' },
      { key: 'c', text: 'Con người là sinh vật duy nhất có năng lực sản xuất.' },
      { key: 'd', text: 'Con người là sinh vật duy nhất có năng lực tư duy.' },
    ],
    imageAnswer: 'a',
    explanation:
      'Mệnh đề này KHÔNG đúng vì một số động vật bậc cao (như tinh tinh, quạ, rái cá) vẫn biết “sử dụng” cành cây, hòn đá sẵn có trong tự nhiên. Điều làm con người khác biệt hoàn toàn là biết CHẾ TẠO công cụ lao động.',
    whyNotOthers:
      'Ba mệnh đề còn lại (phản ánh ý thức, năng lực sản xuất, năng lực tư duy trừu tượng) đều đúng là những đặc trưng riêng có của con người.',
    memoryTip: 'Cẩn thận bẫy câu chữ: động vật biết “sử dụng”, chỉ con người mới “chế tạo” công cụ!',
  },
  {
    id: 213,
    chapter: 2,
    originalNumber: 13,
    page: 44,
    topic: 'Vật chất và ý thức',
    question: 'Xác định mệnh đề đúng theo quan điểm duy vật biện chứng:',
    options: [
      { key: 'a', text: 'Các hình thức vận động thấp luôn bao hàm trong nó những hình thức vận động cao hơn.' },
      { key: 'b', text: 'Các hình thức vận động cao hiếm khi bao hàm trong nó những hình thức vận động thấp hơn.' },
      { key: 'c', text: 'Các hình thức vận động cao không bao hàm trong nó những hình thức vận động thấp hơn.' },
      { key: 'd', text: 'Các hình thức vận động cao luôn bao hàm trong nó những hình thức vận động thấp.' },
    ],
    imageAnswer: 'd',
    explanation:
      'Theo 5 hình thức vận động của Ăngghen (Cơ → Lý → Hóa → Sinh → Xã hội), hình thức vận động cao luôn phát sinh trên cơ sở và bao hàm các hình thức vận động thấp hơn (ví dụ vận động sinh học bao hàm cơ, lý, hóa).',
    whyNotOthers:
      'Vận động thấp không thể bao hàm vận động cao hơn (ví dụ hòn đá rơi cơ học không bao hàm vận động sinh học hay xã hội).',
    memoryTip: 'CAO bao hàm THẤP (không phải ngược lại).',
  },
  {
    id: 214,
    chapter: 2,
    originalNumber: 14,
    page: 44,
    topic: 'Vật chất và ý thức',
    question: 'Phát biểu nào dưới đây là SAI?',
    options: [
      { key: 'a', text: 'Nguồn gốc của ý thức bao gồm nguồn gốc tự nhiên và nguồn gốc xã hội.' },
      { key: 'b', text: 'Nguồn gốc tự nhiên của ý thức bao gồm bộ não người và thế giới khách quan tác động lên bộ não người.' },
      { key: 'c', text: 'Nguồn gốc xã hội của ý thức bao gồm lao động và ngôn ngữ.' },
      { key: 'd', text: 'Ý thức là cái vốn có trong bộ óc của con người.' },
    ],
    imageAnswer: 'd',
    explanation:
      'Ý thức KHÔNG phải cái bẩm sinh, tự nhiên vốn có sẵn trong bộ óc; nếu không có thế giới khách quan tác động cùng lao động và ngôn ngữ xã hội thì não người không thể tự sinh ra ý thức.',
    whyNotOthers:
      'Ba phát biểu còn lại trình bày chuẩn xác cấu trúc nguồn gốc tự nhiên và xã hội của ý thức theo giáo trình.',
    memoryTip: 'Ý thức không “có sẵn trong não” — nó hình thành qua phản ánh và thực tiễn xã hội.',
  },
  {
    id: 215,
    chapter: 2,
    originalNumber: 15,
    page: 44,
    topic: 'Vật chất và ý thức',
    question: 'Điều kiện cần cho sự ra đời của ý thức là:',
    options: [
      { key: 'a', text: 'Bộ não người.' },
      { key: 'b', text: 'Bộ não người và hiện thực khách quan tác động lên bộ não.' },
      { key: 'c', text: 'Năng lực chế tạo và sử dụng công cụ lao động.' },
      { key: 'd', text: 'Năng lực ngôn ngữ phát triển.' },
    ],
    imageAnswer: 'b',
    explanation:
      'Điều kiện CẦN (nguồn gốc tự nhiên) của ý thức đòi hỏi đủ cả hai yếu tố: bộ não người (cơ quan phản ánh) VÀ hiện thực khách quan tác động lên bộ não (nội dung phản ánh).',
    whyNotOthers:
      'Chỉ mỗi “bộ não người” tách rời thế giới bên ngoài thì chưa có nội dung gì để phản ánh; còn công cụ lao động và ngôn ngữ thuộc điều kiện ĐỦ (nguồn gốc xã hội).',
    memoryTip: 'Điều kiện CẦN = Nguồn gốc tự nhiên (Bộ não + Hiện thực khách quan).',
  },
  {
    id: 216,
    chapter: 2,
    originalNumber: 16,
    page: 44,
    topic: 'Vật chất và ý thức',
    question: 'Điều kiện đủ cho sự ra đời của ý thức là:',
    options: [
      { key: 'a', text: 'Lao động và ngôn ngữ.' },
      { key: 'b', text: 'Bộ não người và hiện thực khách quan.' },
      { key: 'c', text: 'Năng lực chế tạo và sử dụng công cụ lao động.' },
      { key: 'd', text: 'Ngôn ngữ phát triển với cả tiếng nói và chữ viết.' },
    ],
    imageAnswer: 'a',
    explanation:
      'Điều kiện ĐỦ (và giữ vai trò quyết định trực tiếp) là nguồn gốc xã hội, bao gồm LAO ĐỘNG và NGÔN NGỮ — trong đó lao động là yếu tố hàng đầu thúc đẩy ngôn ngữ ra đời.',
    whyNotOthers:
      '“Bộ não người và hiện thực khách quan” là điều kiện CẦN (tự nhiên); hai phương án còn lại chỉ nêu lẻ một phần (chỉ công cụ lao động hoặc chỉ chữ viết).',
    memoryTip: 'Điều kiện ĐỦ = Nguồn gốc xã hội (Lao động + Ngôn ngữ).',
  },
  {
    id: 217,
    chapter: 2,
    originalNumber: 17,
    page: 44,
    topic: 'Vật chất và ý thức',
    question: 'Theo quan điểm của chủ nghĩa duy vật biện chứng:',
    options: [
      { key: 'a', text: 'Phản ánh của thế giới vô cơ mang tính sáng tạo.' },
      { key: 'b', text: 'Phản ánh không phải là cái vốn có của thế giới vật chất.' },
      { key: 'c', text: 'Phản ánh là thuộc tính của mọi dạng vật chất.' },
      { key: 'd', text: 'Phản ánh chỉ là ý thức con người tưởng tượng ra.' },
    ],
    imageAnswer: 'c',
    explanation:
      'Chủ nghĩa duy vật biện chứng khẳng định phản ánh là thuộc tính phổ biến, vốn có của MỌI dạng vật chất (từ phản ánh cơ – lý – hóa ở vô cơ đến sinh học, tâm lý và đỉnh cao là ý thức).',
    whyNotOthers:
      'Chỉ phản ánh ở trình độ ý thức con người mới mang tính sáng tạo; còn nói phản ánh không vốn có của vật chất hay do tưởng tượng là sai hoàn toàn.',
    memoryTip: 'Phản ánh → thuộc tính của MỌI dạng vật chất; Ý thức → chỉ của BỘ NÃO NGƯỜI.',
  },
  {
    id: 218,
    chapter: 2,
    originalNumber: 18,
    page: 44,
    topic: 'Vật chất và ý thức',
    question: 'Xác định nhận định đúng:',
    options: [
      { key: 'a', text: 'Ý thức là thuộc tính của mọi dạng vật chất.' },
      { key: 'b', text: 'Vật chất sinh ra ý thức giống như “gan tiết ra mật”.' },
      { key: 'c', text: 'Ý thức là quà tặng của Thượng Đế ban cho con người.' },
      { key: 'd', text: 'Ý thức là thuộc tính của một dạng vật chất có tổ chức cao nhất là bộ não người.' },
    ],
    imageAnswer: 'd',
    explanation:
      'Ý thức không phải của mọi vật chất mà chỉ là thuộc tính đặc thù của một dạng vật chất sống có tổ chức cao nhất là bộ não người.',
    whyNotOthers:
      'Coi mọi vật chất đều có ý thức là sai (vật hoạt luận); ví “gan tiết ra mật” là duy vật tầm thường; “quà tặng Thượng Đế” là duy tâm tôn giáo.',
    memoryTip: 'Ý thức = thuộc tính của bộ não người (dạng vật chất tổ chức cao nhất).',
  },
  {
    id: 219,
    chapter: 2,
    originalNumber: 19,
    page: 45,
    topic: 'Vật chất và ý thức',
    question: 'Trình tự sắp xếp nào sau đây là đúng về trình độ các hình thức phản ánh từ phức tạp đến đơn giản của vật chất?',
    options: [
      { key: 'a', text: 'Phản ánh ý thức → Phản ánh vật lý, hóa học → phản ánh sinh học → phản ánh tâm lý.' },
      { key: 'b', text: 'Phản ánh vật lý, hóa học → phản ánh sinh học → phản ánh tâm lý → phản ánh ý thức.' },
      { key: 'c', text: 'Phản ánh ý thức → phản ánh tâm lý → phản ánh sinh học → phản ánh vật lý, hóa học.' },
      { key: 'd', text: 'Phản ánh ý thức → phản ánh sinh học → phản ánh tâm lý → phản ánh vật lý, hóa học.' },
    ],
    imageAnswer: 'c',
    explanation:
      'Chú ý đề hỏi từ PHỨC TẠP ĐẾN ĐƠN GIẢN (giảm dần): Ý thức (người) → Tâm lý (động vật có thần kinh) → Sinh học (sinh vật) → Vật lý, hóa học (thế giới vô cơ).',
    whyNotOthers:
      'Phương án bắt đầu từ “vật lý, hóa học” lại xếp theo chiều ngược lại (từ đơn giản đến phức tạp) — đây là bẫy rất hay gặp trong đề thi!',
    memoryTip: 'Đọc kỹ chiều mũi tên: Đơn giản → Phức tạp (Lý-Hóa < Sinh < Tâm < Ý thức).',
  },
  {
    id: 220,
    chapter: 2,
    originalNumber: 20,
    page: 45,
    topic: 'Vật chất và ý thức',
    question: 'Lựa chọn câu đúng:',
    options: [
      { key: 'a', text: 'Ý thức là một hiện tượng cá nhân thuần túy.' },
      { key: 'b', text: 'Ý thức không là hiện tượng cá nhân cũng không là hiện tượng xã hội.' },
      { key: 'c', text: 'Ý thức của con người là sự hồi tưởng của ý niệm tuyệt đối.' },
      { key: 'd', text: 'Ý thức không phải thuần túy là hiện tượng cá nhân mà là hiện tượng xã hội.' },
    ],
    imageAnswer: 'd',
    explanation:
      'Ý thức tồn tại trong từng bộ óc cá nhân nhưng ngay từ nguồn gốc (lao động, ngôn ngữ) đến nội dung phản ánh đều mang bản chất xã hội sâu sắc.',
    whyNotOthers:
      'Coi ý thức là cá nhân thuần túy sẽ bỏ quên nguồn gốc xã hội; “hồi tưởng ý niệm tuyệt đối” là duy tâm khách quan của Platông.',
    memoryTip: 'Bản chất của ý thức luôn mang tính XÃ HỘI.',
  },
  {
    id: 221,
    chapter: 2,
    originalNumber: 21,
    page: 45,
    topic: 'Vật chất và ý thức',
    question: 'Theo quan điểm của chủ nghĩa duy vật biện chứng, bản chất của ý thức là:',
    options: [
      { key: 'a', text: 'Sự phản ánh tích cực, năng động, sáng tạo thế giới khách quan vào trong đầu óc con người.' },
      { key: 'b', text: 'Tiếp nhận và xử lý các kích thích từ môi trường bên ngoài vào bên trong bộ não.' },
      { key: 'c', text: 'Hình ảnh của thế giới khách quan và suy nghĩ chủ quan.' },
      { key: 'd', text: 'Quá trình vật chất vận động bên trong bộ não.' },
    ],
    imageAnswer: 'a',
    explanation:
      'Bản chất của ý thức không phải sự sao chép thụ động như gương soi, mà là sự phản ánh TÍCH CỰC, NĂNG ĐỘNG, SÁNG TẠO thế giới khách quan vào trong bộ óc con người.',
    whyNotOthers:
      '“Tiếp nhận kích thích” chỉ dừng ở phản xạ sinh học; “quá trình vật chất trong não” đồng nhất ý thức với vật chất (sai lầm tầm thường).',
    memoryTip: 'Bản chất ý thức = 3 tính từ vàng: Tích cực · Năng động · Sáng tạo.',
  },
  {
    id: 222,
    chapter: 2,
    originalNumber: 22,
    page: 45,
    topic: 'Vật chất và ý thức',
    question: 'Ăngghen cho rằng, ý thức là “hình ảnh chủ quan về hiện thực khách quan”, điều ấy có nghĩa là gì?',
    options: [
      { key: 'a', text: 'Ý thức là hình ảnh vật lý hình thành trong não người dưới tác động của hiện thực khách quan.' },
      { key: 'b', text: 'Ý thức là sự sáng tạo mang tính chủ quan của chủ thể, có thể phản ánh những gì hiện thực khách quan không biểu hiện ra bên ngoài.' },
      { key: 'c', text: 'Chức năng của bộ não người là tạo ra ý thức để phản ánh hiện thực khách quan.' },
      { key: 'd', text: 'Ý thức là hình ảnh tinh thần tồn tại trong não người, phản ánh tích cực, sáng tạo về hiện thực khách quan.' },
    ],
    imageAnswer: 'd',
    explanation:
      '“Hình ảnh chủ quan về hiện thực khách quan” nhấn mạnh: nội dung do thế giới khách quan quy định, nhưng hình thức tồn tại là HÌNH ẢNH TINH THẦN mang dấu ấn chủ quan, sáng tạo của con người.',
    whyNotOthers:
      'Ý thức KHÔNG phải “hình ảnh vật lý” (nó phi vật chất); ý nói “sáng tạo mang tính chủ quan của chủ thể” dễ bị hiểu thành tách rời hiện thực khách quan.',
    memoryTip: 'Hình ảnh tinh thần (chủ quan) + nội dung bắt nguồn từ hiện thực (khách quan).',
  },
  {
    id: 223,
    chapter: 2,
    originalNumber: 23,
    page: 45,
    topic: 'Vật chất và ý thức',
    question: 'Chủ nghĩa duy vật biện chứng khẳng định rằng:',
    options: [
      { key: 'a', text: 'Ý thức quyết định vật chất, vật chất có tính độc lập tương đối và tác động trở lại ý thức.' },
      { key: 'b', text: 'Ý thức quyết định vật chất, vật chất hoàn toàn độc lập và tác động trở lại ý thức.' },
      { key: 'c', text: 'Vật chất quyết định ý thức, ý thức có tính độc lập tương đối và tác động trở lại vật chất.' },
      { key: 'd', text: 'Vật chất quyết định ý thức, ý thức hoàn toàn độc lập và tác động trở lại vật chất.' },
    ],
    imageAnswer: 'c',
    explanation:
      'Đây là nội dung cốt lõi của mối quan hệ biện chứng giữa vật chất và ý thức: vật chất quyết định ý thức, còn ý thức có tính ĐỘC LẬP TƯƠNG ĐỐI và tác động trở lại vật chất.',
    whyNotOthers:
      'Hai phương án đặt “ý thức quyết định vật chất” là duy tâm; còn nói ý thức “hoàn toàn độc lập” với vật chất là phủ nhận nguồn gốc vật chất của nó.',
    memoryTip: 'Vật chất quyết định · Ý thức độc lập TƯƠNG ĐỐI và tác động trở lại.',
  },
  {
    id: 224,
    chapter: 2,
    originalNumber: 24,
    page: 46,
    topic: 'Vật chất và ý thức',
    question: 'Xác định câu trả lời đúng theo quan điểm của chủ nghĩa duy vật biện chứng về vai trò của ý thức:',
    options: [
      { key: 'a', text: 'Vai trò của ý thức là sự phản ánh sáng tạo thực tại khách quan và đồng thời có sự tác động trở lại thực tại đó thông qua hoạt động thực tiễn của con người.' },
      { key: 'b', text: 'Ý thức là cái phụ thuộc vào nguồn gốc sinh ra nó, vì vậy chỉ có vật chất là cái năng động, tích cực.' },
      { key: 'c', text: 'Ý thức chỉ là sự sao chép nguyên xi thế giới hiện thực nên không có vai trò gì đối với thực tiễn.' },
      { key: 'd', text: 'Ý thức tự nó chỉ làm thay đổi tư tưởng, do đó ý thức hoàn toàn không có vai trò gì đối với thực tiễn.' },
    ],
    imageAnswer: 'a',
    explanation:
      'Tự bản thân ý thức không trực tiếp thay đổi được thế giới vật chất, nhưng thông qua HOẠT ĐỘNG THỰC TIỄN của con người, ý thức có thể chỉ đạo hành động và tác động trở lại hiện thực khách quan.',
    whyNotOthers:
      'Ba phương án còn lại đều hạ thấp hoặc phủ nhận hoàn toàn vai trò năng động, sáng tạo của ý thức (lỗi duy vật siêu hình, máy móc).',
    memoryTip: 'Ý thức tác động vào vật chất phải THÔNG QUA hoạt động thực tiễn.',
  },
  {
    id: 225,
    chapter: 2,
    originalNumber: 25,
    page: 46,
    topic: 'Vật chất và ý thức',
    question: 'Từ mối quan hệ giữa vật chất và ý thức, chúng ta rút ra nguyên tắc phương pháp luận chủ đạo nào cho hoạt động nhận thức và thực tiễn:',
    options: [
      { key: 'a', text: 'Nguyên tắc toàn diện.' },
      { key: 'b', text: 'Nguyên tắc lịch sử - cụ thể.' },
      { key: 'c', text: 'Nguyên tắc thống nhất giữa lý luận và thực tiễn.' },
      { key: 'd', text: 'Nguyên tắc tôn trọng tính khách quan kết hợp với phát huy tính năng động, chủ quan.' },
    ],
    imageAnswer: 'd',
    explanation:
      'Từ vai trò quyết định của vật chất ta phải tôn trọng tính khách quan; từ sự tác động trở lại của ý thức ta phải phát huy tính năng động, sáng tạo chủ quan.',
    whyNotOthers:
      '“Toàn diện” và “lịch sử - cụ thể” rút ra từ nguyên lý mối liên hệ phổ biến; “thống nhất lý luận & thực tiễn” rút ra từ lý luận nhận thức.',
    memoryTip: 'Vật chất – Ý thức → Tôn trọng KHÁCH QUAN + Phát huy NĂNG ĐỘNG CHỦ QUAN.',
  },

  // ===== PHÉP BIỆN CHỨNG DUY VẬT (Câu 26–40, trang 46–49) =====
  {
    id: 226,
    chapter: 2,
    originalNumber: 26,
    page: 46,
    topic: 'Phép biện chứng duy vật',
    question: 'Biện chứng khách quan là phạm trù dùng để chỉ...',
    options: [
      { key: 'a', text: 'Biện chứng của chính quá trình nhận thức thế giới bởi con người.' },
      { key: 'b', text: 'Biện chứng của tư duy phản ánh thế giới vào bộ óc con người.' },
      { key: 'c', text: 'Biện chứng của bản thân thế giới tồn tại khách quan, độc lập với ý thức con người.' },
      { key: 'd', text: 'Sự phản ánh của biện chứng khách quan vào đầu óc con người.' },
    ],
    imageAnswer: 'c',
    explanation:
      'Biện chứng khách quan là biện chứng vốn có của chính bản thân thế giới vật chất, tồn tại độc lập với ý thức con người (đối lập với biện chứng chủ quan là sự phản ánh nó trong tư duy).',
    whyNotOthers:
      'Ba phương án còn lại đều mô tả “biện chứng chủ quan” (quá trình nhận thức, tư duy phản ánh trong bộ óc con người).',
    memoryTip: 'Khách quan = của bản thân thế giới vật chất; Chủ quan = của tư duy.',
  },
  {
    id: 227,
    chapter: 2,
    originalNumber: 27,
    page: 46,
    topic: 'Phép biện chứng duy vật',
    question: 'Phát biểu nào dưới đây là SAI?',
    options: [
      { key: 'a', text: 'Mối liên hệ phổ biến có tính khách quan.' },
      { key: 'b', text: 'Mối liên hệ phổ biến có tính đa dạng, phong phú.' },
      { key: 'c', text: 'Mối liên hệ giữa các sự vật, hiện tượng có tính phổ biến.' },
      { key: 'd', text: 'Mối liên hệ giữa các sự vật, hiện tượng chỉ là do con người tưởng tượng ra.' },
    ],
    imageAnswer: 'd',
    explanation:
      'Mối liên hệ giữa các sự vật tồn tại khách quan vốn có ở thế giới, KHÔNG phải sản phẩm tưởng tượng hay gán ghép chủ quan của con người.',
    whyNotOthers:
      'Ba phát biểu còn lại chính xác là 3 tính chất cơ bản của nguyên lý mối liên hệ phổ biến: khách quan, phổ biến, đa dạng – phong phú.',
    memoryTip: '3 tính chất mối liên hệ: Khách quan · Phổ biến · Đa dạng, phong phú.',
  },
  {
    id: 228,
    chapter: 2,
    originalNumber: 28,
    page: 46,
    topic: 'Phép biện chứng duy vật',
    question: 'Quan niệm triết học nào cho rằng cơ sở của mối liên hệ các sự vật, hiện tượng là ở tính thống nhất vật chất của thế giới?',
    options: [
      { key: 'a', text: 'Chủ nghĩa duy vật chất phác.' },
      { key: 'b', text: 'Chủ nghĩa duy vật siêu hình.' },
      { key: 'c', text: 'Chủ nghĩa duy tâm khách quan.' },
      { key: 'd', text: 'Chủ nghĩa duy vật biện chứng.' },
    ],
    imageAnswer: 'd',
    explanation:
      'Chủ nghĩa duy vật biện chứng lý giải các sự vật liên hệ phổ biến với nhau vì chúng đều bắt nguồn từ và tồn tại trong một thế giới vật chất thống nhất.',
    whyNotOthers:
      'Duy tâm khách quan coi cơ sở liên hệ là “ý niệm tuyệt đối”; duy vật siêu hình tách rời cô lập sự vật; duy vật chất phác còn phỏng đoán trực quan.',
    memoryTip: 'Cơ sở mối liên hệ = Tính thống nhất vật chất → Duy vật biện chứng.',
  },
  {
    id: 229,
    chapter: 2,
    originalNumber: 29,
    page: 47,
    topic: 'Phép biện chứng duy vật',
    question: 'Câu chuyện dân gian nào sau đây đưa ra bài học về sự cần thiết phải có quan điểm toàn diện trong nhận thức?',
    options: [
      { key: 'a', text: 'Đẽo cày giữa đường.' },
      { key: 'b', text: 'Trí khôn của ta đây.' },
      { key: 'c', text: 'Cóc kiện trời.' },
      { key: 'd', text: 'Thầy bói xem voi.' },
    ],
    imageAnswer: 'd',
    explanation:
      '“Thầy bói xem voi” phê phán cách nhìn phiến diện, một chiều (chỉ sờ một bộ phận đã kết luận cả con voi), nhắc nhở ta phải có quan điểm TOÀN DIỆN trong nhận thức.',
    whyNotOthers:
      '“Đẽo cày giữa đường” phê phán sự thiếu chủ kiến, dao động; “Trí khôn của ta đây” và “Cóc kiện trời” nói về sức mạnh trí tuệ và đoàn kết.',
    memoryTip: 'Thầy bói xem voi = phiến diện ↔ bài học phải TOÀN DIỆN.',
  },
  {
    id: 230,
    chapter: 2,
    originalNumber: 30,
    page: 47,
    topic: 'Phép biện chứng duy vật',
    question: 'Chủ nghĩa duy vật biện chứng cho rằng:',
    options: [
      { key: 'a', text: 'Phát triển chỉ là sự tăng lên đơn thuần về lượng.' },
      { key: 'b', text: 'Phát triển chỉ là kết quả của cảm giác con người.' },
      { key: 'c', text: 'Phát triển chỉ diễn ra trong lĩnh vực xã hội và xét tới cùng chỉ là sự tha hoá của ý niệm tuyệt đối.' },
      { key: 'd', text: 'Phát triển là sự vận động đi lên, từ đơn giản đến phức tạp, từ kém hoàn thiện đến hoàn thiện hơn.' },
    ],
    imageAnswer: 'd',
    explanation:
      'Phát triển là khái niệm chỉ khuynh hướng vận động theo chiều hướng đi lên, từ thấp đến cao, từ đơn giản đến phức tạp, từ kém hoàn thiện đến hoàn thiện hơn.',
    whyNotOthers:
      'Coi phát triển chỉ là tăng/giảm về lượng là siêu hình; “cảm giác con người” là duy tâm chủ quan; “tha hóa ý niệm tuyệt đối” là duy tâm khách quan của Hêghen.',
    memoryTip: 'Phát triển ≠ Vận động nói chung. Phát triển phải có khuynh hướng ĐI LÊN.',
  },
  {
    id: 231,
    chapter: 2,
    originalNumber: 31,
    page: 47,
    topic: 'Phép biện chứng duy vật',
    starred: true,
    question: 'Từ nguyên lý về sự phát triển của phép biện chứng duy vật, chúng ta rút ra nguyên tắc phương pháp luận nào cho hoạt động lý luận và thực tiễn?',
    options: [
      { key: 'a', text: 'Nguyên tắc khách quan.' },
      { key: 'b', text: 'Nguyên tắc phát triển.' },
      { key: 'c', text: 'Nguyên tắc toàn diện.' },
      { key: 'd', text: 'Nguyên tắc thống nhất giữa lý luận và thực tiễn.' },
    ],
    imageAnswer: 'b',
    explanation:
      'Câu trọng tâm đánh dấu sao (★): Nguyên lý về sự phát triển trực tiếp đòi hỏi ta phải tuân theo NGUYÊN TẮC PHÁT TRIỂN (nhìn sự vật trong sự vận động, biến đổi và khuynh hướng đi lên, ủng hộ cái mới).',
    whyNotOthers:
      '“Toàn diện” rút ra từ nguyên lý mối liên hệ phổ biến; “khách quan” rút ra từ mối quan hệ vật chất – ý thức; “thống nhất lý luận – thực tiễn” rút ra từ lý luận nhận thức.',
    memoryTip: 'Nguyên lý sự phát triển → Nguyên tắc phát triển (chống bảo thủ, định kiến).',
  },
  {
    id: 232,
    chapter: 2,
    originalNumber: 32,
    page: 47,
    topic: 'Phép biện chứng duy vật',
    question: 'Giả sử Hà Nội là một cái riêng thì yếu tố nào sau đây là cái đơn nhất của nó?',
    options: [
      { key: 'a', text: 'Thủ đô nước CHXHCN Việt Nam.' },
      { key: 'b', text: 'Mật độ dân số cao.' },
      { key: 'c', text: 'Ô nhiễm không khí nghiêm trọng.' },
      { key: 'd', text: 'Lối sống đô thị.' },
    ],
    imageAnswer: 'a',
    explanation:
      'Cái đơn nhất là thuộc tính chỉ có ở DUY NHẤT một sự vật/hiện tượng này mà không lặp lại ở cái khác: hiện tại chỉ duy nhất Hà Nội là “Thủ đô nước CHXHCN Việt Nam”.',
    whyNotOthers:
      'Mật độ dân số cao, ô nhiễm không khí và lối sống đô thị đều xuất hiện lặp lại ở nhiều đô thị lớn khác (TP.HCM, Bắc Kinh, Băng Cốc...) nên chúng là “cái chung”.',
    memoryTip: 'Cái đơn nhất = chỉ MỘT mình nó có; Cái chung = nhiều cái cùng có.',
  },
  {
    id: 233,
    chapter: 2,
    originalNumber: 33,
    page: 47,
    topic: 'Phép biện chứng duy vật',
    question: 'Phát biểu nào sau đây là đúng với quan niệm của triết học Mác – Lênin?',
    options: [
      { key: 'a', text: 'Cái chung là cái bao trùm toàn bộ cái riêng.' },
      { key: 'b', text: 'Chỉ có cái chung tồn tại thực còn cái riêng không tồn tại.' },
      { key: 'c', text: 'Chỉ có cái riêng tồn tại thực còn cái chung chỉ là tên gọi trống rỗng.' },
      { key: 'd', text: 'Cái chung, cái riêng cùng tồn tại khách quan, giữa chúng có mối quan hệ hữu cơ.' },
    ],
    imageAnswer: 'd',
    explanation:
      'Theo phép biện chứng duy vật, cả cái chung và cái riêng đều tồn tại khách quan và gắn bó hữu cơ: cái chung chỉ tồn tại trong cái riêng, thông qua cái riêng để biểu hiện sự tồn tại của mình.',
    whyNotOthers:
      'Cái riêng phong phú hơn cái chung (không phải cái chung bao trùm toàn bộ); hai quan điểm phủ nhận cái riêng hoặc cái chung là sai lầm của phái duy thực / duy danh trung cổ.',
    memoryTip: 'Cái chung và cái riêng CÙNG tồn tại khách quan, gắn bó hữu cơ.',
  },
  {
    id: 234,
    chapter: 2,
    originalNumber: 34,
    page: 48,
    topic: 'Phép biện chứng duy vật',
    question: 'Vì sao trong nhận thức và hoạt động thực tiễn chúng ta phải phân tích, xem xét kỹ các nguyên nhân gây ra một kết quả nào đó?',
    options: [
      { key: 'a', text: 'Vì một kết quả do nhiều nguyên nhân sinh ra và các nguyên nhân ấy có vị trí, vai trò như nhau.' },
      { key: 'b', text: 'Vì mọi kết quả đều có một nguyên nhân nào đó sinh ra.' },
      { key: 'c', text: 'Vì một kết quả do nhiều nguyên nhân sinh ra và các nguyên nhân ấy có vị trí, vai trò khác nhau.' },
      { key: 'd', text: 'Vì một nguyên nhân sinh ra nhiều kết quả và các kết quả có vị trí vai trò khác nhau.' },
    ],
    imageAnswer: 'c',
    explanation:
      'Một kết quả thường do nhiều nguyên nhân tạo nên (chủ yếu – thứ yếu, bên trong – bên ngoài) với vị trí, vai trò KHÁC NHAU. Phải phân tích kỹ để tìm đúng nguyên nhân cơ bản, chủ yếu.',
    whyNotOthers:
      'Các nguyên nhân KHÔNG có vai trò như nhau; còn hai ý kia chưa lý giải tại sao cần phân tích sâu các nguyên nhân sinh ra cùng một kết quả.',
    memoryTip: '1 kết quả ← nhiều nguyên nhân (vai trò KHÁC nhau) → phải phân loại kỹ.',
  },
  {
    id: 235,
    chapter: 2,
    originalNumber: 35,
    page: 48,
    topic: 'Phép biện chứng duy vật',
    question: 'Vì sao trong nhận thức và hoạt động thực tiễn chúng ta không được phủ nhận mối quan hệ nhân – quả?',
    options: [
      { key: 'a', text: 'Vì mối liên hệ nhân – quả biểu hiện rất phức tạp.' },
      { key: 'b', text: 'Vì nguyên nhân và kết quả có sự chuyển hóa lẫn nhau.' },
      { key: 'c', text: 'Vì nguyên nhân là cái có trước, kết quả là cái có sau.' },
      { key: 'd', text: 'Vì mối liên hệ nhân – quả tồn tại khách quan.' },
    ],
    imageAnswer: 'd',
    explanation:
      'Bởi mối liên hệ nhân – quả mang tính KHÁCH QUAN (tồn tại độc lập với ý muốn chủ quan), nên con người không thể phủ nhận mà phải tôn trọng và tìm ra nó.',
    whyNotOthers:
      'Cái có trước – có sau chưa đủ (ban ngày có trước ban đêm nhưng không sinh ra ban đêm); còn phức tạp hay chuyển hóa là đặc điểm vận động, không phải lý do gốc không được phủ nhận.',
    memoryTip: 'Không được phủ nhận → vì nó tồn tại KHÁCH QUAN.',
  },
  {
    id: 236,
    chapter: 2,
    originalNumber: 36,
    page: 48,
    topic: 'Phép biện chứng duy vật',
    question: 'Điền từ thích hợp vào chỗ trống (…) để có được một định nghĩa đúng: “Phạm trù tất nhiên dùng để chỉ cái do …. của kết cấu vật chất quyết định và trong những điều kiện nhất định, nó phải xảy ra như thế, không thể khác”.',
    options: [
      { key: 'a', text: 'Những nguyên nhân cơ bản, bên trong.' },
      { key: 'b', text: 'Những nguyên nhân bên ngoài.' },
      { key: 'c', text: 'Những nguyên nhân không cơ bản.' },
      { key: 'd', text: 'Những nguyên nhân thứ yếu.' },
    ],
    imageAnswer: 'a',
    explanation:
      'Cái tất nhiên bắt nguồn từ những nguyên nhân CƠ BẢN, BÊN TRONG của kết cấu vật chất, nên khi đủ điều kiện nó chắc chắn phải xảy ra như thế.',
    whyNotOthers:
      'Nguyên nhân bên ngoài, không cơ bản hay thứ yếu lại sinh ra cái “ngẫu nhiên” (có thể xảy ra thế này hoặc thế khác).',
    memoryTip: 'Tất nhiên ↔ nguyên nhân CƠ BẢN, BÊN TRONG; Ngẫu nhiên ↔ bên ngoài.',
  },
  {
    id: 237,
    chapter: 2,
    originalNumber: 37,
    page: 48,
    topic: 'Phép biện chứng duy vật',
    question: 'Triết học Mác - Lênin cho rằng:',
    options: [
      { key: 'a', text: 'Cả tất nhiên và ngẫu nhiên đều có tính quy luật.' },
      { key: 'b', text: 'Ngẫu nhiên mang tính xác suất, chỉ có tất nhiên có tính quy luật.' },
      { key: 'c', text: 'Mọi thứ đều là tất nhiên, ngẫu nhiên là cái tất nhiên không có quy luật.' },
      { key: 'd', text: 'Tất nhiên và ngẫu nhiên đều không có tính quy luật.' },
    ],
    imageAnswer: 'a',
    explanation:
      'Theo phép biện chứng duy vật, cả tất nhiên lẫn ngẫu nhiên đều tồn tại khách quan và đều có tính quy luật riêng (tất nhiên là quy luật động lực, còn ngẫu nhiên tuân theo quy luật thống kê).',
    whyNotOthers:
      'Chủ nghĩa duy vật biện chứng bác bỏ quan điểm tuyệt đối hóa tất nhiên (thuyết tất định máy móc) hay phủ nhận hoàn toàn quy luật của cái ngẫu nhiên.',
    memoryTip: 'Tất nhiên & Ngẫu nhiên ĐỀU khách quan và ĐỀU có tính quy luật.',
  },
  {
    id: 238,
    chapter: 2,
    originalNumber: 38,
    page: 49,
    topic: 'Phép biện chứng duy vật',
    question: 'Điền từ thích hợp vào chỗ trống (…) để có được một định nghĩa đúng: “Triết học Mác - Lênin dùng phạm trù … để chỉ cách thức liên hệ, tổ chức, sắp xếp các phần tử, yếu tố, bộ phận cấu thành một đối tượng nhất định”.',
    options: [
      { key: 'a', text: 'Bản chất.' },
      { key: 'b', text: 'Hiện tượng.' },
      { key: 'c', text: 'Nội dung.' },
      { key: 'd', text: 'Hình thức.' },
    ],
    imageAnswer: 'd',
    explanation:
      '“Hình thức” (chủ yếu là hình thức bên trong) là phương thức tồn tại, cách thức liên kết, tổ chức, sắp xếp các yếu tố nội dung cấu thành sự vật.',
    whyNotOthers:
      '“Nội dung” là tổng hợp chính các yếu tố tạo nên sự vật; “bản chất” là các mối liên hệ tất nhiên bên trong; “hiện tượng” là biểu hiện bên ngoài của bản chất.',
    memoryTip: '“Cách thức liên hệ, tổ chức, sắp xếp” → HÌNH THỨC.',
  },
  {
    id: 239,
    chapter: 2,
    originalNumber: 39,
    page: 49,
    topic: 'Phép biện chứng duy vật',
    question: 'Vì sao trong nhận thức và hoạt động thực tiễn ta không được xem nhẹ hình thức?',
    options: [
      { key: 'a', text: 'Vì hình thức là yếu tố thường xuyên biến đổi.' },
      { key: 'b', text: 'Vì hình thức là yếu tố ổn định hơn nội dung.' },
      { key: 'c', text: 'Vì hình thức có tính độc lập tương đối đối với nội dung.' },
      { key: 'd', text: 'Vì hình thức quyết định nội dung.' },
    ],
    imageAnswer: 'c',
    explanation:
      'Tuy nội dung quyết định hình thức, nhưng hình thức có tính ĐỘC LẬP TƯƠNG ĐỐI và tác động mạnh mẽ trở lại nội dung (phù hợp thì thúc đẩy, không phù hợp thì kìm hãm sự phát triển).',
    whyNotOthers:
      'Nội dung mới là yếu tố thường xuyên biến đổi, hình thức ổn định hơn (nhưng lý do sâu xa không xem nhẹ là tính độc lập tương đối & sự tác động trở lại). Hình thức KHÔNG quyết định nội dung.',
    memoryTip: 'Không xem nhẹ hình thức → vì nó có TÍNH ĐỘC LẬP TƯƠNG ĐỐI (thúc đẩy hoặc kìm hãm nội dung).',
  },
  {
    id: 240,
    chapter: 2,
    originalNumber: 40,
    page: 49,
    topic: 'Phép biện chứng duy vật',
    question: 'Phạm trù nào được dùng để chỉ tổng thể các mối liên hệ khách quan, tất nhiên, tương đối ổn định bên trong, quy định sự vận động, phát triển của đối tượng và thể hiện mình qua các hiện tượng tương ứng của đối tượng?',
    options: [
      { key: 'a', text: 'Nội dung.' },
      { key: 'b', text: 'Hình thức.' },
      { key: 'c', text: 'Bản chất.' },
      { key: 'd', text: 'Hiện tượng.' },
    ],
    imageAnswer: 'c',
    explanation:
      'Chính định nghĩa sách giáo khoa của phạm trù BẢN CHẤT: tổng thể các mối liên hệ khách quan, tất nhiên, tương đối ổn định bên trong, quy định sự vận động, phát triển của sự vật.',
    whyNotOthers:
      '“Hiện tượng” là mặt biểu hiện bên ngoài (thường xuyên biến đổi); còn “nội dung” và “hình thức” nói về các yếu tố cấu thành và cách sắp xếp chúng.',
    memoryTip: 'Thấy “tất nhiên, ổn định bên trong, thể hiện qua hiện tượng” → BẢN CHẤT.',
  },
];
