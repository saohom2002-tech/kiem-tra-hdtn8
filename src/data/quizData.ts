export type SectionId = 'consumer' | 'business' | 'selfcontrol' | 'criteria';
export type QuizFilter = 'all' | SectionId | 'wrong';
export type QuizMode = 'exam' | 'practice';

export interface QuizSection {
  id: SectionId;
  order: number;
  label: string;
  short: string;
  barColorClass: string;
}

export interface QuizQuestion {
  id: number;
  section: SectionId;
  stem: string;
  options: [string, string, string, string];
  correct: number;
  explanation: string;
}

export interface CriterionItem {
  id: number;
  title: string;
  description: string;
}

export const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const SECTIONS: QuizSection[] = [
  {
    id: 'consumer',
    order: 1,
    label: 'Phần 1. Người tiêu dùng thông thái',
    short: 'Người tiêu dùng thông thái',
    barColorClass: 'bg-[#1F5E3B]',
  },
  {
    id: 'business',
    order: 2,
    label: 'Phần 2. Nhà kinh doanh nhỏ',
    short: 'Nhà kinh doanh nhỏ',
    barColorClass: 'bg-[#B45309]',
  },
  {
    id: 'selfcontrol',
    order: 3,
    label: 'Phần 3. Rèn luyện sự tự chủ',
    short: 'Rèn luyện sự tự chủ',
    barColorClass: 'bg-[#0369A1]',
  },
  {
    id: 'criteria',
    order: 4,
    label: 'Phần 4. Tiêu chí đánh giá Chủ đề 4',
    short: 'Tiêu chí đánh giá chủ đề',
    barColorClass: 'bg-[#475569]',
  },
];

export const CRITERIA_ITEMS: CriterionItem[] = [
  {
    id: 0,
    title: 'Người tiêu dùng thông thái',
    description:
      'Biết kiểm tra thông tin sản phẩm, phân biệt nhu cầu thiết yếu với mong muốn và chi tiêu hợp lí.',
  },
  {
    id: 1,
    title: 'Nhà kinh doanh nhỏ',
    description:
      'Lập được kế hoạch kinh doanh nhỏ khả thi, tính toán thu – chi, giá bán và giới thiệu sản phẩm trung thực.',
  },
  {
    id: 2,
    title: 'Rèn luyện sự tự chủ',
    description:
      'Kiểm soát được cảm xúc tức giận, sử dụng mạng xã hội hợp lí và biết từ chối lời rủ rê tiêu cực.',
  },
  {
    id: 3,
    title: 'Hợp tác & tự đánh giá',
    description:
      'Tham gia tích cực hoạt động nhóm và tự đánh giá trung thực kết quả rèn luyện của bản thân.',
  },
];

