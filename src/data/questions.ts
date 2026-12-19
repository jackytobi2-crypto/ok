import { CHAPTER_2_PART_A } from './chapter2PartA';
import { CHAPTER_2_PART_B } from './chapter2PartB';

export type OptionKey = 'a' | 'b' | 'c' | 'd';
export type ChapterId = 1 | 2;
export type QuizPartId = 'mixed' | 'ch1' | 'ch2';

export interface ChapterInfo {
  id: ChapterId;
  shortLabel: string;
  title: string;
  pageRange?: string;
  mcqCount: number;
  trueFalseCount: number;
  ready: boolean;
}

export interface QuizPartInfo {
  id: QuizPartId;
  partLabel: string;
  title: string;
  subtitle: string;
  pageRange: string;
  mcqCount: number;
  trueFalseCount: number;
}

export const CHAPTERS: ChapterInfo[] = [
  {
    id: 1,
    shortLabel: 'Chương 1',
    title: 'Khái luận về Triết học và Triết học Mác – Lênin',
    pageRange: 'Trang 12–17',
    mcqCount: 35,
    trueFalseCount: 5,
    ready: true,
  },
  {
    id: 2,
    shortLabel: 'Chương 2',
    title: 'Chủ nghĩa duy vật biện chứng',
    pageRange: 'Trang 41–57',
    mcqCount: 80,
    trueFalseCount: 0,
    ready: true,
  },
];

export const QUIZ_PARTS: QuizPartInfo[] = [
  {
    id: 'mixed',
    partLabel: 'Phần 1',
    title: 'Trộn đề Chương 1 & 2',
    subtitle: 'Tổng hợp toàn bộ câu hỏi hai chương, tự động xáo trộn ngẫu nhiên',
    pageRange: 'Trang 12–17 & 41–57',
    mcqCount: 115,
    trueFalseCount: 5,
  },
  {
    id: 'ch1',
    partLabel: 'Phần 2',
    title: 'Chỉ có Chương 1',
    subtitle: 'Khái luận về Triết học và Triết học Mác – Lênin',
    pageRange: 'Trang 12–17',
    mcqCount: 35,
    trueFalseCount: 5,
  },
  {
    id: 'ch2',
    partLabel: 'Phần 3',
    title: 'Chỉ có Chương 2',
    subtitle: 'Chủ nghĩa duy vật biện chứng (Vật chất & ý thức, PBCDV, Nhận thức)',
    pageRange: 'Trang 41–57',
    mcqCount: 80,
    trueFalseCount: 0,
  },
];

export interface McqOption {
  key: OptionKey;
  text: string;
}

export interface McqQuestion {
  id: number;
  chapter?: ChapterId;
  originalNumber: number;
  page: number;
  topic: string;
  question: string;
  options: McqOption[];
  /** Đáp án cuối cùng khoanh trên hình (ưu tiên vòng tròn đỏ nếu có sửa). */
  imageAnswer: OptionKey;
  /** Đáp án chuẩn theo giáo trình (nếu có điểm cần lưu ý so với vòng đỏ trên hình). */
  textbookAnswer?: OptionKey;
  /** Câu được đánh dấu sao (★) trọng tâm trên hình. */
  starred?: boolean;
  /** Lời giải ân cần của giảng viên Triết học Mác – Lênin. */
  explanation: string;
  /** Phân tích vì sao loại các phương án nhiễu (không dùng chữ cái cứng để vẫn đúng khi xáo trộn A-D). */
  whyNotOthers: string;
  /** Mẹo nhớ nhanh trong phòng thi. */
  memoryTip: string;
  /** Ghi chú đối chiếu học thuật khi có khác biệt giữa khoanh đỏ và giáo trình. */
  academicNote?: string;
}

export interface TrueFalseQuestion {
  id: number;
  chapter?: ChapterId;
  originalNumber: number;
  page: number;
  statement: string;
  answer: boolean;
  explanation: string;
  keyPoints: string[];
}

