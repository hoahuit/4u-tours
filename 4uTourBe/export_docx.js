const fs = require('fs');
const path = require('path');
const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
  WidthType,
  ShadingType
} = require('docx');

// Master Data definition for 13 modules
const MODULES_DATA = [
  {
    id: 1,
    title: 'Module 1: Quản Lý Tour Tĩnh Dưỡng (/admin/tours)',
    purpose: 'Dùng để khởi tạo, chỉnh sửa, cập nhật nội dung và quản lý tất cả các gói tour tĩnh dưỡng, thiền định, yoga và du lịch trải nghiệm của 4U. Khi chỉnh sửa ở đây, thông tin giá cả, lịch trình từng ngày, hình ảnh và ngày khởi hành sẽ tự động hiển thị trên giao diện người dùng xem tour ngoài website.',
    fields: [
      { name: 'Tên Gói Tour', required: 'Có', meaning: 'Tên thương mại nổi bật của tour (Ví dụ: Hành Trình Chữa Lành Yên Tử 3N2Đ).' },
      { name: 'Đường Dẫn URL (Slug)', required: 'Có', meaning: 'Đường dẫn link web của tour, hệ thống tự động sinh không dấu (Ví dụ: chua-lanh-yen-tu-3n2d).' },
      { name: 'Phụ Đề / Lời Dẫn', required: 'Không', meaning: 'Câu slogan ngắn truyền cảm hứng đặt dưới tiêu đề tour.' },
      { name: 'Thành Phố / Tọa Độ', required: 'Có', meaning: 'Nơi diễn ra chuyến đi (Ví dụ: Quảng Ninh, Phú Yên, Ninh Bình, Đà Lạt).' },
      { name: 'Thời Lượng Tour', required: 'Có', meaning: 'Tổng số ngày đêm của chuyến đi (Ví dụ: 3 Ngày 2 Đêm).' },
      { name: 'Giá Vé Gốc (VNĐ)', required: 'Có', meaning: 'Giá vé tính cho 1 người lớn tham gia tour.' },
      { name: 'Danh Mục Chính', required: 'Có', meaning: 'Nhóm tour chính để phân loại (Ví dụ: Chữa lành & Thiền định).' },
      { name: 'Đa Danh Mục (Cha - Con)', required: 'Có', meaning: 'Chọn các danh mục menu cấp 1 và cấp 2 để tour xuất hiện đúng chuyên mục trên Menu web.' },
      { name: 'Thẻ Nhãn Nổi Bật (Badge)', required: 'Không', meaning: 'Nhãn thu hút gắn trên ảnh tour (Ví dụ: May Đo Độc Bản, Bán Chạy, Ưu Đãi Mùa Thu).' },
      { name: 'Đánh Dấu Nổi Bật', required: 'Không', meaning: 'Bật để tour được ưu tiên hiển thị ở vị trí trang trọng nhất trên Trang Chủ.' },
      { name: 'Ảnh Bìa Đại Diện (Cover)', required: 'Có', meaning: 'Ảnh ngang chất lượng cao làm ảnh chính đại diện cho tour.' },
      { name: 'Bộ Sưu Tập Ảnh (Gallery)', required: 'Không', meaning: 'Album nhiều ảnh chụp trải nghiệm thực tế trong tour.' },
      { name: 'Giới Thiệu Tổng Quan', required: 'Có', meaning: 'Bài viết tóm tắt giới thiệu năng lượng và giá trị mang lại cho khách của chuyến đi.' },
      { name: 'Điểm Nhấn Nổi Bật', required: 'Có', meaning: 'Danh sách 4 - 6 gạch đầu dòng những trải nghiệm đắt giá nhất của tour.' },
      { name: 'Lộ Trình Từng Ngày (Itinerary)', required: 'Có', meaning: 'Chi tiết lịch trình Ngày 1, Ngày 2... gồm tiêu đề ngày, hoạt động từng khung giờ.' },
      { name: 'Lịch Khởi Hành & Số Chỗ', required: 'Không', meaning: 'Các ngày xuất phát trong tháng và số lượng chỗ còn trống để khách chọn.' },
      { name: 'Dịch Vụ Bao Gồm', required: 'Có', meaning: 'Danh sách các tiện ích đã có trong giá vé (Xe đưa đón, Khách sạn 5 sao, Bữa ăn, Bảo hiểm).' },
      { name: 'Dịch Vụ Không Bao Gồm', required: 'Có', meaning: 'Danh sách các chi phí khách tự túc (Vé máy bay, Chi tiêu cá nhân, Thuế VAT).' },
      { name: 'Lưu Ý Quan Trọng', required: 'Không', meaning: 'Lời dặn dò về sức khỏe, thể lực, trang phục giữ ấm cần mang theo.' },
      { name: 'Lời Khuyên Hành Trình', required: 'Không', meaning: 'Hướng dẫn chuẩn bị tâm thế và đồ dùng cá nhân chu đáo nhất.' }
    ]
  },
  {
    id: 2,
    title: 'Module 2: Quản Lý Đơn Đặt Tour & Trang Bị (/admin/bookings)',
    purpose: 'Dùng để tiếp nhận, quản lý và đối soát toàn bộ các đơn khách hàng bấm "Đặt Tour" từ Drawer trên website. Quản trị viên theo dõi được chi tiết khách đặt tour nào, ngày đi, số lượng khách, các món trang bị mua kèm theo tour (ưu đãi -10%) và trạng thái chuyển khoản quét mã VietQR.',
    fields: [
      { name: 'Mã Đơn Đặt Tour', required: 'Có', meaning: 'Mã đơn định danh tự động để đối soát tiền và liên hệ khách (Ví dụ: BK-849201).' },
      { name: 'Họ Và Tên Khách Hàng', required: 'Có', meaning: 'Tên người đại diện đứng ra đặt tour.' },
      { name: 'Số Điện Thoại', required: 'Có', meaning: 'Số điện thoại để nhân viên bấm gọi xác nhận giữ chỗ và tư vấn chi tiết.' },
      { name: 'Email Khách Hàng', required: 'Không', meaning: 'Email để gửi vé điện tử, hợp đồng và cẩm nang chuẩn bị hành trình.' },
      { name: 'Địa Chỉ Nhận Đồ / Tài Liệu', required: 'Không', meaning: 'Địa chỉ giao trang bị hoặc tài liệu chuyến đi trước ngày khởi hành.' },
      { name: 'Tên Gói Tour Đặt', required: 'Có', meaning: 'Tên tour mà khách đã chọn đặt chỗ.' },
      { name: 'Giá Tour Đơn Vị (VNĐ)', required: 'Có', meaning: 'Giá gốc niêm yết của 1 vé tour tại thời điểm khách đặt.' },
      { name: 'Ngày Khởi Hành', required: 'Có', meaning: 'Ngày bắt đầu chuyến đi khách đã lựa chọn.' },
      { name: 'Số Lượng Khách', required: 'Có', meaning: 'Tổng số lượng người tham gia trong đơn đặt chỗ.' },
      { name: 'Trang Bị Mua Kèm', required: 'Không', meaning: 'Danh sách các món vật phẩm khách tích chọn mua kèm theo tour (đã giảm giá 10%).' },
      { name: 'Tổng Tiền Thanh Toán', required: 'Có', meaning: 'Tổng tiền = (Giá Tour x Số Khách) + Tổng tiền trang bị mua kèm.' },
      { name: 'Phương Thức Thanh Toán', required: 'Có', meaning: 'Hình thức thanh toán (Ví dụ: Chuyển khoản QR, Tiền mặt).' },
      { name: 'Ghi Chú Yêu Cầu Của Khách', required: 'Không', meaning: 'Nhu cầu riêng của khách (Ví dụ: ăn chay trường, cần phòng đơn, đón sân bay).' },
      { name: 'Trạng Thái Đơn', required: 'Có', meaning: 'Tiến độ xử lý: Chờ xác nhận ➔ Đã thanh toán QR ➔ Đã hoàn tất tour (hoặc Đã hủy).' },
      { name: 'Thời Gian Đặt', required: 'Có', meaning: 'Ngày giờ khách gửi đơn đặt chỗ từ website.' }
    ]
  },
  {
    id: 3,
    title: 'Module 3: Quản Lý Section Landing Page (Trang Chủ) (/admin/landing-page)',
    purpose: 'Dùng để tùy biến giao diện, sắp xếp thứ tự và chỉnh sửa nội dung các khối (Section) hiển thị trên Trang Chủ. Cho phép bật/tắt khối, đổi banner, sửa nút bấm kêu gọi hành động (CTA), tạo bản sao (nhân bản) hoặc khôi phục về cấu hình gốc.',
    fields: [
      { name: 'Khóa Định Danh Section', required: 'Có', meaning: 'Mã định danh kỹ thuật duy nhất của khối (Ví dụ: hero-main, retreat-experience).' },
      { name: 'Loại Giao Diện Section', required: 'Có', meaning: 'Kiểu mẫu khối hiển thị (Banner chính, Lưới thẻ bài, Lộ trình 3D, Cảm nhận KOLs...).' },
      { name: 'Thứ Tự Hiển Thị', required: 'Có', meaning: 'Vị trí xuất hiện từ trên xuống dưới trên Trang Chủ (1, 2, 3, 4...).' },
      { name: 'Bật / Tắt Hiển Thị', required: 'Có', meaning: 'Công tắc quyết định khối này có hiển thị ra ngoài website hay không.' },
      { name: 'Tiêu Đề Chính', required: 'Có', meaning: 'Dòng chữ tiêu đề lớn nổi bật nhất của khối.' },
      { name: 'Tiêu Đề Phụ / Mô Tả Ngắn', required: 'Không', meaning: 'Đoạn văn giải thích ngắn gọn ý nghĩa bên dưới tiêu đề chính.' },
      { name: 'Thẻ Phân Loại (Badge)', required: 'Không', meaning: 'Thẻ nhãn chữ nhỏ nằm phía trên tiêu đề chính (Ví dụ: 4U WELLNESS EXPERIENCE).' },
      { name: 'Chữ Nút Bấm Chính', required: 'Không', meaning: 'Tên hiển thị trên nút bấm hành động nổi bật (Ví dụ: Khám Phá Tour Ngay).' },
      { name: 'Đường Dẫn Nút Bấm Chính', required: 'Không', meaning: 'Trang web sẽ mở ra khi khách bấm vào nút chính (Ví dụ: /tours).' },
      { name: 'Chữ Nút Bấm Phụ', required: 'Không', meaning: 'Tên trên nút bấm hành động thứ hai (Ví dụ: Xem Video Trải Nghiệm).' },
      { name: 'Đường Dẫn Nút Bấm Phụ', required: 'Không', meaning: 'Link đích khi bấm vào nút phụ.' },
      { name: 'Ảnh Nền Khối', required: 'Không', meaning: 'Hình ảnh nền hiển thị toàn khổ phía sau nội dung của khối.' },
      { name: 'Mã Màu Nền', required: 'Không', meaning: 'Màu sắc nền của khối (Ví dụ: màu trắng #ffffff hoặc màu tối #081f13).' },
      { name: 'Bật Hiệu Ứng Parallax', required: 'Không', meaning: 'Tạo hiệu ứng cuộn trang đa tầng tạo cảm giác chiều sâu 3D.' },
      { name: 'Bật Hiệu Ứng Kính Mờ', required: 'Không', meaning: 'Tạo lớp phủ mờ kính thủy tinh sang trọng cho các thẻ bài.' },
      { name: 'Bật Hiệu Ứng Dạ Quang', required: 'Không', meaning: 'Thêm viền phát sáng nhẹ nhàng tạo điểm nhấn cao cấp.' }
    ]
  },
  {
    id: 4,
    title: 'Module 4: Quản Lý Sản Phẩm Kollection 4U (/admin/products)',
    purpose: 'Dùng để quản lý toàn bộ kho vật phẩm và trang bị tĩnh dưỡng mang thương hiệu 4U (Thiền phục linen, bình giữ nhiệt, balo canvas sáp ong, nến thơm, trầm hương, trà thảo mộc). Giúp cập nhật giá bán, số lượng tồn kho và thông số sản phẩm.',
    fields: [
      { name: 'Tên Sản Phẩm', required: 'Có', meaning: 'Tên thương mại của sản phẩm (Ví dụ: Bộ Thiền Phục Linen Tự Nhiên Cao Cấp).' },
      { name: 'Đường Dẫn URL (Slug)', required: 'Có', meaning: 'Link web chi tiết của sản phẩm (Ví dụ: bo-thien-phuc-linen-tu-nhien).' },
      { name: 'Mã Quản Lý Kho (SKU)', required: 'Có', meaning: 'Mã ký hiệu phân loại trong kho hàng (Ví dụ: 4U-LN-01).' },
      { name: 'Danh Mục Sản Phẩm', required: 'Có', meaning: 'Phân nhóm hàng hóa (Ví dụ: Thiền phục & Trang phục, Balo & Túi, Trầm hương & Trà).' },
      { name: 'Đa Danh Mục Phân Loại', required: 'Không', meaning: 'Chọn các danh mục con để sản phẩm xuất hiện trong cây menu tương ứng.' },
      { name: 'Giá Bán Khuyến Mãi (VNĐ)', required: 'Có', meaning: 'Giá bán thực tế mà khách hàng phải trả khi mua sản phẩm.' },
      { name: 'Giá Gốc Niêm Yết (VNĐ)', required: 'Không', meaning: 'Mức giá ban đầu dùng để gạch ngang thể hiện tỷ lệ % giảm giá.' },
      { name: 'Số Lượng Tồn Kho', required: 'Có', meaning: 'Số lượng sản phẩm hiện có thực tế trong kho.' },
      { name: 'Tình Trạng Còn Hàng', required: 'Có', meaning: 'Trạng thái hiển thị Còn hàng hoặc Tạm hết hàng trên web.' },
      { name: 'Sản Phẩm Bán Chạy / Nổi Bật', required: 'Không', meaning: 'Bật để ưu tiên hiển thị vào danh sách gợi ý mua kèm khi khách đặt tour.' },
      { name: 'Ảnh Đại Diện Chính', required: 'Có', meaning: 'Ảnh vuông chụp sản phẩm sắc nét trên nền sạch sẽ.' },
      { name: 'Bộ Ảnh Chi Tiết', required: 'Không', meaning: 'Các ảnh chụp góc cạnh, cận cảnh chất liệu vải và chi tiết hoàn thiện.' },
      { name: 'Giới Thiệu Ngắn', required: 'Có', meaning: 'Đoạn tóm tắt 2-3 câu làm nổi bật công dụng chính của sản phẩm.' },
      { name: 'Mô Tả Chi Tiết', required: 'Không', meaning: 'Bài viết đầy đủ về nguồn gốc chất liệu, công nghệ may và ý nghĩa sản phẩm.' },
      { name: 'Bảng Thông Số Kỹ Thuật', required: 'Không', meaning: 'Các thông số kỹ thuật (Chất liệu, Kích cỡ, Xuất xứ, Trọng lượng).' },
      { name: 'Tính Năng Nổi Bật', required: 'Không', meaning: 'Danh sách các ưu điểm vượt trội (Vải mềm mát, Thấm hút mồ hôi, Chống nước).' },
      { name: 'Hướng Dẫn Bảo Quản', required: 'Không', meaning: 'Lời khuyên cách giặt, ủi và giữ gìn sản phẩm bền đẹp theo thời gian.' }
    ]
  },
  {
    id: 5,
    title: 'Module 5: Quản Lý Đơn Hàng Kollection 4U (/admin/shop-orders)',
    purpose: 'Dùng để tiếp nhận và xử lý các đơn đặt mua trang bị, vật phẩm lẻ từ cửa hàng Kollection 4U. Giúp bộ phận kho vận đóng gói, in thông tin địa chỉ người nhận, theo dõi vận chuyển và thu tiền COD / đối soát chuyển khoản.',
    fields: [
      { name: 'Mã Đơn Hàng Mua Sắm', required: 'Có', meaning: 'Mã đơn định danh mua sắm (Ví dụ: ORD-739210).' },
      { name: 'Tên Người Nhận Hàng', required: 'Có', meaning: 'Họ và tên khách hàng nhận kiện hàng.' },
      { name: 'Số Điện Thoại Nhận Hàng', required: 'Có', meaning: 'SĐT để shipper liên lạc khi giao hàng tận nơi.' },
      { name: 'Email Người Mua', required: 'Không', meaning: 'Email nhận thông báo xác nhận đơn và hóa đơn mua sắm.' },
      { name: 'Địa Chỉ Giao Hàng Đầy Đủ', required: 'Có', meaning: 'Địa chỉ số nhà, tên đường, phường/xã, quận/huyện, tỉnh/thành giao đồ.' },
      { name: 'Hình Thức Thanh Toán', required: 'Có', meaning: 'COD (Thanh toán khi nhận hàng) hoặc Chuyển khoản QR.' },
      { name: 'Ghi Chú Đơn Hàng', required: 'Không', meaning: 'Lời dặn của khách (Ví dụ: Giao giờ hành chính, gọi trước khi đến).' },
      { name: 'Tổng Giá Trị Đơn Hàng', required: 'Có', meaning: 'Tổng số tiền khách phải thanh toán (Tiền hàng + Phí ship).' },
      { name: 'Phí Vận Chuyển (VNĐ)', required: 'Không', meaning: 'Tiền cước giao hàng (Mặc định 0 ₫ nếu miễn phí vận chuyển).' },
      { name: 'Trạng Thái Đơn Hàng', required: 'Có', meaning: 'Tiến độ đơn: Chờ xác nhận ➔ Đang giao hàng ➔ Đã hoàn tất (hoặc Đã hủy).' },
      { name: 'Thời Điểm Đặt Hàng', required: 'Có', meaning: 'Ngày giờ khách hoàn tất đặt hàng trên giỏ hàng shop.' },
      { name: 'Danh Sách Món Đã Mua', required: 'Có', meaning: 'Liệt kê chi tiết từng sản phẩm, mã SKU, số lượng mua, đơn giá và ảnh minh họa.' }
    ]
  },
  {
    id: 6,
    title: 'Module 6: Quản Lý Lịch Hẹn Tư Vấn (/admin/consultations)',
    purpose: 'Dùng để quản lý danh sách khách hàng để lại thông tin hẹn giờ gọi lại tư vấn lộ trình tour. Chuyên viên chăm sóc khách hàng vào đây xem khung giờ hẹn rảnh của khách, bấm nút "Gọi Khách Ngay" trực tiếp và cập nhật trạng thái tư vấn.',
    fields: [
      { name: 'Mã Cuộc Hẹn', required: 'Có', meaning: 'Mã số thứ tự tiếp nhận cuộc hẹn.' },
      { name: 'Họ Tên Khách Cần Tư Vấn', required: 'Có', meaning: 'Tên khách hàng đăng ký nhận tư vấn lộ trình.' },
      { name: 'Số Điện Thoại Gọi Lại', required: 'Có', meaning: 'Số điện thoại để chuyên viên bấm gọi trực tiếp hoặc kết bạn Zalo.' },
      { name: 'Email Khách Hàng', required: 'Không', meaning: 'Email để gửi file thông tin lịch trình tour chi tiết sau khi trao đổi.' },
      { name: 'Khung Giờ Hẹn Gọi Lại', required: 'Có', meaning: 'Khung giờ khách rảnh (Sáng 8h-12h, Chiều 13h30-17h30, Tối 18h-21h, Bất kỳ lúc nào).' },
      { name: 'Gói Tour Khách Quan Tâm', required: 'Có', meaning: 'Tên tour cụ thể mà khách đang tham khảo khi bấm nút nhận tư vấn.' },
      { name: 'Ghi Chú Nhu Cầu Cụ Thể', required: 'Không', meaning: 'Ghi chú của khách về số lượng người đi cùng, tình trạng sức khỏe, mong muốn riêng.' },
      { name: 'Trạng Thái Cuộc Hẹn', required: 'Có', meaning: 'Tiến độ: Chưa tư vấn ➔ Đang liên hệ ➔ Đã tư vấn xong (hoặc Đã hủy hẹn).' },
      { name: 'Ngày Giờ Đăng Ký Hẹn', required: 'Có', meaning: 'Thời gian khách gửi biểu mẫu hẹn gọi trên website.' }
    ]
  },
  {
    id: 7,
    title: 'Module 7: Thiết Kế Lịch Trình Riêng (May Đo Tour) (/admin/custom-tours)',
    purpose: 'Dùng để tiếp nhận và quản lý các hồ sơ yêu cầu may đo tour nghỉ dưỡng riêng biệt (Custom Tour Planning) cho cá nhân, gia đình hoặc tổ chức doanh nghiệp. Giúp bộ phận thiết kế lịch trình nắm rõ điểm đến, ngân sách và sở thích của khách để lên báo giá độc bản.',
    fields: [
      { name: 'Mã Hồ Sơ May Đo', required: 'Có', meaning: 'Mã hồ sơ định danh (Ví dụ: CTR-918234).' },
      { name: 'Tên Khách Hàng / Đơn Vị', required: 'Có', meaning: 'Tên cá nhân hoặc tổ chức doanh nghiệp yêu cầu may đo tour.' },
      { name: 'Số Điện Thoại Liên Hệ', required: 'Có', meaning: 'SĐT để chuyên viên phụ trách liên hệ trao đổi chi tiết kế hoạch.' },
      { name: 'Email Nhận Bản Thiết Kế', required: 'Không', meaning: 'Email dùng để gửi bản đề xuất lộ trình và bảng dự toán chi phí.' },
      { name: 'Khung Giờ Tư Vấn Thuận Tiện', required: 'Không', meaning: 'Thời gian thuận tiện nhất trong ngày để khách tiếp nhận cuộc gọi.' },
      { name: 'Điểm Đến Mong Muốn', required: 'Có', meaning: 'Địa danh khách muốn đến (Ví dụ: Yên Tử & Hạ Long, Phú Yên, Tây Nguyên).' },
      { name: 'Số Ngày Dự Kiến', required: 'Có', meaning: 'Tổng số ngày đêm dự kiến của chuyến đi may đo riêng.' },
      { name: 'Số Lượng Thành Viên Đi', required: 'Có', meaning: 'Số lượng người lớn và trẻ em sẽ tham gia trong chuyến đi.' },
      { name: 'Ngân Sách Dự Kiến / Người', required: 'Không', meaning: 'Hạn mức chi tiêu ước tính cho mỗi khách (Ví dụ: 10.000.000 ₫/khách).' },
      { name: 'Phong Cách Tĩnh Dưỡng', required: 'Không', meaning: 'Gu trải nghiệm mong muốn (Thiền định tĩnh lặng, Yoga phục hồi, Khám phá thiên nhiên).' },
      { name: 'Tháng Dự Kiến Khởi Hành', required: 'Không', meaning: 'Thời điểm dự kiến tổ chức chuyến đi (Ví dụ: Tháng 10/2026).' },
      { name: 'Yêu Cầu Đặc Biệt & Ẩm Thực', required: 'Không', meaning: 'Toàn bộ yêu cầu chi tiết về: Ăn chay/thực dưỡng, hạng phòng resort, dịch vụ đưa đón riêng.' },
      { name: 'Trạng Thái Thiết Kế', required: 'Có', meaning: 'Tiến độ: Chưa tư vấn ➔ Đang thiết kế ➔ Đã chốt tour (hoặc Hủy yêu cầu).' },
      { name: 'Thời Gian Gửi Hồ Sơ', required: 'Có', meaning: 'Ngày giờ khách hoàn tất gửi biểu mẫu may đo tour.' }
    ]
  },
  {
    id: 8,
    title: 'Module 8: Quản Lý Danh Mục Menu (Cha - Con) (/admin/categories)',
    purpose: 'Dùng để xây dựng và quản lý cây danh mục phân cấp Menu (Menu Cấp 1 Cha, Menu Cấp 2 Con) hiển thị trên thanh Header website và liên kết phân loại dữ liệu cho Tour & Sản phẩm.',
    fields: [
      { name: 'Tên Danh Mục Hiển Thị', required: 'Có', meaning: 'Tên chữ của danh mục trên Menu (Ví dụ: Retreat Trị Liệu, Thiền Trầm Yên Tử).' },
      { name: 'Đường Dẫn URL (Slug)', required: 'Có', meaning: 'Đường dẫn web của danh mục (Ví dụ: retreat-tri-lieu, thien-tram-yen-tu).' },
      { name: 'Icon Đại Diện', required: 'Không', meaning: 'Tên biểu tượng minh họa hiển thị bên cạnh tên danh mục (Ví dụ: Sparkles, Compass).' },
      { name: 'Thuộc Danh Mục Cha', required: 'Không', meaning: 'Nếu là Danh Mục Cấp 1: Để trống. Nếu là Danh Mục Con Cấp 2: Chọn danh mục Cha tương ứng.' },
      { name: 'Thứ Tự Sắp Xếp', required: 'Có', meaning: 'Số thứ tự ưu tiên hiển thị từ trái sang phải trên thanh Menu (1, 2, 3...).' },
      { name: 'Kích Hoạt Menu', required: 'Có', meaning: 'Bật để danh mục này xuất hiện trên thanh điều hướng website.' },
      { name: 'Mô Tả Danh Mục', required: 'Không', meaning: 'Đoạn mô tả ngắn dùng cho tiêu chuẩn tối ưu hóa công cụ tìm kiếm (SEO).' }
    ]
  },
  {
    id: 9,
    title: 'Module 9: Quản Lý Bài Viết & Cẩm Nang (/admin/blog)',
    purpose: 'Dùng để đăng tải các bài viết chia sẻ cẩm nang du lịch tĩnh dưỡng, kiến thức yoga trị liệu, kỹ thuật thiền định và phong cách sống chánh niệm. Giúp tăng uy tín thương hiệu và thu hút khách hàng từ Google (SEO).',
    fields: [
      { name: 'Tiêu Đề Bài Viết', required: 'Có', meaning: 'Tên bài viết thu hút độc giả (Ví dụ: 5 Phương Pháp Thiền Định Giúp Thân Tâm An Lạc).' },
      { name: 'Đường Dẫn URL (Slug)', required: 'Có', meaning: 'Đường dẫn link web của bài viết (Ví dụ: 5-phuong-phap-thien-dinh-an-lac).' },
      { name: 'Phụ Đề Bài Viết', required: 'Không', meaning: 'Lời dẫn 1 câu tóm lược thông điệp chính của bài viết.' },
      { name: 'Ảnh Đại Diện Bài Viết', required: 'Có', meaning: 'Ảnh bìa ngang chất lượng cao hiển thị ngoài danh sách bài viết.' },
      { name: 'Tác Giả Bài Viết', required: 'Có', meaning: 'Tên người viết hoặc chuyên gia chia sẻ bài viết (Ví dụ: Master Tuệ An).' },
      { name: 'Thời Gian Đọc Ước Tính', required: 'Không', meaning: 'Thời gian ước lượng để đọc hết bài (Ví dụ: 5 phút đọc).' },
      { name: 'Chuyên Mục Bài Viết', required: 'Có', meaning: 'Phân loại bài (Ví dụ: Cẩm Nang Retreat, Yoga & Trị Liệu, Dinh Dưỡng Thực Dưỡng).' },
      { name: 'Đoạn Trích Dẫn Ngắn', required: 'Có', meaning: 'Đoạn tóm tắt ngắn hiển thị ngoài danh sách bài viết và thẻ mô tả Google.' },
      { name: 'Nội Dung Chi Tiết Bài Viết', required: 'Có', meaning: 'Toàn bộ bài viết hoàn chỉnh với định dạng chữ đậm, nghiêng, tiêu đề H2, H3 và ảnh.' },
      { name: 'Ngày Xuất Bản', required: 'Có', meaning: 'Ngày hiển thị trên bài viết để độc giả biết bài viết mới.' },
      { name: 'Bài Viết Tiêu Điểm', required: 'Không', meaning: 'Ghim bài viết này lên vị trí đầu tiên nổi bật nhất trên trang Blog.' }
    ]
  },
  {
    id: 10,
    title: 'Module 10: Quản Lý Điểm Đến Tĩnh Dưỡng (/admin/destinations)',
    purpose: 'Dùng để quản lý danh sách các tọa độ điểm đến tĩnh dưỡng nổi tiếng (Yên Tử, Phú Yên, Ninh Bình, Đà Lạt, Hạ Long). Giúp khách hàng khám phá nét đặc trưng và khí hậu của từng vùng đất trước khi chọn tour.',
    fields: [
      { name: 'Tên Tọa Độ / Điểm Đến', required: 'Có', meaning: 'Tên địa danh tĩnh dưỡng (Ví dụ: Non Thiêng Yên Tử, Vịnh Biển Phú Yên).' },
      { name: 'Đường Dẫn URL (Slug)', required: 'Có', meaning: 'Link web của điểm đến (Ví dụ: yen-tu, phu-yen).' },
      { name: 'Vùng Miền Địa Lý', required: 'Có', meaning: 'Phân loại khu vực: Miền Bắc, Miền Trung, Miền Nam, Tây Nguyên.' },
      { name: 'Ảnh Bìa Toàn Cảnh', required: 'Có', meaning: 'Ảnh phong cảnh thiên nhiên bao quát của địa danh.' },
      { name: 'Bộ Ảnh Trải Nghiệm', required: 'Không', meaning: 'Album các góc chụp tuyệt đẹp về cảnh sắc và văn hóa tại điểm đến.' },
      { name: 'Giới Thiệu Khái Quát', required: 'Có', meaning: 'Giới thiệu ngắn về đặc trưng năng lượng tĩnh dưỡng của vùng đất.' },
      { name: 'Mô Tả Chi Tiết Địa Danh', required: 'Không', meaning: 'Bài viết chi tiết về lịch sử văn hóa, khí hậu, phong cảnh và con người nơi đây.' },
      { name: 'Thời Điểm Đẹp Nhất Trong Năm', required: 'Không', meaning: 'Khoảng thời gian lý tưởng nhất để đến trải nghiệm (Ví dụ: Tháng 9 đến tháng 4).' },
      { name: 'Điểm Đến Nổi Bật', required: 'Không', meaning: 'Đưa điểm đến này xuất hiện trong khối Tọa Độ Tĩnh Dưỡng trên Trang Chủ.' }
    ]
  },
  {
    id: 11,
    title: 'Module 11: Quản Lý Đối Tác Doanh Nghiệp (/admin/partners)',
    purpose: 'Dùng để quản lý logo và thông tin các tập đoàn, khu nghỉ dưỡng sinh thái, hãng hàng không và trung tâm trị liệu hợp tác chiến lược cùng 4U, hiển thị ở dải logo chân trang website.',
    fields: [
      { name: 'Tên Doanh Nghiệp / Đối Tác', required: 'Có', meaning: 'Tên thương hiệu đối tác (Ví dụ: Legacy Yên Tử MGallery, Vinpearl Resorts).' },
      { name: 'Ảnh Logo Thương Hiệu', required: 'Có', meaning: 'Tệp ảnh logo sắc nét tách nền trong suốt (PNG/SVG).' },
      { name: 'Trang Web Đối Tác', required: 'Không', meaning: 'Đường link website chính thức của đối tác khi khách nhấp vào logo.' },
      { name: 'Lĩnh Vực Hợp Tác', required: 'Không', meaning: 'Phân loại ngành nghề (Ví dụ: Khu Nghỉ Dưỡng 5 Sao, Hàng Không, Yoga Quốc Tế).' },
      { name: 'Mô Tả Quan Hệ Hợp Tác', required: 'Không', meaning: 'Tóm tắt các quyền lợi độc quyền dành riêng cho khách hàng 4U.' },
      { name: 'Thứ Tự Hiển Thị', required: 'Có', meaning: 'Thứ tự xuất hiện trong dải logo chân trang (1, 2, 3...).' },
      { name: 'Kích Hoạt Hiển Thị', required: 'Có', meaning: 'Bật để logo đối tác xuất hiện trên website.' }
    ]
  },
  {
    id: 12,
    title: 'Module 12: Quản Lý Người Dùng & Phân Quyền (/admin/users)',
    purpose: 'Dùng để quản lý danh sách tài khoản nội bộ của nhân sự và phân chia quyền hạn truy cập theo vai trò (RBAC), đảm bảo tính bảo mật và chuyên môn hóa trong vận hành.',
    fields: [
      { name: 'Tên Đăng Nhập', required: 'Có', meaning: 'Tên tài khoản không dấu dùng để đăng nhập vào trang quản trị (Ví dụ: admin_chautran).' },
      { name: 'Mật Khẩu Đăng Nhập', required: 'Có', meaning: 'Mật khẩu bảo vệ tài khoản (mã hóa bảo mật an toàn).' },
      { name: 'Họ Và Tên Đầy Đủ', required: 'Có', meaning: 'Tên thật của nhân sự quản lý tài khoản.' },
      { name: 'Email Nội Bộ Nhân Sự', required: 'Có', meaning: 'Email nhận thông báo công việc và khôi phục mật khẩu khi cần.' },
      { name: 'Số Điện Thoại Nhân Viên', required: 'Không', meaning: 'SĐT để liên hệ công việc nội bộ.' },
      { name: 'Quyền Hạn Vai Trò (Role)', required: 'Có', meaning: 'Admin: Toàn quyền tất cả các mục; Manager: Quản lý Tour, Sản phẩm, Đơn hàng, Lịch hẹn; Staff: Tiếp nhận và xử lý Lịch hẹn, May đo tour và Đơn đặt tour.' },
      { name: 'Trạng Thái Hoạt Động', required: 'Có', meaning: 'Hoạt động = Cho phép đăng nhập; Tạm khóa = Chặn truy cập hệ thống ngay lập tức.' },
      { name: 'Thời Gian Đăng Nhập Cuối', required: 'Tự động', meaning: 'Ghi nhận thời điểm gần nhất nhân sự truy cập vào hệ thống.' }
    ]
  },
  {
    id: 13,
    title: 'Module 13: Cấu Hình Hệ Thống & VietQR (/admin/settings)',
    purpose: 'Dùng để thiết lập các thông tin liên hệ toàn công ty hiển thị trên toàn bộ website và cài đặt tài khoản ngân hàng nhận tiền chuyển khoản quét mã VietQR tự động.',
    fields: [
      { name: 'Tên Thương Hiệu Hệ Thống', required: 'Có', meaning: 'Tên thương hiệu hiển thị (Ví dụ: 4U Wellness Retreats & Travel).' },
      { name: 'Câu Định Vị Thương Hiệu', required: 'Không', meaning: 'Slogan chính thức (Ví dụ: Hành trình chữa lành & tĩnh dưỡng may đo độc bản).' },
      { name: 'Số Hotline Tổng Đài', required: 'Có', meaning: 'Số điện thoại nóng hiển thị trên thanh Header, Footer và nút gọi nhanh.' },
      { name: 'Email Tiếp Nhận Yêu Cầu', required: 'Có', meaning: 'Hòm thư chính thức nhận phản hồi từ khách hàng.' },
      { name: 'Địa Chỉ Trụ Sở Công Ty', required: 'Có', meaning: 'Địa chỉ văn phòng làm việc ghi nhận trên chân trang website.' },
      { name: 'Giấy Phép Kinh Doanh Lữ Hành', required: 'Không', meaning: 'Số giấy phép kinh doanh lữ hành quốc tế/nội địa của doanh nghiệp.' },
      { name: 'Tên Ngân Hàng Thụ Hưởng', required: 'Có', meaning: 'Ngân hàng nhận tiền quét mã VietQR (Ví dụ: Vietcombank, MB Bank, Techcombank, ACB).' },
      { name: 'Số Tài Khoản Ngân Hàng', required: 'Có', meaning: 'Số tài khoản chính thức nhận tiền chuyển khoản tự động.' },
      { name: 'Tên Chủ Tài Khoản', required: 'Có', meaning: 'Tên chủ tài khoản in trên thẻ/ngân hàng (Viết hoa không dấu).' },
      { name: 'Cú Pháp Nội Dung Chuyển Tiền', required: 'Không', meaning: 'Cú pháp nội dung sinh ra tự động trên mã QR (Ví dụ: [MA_DON] [HO_TEN]).' },
      { name: 'Đường Dẫn Fanpage Facebook', required: 'Không', meaning: 'Link trang Facebook chính thức của công ty.' },
      { name: 'Đường Dẫn Kênh Instagram', required: 'Không', meaning: 'Link trang Instagram thương hiệu.' },
      { name: 'Đường Dẫn Kênh TikTok', required: 'Không', meaning: 'Link kênh TikTok chia sẻ video trải nghiệm.' },
      { name: 'Đường Dẫn Zalo Doanh Nghiệp', required: 'Không', meaning: 'Link Zalo Official Account để khách chat trực tuyến.' },
      { name: 'Mã Nhúng Bản Đồ Google Maps', required: 'Không', meaning: 'Mã nhúng bản đồ chỉ dẫn đường đến văn phòng trên trang Liên Hệ.' }
    ]
  }
];

