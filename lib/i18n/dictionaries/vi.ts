import type { Dictionary } from "../types";

export const vi: Dictionary = {
  meta: {
    title: "IFA Team — Product Studio",
    description:
      "IFA Team xây dựng phần mềm web, di động và edge sẵn sàng ra mắt — từ dịch giọng nói thời gian thực đến hệ thống phân phối tài nguyên toàn cầu.",
    keywords: [
      "IFA Team",
      "product studio",
      "phát triển ứng dụng",
      "phát triển web",
      "phát triển di động",
    ],
    subOrgDescription: "Studio phát triển ứng dụng Android trực thuộc IFA Team.",
  },
  languageSwitcher: {
    ariaLabel: "Chuyển đổi ngôn ngữ",
  },
  nav: {
    ariaLabel: "Điều hướng chính",
    brandAriaLabel: "IFA Team - trang chủ",
    hireUs: "Hợp tác ngay",
    openMenu: "Mở menu",
    closeMenu: "Đóng menu",
    items: {
      home: "Trang chủ",
      projects: "Dự án",
      reviews: "Đánh giá",
      stack: "Công nghệ",
      contact: "Liên hệ",
    },
  },
  hero: {
    availabilityLabel: "Sẵn sàng cho dự án mới",
    availabilityPeriod: "Q4 2026",
    headingLine1: "Chúng tôi là IFA Team.",
    headingLine2: "Xây dựng sản phẩm đi vào thực tế.",
    subtitle:
      "Product studio chuyên xây dựng ứng dụng web, di động và hạ tầng edge — từ dịch giọng nói thời gian thực đến hệ thống phân phối tài nguyên toàn cầu.",
    primaryCta: "Bắt đầu dự án",
    secondaryCta: "Xem dự án",
    findUsOn: "Tìm chúng tôi trên",
    stats: {
      projects: "Dự án đã ra mắt",
      apps: "Ứng dụng trên store",
      years: "Năm kinh nghiệm",
      retention: "Khách hàng quay lại",
    },
  },
  projects: {
    eyebrow: "Dự án tiêu biểu",
    heading: "Những sản phẩm được cộng đồng yêu thích",
    subtitle:
      "Tuyển tập các sản phẩm đã ra mắt — từ công cụ giọng nói thời gian thực đến hạ tầng xuất bản và hệ thống cache tại edge.",
    viewProject: "Xem dự án",
    status: {
      live: "Đã phát hành",
      beta: "Beta",
    },
    previewAltSuffix: "xem trước",
    playVideoPrefix: "Phát video",
    videoSuffix: "",
    items: {
      metacam: {
        kicker: "Trình tạo khung watermark EXIF",
        description:
          "Ứng dụng máy ảnh tự động gắn dữ liệu EXIF thực tế của từng bức ảnh — hãng máy, ống kính, tốc độ màn trập, ISO và vị trí — vào hơn 30 mẫu watermark thiết kế chỉn chu, hỗ trợ xuất hàng loạt cho nhiếp ảnh gia.",
        tags: ["iOS", "Swift", "EXIF", "Mẫu khung"],
      },
      vinlens: {
        kicker: "Camera teleprompter",
        description:
          "Viết hook và kịch bản bằng AI, đọc lời ngay dưới ống kính và quay với film look xem trực tiếp hoặc quay Log. Trình chỉnh sửa gọn để thêm chữ, lồng tiếng, quay video reaction — rồi xuất và chia sẻ. iPhone, iPad và Android.",
        tags: ["iOS", "Android", "Teleprompter", "Log / LUT"],
      },
      "battery-meter": {
        kicker: "Theo dõi pin & widget",
        description:
          "Ứng dụng theo dõi pin Android với độ chai pin theo thời gian thực, công suất sạc, số chu kỳ, nhiệt độ và tai nghe Bluetooth — cùng hơn 17 widget Material 3. Đạt hơn 45.000 lượt cài đặt trên Google Play, không cần tài khoản.",
        tags: ["Android", "Kotlin", "Jetpack Compose", "Glance"],
      },
      "simcam-lite": {
        kicker: "Camera cho iOS Simulator",
        description:
          "Ứng dụng macOS mã nguồn mở miễn phí giúp iOS Simulator có camera hoạt động thật. Truyền ảnh, video 4K, mã QR hoặc webcam Mac vào bất kỳ app nào — không cần sửa code hay cài SDK.",
        tags: ["macOS", "Swift", "AVFoundation", "Mã nguồn mở"],
      },
      "smart-iptv": {
        kicker: "Trình phát TV trực tiếp & VOD",
        description:
          "Xem truyền hình trực tiếp, phim và series từ danh sách phát M3U/M3U8, Xtream Codes hoặc luồng RTSP của riêng bạn — hỗ trợ phụ đề tự động, xem tiếp, cử chỉ điều khiển, PiP và phát lên TV.",
        tags: ["Android", "M3U / Xtream", "Picture-in-Picture", "Cast"],
      },
      snapbyte: {
        kicker: "Hệ thống cache tệp & object tại edge",
        description:
          "Giải pháp cache tệp và object giúp chủ website tối ưu chi phí băng thông bằng cách lưu đệm và phân phối các tệp dung lượng lớn qua mạng lưới edge toàn cầu.",
        tags: ["Next.js", "Node.js", "Cloudflare", "Redis"],
      },
      "aio-scanner": {
        kicker: "Nhận dạng chữ OCR cho Android & iOS",
        description:
          "Chuyển đổi mọi tài liệu thành văn bản số hóa với công nghệ quét OCR tiên tiến — từ danh thiếp đến ghi chú viết tay.",
        tags: ["Kotlin", "Swift", "ML Kit", "Firebase"],
      },
      "live-speaker": {
        kicker: "Dịch giọng nói thời gian thực",
        description:
          "Dịch giọng nói và tạo phụ đề trực tiếp theo thời gian thực cho các cuộc họp trên macOS — mã nguồn mở, xây dựng bằng SwiftUI + Gemini Live API.",
        tags: ["Swift", "SwiftUI", "Gemini", "ScreenCaptureKit"],
      },
    },
  },
  testimonials: {
    eyebrow: "Đánh giá",
    heading: "Khách hàng và người dùng nói gì",
    subtitle:
      "Từ các đội ngũ chúng tôi đồng hành xây dựng đến những người dùng ứng dụng mỗi ngày.",
    prevReview: "Đánh giá trước",
    nextReview: "Đánh giá tiếp theo",
    playReviews: "Tiếp tục chạy đánh giá",
    pauseReviews: "Tạm dừng đánh giá",
    trackAriaLabel: "Danh sách đánh giá",
    ratedTemplate: "Đánh giá {rating} trên 5 sao",
    goToReviewTemplate: "Đi tới đánh giá {index}",
    items: {
      samfw: {
        quote:
          "IFA Team đã đưa Snapbyte từ ý tưởng thành sản phẩm edge caching hoàn chỉnh. Trao đổi rõ ràng, các bản phát hành đúng tiến độ và họ xử lý trọn vẹn phần hạ tầng để chúng tôi tập trung vào khách hàng.",
        role: "Khách hàng, Snapbyte",
      },
      "battery-dany": {
        quote:
          "Ứng dụng hoàn hảo. Theo dõi mọi mức pin, không quảng cáo, không thu phí và giao diện rất đẹp!",
        role: "Đánh giá trên Google Play",
      },
      "khanh-pluto": {
        quote:
          "Live Speaker mang lại phụ đề dịch trực tiếp theo thời gian thực ngay trong cuộc họp. Đội ngũ nắm bắt rất nhanh nhu cầu và bàn giao một ứng dụng macOS mượt mà, ổn định.",
        role: "Khách hàng, Live Speaker",
      },
      "battery-rayan": {
        quote:
          "Một trong những ứng dụng bạn không biết mình cần cho đến khi thực sự dùng thử. Khen ngợi nhà phát triển vì giao diện quá đẹp 🙌🙌",
        role: "Đánh giá trên Google Play",
      },
      "battery-abdessamad": {
        quote:
          "Giao diện đẹp, đầy đủ thông tin cần thiết và không có quảng cáo, làm rất tốt 🥰",
        role: "Đánh giá trên Google Play",
      },
      "battery-lyra": {
        quote:
          "Đúng thứ mình đang tìm kiếm! Một widget trông như mặc định hệ thống, đẹp mắt và không kèm quảng cáo hay rắc rối nào.",
        role: "Đánh giá trên Google Play",
      },
      "battery-howard": {
        quote:
          "Vừa cài đặt xong và thấy rất ưng! … Dù sao cũng cảm ơn vì ứng dụng hữu ích này!",
        role: "Đánh giá trên Google Play",
      },
      "battery-tim": {
        quote: "Nhiều thông tin, phản hồi nhanh, hữu ích, đơn giản, không rườm rà",
        role: "Đánh giá trên Google Play",
      },
    },
  },
  capabilities: {
    eyebrow: "Chuyên môn",
    heading: "Đội ngũ phát triển sản phẩm toàn diện",
    subtitle:
      "Một đội ngũ đảm nhiệm trọn vẹn từ giao diện, hạ tầng hệ thống đến ngôn ngữ thiết kế gắn kết tất cả.",
    groups: {
      frontend: {
        title: "Frontend & Native",
        blurb: "Giao diện sắc nét đến từng điểm ảnh và ứng dụng native mượt mà tức thì.",
        items: [
          "React",
          "Next.js",
          "Vue",
          "TypeScript",
          "Kotlin",
          "Swift",
          "KMP",
          "Flutter",
        ],
      },
      backend: {
        title: "Backend & Cloud",
        blurb: "API mở rộng linh hoạt và hạ tầng vững vàng ngay từ ngày ra mắt.",
        items: [
          "Node.js",
          "NestJS",
          "Spring",
          "PostgreSQL",
          "MongoDB",
          "Supabase",
          "Firebase",
          "Cloudflare",
          "Vercel",
          "GraphQL",
        ],
      },
      design: {
        title: "Thiết kế & Chuyển động",
        blurb: "Thẩm mỹ, chuyển động và hệ thống nhận diện đồng bộ cùng mã nguồn.",
        items: [
          "Figma",
          "Design Systems",
          "Framer Motion",
          "Lottie",
          "Motion Layout",
          "Nhận diện thương hiệu",
          "Khả năng tiếp cận",
          "Hiệu năng",
        ],
      },
    },
  },
  contact: {
    eyebrow: "Liên hệ",
    headingLine1: "Bạn đang có ý tưởng?",
    headingLine2: "Chúng tôi có đủ năng lực để hiện thực hóa.",
    subtitle:
      "Hãy chia sẻ với chúng tôi về sản phẩm, tiến độ và nền tảng mục tiêu. Chúng tôi phản hồi mọi yêu cầu nghiêm túc.",
    form: {
      messageLabel: "Nội dung tin nhắn",
      messagePlaceholder:
        "Chia sẻ về sản phẩm bạn đang xây dựng và cách chúng tôi có thể hỗ trợ.",
      emailLabel: "Email của bạn",
      emailPlaceholder: "ten@congty.com",
      submitButton: "Gửi tin nhắn",
      recaptchaError: "reCAPTCHA chưa sẵn sàng. Vui lòng thử lại sau.",
      submissionError: "Đã xảy ra lỗi khi gửi email.",
      submissionSuccess: "Gửi email thành công!",
      invalidEmail: "Email người gửi không hợp lệ",
      invalidMessage: "Nội dung tin nhắn không hợp lệ",
      invalidRecaptcha: "Mã xác thực reCAPTCHA không hợp lệ hoặc bị thiếu",
    },
  },
  footer: {
    tagline:
      "Product studio xây dựng phần mềm web, di động và edge sẵn sàng ra mắt.",
    navigateHeading: "Điều hướng",
    findUsHeading: "Kết nối",
    contactHeading: "Liên hệ",
    availabilityNote: "Sẵn sàng nhận dự án mới trong quý này.",
    allRightsReserved: "Bảo lưu mọi quyền.",
    privacyPolicy: "Chính sách bảo mật",
    termsOfService: "Điều khoản dịch vụ",
    videoAriaLabel: "Ảnh MetaCam với khung EXIF treo trên dây",
  },
  scrollToTop: {
    ariaLabel: "Cuộn lên đầu trang",
  },
  notFound: {
    eyebrow: "Lỗi 404",
    heading: "Không tìm thấy trang",
    description: "Trang bạn đang tìm kiếm không tồn tại hoặc đã được di chuyển.",
    backHome: "Về trang chủ",
  },
};