export const MCQ_QUESTIONS: McqQuestion[] = [
  {
    id: 1,
    originalNumber: 1,
    page: 12,
    topic: 'Khái lược & Nguồn gốc',
    question: 'Theo quan điểm của triết học Hy Lạp cổ đại, “triết học” là gì?',
    options: [
      { key: 'a', text: 'Yêu mến sự thông thái.' },
      { key: 'b', text: 'Tình yêu cuộc sống.' },
      { key: 'c', text: 'Yêu quý thiên nhiên.' },
      { key: 'd', text: 'Tình yêu thần thánh.' },
    ],
    imageAnswer: 'a',
    explanation:
      'Trong tiếng Hy Lạp cổ đại, “triết học” (Philosophia) ghép từ “philos” (yêu mến) và “sophia” (sự thông thái), có nghĩa gốc là yêu mến sự thông thái, khát khao tìm kiếm chân lý của con người.',
    whyNotOthers:
      'Các phương án “tình yêu cuộc sống”, “yêu quý thiên nhiên” hay “tình yêu thần thánh” chỉ là nghĩa thông thường hoặc thiên về tôn giáo, không khớp với nghĩa từ nguyên Philosophia.',
    memoryTip: 'Philos = yêu mến + Sophia = thông thái → “Yêu mến sự thông thái”.',
  },
  {
    id: 2,
    originalNumber: 2,
    page: 12,
    topic: 'Khái lược & Nguồn gốc',
    question: 'Nguồn gốc ra đời của triết học là:',
    options: [
      { key: 'a', text: 'Nguồn gốc tự nhiên và xã hội.' },
      { key: 'b', text: 'Nguồn gốc kinh tế - xã hội.' },
      { key: 'c', text: 'Nguồn gốc nhận thức và tự nhiên.' },
      { key: 'd', text: 'Nguồn gốc nhận thức và xã hội.' },
    ],
    imageAnswer: 'd',
    explanation:
      'Triết học ra đời khi hội đủ hai nguồn gốc: nguồn gốc nhận thức (tư duy con người đạt trình độ khái quát, trừu tượng hóa cao) và nguồn gốc xã hội (xuất hiện tư hữu, phân chia giai cấp và tách lao động trí óc khỏi lao động chân tay).',
    whyNotOthers:
      'Những phương án gắn với “tự nhiên” hoặc chỉ nêu mỗi “kinh tế - xã hội” đều thiếu yếu tố cốt lõi là sự phát triển của tư duy nhận thức con người.',
    memoryTip: 'Nhớ cặp đôi vàng: “Nhận thức” (tư duy) + “Xã hội” (giai cấp & lao động trí óc).',
  },
  {
    id: 3,
    originalNumber: 3,
    page: 12,
    topic: 'Vấn đề cơ bản của triết học',
    question: 'Thuyết nào sau đây thừa nhận hai bản nguyên vật chất và tinh thần song song tồn tại?',
    options: [
      { key: 'a', text: 'Học thuyết nhất nguyên.' },
      { key: 'b', text: 'Học thuyết nhị nguyên.' },
      { key: 'c', text: 'Học thuyết đa nguyên.' },
      { key: 'd', text: 'Học thuyết hư vô.' },
    ],
    imageAnswer: 'b',
    explanation:
      'Học thuyết nhị nguyên (tiêu biểu là Đêcáctơ) cho rằng vật chất và tinh thần là hai bản nguyên độc lập, song song tồn tại, không cái nào sinh ra hay quyết định cái nào.',
    whyNotOthers:
      '“Nhất nguyên” chỉ thừa nhận 1 bản nguyên duy nhất (hoặc vật chất hoặc tinh thần); “đa nguyên” thừa nhận nhiều bản nguyên; “hư vô” phủ nhận ý nghĩa hay sự tồn tại khách quan.',
    memoryTip: '“Nhị” = 2 → thấy cụm “hai bản nguyên song song” là chọn ngay “nhị nguyên”.',
  },
  {
    id: 4,
    originalNumber: 4,
    page: 12,
    topic: 'Khái lược & Nguồn gốc',
    question: 'Triết học kinh viện thuộc về hệ thống triết học nào sau đây?',
    options: [
      { key: 'a', text: 'Triết học Hy Lạp cổ đại.' },
      { key: 'b', text: 'Triết học Trung Quốc cổ đại.' },
      { key: 'c', text: 'Triết học Tây Âu trung cổ.' },
      { key: 'd', text: 'Triết học Tây Âu cận đại.' },
    ],
    imageAnswer: 'c',
    explanation:
      'Triết học kinh viện (Scholasticism) là đặc trưng tiêu biểu của Tây Âu thời trung cổ (thế kỷ V–XV, thịnh hành thế kỷ IX–XV), khi triết học chịu sự chi phối mạnh mẽ của giáo lý Kitô giáo.',
    whyNotOthers:
      'Hy Lạp cổ đại nổi bật với triết học tự nhiên; Trung Quốc cổ đại gắn với Nho – Đạo – Pháp gia; Tây Âu cận đại chuyển sang đề cao lý tính, khoa học thực nghiệm.',
    memoryTip: 'Từ khóa “kinh viện” luôn đi liền với “Tây Âu trung cổ” (thế kỷ IX–XV).',
  },
  {
    id: 5,
    originalNumber: 5,
    page: 12,
    topic: 'Khái lược & Nguồn gốc',
    question: 'Triết học phương Tây ra đời ở thời kỳ nào?',
    options: [
      { key: 'a', text: 'Công xã nguyên thủy.' },
      { key: 'b', text: 'Chiếm hữu nô lệ.' },
      { key: 'c', text: 'Phong kiến.' },
      { key: 'd', text: 'Tư bản chủ nghĩa.' },
    ],
    imageAnswer: 'b',
    explanation:
      'Triết học ra đời vào khoảng thế kỷ VIII–VI TCN tại Hy Lạp cổ đại (phương Tây) cũng như Ấn Độ và Trung Quốc (phương Đông) — khi xã hội công xã nguyên thủy tan rã và chế độ chiếm hữu nô lệ hình thành.',
    whyNotOthers:
      'Thời “công xã nguyên thủy” con người chưa đủ năng lực tư duy trừu tượng và chưa tách lao động trí óc nên chỉ có thần thoại; còn “phong kiến” và “tư bản chủ nghĩa” là các giai đoạn về sau.',
    memoryTip: 'Triết học khai sinh cùng thời “chiếm hữu nô lệ” (khoảng TK VIII–VI TCN).',
  },
  {
    id: 6,
    originalNumber: 6,
    page: 12,
    topic: 'Khái lược & Nguồn gốc',
    question: 'Triết học ra đời trong điều kiện nào?',
    options: [
      { key: 'a', text: 'Xã hội phân chia thành giai cấp.' },
      { key: 'b', text: 'Xuất hiện tầng lớp lao động trí óc.' },
      { key: 'c', text: 'Tư duy của con người đạt đến trình độ tư duy khái quát cao và xuất hiện tầng lớp lao động trí óc.' },
      { key: 'd', text: 'Xuất hiện giai cấp tư sản.' },
    ],
    imageAnswer: 'a',
    textbookAnswer: 'c',
    explanation:
      'Theo đáp án khoanh đỏ trên hình em gửi, phương án “Xã hội phân chia thành giai cấp” được chọn vì khi xã hội có giai cấp và tư hữu, mới nảy sinh sự phân công lao động và nhu cầu hệ thống hóa thế giới quan phục vụ lợi ích xã hội.',
    whyNotOthers:
      'Giai cấp tư sản xuất hiện rất muộn (cuối phong kiến – đầu cận đại) nên loại chắc chắn. Còn ý chỉ nêu riêng “xuất hiện tầng lớp lao động trí óc” chưa đủ vế nhận thức; riêng sự đối chiếu giữa hai đáp án khoanh đỏ và xanh em xem thêm ở lưu ý bên dưới.',
    memoryTip: 'Ra đời cần đủ 2 vế: tư duy khái quát cao + phân chia giai cấp (tách lao động trí óc).',
    academicNote:
      'Lưu ý học thuật: Trên hình chụp có khoanh đỏ (a) và khoanh xanh (c). Theo giáo trình chuẩn Bộ GD&ĐT, triết học đòi hỏi cả điều kiện nhận thức (tư duy khái quát cao) lẫn điều kiện xã hội (xuất hiện tầng lớp lao động trí óc) — nên nhiều đề thi chuẩn chọn (c) vì bao quát đủ cả hai vế.',
  },
  {
    id: 7,
    originalNumber: 7,
    page: 12,
    topic: 'Khái lược & Nguồn gốc',
    question: 'Chủ nghĩa triết học nào xem thường kinh nghiệm, xa rời cuộc sống?',
    options: [
      { key: 'a', text: 'Chủ nghĩa kinh nghiệm.' },
      { key: 'b', text: 'Chủ nghĩa duy vật biện chứng.' },
      { key: 'c', text: 'Chủ nghĩa kinh viện.' },
      { key: 'd', text: 'Chủ nghĩa duy vật siêu hình.' },
    ],
    imageAnswer: 'c',
    explanation:
      'Chủ nghĩa kinh viện sa vào suy diễn trừu tượng thuần túy sách vở, giáo điều và tranh luận câu chữ để bảo vệ thần học, do đó xem thường kinh nghiệm thực nghiệm và xa rời đời sống.',
    whyNotOthers:
      '“Chủ nghĩa kinh nghiệm” trái ngược hoàn toàn vì lại đề cao kinh nghiệm giác quan; “duy vật biện chứng” luôn gắn chặt lý luận với thực tiễn; “duy vật siêu hình” gắn với khoa học tự nhiên cận đại (tuy có hạn chế máy móc nhưng không xa rời thực nghiệm).',
    memoryTip: '“Kinh viện” = đóng cửa trong học viện, tranh luận sách vở → xa rời cuộc sống.',
  },
  {
    id: 8,
    originalNumber: 8,
    page: 12,
    topic: 'Sự ra đời của triết học Mác – Lênin',
    question: 'C.Mác chỉ ra đâu là hạt nhân hợp lý trong triết học của Hêghen?',
    options: [
      { key: 'a', text: 'Quan điểm siêu hình.' },
      { key: 'b', text: 'Tư tưởng về vận động.' },
      { key: 'c', text: 'Phép biện chứng như lý luận về sự phát triển.' },
      { key: 'd', text: 'Quan điểm duy vật.' },
    ],
    imageAnswer: 'c',
    explanation:
      'Hêghen đứng trên lập trường duy tâm khách quan nhưng đã phát hiện và hệ thống hóa xuất sắc phép biện chứng. C.Mác đã cải tạo “lớp vỏ duy tâm” để chắt lọc lấy “hạt nhân hợp lý” ấy làm lý luận về sự phát triển.',
    whyNotOthers:
      'Hêghen không phải nhà duy vật (duy vật là của Phoiơbắc) và không theo quan điểm siêu hình. Ý “tư tưởng về vận động” quá hẹp, chưa diễn tả trọn vẹn học thuyết phép biện chứng của ông.',
    memoryTip: 'Nhớ nhanh công thức vàng: Hêghen → Phép biện chứng; Phoiơbắc → Duy vật.',
  },
  {
    id: 9,
    originalNumber: 9,
    page: 12,
    topic: 'Vấn đề cơ bản của triết học',
    question: 'Vấn đề cơ bản của triết học là:',
    options: [
      { key: 'a', text: 'Vấn đề vật chất và ý thức.' },
      { key: 'b', text: 'Vấn đề mối quan hệ giữa tư duy và tồn tại.' },
      { key: 'c', text: 'Vấn đề quan hệ giữa con người với thế giới xung quanh.' },
      { key: 'd', text: 'Vấn đề quan hệ giữa con người với con người trong xã hội.' },
    ],
    imageAnswer: 'b',
    explanation:
      'Đề bài trích chuẩn xác luận điểm của Ph.Ăngghen: “Vấn đề cơ bản lớn của mọi triết học, đặc biệt là của triết học hiện đại, là vấn đề quan hệ giữa tư duy với tồn tại”.',
    whyNotOthers:
      'Phương án “vật chất và ý thức” rất dễ gây nhầm, nhưng nó thiếu chữ “mối quan hệ giữa...”; còn quan hệ con người với thế giới hay xã hội là các vấn đề cụ thể phái sinh sau này.',
    memoryTip: 'Luôn tìm đúng cụm nguyên văn của Ăngghen: “Mối quan hệ giữa tư duy và tồn tại”.',
  },
  {
    id: 10,
    originalNumber: 10,
    page: 13,
    topic: 'Vấn đề cơ bản của triết học',
    question: 'Mặt thứ nhất của vấn đề cơ bản của triết học trả lời cho câu hỏi:',
    options: [
      { key: 'a', text: 'Con người có khả năng nhận thức thế giới hay không?' },
      { key: 'b', text: 'Giữa vật chất và ý thức, cái nào có trước, cái nào có sau, cái nào quyết định cái nào?' },
      { key: 'c', text: 'Vấn đề quan hệ giữa vật chất và ý thức như thế nào?' },
      { key: 'd', text: 'Vấn đề quan hệ giữa tư duy và tồn tại như thế nào?' },
    ],
    imageAnswer: 'b',
    explanation:
      'Mặt thứ nhất (mặt bản thể luận) giải quyết trực diện nguồn gốc và tính quyết định: giữa ý thức và vật chất, cái nào có trước, cái nào có sau và cái nào quyết định cái nào.',
    whyNotOthers:
      'Câu hỏi “có khả năng nhận thức thế giới hay không?” thuộc về mặt thứ hai (nhận thức luận). Hai câu hỏi còn lại diễn đạt chung chung “như thế nào”, thiếu trọng tâm xác định cái có trước – cái quyết định.',
    memoryTip: 'Mặt 1 = Bản thể luận = Có trước / Có sau / Quyết định.',
  },
  {
    id: 11,
    originalNumber: 11,
    page: 13,
    topic: 'Vấn đề cơ bản của triết học',
    question: 'Mặt thứ hai của vấn đề cơ bản của triết học trả lời cho câu hỏi:',
    options: [
      { key: 'a', text: 'Con người có khả năng nhận thức thế giới hay không?' },
      { key: 'b', text: 'Giữa vật chất và ý thức thì cái nào có trước, cái nào có sau, cái nào quyết định cái nào?' },
      { key: 'c', text: 'Vật chất có tồn tại vĩnh viễn hay không?' },
      { key: 'd', text: 'Vật chất tồn tại dưới những dạng nào?' },
    ],
    imageAnswer: 'a',
    explanation:
      'Mặt thứ hai (mặt nhận thức luận) trả lời xem tư duy của con người có khả năng phản ánh đúng hiện thực khách quan — tức nhận thức được thế giới hay không.',
    whyNotOthers:
      'Ý “cái nào có trước, cái nào quyết định” là mặt thứ nhất; còn “tồn tại vĩnh viễn” hay “dưới những dạng nào” thuộc các vấn đề chuyên sâu về phạm trù vật chất.',
    memoryTip: 'Mặt 2 = Nhận thức luận = Có nhận thức được thế giới hay không?',
  },
  {
    id: 12,
    originalNumber: 12,
    page: 13,
    topic: 'Vấn đề cơ bản của triết học',
    question: 'Cơ sở để phân chia các trào lưu triết học thành chủ nghĩa duy vật và chủ nghĩa duy tâm là:',
    options: [
      { key: 'a', text: 'Cách giải quyết mặt thứ hai của vấn đề cơ bản của triết học.' },
      { key: 'b', text: 'Cách giải quyết vấn đề cơ bản của triết học.' },
      { key: 'c', text: 'Cách giải quyết mặt thứ nhất của vấn đề cơ bản của triết học.' },
      { key: 'd', text: 'Quan điểm lý luận nhận thức.' },
    ],
    imageAnswer: 'c',
    explanation:
      'Việc phân định hai trường phái lớn (duy vật và duy tâm) căn cứ duy nhất vào cách giải quyết mặt thứ nhất: thừa nhận vật chất có trước là duy vật, thừa nhận ý thức có trước là duy tâm.',
    whyNotOthers:
      'Cách giải quyết mặt thứ hai hay lý luận nhận thức chỉ phân chia thành khả tri và bất khả tri; nói chung chung “vấn đề cơ bản” chưa chỉ đích danh mặt bản thể luận.',
    memoryTip: 'Duy vật vs Duy tâm → căn cứ MẶT 1. Khả tri vs Bất khả tri → căn cứ MẶT 2.',
  },
  {
    id: 13,
    originalNumber: 13,
    page: 13,
    topic: 'Trường phái & Phương pháp',
    question: 'Ý thức có trước, vật chất có sau, ý thức quyết định vật chất, đây là quan điểm của trường phái triết học nào?',
    options: [
      { key: 'a', text: 'Duy vật.' },
      { key: 'b', text: 'Duy tâm.' },
      { key: 'c', text: 'Nhất nguyên.' },
      { key: 'd', text: 'Nhị nguyên.' },
    ],
    imageAnswer: 'b',
    explanation:
      'Đề bài đã khẳng định trực tiếp “ý thức có trước, quyết định vật chất” — đây là định nghĩa cơ bản nhất của chủ nghĩa duy tâm.',
    whyNotOthers:
      '“Duy vật” thì ngược lại (vật chất có trước). “Nhất nguyên” chỉ mới nói có 1 bản nguyên (chưa rõ là vật chất hay tinh thần), còn “nhị nguyên” cho cả hai song song.',
    memoryTip: 'Ý thức trước → Duy tâm; Vật chất trước → Duy vật.',
  },
  {
    id: 14,
    originalNumber: 14,
    page: 13,
    topic: 'Trường phái & Phương pháp',
    question: 'Ý thức, cảm giác của con người sinh ra và quyết định sự tồn tại của sự vật là quan điểm của trường phái nào?',
    options: [
      { key: 'a', text: 'Duy tâm chủ quan.' },
      { key: 'b', text: 'Bất khả tri.' },
      { key: 'c', text: 'Duy tâm khách quan.' },
      { key: 'd', text: 'Khả tri.' },
    ],
    imageAnswer: 'a',
    explanation:
      'Khi đặt “ý thức, cảm giác của con người” (chủ thể cá nhân) làm cái sinh ra sự vật, trường phái đó tuyệt đối hóa yếu tố chủ quan nên gọi là chủ nghĩa duy tâm chủ quan (tiêu biểu: Béccli, Hium).',
    whyNotOthers:
      '“Duy tâm khách quan” lại cho rằng tinh thần tồn tại độc lập ngoài con người (ý niệm tuyệt đối, Thượng đế). “Khả tri” và “bất khả tri” thuộc mặt thứ hai (về khả năng nhận thức).',
    memoryTip: 'Cảm giác “của con người / tôi” → Duy tâm CHỦ QUAN.',
  },
  {
    id: 15,
    originalNumber: 15,
    page: 13,
    topic: 'Trường phái & Phương pháp',
    question: 'Ý thức, ý niệm tuyệt đối sinh ra thế giới, là quan điểm của trường phái triết học nào:',
    options: [
      { key: 'a', text: 'Duy tâm chủ quan.' },
      { key: 'b', text: 'Bất khả tri.' },
      { key: 'c', text: 'Duy tâm khách quan.' },
      { key: 'd', text: 'Khả tri.' },
    ],
    imageAnswer: 'c',
    explanation:
      '“Ý niệm tuyệt đối” là thực thể tinh thần được cho là tồn tại bên ngoài và độc lập với ý thức cá nhân con người, có trước và sinh ra thế giới — đó là dấu hiệu nhận diện chủ nghĩa duy tâm khách quan (Platông, Hêghen).',
    whyNotOthers:
      '“Duy tâm chủ quan” gắn với cảm giác cá nhân của mỗi người, không phải “ý niệm tuyệt đối”. Hai phương án khả tri/bất khả tri là về mặt nhận thức.',
    memoryTip: '“Ý niệm tuyệt đối / tinh thần thế giới” → Duy tâm KHÁCH QUAN.',
  },
  {
    id: 16,
    originalNumber: 16,
    page: 13,
    topic: 'Trường phái & Phương pháp',
    question: 'Quan niệm của chủ nghĩa duy tâm khách quan về mặt thứ nhất của vấn đề cơ bản của triết học là như thế nào?',
    options: [
      { key: 'a', text: 'Thừa nhận thế giới vật chất do thực thể tinh thần tạo ra.' },
      { key: 'b', text: 'Thừa nhận thế giới vật chất tồn tại khách quan.' },
      { key: 'c', text: 'Thừa nhận cảm giác và sự phức hợp các cảm giác của con người quyết định sự tồn tại của các sự vật hiện tượng trong thế giới.' },
      { key: 'd', text: 'Thừa nhận khả năng nhận thức của con người.' },
    ],
    imageAnswer: 'a',
    explanation:
      'Về mặt bản thể luận, chủ nghĩa duy tâm khách quan thừa nhận thế giới vật chất không tự có mà do một “thực thể tinh thần” có trước (tồn tại khách quan ngoài con người) tạo ra.',
    whyNotOthers:
      '“Thừa nhận thế giới vật chất tồn tại khách quan” là quan điểm duy vật; “phức hợp cảm giác của con người” là duy tâm chủ quan; “khả năng nhận thức” là mặt thứ hai.',
    memoryTip: 'Thực thể tinh thần (ngoài con người) tạo ra vật chất → Duy tâm khách quan.',
  },
  {
    id: 17,
    originalNumber: 17,
    page: 13,
    topic: 'Trường phái & Phương pháp',
    question: 'Chủ nghĩa duy tâm chủ quan có đặc điểm nổi bật nào?',
    options: [
      { key: 'a', text: 'Giải thích được nguồn gốc, bản chất của cảm giác, ý thức của con người.' },
      { key: 'b', text: 'Thấy được tính năng động, sáng tạo của cảm giác, ý thức của con người.' },
      { key: 'c', text: 'Thừa nhận cảm giác và phức hợp các cảm giác của con người quyết định sự tồn tại của các sự vật hiện tượng trong thế giới.' },
      { key: 'd', text: 'Thừa nhận khả năng nhận thức của con người.' },
    ],
    imageAnswer: 'b',
    textbookAnswer: 'c',
    explanation:
      'Theo đáp án khoanh đỏ trên hình bài tập, ý “Thấy được tính năng động, sáng tạo của cảm giác, ý thức của con người” ghi nhận mặt tích cực trong nhận thức mà chủ nghĩa duy tâm (nói chung và chủ quan) từng nhấn mạnh.',
    whyNotOthers:
      'Ý “giải thích được nguồn gốc, bản chất của cảm giác, ý thức” là sai (chỉ chủ nghĩa duy vật biện chứng mới giải thích khoa học được); ý “thừa nhận khả năng nhận thức” thuộc thuyết khả tri.',
    memoryTip: 'C.Mác từng đánh giá cao duy tâm ở chỗ thấy tính năng động, sáng tạo của ý thức — đồng thời nhớ đặc trưng định nghĩa của duy tâm chủ quan là “phức hợp cảm giác”.',
    academicNote:
      'Lưu ý học thuật: Trên hình có khoanh đỏ (b) và khoanh xanh (c). Nếu câu hỏi kiểm tra định nghĩa cốt lõi phân biệt duy tâm chủ quan với các trường phái khác, nhiều bộ đề chuẩn chọn (c) — coi cảm giác và phức hợp cảm giác quyết định sự tồn tại của sự vật.',
  },
  {
    id: 18,
    originalNumber: 18,
    page: 14,
    topic: 'Trường phái & Phương pháp',
    question: 'Sắp xếp các hình thức cơ bản của chủ nghĩa duy vật theo đúng trình tự phát triển:',
    options: [
      { key: 'a', text: 'Chủ nghĩa duy vật siêu hình, chủ nghĩa duy vật biện chứng, chủ nghĩa duy vật chất phác.' },
      { key: 'b', text: 'Chủ nghĩa duy vật tầm thường, chủ nghĩa duy vật biện chứng, chủ nghĩa duy vật siêu hình.' },
      { key: 'c', text: 'Chủ nghĩa duy vật biện chứng, chủ nghĩa duy vật siêu hình, chủ nghĩa duy vật chất phác.' },
      { key: 'd', text: 'Chủ nghĩa duy vật chất phác, chủ nghĩa duy vật siêu hình, chủ nghĩa duy vật biện chứng.' },
    ],
    imageAnswer: 'd',
    explanation:
      'Trong lịch sử triết học, chủ nghĩa duy vật tiến hóa qua 3 hình thức từ thấp đến cao: (1) Duy vật chất phác (cổ đại) → (2) Duy vật siêu hình (TK XVII–XVIII) → (3) Duy vật biện chứng (do C.Mác & Ph.Ăngghen sáng lập).',
    whyNotOthers:
      'Các phương án khác đều đảo sai mốc thời gian hoặc đưa thêm “duy vật tầm thường” (không phải 1 trong 3 hình thức cơ bản).',
    memoryTip: 'Mẹo nhớ 3 chữ: CHẤT (chất phác) → SIÊU (siêu hình) → BIỆN (biện chứng).',
  },
  {
    id: 19,
    originalNumber: 19,
    page: 14,
    topic: 'Vấn đề cơ bản của triết học',
    question: 'Giải quyết mặt thứ 2 của vấn đề cơ bản của triết học trong lịch sử triết học chia thành những trường phái nào?',
    options: [
      { key: 'a', text: 'Chủ nghĩa duy vật và chủ nghĩa duy tâm.' },
      { key: 'b', text: 'Thuyết khả tri và thuyết bất khả tri.' },
      { key: 'c', text: 'Chủ nghĩa duy tâm chủ quan và chủ nghĩa duy tâm khách quan.' },
      { key: 'd', text: 'Chủ nghĩa duy vật biện chứng và chủ nghĩa duy vật siêu hình.' },
    ],
    imageAnswer: 'b',
    explanation:
      'Mặt thứ hai bàn về khả năng nhận thức thế giới của con người, chia thành hai trường phái: khả tri luận (có thể nhận thức) và bất khả tri luận (không thể nhận thức bản chất).',
    whyNotOthers:
      'Duy vật/duy tâm và hai nhánh của duy tâm thuộc mặt thứ nhất. Còn duy vật biện chứng/siêu hình là phân biệt về phương pháp tư duy và giai đoạn phát triển.',
    memoryTip: '“Tri” nghĩa là biết/nhận thức → Mặt 2 luôn đi với “Khả tri & Bất khả tri”.',
  },
  {
    id: 20,
    originalNumber: 20,
    page: 14,
    topic: 'Vấn đề cơ bản của triết học',
    question: 'Bản chất của thuyết bất khả tri là gì?',
    options: [
      { key: 'a', text: 'Con người không thể nhận thức được sự tồn tại, vận động của sự vật, hiện tượng.' },
      { key: 'b', text: 'Con người không thể nhận thức được về bản chất thật sự của sự vật, hiện tượng.' },
      { key: 'c', text: 'Con người có xu hướng nhận thức sai lầm về thế giới.' },
      { key: 'd', text: 'Con người cần phải hiểu rõ về những giới hạn của nhận thức.' },
    ],
    imageAnswer: 'b',
    explanation:
      'Thuyết bất khả tri (tiêu biểu: Kant với khái niệm “vật tự nó”) không phủ nhận việc giác quan thấy hiện tượng bên ngoài, mà phủ nhận khả năng con người đạt tới “bản chất thật sự” của sự vật.',
    whyNotOthers:
      'Phương án nói “không thể nhận thức sự tồn tại, vận động” là quá tuyệt đối (dễ gây bẫy nhất). Hai phương án còn lại chỉ là nhận định tâm lý hoặc lời khuyên chung chung.',
    memoryTip: 'Bất khả tri = không biết được “BẢN CHẤT thật sự” (hiện tượng thì vẫn thấy).',
  },
  {
    id: 21,
    originalNumber: 21,
    page: 14,
    topic: 'Trường phái & Phương pháp',
    question: 'Trong các phát biểu về phương pháp nhận thức biện chứng dưới đây, phát biểu nào SAI?',
    options: [
      { key: 'a', text: 'Phương pháp biện chứng coi nguyên nhân của mọi biến đổi nằm ngoài đối tượng.' },
      { key: 'b', text: 'Phương pháp biện chứng nhận thức đối tượng ở trong các mối liên hệ với nhau, ảnh hưởng nhau, ràng buộc nhau.' },
      { key: 'c', text: 'Phương pháp biện chứng nhận thức đối tượng ở trạng thái vận động biến đổi, nằm trong khuynh hướng chung là phát triển.' },
      { key: 'd', text: 'Phương pháp biện chứng là phương pháp nhận thức khoa học.' },
    ],
    imageAnswer: 'a',
    explanation:
      'Phát biểu “coi nguyên nhân của mọi biến đổi nằm ngoài đối tượng” là quan điểm của phương pháp SIÊU HÌNH, hoàn toàn trái ngược với phép biện chứng (luôn tìm nguồn gốc vận động ở mâu thuẫn bên trong sự vật).',
    whyNotOthers:
      'Ba phát biểu còn lại đều mô tả đúng 3 đặc điểm cốt lõi của phương pháp biện chứng: liên hệ phổ biến, vận động phát triển và tính khoa học.',
    memoryTip: 'Siêu hình = nguyên nhân BÊN NGOÀI; Biện chứng = nguyên nhân BÊN TRONG (nội tại).',
  },
  {
    id: 22,
    originalNumber: 22,
    page: 14,
    topic: 'Sự ra đời của triết học Mác – Lênin',
    starred: true,
    question: 'Chủ nghĩa Mác - Lênin ra đời vào khoảng thời gian nào?',
    options: [
      { key: 'a', text: 'Những năm 40 của thế kỷ XIX.' },
      { key: 'b', text: 'Những năm 50 của thế kỷ XIX.' },
      { key: 'c', text: 'Những năm 30 của thế kỷ XIX.' },
      { key: 'd', text: 'Những năm 60 của thế kỷ XIX.' },
    ],
    imageAnswer: 'a',
    explanation:
      'Đây là câu trọng tâm đánh dấu sao (★): Chủ nghĩa Mác ra đời vào những năm 40 của thế kỷ XIX, gắn liền với các tác phẩm kinh điển như Hệ tư tưởng Đức (1845–1846) và Tuyên ngôn của Đảng Cộng sản (2/1848).',
    whyNotOthers:
      'Những năm 30 là giai đoạn tiền đề còn sớm; còn những năm 50–60 là thời kỳ bổ sung, phát triển sâu sắc hơn (như bộ Tư bản tập I năm 1867).',
    memoryTip: 'Khắc cốt ghi tâm mốc: Những năm 40 – Thế kỷ XIX (1848).',
  },
  {
    id: 23,
    originalNumber: 23,
    page: 14,
    topic: 'Sự ra đời của triết học Mác – Lênin',
    starred: true,
    question: 'Điều kiện kinh tế - xã hội nào ở Tây Âu nửa đầu thế kỷ XIX đã dẫn đến sự ra đời của triết học Mác?',
    options: [
      { key: 'a', text: 'Chủ nghĩa tư bản đã hình thành và phát triển.' },
      { key: 'b', text: 'Cuộc cách mạng công nghiệp phát triển mạnh mẽ ở các nước tư bản phát triển.' },
      { key: 'c', text: 'Chủ nghĩa tư bản đã phát triển và giai cấp vô sản xuất hiện trên vũ đài lịch sử.' },
      { key: 'd', text: 'Các phong trào đấu tranh giai cấp nổ ra.' },
    ],
    imageAnswer: 'c',
    explanation:
      'Đây là câu trọng tâm đánh dấu sao (★): Phương án đầy đủ nhất kết hợp cả mặt KINH TẾ (chủ nghĩa tư bản đã phát triển mạnh) lẫn mặt XÃ HỘI (giai cấp vô sản xuất hiện trên vũ đài lịch sử với tư cách lực lượng chính trị độc lập).',
    whyNotOthers:
      'Ba phương án còn lại đều chỉ phản ánh một mảnh ghép rời rạc (chỉ kinh tế, chỉ công nghiệp, hoặc đấu tranh giai cấp nói chung không nêu rõ giai cấp vô sản).',
    memoryTip: 'Đề hỏi “kinh tế - xã hội” → đáp án phải có đủ cả 2 vế: TBCN phát triển + Giai cấp vô sản.',
  },
  {
    id: 24,
    originalNumber: 24,
    page: 15,
    topic: 'Sự ra đời của triết học Mác – Lênin',
    question: 'Trong lĩnh vực triết học, C. Mác và Ph. Ăngghen kế thừa trực tiếp những lý luận nào sau đây:',
    options: [
      { key: 'a', text: 'Chủ nghĩa duy vật cổ đại.' },
      { key: 'b', text: 'Thuyết nguyên tử.' },
      { key: 'c', text: 'Phép biện chứng trong triết học của Hêghen và quan niệm duy vật trong triết học của Phoiơbắc.' },
      { key: 'd', text: 'Chủ nghĩa duy vật thế kỷ XVII - XVIII.' },
    ],
    imageAnswer: 'c',
    explanation:
      'Đề hỏi nguồn gốc lý luận TRỰC TIẾP trong lĩnh vực triết học: đó chính là Triết học cổ điển Đức với hai đỉnh cao Hêghen (phép biện chứng) và Phoiơbắc (quan niệm duy vật).',
    whyNotOthers:
      'Chủ nghĩa duy vật cổ đại, thuyết nguyên tử hay duy vật TK XVII–XVIII chỉ mang tính kế thừa gián tiếp về lịch sử tư tưởng, không phải nguồn gốc lý luận trực tiếp.',
    memoryTip: 'Hỏi “trực tiếp trong triết học” → tìm ngay bộ đôi Hêghen + Phoiơbắc.',
  },
  {
    id: 25,
    originalNumber: 25,
    page: 15,
    topic: 'Sự ra đời của triết học Mác – Lênin',
    question: 'Yếu tố nào dưới đây không phải là tiền đề, nguồn gốc dẫn đến sự ra đời của Triết học Mác - Lênin?',
    options: [
      { key: 'a', text: 'Điều kiện kinh tế - xã hội ở Tây Âu những năm 40 của thế kỷ XIX.' },
      { key: 'b', text: 'Triết học Cổ điển Đức, Chủ nghĩa xã hội không tưởng của Pháp và Kinh tế chính trị học Cổ điển Anh.' },
      { key: 'c', text: 'Điều kiện kinh tế - xã hội ở Tây Âu những năm 50 của thế kỷ XVIII.' },
      { key: 'd', text: 'Dựa trên những thành tựu của khoa học tự nhiên thế kỷ XIX.' },
    ],
    imageAnswer: 'c',
    explanation:
      'Cẩn thận bẫy đọc lướt nhé! Phương án “những năm 50 của thế kỷ XVIII” sai cả số năm lẫn thế kỷ (phải là những năm 40 của thế kỷ XIX), do đó nó KHÔNG phải là tiền đề của Triết học Mác – Lênin.',
    whyNotOthers:
      'Ba yếu tố còn lại chính xác là 3 trụ cột ra đời Triết học Mác: điều kiện kinh tế - xã hội TK XIX, 3 nguồn gốc lý luận trực tiếp và tiền đề khoa học tự nhiên TK XIX.',
    memoryTip: 'Đọc thật kỹ chữ “XVIII” vs “XIX” trong các câu hỏi có từ “KHÔNG phải”!',
  },
  {
    id: 26,
    originalNumber: 26,
    page: 15,
    topic: 'Sự ra đời của triết học Mác – Lênin',
    question: 'Sự thất bại của các phong trào công nhân những năm nửa đầu thế kỷ XIX cho thấy điều gì?',
    options: [
      { key: 'a', text: 'Các phong trào này thiếu tính tổ chức.' },
      { key: 'b', text: 'Các phong trào này thiếu tính linh hoạt.' },
      { key: 'c', text: 'Các phong trào này thiếu lý luận khoa học soi đường.' },
      { key: 'd', text: 'Các phong trào này mang tính tự phát.' },
    ],
    imageAnswer: 'c',
    explanation:
      'Các cuộc nổi dậy mạnh mẽ của công nhân (Lyon, Hiến chương Anh, dệt Xilêdi) tuy có quy mô lớn nhưng thất bại vì thiếu một hệ thống lý luận khoa học và cách mạng dẫn đường — từ đó đặt ra đòi hỏi lịch sử cho sự ra đời của chủ nghĩa Mác.',
    whyNotOthers:
      'Tính tự phát là đặc điểm mô tả chứ chưa nêu rõ nguyên nhân sâu xa cần giải quyết; “thiếu tổ chức” hay “thiếu linh hoạt” không phản ánh tầm quan trọng lịch sử đối với sự ra đời lý luận Mác.',
    memoryTip: 'Thất bại phong trào công nhân → đòi hỏi cấp bách có “LÝ LUẬN KHOA HỌC soi đường”.',
  },
  {
    id: 27,
    originalNumber: 27,
    page: 15,
    topic: 'Sự ra đời của triết học Mác – Lênin',
    question: 'Phát minh nào trong khoa học tự nhiên nửa đầu thế kỷ XIX vạch ra nguồn gốc tự nhiên của con người, chống lại quan điểm tôn giáo?',
    options: [
      { key: 'a', text: 'Học thuyết tế bào.' },
      { key: 'b', text: 'Thuyết duy nghiệm.' },
      { key: 'c', text: 'Định luật bảo toàn và chuyển hoá năng lượng.' },
      { key: 'd', text: 'Học thuyết tiến hoá.' },
    ],
    imageAnswer: 'd',
    explanation:
      'Học thuyết tiến hóa của S.Đácuyn chỉ ra rằng các loài sinh vật (kể cả con người) đều hình thành qua quá trình tiến hóa tự nhiên, bác bỏ hoàn toàn quan điểm thần học cho rằng Chúa trời sáng tạo ra loài người.',
    whyNotOthers:
      'Học thuyết tế bào chứng minh sự thống nhất cấu tạo cơ thể sống; Định luật bảo toàn năng lượng chứng minh sự chuyển hóa vận động vật chất; còn thuyết duy nghiệm không phải phát minh khoa học tự nhiên.',
    memoryTip: 'Thấy “nguồn gốc tự nhiên của con người, chống tôn giáo” → Học thuyết tiến hóa (Đácuyn).',
  },
  {
    id: 28,
    originalNumber: 28,
    page: 15,
    topic: 'Sự ra đời của triết học Mác – Lênin',
    question: 'Định luật bảo toàn và chuyển hóa năng lượng có ý nghĩa thế nào đối với sự ra đời của Triết học Mác?',
    options: [
      { key: 'a', text: 'Chứng minh cho sự bảo toàn về mặt năng lượng.' },
      { key: 'b', text: 'Chứng minh cho tính thống nhất vật chất của thế giới.' },
      { key: 'c', text: 'Chứng minh khả năng vận động, chuyển hóa của sự vật hiện tượng.' },
      { key: 'd', text: 'Chứng minh cho mối liên hệ gắn bó giữa triết học và khoa học tự nhiên.' },
    ],
    imageAnswer: 'a',
    textbookAnswer: 'c',
    explanation:
      'Trên hình bài tập có khoanh đỏ đáp án “Chứng minh cho sự bảo toàn về mặt năng lượng” và khoanh xanh đáp án “Chứng minh khả năng vận động, chuyển hóa của sự vật hiện tượng”. Định luật khẳng định năng lượng không tự sinh ra, không tự mất đi mà chỉ chuyển hóa dạng tồn tại.',
    whyNotOthers:
      '“Tính thống nhất vật chất của thế giới” gắn liền hơn với học thuyết tế bào; “mối liên hệ gắn bó giữa triết học và KHTN” là nhận định khái quát cho cả 3 phát minh lớn.',
    memoryTip: '3 phát minh TK XIX: Năng lượng → vận động/chuyển hóa; Tế bào → thống nhất sống; Tiến hóa → nguồn gốc tự nhiên.',
    academicNote:
      'Lưu ý học thuật: Về mặt ý nghĩa triết học sâu xa (giáo trình chuẩn Bộ GD&ĐT), đáp án (c) — “chứng minh khả năng vận động, chuyển hóa của sự vật hiện tượng” — mới phản ánh đúng đóng góp biện chứng của định luật này đối với Triết học Mác.',
  },
  {
    id: 29,
    originalNumber: 29,
    page: 16,
    topic: 'Sự ra đời của triết học Mác – Lênin',
    question: 'Tác phẩm nào đánh dấu sự ra đời của Chủ nghĩa Mác – Lênin?',
    options: [
      { key: 'a', text: 'Luận cương về Phoiơbắc.' },
      { key: 'b', text: 'Tuyên ngôn của Đảng cộng sản.' },
      { key: 'c', text: 'Hệ tư tưởng Đức.' },
      { key: 'd', text: 'Bản thảo kinh tế - triết học.' },
    ],
    imageAnswer: 'b',
    explanation:
      '“Tuyên ngôn của Đảng Cộng sản” (do C.Mác và Ph.Ăngghen công bố tháng 2/1848) là văn kiện cương lĩnh trình bày hoàn chỉnh, cô đọng thế giới quan và học thuyết cách mạng, đánh dấu sự ra đời chính thức của chủ nghĩa Mác.',
    whyNotOthers:
      '“Bản thảo kinh tế - triết học” (1844), “Luận cương về Phoiơbắc” (1845) và “Hệ tư tưởng Đức” (1845–1846) là các tác phẩm đánh dấu quá trình hình thành, chuẩn bị cho cột mốc 1848.',
    memoryTip: 'Mốc khai sinh chính thức: Tuyên ngôn của Đảng Cộng sản (2/1848).',
  },
  {
    id: 30,
    originalNumber: 30,
    page: 16,
    topic: 'Sự ra đời của triết học Mác – Lênin',
    question: 'Thực chất bước chuyển cách mạng trong Triết học do C.Mác và Ph.Ăngghen thực hiện là nội dung nào sau đây?',
    options: [
      { key: 'a', text: 'Thống nhất giữa thế giới quan duy vật và phép biện chứng trong một hệ thống triết học.' },
      { key: 'b', text: 'Thống nhất giữa triết học của Hegel và triết học của Phoiơbắc.' },
      { key: 'c', text: 'Phê phán triết học duy tâm của Hegel.' },
      { key: 'd', text: 'Khái quát các thành tựu triết học trước đó.' },
    ],
    imageAnswer: 'a',
    explanation:
      'Trước Mác, duy vật và biện chứng tách rời nhau (duy vật thì siêu hình, biện chứng thì duy tâm). C.Mác và Ph.Ăngghen đã khắc phục hoàn toàn hạn chế đó khi thống nhất hữu cơ thế giới quan duy vật và phép biện chứng trong một hệ thống duy nhất.',
    whyNotOthers:
      'Không phải “thống nhất nguyên xi Hegel và Phoiơbắc” vì hai hệ thống đó mâu thuẫn nhau; còn “phê phán” hay “khái quát” chỉ là bước thao tác, chưa nêu được thực chất cách mạng.',
    memoryTip: 'Bước chuyển cách mạng = Thống nhất DUY VẬT + BIỆN CHỨNG (làm một).',
  },
  {
    id: 31,
    originalNumber: 31,
    page: 16,
    topic: 'Trường phái & Phương pháp',
    question: 'Phoiơbắc là nhà triết học theo trường phái triết học nào?',
    options: [
      { key: 'a', text: 'Chủ nghĩa duy tâm chủ quan.' },
      { key: 'b', text: 'Chủ nghĩa duy tâm khách quan.' },
      { key: 'c', text: 'Chủ nghĩa duy vật biện chứng.' },
      { key: 'd', text: 'Chủ nghĩa duy vật siêu hình.' },
    ],
    imageAnswer: 'd',
    explanation:
      'L.Phoiơbắc kiên quyết bảo vệ lập trường duy vật (tự nhiên có trước, con người là sản phẩm tự nhiên), nhưng phương pháp tư duy của ông còn mang tính siêu hình và duy tâm khi bàn về lịch sử xã hội.',
    whyNotOthers:
      'Ông phê phán mạnh mẽ duy tâm của Hêghen nên không thuộc duy tâm chủ quan hay khách quan; đồng thời ông chưa đạt tới tầm duy vật biện chứng của Mác.',
    memoryTip: 'Phoiơbắc = Duy vật (nhưng còn) SIÊU HÌNH.',
  },
  {
    id: 32,
    originalNumber: 32,
    page: 16,
    topic: 'Chức năng & Giá trị',
    question: 'Đâu KHÔNG phải là giá trị khoa học của chủ nghĩa Mác - Lênin?',
    options: [
      { key: 'a', text: 'Thế giới quan duy vật biện chứng và phương pháp luận biện chứng duy vật.' },
      { key: 'b', text: 'Giá trị phê phán đối với chủ nghĩa tư bản; thức tỉnh tinh thần nhân văn, đấu tranh giải phóng, phát triển con người và xã hội.' },
      { key: 'c', text: 'Giá trị dự báo khoa học và gợi mở lý luận cho các mô hình thực tiễn xã hội chủ nghĩa.' },
      { key: 'd', text: 'Đặt nền móng cho sự ra đời của triết học phương Tây hiện đại.' },
    ],
    imageAnswer: 'd',
    explanation:
      'Chủ nghĩa Mác – Lênin không phải là nền móng của toàn bộ “triết học phương Tây hiện đại”, vì triết học phương Tây hiện đại bao gồm nhiều trào lưu phi mácxít (hiện sinh, thực chứng, hiện tượng học...).',
    whyNotOthers:
      'Ba phương án còn lại đều là những giá trị khoa học, nhân văn và dự báo lý luận đích thực của chủ nghĩa Mác – Lênin.',
    memoryTip: 'Đề hỏi “KHÔNG phải” → loại ngay câu nói quá rộng “nền móng cho triết học phương Tây hiện đại”.',
  },
  {
    id: 33,
    originalNumber: 33,
    page: 16,
    topic: 'Sự ra đời của triết học Mác – Lênin',
    starred: true,
    question: 'Đâu KHÔNG phải là nguồn gốc lý luận trực tiếp dẫn tới sự ra đời của chủ nghĩa Mác - Lênin?',
    options: [
      { key: 'a', text: 'Triết học Cổ điển Đức.' },
      { key: 'b', text: 'Chủ nghĩa xã hội không tưởng Pháp.' },
      { key: 'c', text: 'Triết học Khai sáng Pháp.' },
      { key: 'd', text: 'Kinh tế chính trị học cổ điển Anh.' },
    ],
    imageAnswer: 'c',
    explanation:
      'Câu trọng tâm đánh dấu sao (★): 3 nguồn gốc lý luận trực tiếp là Triết học cổ điển Đức, Kinh tế chính trị học cổ điển Anh và Chủ nghĩa xã hội không tưởng Pháp. Do đó “Triết học Khai sáng Pháp” KHÔNG nằm trong bộ ba này.',
    whyNotOthers:
      'Cả 3 bộ phận cấu thành chủ nghĩa Mác (Triết học, Kinh tế chính trị, Chủ nghĩa xã hội khoa học) đều bắt nguồn trực tiếp từ 3 học thuyết Đức – Anh – Pháp tương ứng kia.',
    memoryTip: 'Công thức 3 nước: Đức (Triết học) · Anh (Kinh tế CT) · Pháp (CNXH không tưởng).',
  },
  {
    id: 34,
    originalNumber: 34,
    page: 16,
    topic: 'Chức năng & Giá trị',
    question: 'Chức năng của triết học Mác - Lênin là:',
    options: [
      { key: 'a', text: 'Chức năng chú giải văn bản.' },
      { key: 'b', text: 'Chức năng làm sáng tỏ cấu trúc ngôn ngữ.' },
      { key: 'c', text: 'Chức năng khoa học của các khoa học.' },
      { key: 'd', text: 'Chức năng thế giới quan và phương pháp luận.' },
    ],
    imageAnswer: 'd',
    explanation:
      'Triết học Mác – Lênin thực hiện hai chức năng cơ bản gắn bó hữu cơ: chức năng thế giới quan (giúp nhìn nhận đúng bản chất thế giới) và chức năng phương pháp luận (định hướng nhận thức và hành động).',
    whyNotOthers:
      '“Chú giải văn bản” và “cấu trúc ngôn ngữ” là phạm vi hẹp của ngôn ngữ học/triết học phân tích; còn quan niệm “khoa học của các khoa học” là quan niệm cũ đã bị triết học Mác bác bỏ.',
    memoryTip: 'Nhớ 2 chức năng vàng của Triết học Mác – Lênin: Thế giới quan & Phương pháp luận.',
  },
  {
    id: 35,
    originalNumber: 35,
    page: 16,
    topic: 'Chức năng & Giá trị',
    question: 'Chức năng phương pháp luận của triết học Mác – Lênin được hiểu là gì?',
    options: [
      { key: 'a', text: 'Là phương pháp tối ưu, vạn năng để nhận thức thế giới.' },
      { key: 'b', text: 'Cung cấp những nguyên tắc chung nhất để định hướng hoạt động nhận thức và thực tiễn.' },
      { key: 'c', text: 'Thay thế các phương pháp nghiên cứu trong các khoa học cụ thể.' },
      { key: 'd', text: 'Là lý luận về phương pháp của các khoa học.' },
    ],
    imageAnswer: 'b',
    explanation:
      'Phương pháp luận triết học Mác – Lênin cung cấp các nguyên tắc chung nhất (khách quan, toàn diện, phát triển, lịch sử - cụ thể) để định hướng hoạt động nhận thức và thực tiễn của con người.',
    whyNotOthers:
      'Triết học không phải “công cụ vạn năng” và không bao giờ “thay thế” phương pháp riêng của từng khoa học cụ thể như Toán, Lý, Hóa, Sinh.',
    memoryTip: 'Triết học không “thay thế” hay “vạn năng” → nó chỉ cung cấp “NGUYÊN TẮC CHUNG NHẤT”.',
  },
];