async function generateDocx() {
  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 1440, // 1 inch
              right: 1440,
              bottom: 1440,
              left: 1440
            }
          }
        },
        children: [
          // Title
          new Paragraph({
            text: 'CẨM NANG HƯỚNG DẪN SỬ DỤNG HỆ THỐNG QUẢN TRỊ 4U RETREAT & TRAVEL',
            heading: HeadingLevel.TITLE,
            alignment: AlignmentType.CENTER,
            spacing: { after: 300 }
          }),

          // Subtitle
          new Paragraph({
            children: [
              new TextRun({
                text: 'Tài liệu chuẩn hóa nghiệp vụ vận hành 13 Module Admin Dashboard',
                italics: true,
                color: '0f766e',
                size: 24
              })
            ],
            alignment: AlignmentType.CENTER,
            spacing: { after: 600 }
          }),

          // Divider
          new Paragraph({
            text: '-------------------------------------------------------------------------------------------------------',
            alignment: AlignmentType.CENTER,
            spacing: { after: 400 }
          }),

          // Sections for each module
          ...MODULES_DATA.flatMap((mod) => {
            const tableRows = [
              // Header Row
              new TableRow({
                tableHeader: true,
                children: [
                  new TableCell({
                    width: { size: 3000, type: WidthType.DXA },
                    shading: { fill: '0f766e', type: ShadingType.CLEAR },
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({ text: 'Tên Trường (Tiếng Việt)', bold: true, color: 'ffffff' })
                        ]
                      })
                    ]
                  }),
                  new TableCell({
                    width: { size: 1400, type: WidthType.DXA },
                    shading: { fill: '0f766e', type: ShadingType.CLEAR },
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({ text: 'Bắt Buộc', bold: true, color: 'ffffff' })
                        ],
                        alignment: AlignmentType.CENTER
                      })
                    ]
                  }),
                  new TableCell({
                    width: { size: 5200, type: WidthType.DXA },
                    shading: { fill: '0f766e', type: ShadingType.CLEAR },
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({ text: 'Ý Nghĩa & Mục Đích Sử Dụng', bold: true, color: 'ffffff' })
                        ]
                      })
                    ]
                  })
                ]
              }),
              // Data Rows
              ...mod.fields.map((f, idx) => {
                const isEven = idx % 2 === 0;
                const bgColor = isEven ? 'ffffff' : 'f8fafc';
                const isRequired = f.required === 'Có';

                return new TableRow({
                  children: [
                    new TableCell({
                      width: { size: 3000, type: WidthType.DXA },
                      shading: { fill: bgColor, type: ShadingType.CLEAR },
                      children: [
                        new Paragraph({
                          children: [
                            new TextRun({ text: f.name, bold: true, color: '0f172a' })
                          ]
                        })
                      ]
                    }),
                    new TableCell({
                      width: { size: 1400, type: WidthType.DXA },
                      shading: { fill: bgColor, type: ShadingType.CLEAR },
                      children: [
                        new Paragraph({
                          children: [
                            new TextRun({
                              text: f.required,
                              bold: isRequired,
                              color: isRequired ? 'b91c1c' : '64748b'
                            })
                          ],
                          alignment: AlignmentType.CENTER
                        })
                      ]
                    }),
                    new TableCell({
                      width: { size: 5200, type: WidthType.DXA },
                      shading: { fill: bgColor, type: ShadingType.CLEAR },
                      children: [
                        new Paragraph({
                          children: [
                            new TextRun({ text: f.meaning, color: '334155' })
                          ]
                        })
                      ]
                    })
                  ]
                });
              })
            ];

            return [
              // Module Title
              new Paragraph({
                text: mod.title,
                heading: HeadingLevel.HEADING_1,
                spacing: { before: 500, after: 200 }
              }),

              // Purpose Label & Text
              new Paragraph({
                children: [
                  new TextRun({ text: '🎯 Mục đích sử dụng của Module: ', bold: true, color: '0f766e' }),
                  new TextRun({ text: mod.purpose, italics: false, color: '1e293b' })
                ],
                spacing: { after: 250 }
              }),

              // Table
              new Table({
                width: { size: 9600, type: WidthType.DXA },
                rows: tableRows
              }),

              // Spacing after table
              new Paragraph({
                text: '',
                spacing: { after: 300 }
              })
            ];
          })
        ]
      }
    ]
  });

  const buffer = await Packer.toBuffer(doc);
  const outPathWorkspace = path.join(__dirname, '../4U_Admin_User_Guide.docx');
  const outPathLocal = path.join(__dirname, '4U_Admin_User_Guide.docx');

  fs.writeFileSync(outPathWorkspace, buffer);
  fs.writeFileSync(outPathLocal, buffer);
  console.log('Generated Word document successfully at: ' + outPathWorkspace);
}

generateDocx().catch(err => {
  console.error('Error generating docx:', err);
  process.exit(1);
});
