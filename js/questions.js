/**
 * PhiloQuest - Questions Database
 * Câu hỏi về triết học Mác-Lênin cơ bản
 */

const QUESTIONS = [
    // ==================== QUY LUẬT LƯỢNG - CHẤT ====================
    {
        id: 1,
        category: "Quy luật lượng - chất",
        type: "multiple-choice",
        question: "Theo quy luật lượng - chất, khi nào xảy ra \"bước nhảy\"?",
        options: [
            "Khi lượng thay đổi dần dần",
            "Khi lượng tích lũy đến giới hạn (điểm nút) làm thay đổi chất",
            "Khi chất thay đổi làm lượng giảm",
            "Khi không có sự tích lũy về lượng"
        ],
        correctAnswer: 1,
        explanation: "Bước nhảy là sự chuyển hóa từ chất cũ sang chất mới. Nó xảy ra khi sự tích lũy về lượng đạt đến điểm nút (giới hạn), vượt qua độ của sự vật, làm chất thay đổi căn bản. Ví dụ: nước đun đến 100°C thì sôi, chuyển từ lỏng sang hơi."
    },
    {
        id: 2,
        category: "Quy luật lượng - chất",
        type: "multiple-choice",
        question: "\"Độ\" trong triết học được hiểu là gì?",
        options: [
            "Mức độ nóng lạnh của sự vật",
            "Khoảng giới hạn mà lượng thay đổi chưa làm chất thay đổi căn bản",
            "Điểm bắt đầu của sự thay đổi",
            "Tốc độ biến đổi của sự vật"
        ],
        correctAnswer: 1,
        explanation: "Độ là khoảng giới hạn mà trong đó sự thay đổi về lượng chưa làm thay đổi căn bản về chất của sự vật. Khi vượt qua độ, sự vật sẽ chuyển sang chất mới."
    },
    {
        id: 3,
        category: "Quy luật lượng - chất",
        type: "scenario",
        question: "Một sinh viên học mỗi ngày 2 tiếng trong 4 năm, cuối cùng trở thành kỹ sư giỏi. Đây là ví dụ của quy luật nào?",
        options: [
            "Quy luật mâu thuẫn",
            "Quy luật lượng - chất",
            "Quy luật phủ định của phủ định",
            "Quy luật nhân quả"
        ],
        correctAnswer: 1,
        explanation: "Đây là ví dụ điển hình của quy luật lượng - chất. Sự tích lũy kiến thức qua từng ngày (lượng) dần dần dẫn đến sự thay đổi về trình độ, kỹ năng (chất) - từ sinh viên thành kỹ sư."
    },
    {
        id: 4,
        category: "Quy luật lượng - chất",
        type: "true-false",
        question: "\"Điểm nút\" là điểm giới hạn mà tại đó chất cũ chuyển sang chất mới.",
        options: [
            "Đúng",
            "Sai"
        ],
        correctAnswer: 0,
        explanation: "Đúng! Điểm nút là điểm giới hạn mà tại đó sự thay đổi về lượng đã đủ để làm cho chất cũ biến đổi thành chất mới. Ví dụ: 0°C và 100°C là hai điểm nút của nước."
    },

    // ==================== QUY LUẬT MÂU THUẪN ====================
    {
        id: 5,
        category: "Quy luật mâu thuẫn",
        type: "multiple-choice",
        question: "Theo phép biện chứng, mâu thuẫn là gì?",
        options: [
            "Sự xung đột gay gắt không thể giải quyết",
            "Mối quan hệ thống nhất và đấu tranh giữa các mặt đối lập",
            "Sự khác biệt tuyệt đối giữa hai sự vật",
            "Sự mâu thuẫn trong lời nói"
        ],
        correctAnswer: 1,
        explanation: "Trong phép biện chứng, mâu thuẫn là mối quan hệ biện chứng giữa các mặt đối lập: vừa thống nhất (liên hệ, ràng buộc, không tách rời) vừa đấu tranh (bài trừ, phủ định lẫn nhau). Đây là nguồn gốc của sự vận động và phát triển."
    },
    {
        id: 6,
        category: "Quy luật mâu thuẫn",
        type: "multiple-choice",
        question: "\"Thống nhất của các mặt đối lập\" có nghĩa là gì?",
        options: [
            "Hai mặt đối lập hoàn toàn giống nhau",
            "Hai mặt đối lập không liên quan đến nhau",
            "Hai mặt đối lập liên hệ, ràng buộc, làm tiền đề cho nhau",
            "Hai mặt đối lập triệt tiêu lẫn nhau"
        ],
        correctAnswer: 2,
        explanation: "Thống nhất của các mặt đối lập nghĩa là chúng liên hệ, ràng buộc lẫn nhau, làm tiền đề tồn tại cho nhau. Không có mặt này thì không có mặt kia. Ví dụ: không có đồng hóa thì không có dị hóa trong cơ thể sống."
    },
    {
        id: 7,
        category: "Quy luật mâu thuẫn",
        type: "scenario",
        question: "Trong kinh tế thị trường, cung và cầu là hai mặt đối lập nhưng cùng tồn tại và quy định lẫn nhau. Điều này thể hiện:",
        options: [
            "Sự thống nhất của các mặt đối lập",
            "Sự đấu tranh của các mặt đối lập",
            "Quy luật lượng - chất",
            "Quy luật phủ định"
        ],
        correctAnswer: 0,
        explanation: "Cung và cầu là ví dụ điển hình về sự thống nhất của các mặt đối lập. Chúng đối lập nhau (cung tăng thì giá giảm, cầu tăng thì giá tăng) nhưng lại ràng buộc, quy định lẫn nhau, không thể tách rời."
    },
    {
        id: 8,
        category: "Quy luật mâu thuẫn",
        type: "true-false",
        question: "Đấu tranh giữa các mặt đối lập là nguồn gốc của sự vận động và phát triển.",
        options: [
            "Đúng",
            "Sai"
        ],
        correctAnswer: 0,
        explanation: "Đúng! Sự đấu tranh giữa các mặt đối lập làm cho mâu thuẫn vận động, phát triển, đến một lúc nào đó sẽ được giải quyết, dẫn đến sự ra đời của cái mới. Đây là nguồn gốc, động lực của mọi sự vận động, phát triển."
    },

    // ==================== QUY LUẬT PHỦ ĐỊNH CỦA PHỦ ĐỊNH ====================
    {
        id: 9,
        category: "Quy luật phủ định của phủ định",
        type: "multiple-choice",
        question: "\"Phủ định biện chứng\" khác với \"phủ định sạch trơn\" ở điểm nào?",
        options: [
            "Phủ định biện chứng xóa bỏ hoàn toàn cái cũ",
            "Phủ định biện chứng kế thừa những yếu tố tích cực của cái cũ",
            "Phủ định biện chứng không tạo ra cái mới",
            "Phủ định biện chứng chỉ áp dụng cho tự nhiên"
        ],
        correctAnswer: 1,
        explanation: "Phủ định biện chứng là sự phủ định tự thân, có tính kế thừa - giữ lại những yếu tố tích cực, hợp lý của cái cũ trong cái mới. Còn phủ định sạch trơn là xóa bỏ hoàn toàn, không để lại gì, cản trở sự phát triển."
    },
    {
        id: 10,
        category: "Quy luật phủ định của phủ định",
        type: "multiple-choice",
        question: "Quy luật phủ định của phủ định cho thấy xu hướng phát triển như thế nào?",
        options: [
            "Phát triển theo đường thẳng đi lên",
            "Phát triển theo vòng tròn khép kín",
            "Phát triển theo đường xoáy ốc đi lên",
            "Phát triển theo đường zigzag"
        ],
        correctAnswer: 2,
        explanation: "Quy luật phủ định của phủ định cho thấy sự phát triển không theo đường thẳng hay vòng tròn, mà theo đường xoáy ốc đi lên. Cái mới dường như \"quay lại\" cái ban đầu nhưng trên cơ sở cao hơn, hoàn thiện hơn."
    },
    {
        id: 11,
        category: "Quy luật phủ định của phủ định",
        type: "scenario",
        question: "Hạt lúa → Cây lúa → Hạt lúa mới (nhiều hơn). Quá trình này minh họa quy luật nào?",
        options: [
            "Quy luật lượng - chất",
            "Quy luật mâu thuẫn",
            "Quy luật phủ định của phủ định",
            "Quy luật quan hệ sản xuất"
        ],
        correctAnswer: 2,
        explanation: "Đây là ví dụ kinh điển của quy luật phủ định của phủ định. Hạt lúa bị phủ định bởi cây lúa (phủ định lần 1), cây lúa bị phủ định bởi hạt lúa mới (phủ định lần 2). Kết quả: quay lại hạt lúa nhưng số lượng nhiều hơn, chất lượng tốt hơn."
    },
    {
        id: 12,
        category: "Quy luật phủ định của phủ định",
        type: "true-false",
        question: "Phủ định biện chứng là sự phủ định tự thân, tạo điều kiện cho sự phát triển.",
        options: [
            "Đúng",
            "Sai"
        ],
        correctAnswer: 0,
        explanation: "Đúng! Phủ định biện chứng là phủ định tự thân - xuất phát từ bên trong sự vật, là kết quả của sự phát triển và giải quyết mâu thuẫn nội tại. Nó tạo điều kiện, tiền đề cho sự phát triển tiếp theo."
    },

    // ==================== CẶP PHẠM TRÙ: NGUYÊN NHÂN - KẾT QUẢ ====================
    {
        id: 13,
        category: "Nguyên nhân - Kết quả",
        type: "multiple-choice",
        question: "Mối quan hệ nhân quả có tính chất gì?",
        options: [
            "Tính ngẫu nhiên, không xác định",
            "Tính tất yếu, khách quan",
            "Tính chủ quan, phụ thuộc ý thức",
            "Tính tạm thời, không lặp lại"
        ],
        correctAnswer: 1,
        explanation: "Mối quan hệ nhân quả có tính tất yếu và khách quan. Nghĩa là nguyên nhân nhất định sẽ gây ra kết quả trong những điều kiện nhất định, không phụ thuộc vào ý thức con người."
    },
    {
        id: 14,
        category: "Nguyên nhân - Kết quả",
        type: "scenario",
        question: "\"Lửa cháy → Nước sôi → Hơi nước bốc lên\". Trong chuỗi này, \"Nước sôi\" đóng vai trò gì?",
        options: [
            "Chỉ là nguyên nhân",
            "Chỉ là kết quả",
            "Vừa là kết quả (của lửa), vừa là nguyên nhân (của hơi nước)",
            "Không liên quan đến nhân quả"
        ],
        correctAnswer: 2,
        explanation: "Trong chuỗi nhân quả, một hiện tượng có thể vừa là kết quả của nguyên nhân trước, vừa là nguyên nhân của kết quả sau. \"Nước sôi\" là kết quả của \"Lửa cháy\" nhưng đồng thời là nguyên nhân của \"Hơi nước bốc lên\"."
    },

    // ==================== CẶP PHẠM TRÙ: BẢN CHẤT - HIỆN TƯỢNG ====================
    {
        id: 15,
        category: "Bản chất - Hiện tượng",
        type: "multiple-choice",
        question: "Bản chất và hiện tượng có mối quan hệ như thế nào?",
        options: [
            "Bản chất và hiện tượng hoàn toàn tách rời",
            "Bản chất biểu hiện ra ngoài thông qua hiện tượng",
            "Hiện tượng quyết định bản chất",
            "Bản chất và hiện tượng là một"
        ],
        correctAnswer: 1,
        explanation: "Bản chất là cái bên trong, ổn định, quyết định sự tồn tại và phát triển của sự vật. Hiện tượng là biểu hiện bề ngoài của bản chất. Bản chất bộc lộ qua hiện tượng, còn hiện tượng phản ánh bản chất."
    },
    {
        id: 16,
        category: "Bản chất - Hiện tượng",
        type: "scenario",
        question: "Một người luôn nói lời hay ý đẹp nhưng hành động lại ích kỷ, tính toán. Theo phạm trù bản chất - hiện tượng, điều này cho thấy:",
        options: [
            "Hiện tượng luôn phản ánh đúng bản chất",
            "Hiện tượng có thể xuyên tạc, che đậy bản chất",
            "Bản chất không tồn tại",
            "Bản chất và hiện tượng là một"
        ],
        correctAnswer: 1,
        explanation: "Hiện tượng có thể phản ánh đúng hoặc xuyên tạc bản chất. Lời nói hay là hiện tượng bề ngoài có thể che đậy bản chất ích kỷ bên trong. Vì vậy, cần nhìn nhận sự vật qua nhiều hiện tượng, trong thời gian dài mới thấy được bản chất."
    },

    // ==================== CẶP PHẠM TRÙ: TẤT NHIÊN - NGẪU NHIÊN ====================
    {
        id: 17,
        category: "Tất nhiên - Ngẫu nhiên",
        type: "multiple-choice",
        question: "Tất nhiên và ngẫu nhiên có mối quan hệ như thế nào?",
        options: [
            "Tất nhiên và ngẫu nhiên hoàn toàn loại trừ nhau",
            "Tất nhiên vạch đường cho mình thông qua vô số ngẫu nhiên",
            "Ngẫu nhiên quyết định tất nhiên",
            "Tất nhiên không tồn tại, chỉ có ngẫu nhiên"
        ],
        correctAnswer: 1,
        explanation: "Theo phép biện chứng, tất nhiên không tồn tại thuần túy mà vạch đường cho mình thông qua vô số ngẫu nhiên. Ngẫu nhiên là hình thức biểu hiện của tất nhiên, bổ sung cho tất nhiên."
    },
    {
        id: 18,
        category: "Tất nhiên - Ngẫu nhiên",
        type: "scenario",
        question: "Trong lịch sử, cách mạng xã hội là tất yếu, nhưng thời điểm nổ ra cách mạng ở mỗi nước lại khác nhau. Điều này thể hiện:",
        options: [
            "Tất nhiên vạch đường qua ngẫu nhiên",
            "Chỉ có ngẫu nhiên tồn tại",
            "Lịch sử hoàn toàn ngẫu nhiên",
            "Không có quy luật trong lịch sử"
        ],
        correctAnswer: 0,
        explanation: "Đây là ví dụ cho thấy cái tất nhiên (quy luật cách mạng xã hội) vạch đường cho mình thông qua vô số cái ngẫu nhiên (thời điểm, hoàn cảnh cụ thể ở mỗi nước). Tất nhiên không xuất hiện thuần túy mà biểu hiện qua các ngẫu nhiên."
    },

    // ==================== TRIẾT HỌC CƠ BẢN ====================
    {
        id: 19,
        category: "Triết học cơ bản",
        type: "multiple-choice",
        question: "Triết học là gì?",
        options: [
            "Khoa học về tự nhiên",
            "Hệ thống các quan điểm lý luận chung nhất về thế giới và con người",
            "Môn học về lịch sử",
            "Khoa học về xã hội loài người"
        ],
        correctAnswer: 1,
        explanation: "Triết học là hệ thống các quan điểm lý luận chung nhất về thế giới và vị trí của con người trong thế giới, về mối quan hệ giữa con người với thế giới xung quanh."
    },
    {
        id: 20,
        category: "Triết học cơ bản",
        type: "multiple-choice",
        question: "Thế giới quan là gì?",
        options: [
            "Cách nhìn cụ thể về một sự vật",
            "Hệ thống quan điểm của con người về thế giới và vị trí con người trong thế giới",
            "Phương pháp nghiên cứu khoa học",
            "Lý thuyết về vũ trụ"
        ],
        correctAnswer: 1,
        explanation: "Thế giới quan là toàn bộ những quan niệm của con người về thế giới, về vị trí, vai trò của con người trong thế giới đó. Nó định hướng cho hoạt động nhận thức và thực tiễn của con người."
    },
    {
        id: 21,
        category: "Triết học cơ bản",
        type: "multiple-choice",
        question: "Phương pháp luận là gì?",
        options: [
            "Công cụ vật chất để nghiên cứu",
            "Hệ thống các nguyên tắc, cách thức chỉ đạo hoạt động nhận thức và thực tiễn",
            "Quy trình thí nghiệm khoa học",
            "Phần mềm máy tính"
        ],
        correctAnswer: 1,
        explanation: "Phương pháp luận là hệ thống các nguyên tắc, quan điểm, cách thức chung chỉ đạo hoạt động nhận thức và thực tiễn. Nó giúp con người định hướng và lựa chọn phương pháp phù hợp trong nghiên cứu và hành động."
    },
    {
        id: 22,
        category: "Triết học cơ bản",
        type: "true-false",
        question: "Vấn đề cơ bản của triết học là mối quan hệ giữa tư duy và tồn tại (vật chất và ý thức).",
        options: [
            "Đúng",
            "Sai"
        ],
        correctAnswer: 0,
        explanation: "Đúng! Vấn đề cơ bản của triết học có hai mặt: Mặt thứ nhất - giữa vật chất và ý thức, cái nào có trước, cái nào quyết định cái nào? Mặt thứ hai - con người có khả năng nhận thức được thế giới hay không?"
    },
    {
        id: 23,
        category: "Triết học cơ bản",
        type: "multiple-choice",
        question: "Chủ nghĩa duy vật cho rằng:",
        options: [
            "Ý thức có trước, quyết định vật chất",
            "Vật chất có trước, quyết định ý thức",
            "Vật chất và ý thức tồn tại độc lập",
            "Không có vật chất, chỉ có ý thức"
        ],
        correctAnswer: 1,
        explanation: "Chủ nghĩa duy vật khẳng định vật chất có trước, ý thức có sau; vật chất quyết định ý thức; ý thức là sự phản ánh của vật chất. Đây là nguyên lý cơ bản của chủ nghĩa duy vật."
    },
    {
        id: 24,
        category: "Triết học cơ bản",
        type: "multiple-choice",
        question: "Phép biện chứng và phép siêu hình khác nhau chủ yếu ở điểm nào?",
        options: [
            "Phép biện chứng là của phương Đông, phép siêu hình là của phương Tây",
            "Phép biện chứng xem xét sự vật trong mối liên hệ và vận động; phép siêu hình xem xét sự vật một cách cô lập, tĩnh tại",
            "Phép biện chứng nghiên cứu tự nhiên, phép siêu hình nghiên cứu xã hội",
            "Không có sự khác biệt"
        ],
        correctAnswer: 1,
        explanation: "Phép biện chứng xem xét sự vật trong mối liên hệ phổ biến, trong sự vận động, phát triển không ngừng. Phép siêu hình xem xét sự vật một cách cô lập, tách rời, tĩnh tại, phủ nhận mâu thuẫn nội tại."
    },
    {
        id: 25,
        category: "Triết học cơ bản",
        type: "scenario",
        question: "Khi giải quyết một vấn đề xã hội, cần xem xét trong bối cảnh lịch sử cụ thể, liên hệ với các yếu tố kinh tế, văn hóa, chính trị. Đây là việc áp dụng:",
        options: [
            "Phương pháp siêu hình",
            "Phương pháp biện chứng",
            "Phương pháp thực nghiệm",
            "Phương pháp toán học"
        ],
        correctAnswer: 1,
        explanation: "Đây là việc áp dụng phương pháp biện chứng - xem xét sự vật trong mối liên hệ với các sự vật khác, trong điều kiện lịch sử cụ thể. Phương pháp này giúp nhận thức đầy đủ, toàn diện về vấn đề."
    }
];

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = QUESTIONS;
}