export const TRUE_FALSE_QUESTIONS: TrueFalseQuestion[] = [
  {
    id: 101,
    originalNumber: 1,
    page: 17,
    statement:
      'Triết học Mác – Lênin là sự lồng ghép giữa phép biện chứng của Hêghen và quan điểm duy vật của Phoiơbắc.',
    answer: false,
    explanation:
      'SAI. C.Mác và Ph.Ăngghen không “lồng ghép” hay cộng gộp cơ học hai học thuyết cũ. Các ông đã kế thừa có chọn lọc, phê phán và cải tạo căn bản “hạt nhân hợp lý” trong phép biện chứng của Hêghen (loại bỏ vỏ duy tâm) và chủ nghĩa duy vật của Phoiơbắc (khắc phục tính siêu hình và duy tâm về lịch sử) để xây dựng một học thuyết mới về chất: chủ nghĩa duy vật biện chứng.',
    keyPoints: [
      'Không phải cộng gộp / lồng ghép cơ học.',
      'Kế thừa có phê phán, cải tạo căn bản cả hai học thuyết.',
      'Tạo ra bước chuyển cách mạng: thống nhất duy vật và biện chứng.',
    ],
  },
  {
    id: 102,
    originalNumber: 2,
    page: 17,
    statement: 'Sự ra đời của chủ nghĩa Mác – Lênin đáp ứng yêu cầu của thực tiễn.',
    answer: true,
    explanation:
      'ĐÚNG. Vào những năm 40 của thế kỷ XIX, mâu thuẫn giữa giai cấp tư sản và vô sản ngày càng gay gắt. Các phong trào đấu tranh của công nhân liên tiếp nổ ra (Lyon, Hiến chương, Xilêdi) nhưng thất bại do thiếu lý luận khoa học dẫn đường. Chủ nghĩa Mác – Lênin ra đời chính để đáp ứng nhu cầu cấp bách đó của thực tiễn cách mạng.',
    keyPoints: [
      'Phương thức sản xuất TBCN phát triển làm bộc lộ mâu thuẫn giai cấp.',
      'Phong trào công nhân thất bại vì thiếu lý luận khoa học soi đường.',
      'Thực tiễn đòi hỏi một hệ tư tưởng cách mạng cho giai cấp vô sản.',
    ],
  },
  {
    id: 103,
    originalNumber: 3,
    page: 17,
    statement: 'Chủ nghĩa Mác – Lênin là vũ khí lý luận, là hệ tư tưởng cách mạng của giai cấp công nhân.',
    answer: true,
    explanation:
      'ĐÚNG. Chủ nghĩa Mác – Lênin đứng trên lập trường, bảo vệ lợi ích và chỉ rõ sứ mệnh lịch sử của giai cấp công nhân; đồng thời cung cấp thế giới quan khoa học và phương pháp luận cách mạng để giai cấp công nhân tự giải phóng mình và giải phóng toàn xã hội.',
    keyPoints: [
      'Gắn bó chặt chẽ với lập trường và sứ mệnh lịch sử của giai cấp công nhân.',
      'Chuyển phong trào công nhân từ tự phát sang tự giác.',
      'Công cụ nhận thức và cải tạo thế giới theo quy luật khách quan.',
    ],
  },
  {
    id: 104,
    originalNumber: 4,
    page: 17,
    statement: 'Chủ nghĩa Mác – Lênin vừa mang tính cách mạng, vừa mang tính khoa học.',
    answer: true,
    explanation:
      'ĐÚNG. Tính khoa học thể hiện ở việc phản ánh đúng đắn các quy luật khách quan của tự nhiên, xã hội và tư duy dựa trên thành tựu khoa học và thực tiễn. Tính cách mạng thể hiện ở tinh thần phê phán cái cũ lỗi thời, nhằm cải tạo xã hội cũ và xây dựng xã hội mới. Hai tính chất này thống nhất không tách rời.',
    keyPoints: [
      'Khoa học: tôn trọng sự thật khách quan, tổng kết thực tiễn và khoa học tự nhiên.',
      'Cách mạng: không giáo điều, hướng tới cải tạo thế giới và giải phóng con người.',
      'Thống nhất hữu cơ: càng khoa học càng triệt để cách mạng.',
    ],
  },
  {
    id: 105,
    originalNumber: 5,
    page: 17,
    statement: 'Chủ nghĩa Mác – Lênin mang tính nhân văn, nhân đạo.',
    answer: true,
    explanation:
      'ĐÚNG. Mục tiêu tối thượng của chủ nghĩa Mác – Lênin là xóa bỏ chế độ áp bức, bóc lột, bất công; giải phóng giai cấp, giải phóng dân tộc và giải phóng con người để mỗi cá nhân được phát triển tự do và toàn diện.',
    keyPoints: [
      'Lấy con người làm trung tâm và mục tiêu cao nhất.',
      'Hướng tới xóa bỏ áp bức, bóc lột, tha hóa con người.',
      'Tạo điều kiện cho sự phát triển tự do, toàn diện của mỗi người.',
    ],
  },
];