export const QUESTIONS: QuizQuestion[] = [
  /* PHẦN 1: NGƯỜI TIÊU DÙNG THÔNG THÁI (1–8) */
  {
    id: 1,
    section: 'consumer',
    stem: 'Thế nào là người tiêu dùng thông thái?',
    options: [
      'Người luôn chọn mua những mặt hàng có giá đắt nhất để khẳng định bản thân.',
      'Người biết lựa chọn hàng hóa, dịch vụ phù hợp nhu cầu, đảm bảo chất lượng, an toàn và có kế hoạch chi tiêu hợp lí.',
      'Người chỉ mua sắm khi thấy có chương trình giảm giá lớn hoặc tặng kèm quà.',
      'Người mua đồ theo xu hướng của bạn bè trên mạng xã hội.',
    ],
    correct: 1,
    explanation:
      'Người tiêu dùng thông thái là người tiêu dùng có hiểu biết, biết cân nhắc giữa nhu cầu thực tế và khả năng tài chính, kiểm tra chất lượng – nguồn gốc sản phẩm và chi tiêu hợp lí.',
  },
  {
    id: 2,
    section: 'consumer',
    stem: 'Khi xem quảng cáo trên mạng xã hội giới thiệu một loại kem dưỡng "trắng bật tông cấp tốc sau 1 ngày" với giá rất rẻ, hành động nào thể hiện sự thông thái của người tiêu dùng?',
    options: [
      'Kiểm tra kĩ nguồn gốc xuất xứ, thành phần, giấy phép lưu hành và cảnh giác trước lời quảng cáo thổi phồng.',
      'Đặt mua ngay lập tức vì sợ hết suất ưu đãi trong ngày.',
      'Tin tưởng hoàn toàn vì video có nhiều lượt thích và bình luận khen ngợi.',
      'Rủ thêm bạn cùng lớp đặt mua chung để được miễn phí giao hàng.',
    ],
    correct: 0,
    explanation:
      'Quảng cáo thường phóng đại công dụng sản phẩm. Người tiêu dùng thông thái cần kiểm tra rõ nguồn gốc, thành phần, chứng nhận an toàn thay vì tin vào lời hứa "cấp tốc" giá rẻ.',
  },
  {
    id: 3,
    section: 'consumer',
    stem: 'Trong các khoản chi sau của một học sinh lớp 8, khoản nào thuộc nhóm nhu cầu thiết yếu?',
    options: [
      'Mua thêm một chiếc tai nghe không dây vì thích màu sắc mới.',
      'Nạp tiền vào trò chơi trực tuyến để mở khóa trang phục nhân vật.',
      'Mua sách giáo khoa, vở viết và dụng cụ học tập phục vụ năm học mới.',
      'Uống trà sữa mỗi ngày sau giờ tan học cùng nhóm bạn.',
    ],
    correct: 2,
    explanation:
      'Sách vở và dụng cụ học tập là nhu cầu thiết yếu phục vụ trực tiếp cho việc học tập của học sinh; các lựa chọn còn lại thuộc nhóm mong muốn giải trí hoặc sở thích nhất thời.',
  },
  {
    id: 4,
    section: 'consumer',
    stem: 'Khi mua thực phẩm đóng gói tại siêu thị hoặc cửa hàng, thông tin nào dưới đây cần được ưu tiên kiểm tra trước tiên?',
    options: [
      'Bao bì có màu sắc rực rỡ, thiết kế bắt mắt hay không.',
      'Cỡ chữ tên thương hiệu in trên mặt trước vỏ hộp.',
      'Sản phẩm đó có đang được nhiều người quay video giới thiệu hay không.',
      'Hạn sử dụng, ngày sản xuất, thành phần và tem nhãn nguồn gốc rõ ràng.',
    ],
    correct: 3,
    explanation:
      'Ngày sản xuất, hạn sử dụng, thành phần và nguồn gốc xuất xứ là yếu tố quyết định độ an toàn vệ sinh thực phẩm và sức khỏe của người sử dụng.',
  },
  {
    id: 5,
    section: 'consumer',
    stem: 'Thông điệp bán hàng "Giảm giá sốc 70% chỉ trong 10 phút cuối" thường đánh vào tâm lí nào khiến người mua dễ chi tiêu thiếu cân nhắc?',
    options: [
      'Tâm lí so sánh cẩn thận chất lượng giữa nhiều thương hiệu khác nhau.',
      'Tâm lí sợ bỏ lỡ cơ hội, thúc ép ra quyết định vội vàng mà quên xem xét nhu cầu thực tế.',
      'Tâm lí tiết kiệm dài hạn cho các mục tiêu quan trọng hơn.',
      'Tâm lí ưu tiên lựa chọn sản phẩm thân thiện với môi trường.',
    ],
    correct: 1,
    explanation:
      'Các chương trình đếm ngược thời gian tạo cảm giác khẩn cấp (sợ bỏ lỡ), khiến người mua dễ quyết định theo cảm xúc thay vì nhu cầu thực tế.',
  },
  {
    id: 6,
    section: 'consumer',
    stem: 'Bạn An được gia đình cho 200.000 đồng tiền tiêu vặt mỗi tháng. Cách phân bổ nào sau đây thể hiện kĩ năng quản lí chi tiêu hợp lí nhất?',
    options: [
      'Dùng hết 200.000 đồng mua đồ ăn vặt và quà lưu niệm trong tuần đầu tiên.',
      'Vay thêm tiền của bạn để mua món đồ 350.000 đồng rồi trả nợ dần.',
      'Lập kế hoạch chi cho việc cần thiết, trích một phần để tiết kiệm và hạn chế mua sắm bốc đồng.',
      'Cất toàn bộ số tiền nhưng vẫn xin thêm bố mẹ mỗi khi cần mua bút, vở.',
    ],
    correct: 2,
    explanation:
      'Lập kế hoạch chi tiêu giúp ưu tiên khoản cần thiết, duy trì thói quen tiết kiệm và tránh tình trạng hết tiền sớm hoặc vay nợ không cần thiết.',
  },
  {
    id: 7,
    section: 'consumer',
    stem: 'Nếu phát hiện hộp sữa vừa mua tại cửa hàng còn hạn sử dụng trên vỏ hộp nhưng bên trong bị hỏng, có mùi lạ, người tiêu dùng thông thái nên xử lí thế nào?',
    options: [
      'Giữ hóa đơn, bằng chứng sản phẩm lỗi và phản ánh với cửa hàng hoặc cơ quan bảo vệ người tiêu dùng để được đổi trả, giải quyết.',
      'Vứt bỏ ngay và không nói gì vì ngại mất thời gian trao đổi.',
      'Quay video công kích, xúc phạm danh dự nhân viên thu ngân lên mạng xã hội.',
      'Bán lại cho người khác với giá rẻ hơn để thu lại một phần tiền.',
    ],
    correct: 0,
    explanation:
      'Người tiêu dùng thông thái biết bảo vệ quyền lợi hợp pháp của mình một cách văn minh, có chứng cứ (hóa đơn, sản phẩm lỗi) và phản ánh đúng nơi có trách nhiệm.',
  },
  {
    id: 8,
    section: 'consumer',
    stem: 'Hành vi nào dưới đây thể hiện thói quen tiêu dùng thông thái gắn với bảo vệ môi trường?',
    options: [
      'Luôn lấy thêm nhiều túi nilon dùng một lần cho từng món hàng nhỏ.',
      'Mang theo túi vải, bình nước cá nhân, ưu tiên sản phẩm bền và tái sử dụng được.',
      'Thay mới đồ dùng học tập mỗi tháng dù đồ cũ vẫn sử dụng bình thường.',
      'Chỉ chọn sản phẩm rẻ nhất mà không quan tâm đến độ bền hay rác thải phát sinh.',
    ],
    correct: 1,
    explanation:
      'Tiêu dùng bền vững là một nét đẹp của người tiêu dùng thông thái: giảm rác thải nhựa dùng một lần, trân trọng đồ dùng và tránh mua sắm lãng phí.',
  },

  /* PHẦN 2: NHÀ KINH DOANH NHỎ (9–16) */
  {
    id: 9,
    section: 'business',
    stem: 'Một nhóm học sinh lớp 8 muốn mở gian hàng nhỏ gây quỹ trong ngày hội trường. Bước đầu tiên nhóm cần làm khi xây dựng kế hoạch kinh doanh là gì?',
    options: [
      'Đi mua ngay thật nhiều nguyên liệu để dự trữ sẵn.',
      'Thiết kế bảng hiệu thật lớn trước khi xác định mặt hàng sẽ bán.',
      'Khảo sát nhu cầu của khách hàng mục tiêu (học sinh, thầy cô) để chọn sản phẩm phù hợp.',
      'Chia trước số tiền lãi dự kiến cho từng thành viên trong nhóm.',
    ],
    correct: 2,
    explanation:
      'Khảo sát nhu cầu thị trường giúp nhóm biết khách hàng cần gì, thích gì và sẵn sàng chi trả ở mức nào, tránh sản xuất ra sản phẩm không có người mua.',
  },
  {
    id: 10,
    section: 'business',
    stem: 'Nhóm của Minh làm móc khóa thủ công để bán tại hội chợ. Tiền nguyên liệu hết 150.000 đồng, tiền túi đựng và trang trí hết 30.000 đồng. Nhóm làm được 30 chiếc và bán hết với giá 10.000 đồng/chiếc. Lợi nhuận nhóm thu được là bao nhiêu?',
    options: ['300.000 đồng.', '150.000 đồng.', '180.000 đồng.', '120.000 đồng.'],
    correct: 3,
    explanation:
      'Doanh thu = 30 × 10.000 = 300.000 đồng. Tổng chi phí = 150.000 + 30.000 = 180.000 đồng. Lợi nhuận = Doanh thu − Tổng chi phí = 300.000 − 180.000 = 120.000 đồng.',
  },
  {
    id: 11,
    section: 'business',
    stem: 'Một bản kế hoạch kinh doanh nhỏ của học sinh cần có những nội dung cơ bản nào?',
    options: [
      'Mục tiêu, sản phẩm/dịch vụ, khách hàng mục tiêu, dự trù vốn – chi phí – giá bán, cách quảng bá và phân công nhiệm vụ.',
      'Chỉ cần tên sản phẩm và lời kêu gọi mọi người mua ủng hộ.',
      'Danh sách các gian hàng khác cùng cách hạ uy tín đối thủ.',
      'Số tiền lãi mong muốn mà không cần dự toán chi phí đầu vào.',
    ],
    correct: 0,
    explanation:
      'Kế hoạch kinh doanh rõ ràng phải đầy đủ từ mục tiêu, sản phẩm, khách hàng, tài chính (vốn, chi phí, giá bán, dự kiến lãi) đến phương án quảng bá và phân công nhân sự.',
  },
  {
    id: 12,
    section: 'business',
    stem: 'Khi xác định giá bán cho một món đồ thủ công do học sinh tự làm, nguyên tắc nào sau đây là hợp lí nhất?',
    options: [
      'Đặt giá cao gấp nhiều lần giá trị thực để thu lãi thật nhanh.',
      'Tính đúng tổng chi phí làm ra sản phẩm cộng thêm mức lãi vừa phải, phù hợp túi tiền học sinh.',
      'Bán thấp hơn tiền mua nguyên liệu ngay từ đầu để bán cho hết nhanh.',
      'Thay đổi giá bán tùy hứng theo cảm xúc với từng khách hàng khác nhau.',
    ],
    correct: 1,
    explanation:
      'Giá bán hợp lí cần bù đắp được chi phí nguyên liệu/công sức, có mức lợi nhuận phù hợp và tương xứng với khả năng chi trả của nhóm khách hàng mục tiêu.',
  },
  {
    id: 13,
    section: 'business',
    stem: 'Khi quảng bá sản phẩm nước trái cây tự làm của lớp, cách làm nào thể hiện đạo đức kinh doanh trung thực, có trách nhiệm?',
    options: [
      'Dùng hình ảnh chỉnh sửa quá mức khác xa thực tế để thu hút người mua.',
      'Khẳng định nước ép có tác dụng chữa bệnh dù không có cơ sở khoa học.',
      'Giới thiệu đúng thành phần tươi sạch, quy trình chế biến đảm bảo vệ sinh và niêm yết giá rõ ràng.',
      'Hứa tặng quà kèm cho khách hàng nhưng khi thanh toán lại tìm lí do từ chối.',
    ],
    correct: 2,
    explanation:
      'Nhà kinh doanh nhỏ uy tín luôn trung thực về chất lượng, đảm bảo an toàn vệ sinh thực phẩm và minh bạch giá cả, giữ chữ tín với khách hàng.',
  },
  {
    id: 14,
    section: 'business',
    stem: 'Nếu khách hàng quay lại phản ánh chiếc kẹp tóc thủ công vừa mua bị bung keo sau vài giờ sử dụng, người bán hàng nên ứng xử thế nào?',
    options: [
      'Từ chối giải quyết vì cho rằng lỗi hoàn toàn do khách hàng làm rơi.',
      'Lắng nghe lịch sự, xin lỗi khách hàng, đề xuất đổi chiếc mới hoặc sửa lại chắc chắn ngay.',
      'Im lặng né tránh, không nhìn mặt khách hàng đó nữa.',
      'Tranh cãi gay gắt để giữ thể diện cho gian hàng của lớp.',
    ],
    correct: 1,
    explanation:
      'Thái độ cầu thị, lắng nghe và khắc phục sự cố kịp thời giúp giữ uy tín, biến trải nghiệm chưa tốt thành sự hài lòng của khách hàng.',
  },
  {
    id: 15,
    section: 'business',
    stem: 'Khi dự đoán lượng khách đến hội chợ có thể ít hơn kế hoạch, giải pháp nào giúp nhà kinh doanh nhỏ hạn chế nguy cơ tồn kho và thua lỗ?',
    options: [
      'Chuẩn bị nguyên liệu theo lượng vừa phải, kết hợp bán theo gói (combo) ưu đãi hợp lí hoặc nhận đặt trước.',
      'Vay thêm tiền để làm số lượng gấp đôi so với dự kiến ban đầu.',
      'Đóng cửa gian hàng ngay từ đầu buổi vì lo ngại bán chậm.',
      'Tăng giá bán lên gấp đôi để bù vào lượng khách ít.',
    ],
    correct: 0,
    explanation:
      'Kiểm soát quy mô nguyên liệu, nhận đặt hàng trước và linh hoạt chính sách bán hàng giúp giảm rủi ro tồn hàng và bảo toàn vốn.',
  },
  {
    id: 16,
    section: 'business',
    stem: 'Trải nghiệm hoạt động "Nhà kinh doanh nhỏ" mang lại giá trị giáo dục thiết thực nào cho học sinh lớp 8?',
    options: [
      'Chỉ nhằm mục đích kiếm càng nhiều tiền càng tốt bằng mọi cách.',
      'Học cách cạnh tranh thiếu lành mạnh để loại bỏ các nhóm bạn khác.',
      'Bỏ bớt thời gian học các môn văn hóa để tập trung buôn bán.',
      'Rèn luyện tư duy lập kế hoạch, tính toán tài chính cơ bản, giao tiếp, hợp tác nhóm và tinh thần lao động trung thực.',
    ],
    correct: 3,
    explanation:
      'Mục tiêu của hoạt động trải nghiệm kinh doanh nhỏ là phát triển năng lực tài chính, kĩ năng tổ chức, giao tiếp ứng xử và giá trị trung thực, hợp tác.',
  },

  /* PHẦN 3: RÈN LUYỆN SỰ TỰ CHỦ (17–24) */
  {
    id: 17,
    section: 'selfcontrol',
    stem: 'Sự tự chủ được hiểu đúng nhất là gì?',
    options: [
      'Làm theo mọi ý thích cá nhân mà không cần quan tâm đến quy định chung.',
      'Khả năng làm chủ suy nghĩ, cảm xúc và hành vi của bản thân trong mọi tình huống, không bị lôi kéo tiêu cực.',
      'Luôn giữ im lặng, thu mình và không bao giờ nêu ý kiến trước tập thể.',
      'Chỉ thực hiện nhiệm vụ khi có sự giám sát trực tiếp của thầy cô hoặc bố mẹ.',
    ],
    correct: 1,
    explanation:
      'Tự chủ là khả năng kiểm soát, điều chỉnh suy nghĩ, cảm xúc và hành động của bản thân một cách tích cực, kiên định trước các tác động bên ngoài.',
  },
  {
    id: 18,
    section: 'selfcontrol',
    stem: 'Hành vi nào sau đây là biểu hiện của một học sinh có sự tự chủ tốt?',
    options: [
      'Dễ nổi nóng, nói lời gay gắt mỗi khi được bạn bè góp ý.',
      'Mải xem video giải trí suốt nhiều giờ liền khiến bài tập về nhà bị bỏ dở.',
      'Bình tĩnh lắng nghe góp ý, tự giác hoàn thành bài tập đúng hạn trước khi giải trí.',
      'Nghe theo lời rủ rê của bạn đi chơi điện tử dù sắp đến giờ kiểm tra.',
    ],
    correct: 2,
    explanation:
      'Người tự chủ biết tiếp thu góp ý trong bình tĩnh và ưu tiên hoàn thành trách nhiệm học tập đúng kế hoạch thay vì chạy theo ham muốn nhất thời.',
  },
  {
    id: 19,
    section: 'selfcontrol',
    stem: 'Khi đang rất bực tức vì hiểu lầm với bạn cùng bàn, biện pháp tức thời nào giúp em giữ bình tĩnh và tránh làm tổn thương tình bạn?',
    options: [
      'Dừng lại vài giây, hít thở sâu, tạm ngừng tranh luận để bình tĩnh suy nghĩ trước khi trao đổi lại.',
      'Hét lớn ngay trong lớp để giải tỏa cơn giận.',
      'Nhắn tin nói xấu bạn lên nhóm trò chuyện chung của lớp.',
      'Đập mạnh sách vở xuống bàn để bạn phải sợ.',
    ],
    correct: 0,
    explanation:
      'Kĩ thuật "tạm dừng và hít thở sâu" giúp hạ nhiệt cảm xúc bốc đồng, tạo khoảng lặng để lí trí suy xét thấu đáo hơn trước khi nói hoặc hành động.',
  },
  {
    id: 20,
    section: 'selfcontrol',
    stem: 'Một người bạn rủ em trốn tiết cuối ra quán trò chơi điện tử và nói: "Chỉ một lần thôi, không ai biết đâu". Cách ứng xử nào vừa thể hiện sự tự chủ vừa khéo léo?',
    options: [
      'Đi theo bạn vì sợ bạn giận và chê mình nhát gan.',
      'Chửi mắng bạn trước mặt cả lớp vì dám rủ rê việc xấu.',
      'Đồng ý cho qua chuyện rồi đến giờ thì lén bỏ về mà không báo trước.',
      'Từ chối dứt khoát nhưng lịch sự: "Mình không thể trốn tiết được vì ảnh hưởng việc học, hết giờ mình nói chuyện sau nhé".',
    ],
    correct: 3,
    explanation:
      'Từ chối thẳng thắn, giữ thái độ tôn trọng và không đổ lỗi giúp em bảo vệ nguyên tắc của bản thân mà vẫn ứng xử văn minh với bạn bè.',
  },
  {
    id: 21,
    section: 'selfcontrol',
    stem: 'Cách sử dụng mạng xã hội và điện thoại thông minh nào dưới đây thể hiện sự tự chủ?',
    options: [
      'Thức khuya đến 2 giờ sáng lướt mạng khiến hôm sau ngủ gật trên lớp.',
      'Đặt giới hạn thời gian sử dụng mỗi ngày, kiểm chứng thông tin và không bình luận nóng nảy.',
      'Chia sẻ ngay mọi tin đồn gây sốc để thu hút lượt thích.',
      'Nhấp vào mọi đường dẫn lạ hứa hẹn tặng quà hoặc nạp thẻ miễn phí.',
    ],
    correct: 1,
    explanation:
      'Tự chủ trên không gian mạng thể hiện qua việc quản lí tốt thời gian online, tỉnh táo trước tin giả và giao tiếp văn minh, có trách nhiệm.',
  },
  {
    id: 22,
    section: 'selfcontrol',
    stem: 'Để khắc phục thói quen trì hoãn việc học bài buổi tối, cách rèn luyện nào mang lại hiệu quả bền vững nhất?',
    options: [
      'Chờ đến sát giờ vào lớp hôm sau mới mượn vở bạn chép vội.',
      'Chỉ tự hứa trong đầu "tuần sau sẽ chăm chỉ" nhưng vẫn giữ lịch sinh hoạt cũ.',
      'Lập thời gian biểu rõ ràng, chia nhỏ nhiệm vụ, cất điện thoại ra xa bàn học và thực hiện đều đặn.',
      'Đợi bố mẹ nhắc nhở nhiều lần mới chịu ngồi vào bàn học.',
    ],
    correct: 2,
    explanation:
      'Sự tự chủ được hình thành qua thói quen cụ thể: môi trường học ít xao nhãng, mục tiêu chia nhỏ dễ bắt đầu và kỉ luật thực hiện đều đặn.',
  },
  {
    id: 23,
    section: 'selfcontrol',
    stem: 'Sự tự chủ hỗ trợ như thế nào cho việc trở thành người tiêu dùng thông thái?',
    options: [
      'Giúp kiểm soát ham muốn mua sắm bốc đồng, không bị cuốn theo trào lưu để chi tiêu đúng kế hoạch.',
      'Không có liên hệ gì vì mua sắm chỉ phụ thuộc vào số tiền đang có.',
      'Người càng tự chủ thì càng có xu hướng mua nhiều món đồ đắt tiền hơn.',
      'Sự tự chủ khiến người tiêu dùng ngại không dám mua cả đồ dùng cần thiết.',
    ],
    correct: 0,
    explanation:
      'Nhờ có sự tự chủ, người tiêu dùng mới cưỡng lại được các chiêu trò kích cầu, quảng cáo hấp dẫn và giữ vững kế hoạch chi tiêu đã đề ra.',
  },
  {
    id: 24,
    section: 'selfcontrol',
    stem: 'Tình huống nào sau đây là dấu hiệu cảnh báo bản thân đang thiếu sự tự chủ?',
    options: [
      'Từ chối lời mời dùng thử thuốc lá điện tử từ người quen.',
      'Lập kế hoạch ôn tập học kì và thực hiện nghiêm túc mỗi tối.',
      'Chủ động xin lỗi bạn khi nhận ra mình đã nóng nảy hiểu nhầm.',
      'Biết sáng mai có bài kiểm tra nhưng vẫn không dừng được việc chơi game dù đã tự nhủ "chơi nốt 5 phút".',
    ],
    correct: 3,
    explanation:
      'Việc tự nhủ dừng lại nhiều lần nhưng không thực hiện được cho thấy khả năng tự kiểm soát hành vi đang bị suy giảm, cần điều chỉnh kịp thời.',
  },

  /* PHẦN 4: TIÊU CHÍ ĐÁNH GIÁ CHỦ ĐỀ 4 (25–30) */
  {
    id: 25,
    section: 'criteria',
    stem: 'Mục đích chính của bảng "Tiêu chí đánh giá Chủ đề 4: Rèn luyện bản thân" là gì?',
    options: [
      'Chỉ để giáo viên xếp thứ hạng cao thấp giữa các học sinh trong lớp.',
      'Giúp học sinh tự đối chiếu mức độ đạt được về kiến thức, kĩ năng, thái độ để tiếp tục điều chỉnh và hoàn thiện bản thân.',
      'Chỉ để chép lại cho đủ nội dung vào vở ghi cuối chủ đề.',
      'Nhằm tạo áp lực điểm số thi đua giữa các tổ.',
    ],
    correct: 1,
    explanation:
      'Đánh giá trong Hoạt động trải nghiệm, hướng nghiệp chú trọng giúp học sinh nhận ra điểm mạnh, điểm cần cải thiện để tự rèn luyện tiến bộ.',
  },
  {
    id: 26,
    section: 'criteria',
    stem: 'Theo tiêu chí đánh giá Chủ đề 4, học sinh đạt yêu cầu về nội dung "Người tiêu dùng thông thái" khi thể hiện được điều nào sau đây?',
    options: [
      'Thuộc tên tất cả các nhãn hiệu nổi tiếng trên thị trường.',
      'Từ chối mua mọi loại hàng hóa kể cả đồ dùng học tập cần thiết.',
      'Nhận diện được các yếu tố tác động đến quyết định mua sắm, biết chọn hàng an toàn và chi tiêu hợp lí.',
      'Chỉ mua hàng theo lời khuyên của nhân viên bán hàng.',
    ],
    correct: 2,
    explanation:
      'Tiêu chí trọng tâm của nội dung này là khả năng phân tích thông tin mua sắm, lựa chọn sản phẩm đảm bảo chất lượng và thực hành quản lí chi tiêu hợp lí.',
  },
  {
    id: 27,
    section: 'criteria',
    stem: 'Biểu hiện nào phản ánh đúng mức độ "Hoàn thành tốt" ở tiêu chí thực hành "Nhà kinh doanh nhỏ"?',
    options: [
      'Xây dựng được kế hoạch kinh doanh nhỏ khả thi, tính toán rõ thu – chi, hợp tác tích cực và kinh doanh trung thực.',
      'Chỉ kể tên được một vài nghề kinh doanh phổ biến xung quanh nơi ở.',
      'Có ý tưởng bán hàng nhưng không dự trù được vốn và giá bán.',
      'Giao toàn bộ phần tính toán và chuẩn bị cho nhóm trưởng tự làm.',
    ],
    correct: 0,
    explanation:
      'Mức Hoàn thành tốt đòi hỏi học sinh vừa có năng lực lập kế hoạch tài chính rõ ràng, vừa tích cực hợp tác và giữ đạo đức trung thực khi trải nghiệm.',
  },
  {
    id: 28,
    section: 'criteria',
    stem: 'Khi đánh giá kết quả "Rèn luyện sự tự chủ" vào cuối chủ đề, minh chứng nào có giá trị thuyết phục nhất?',
    options: [
      'Viết bài cảm nhận rất hay về sự tự chủ nhưng vẫn thường xuyên nóng nảy và đi học muộn.',
      'Chỉ ra được các lỗi thiếu tự chủ của bạn bè xung quanh.',
      'Kiên trì thực hiện kế hoạch tự kiểm soát cảm xúc, quản lí thời gian, từ chối cám dỗ và ghi nhận tiến bộ thực tế.',
      'Hứa hẹn suông bằng lời nói nhưng chưa có hành động thay đổi cụ thể.',
    ],
    correct: 2,
    explanation:
      'Hành vi thực tế và sự tiến bộ qua quá trình tự rèn luyện là minh chứng xác thực nhất cho năng lực tự chủ của học sinh.',
  },
  {
    id: 29,
    section: 'criteria',
    stem: 'Trong môn Hoạt động trải nghiệm, hướng nghiệp 8, việc đánh giá kết quả Chủ đề 4 được thực hiện thông qua các kênh nào?',
    options: [
      'Chỉ dựa vào duy nhất một bài kiểm tra viết trên giấy.',
      'Chỉ dựa vào nhận xét cảm tính của ban cán sự lớp.',
      'Chỉ đếm số lần giơ tay phát biểu trong tiết sinh hoạt dưới cờ.',
      'Kết hợp tự đánh giá của học sinh, đánh giá đồng đẳng của bạn bè/nhóm, cùng nhận xét của giáo viên và gia đình.',
    ],
    correct: 3,
    explanation:
      'Đánh giá đa chiều (tự đánh giá, đánh giá đồng đẳng, giáo viên và gia đình) giúp phản ánh khách quan quá trình rèn luyện của học sinh cả ở trường và ở nhà.',
  },
  {
    id: 30,
    section: 'criteria',
    stem: 'Nếu khi tự đánh giá cuối chủ đề, em nhận thấy bản thân vẫn còn một tiêu chí chưa đạt (ví dụ: còn chi tiêu ngẫu hứng), thái độ nào là đúng đắn nhất?',
    options: [
      'Tự đánh dấu mức "Hoàn thành tốt" để phiếu đánh giá trông đẹp hơn.',
      'Thẳng thắn thừa nhận hạn chế, tìm nguyên nhân và đặt mục tiêu cụ thể để rèn luyện khắc phục.',
      'Bỏ trống tiêu chí đó và không nộp phiếu tự đánh giá.',
      'Cho rằng lỗi hoàn toàn do bạn bè rủ rê nên mình không cần sửa.',
    ],
    correct: 1,
    explanation:
      'Trung thực với bản thân và lập kế hoạch cải thiện là bước đầu tiên để việc rèn luyện sự tự chủ và tiêu dùng thông thái mang lại kết quả thực chất.',
  },
];