export const CHAPTER_1_QUESTIONS: McqQuestion[] = MCQ_QUESTIONS.map((q) => ({
  ...q,
  chapter: 1 as const,
}));

export const CHAPTER_2_QUESTIONS: McqQuestion[] = [
  ...CHAPTER_2_PART_A,
  ...CHAPTER_2_PART_B,
];

export const ALL_MCQ_QUESTIONS: McqQuestion[] = [
  ...CHAPTER_1_QUESTIONS,
  ...CHAPTER_2_QUESTIONS,
];

export function getQuestionsByPart(part: QuizPartId): McqQuestion[] {
  if (part === 'ch1') return CHAPTER_1_QUESTIONS;
  if (part === 'ch2') return CHAPTER_2_QUESTIONS;
  return ALL_MCQ_QUESTIONS;
}

export const MCQ_TOPICS = [
  'Tất cả chủ đề',
  ...Array.from(new Set(CHAPTER_1_QUESTIONS.map((q) => q.topic))),
];

export const CH2_TOPICS = [
  'Tất cả chủ đề',
  ...Array.from(new Set(CHAPTER_2_QUESTIONS.map((q) => q.topic))),
];

export const ALL_MCQ_TOPICS = [
  'Tất cả chủ đề',
  ...Array.from(new Set(ALL_MCQ_QUESTIONS.map((q) => q.topic))),
];

export function getTopicsByPart(part: QuizPartId): string[] {
  if (part === 'ch1') return MCQ_TOPICS;
  if (part === 'ch2') return CH2_TOPICS;
  return ALL_MCQ_TOPICS;
}

export const PRAISE_MESSAGES = [
  'Xuất sắc! Em nắm rất chắc bản chất vấn đề rồi đó.',
  'Chuẩn xác! Cứ giữ phong độ này khi bước vào phòng thi nhé.',
  'Rất tốt! Tư duy triết học của em sắc bén lắm.',
  'Đúng rồi! Thầy/cô rất vui vì em hiểu sâu chứ không học vẹt.',
];

export const ENCOURAGE_MESSAGES = [
  'Không sao cả! Sai ở lúc luyện tập là để nhớ thật kỹ khi đi thi.',
  'Suýt đúng rồi, em đọc thêm phần phân tích bên dưới để hiểu bản chất nhé.',
  'Đừng nản nhé, câu này nhiều bạn hay nhầm. Xem kỹ lại từ khóa quan trọng nha!',
];
