const ExcelJS = require('./node_modules/exceljs');
const path = require('path');

async function createFullTemplate() {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = '4U Wellness & Retreat';
  workbook.lastModifiedBy = '4U Admin';
  workbook.created = new Date();
  workbook.modified = new Date();

  // Color Palettes
  const fillEmerald = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF065F46' } }; // Deep emerald
  const fillTeal = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0F766E' } };    // Teal
  const fillSlate = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1E293B' } };   // Slate dark
  const fillBlue = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1E40AF' } };    // Blue
  const fillAmber = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFB45309' } };   // Amber
  const fillPurple = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF6B21A8' } };  // Purple

  const fontHeader = { name: 'Segoe UI', size: 11, bold: true, color: { argb: 'FFFFFFFF' } };
  const fontData = { name: 'Segoe UI', size: 10.5 };
  const fontDataBold = { name: 'Segoe UI', size: 10.5, bold: true };
  const borderThin = {
    top: { style: 'thin', color: { argb: 'FFE2E8F0' } },
    left: { style: 'thin', color: { argb: 'FFE2E8F0' } },
    bottom: { style: 'thin', color: { argb: 'FFE2E8F0' } },
    right: { style: 'thin', color: { argb: 'FFE2E8F0' } }
  };

  // =========================================================================
  // SHEET 1: HƯỚNG DẪN & QUY ƯỚC NHẬP LIỆU
  // =========================================================================
  const s1 = workbook.addWorksheet('📋 Hướng Dẫn & Quy Ước', { views: [{ showGridLines: true }] });
  s1.columns = [
    { header: 'STT', key: 'no', width: 8 },
    { header: 'HẠNG MỤC SẢN PHẨM', key: 'topic', width: 32 },
    { header: 'QUY ƯỚC & HƯỚNG DẪN ĐIỀN DỮ LIỆU', key: 'desc', width: 60 },
    { header: 'VÍ DỤ MẪU', key: 'example', width: 45 }
  ];

  s1.mergeCells('A1:D1');
  const t1 = s1.getCell('A1');
  t1.value = 'HỆ THỐNG BIỂU MẪU NHẬP LIỆU TOÀN DIỆN 4U RETREAT & 4U KOLLECTION';
  t1.font = { name: 'Segoe UI', size: 14, bold: true, color: { argb: 'FFFFFFFF' } };
  t1.fill = fillEmerald;
  t1.alignment = { vertical: 'middle', horizontal: 'center' };
  s1.getRow(1).height = 42;

  s1.mergeCells('A2:D2');
  const st1 = s1.getCell('A2');
  st1.value = 'Quý Đối tác / Khách hàng vui lòng điền thông tin vào các Sheet tương ứng bên dưới để hệ thống khởi tạo tự động lên Website.';
  st1.font = { name: 'Segoe UI', size: 11, italic: true, color: { argb: 'FF065F46' } };
  st1.alignment = { vertical: 'middle', horizontal: 'center' };
  s1.getRow(2).height = 25;

  const h1 = s1.getRow(4);
  h1.values = ['STT', 'HẠNG MỤC SẢN PHẨM', 'QUY ƯỚC & HƯỚNG DẪN ĐIỀN DỮ LIỆU', 'VÍ DỤ MẪU'];
  h1.height = 30;
  h1.eachCell(c => { c.font = fontHeader; c.fill = fillTeal; c.alignment = { vertical: 'middle', horizontal: 'center' }; });

  const guideData = [
    [1, 'Sheet 2: 🌿 Danh Sách Tour Retreat', 'Dành cho các Tour Du Lịch, Kỳ Nghỉ Dưỡng Trị Liệu, Khám Phá Thiên Nhiên 4U Retreat.', 'Hành Trình Tĩnh Dưỡng Zannier Bãi San Hô'],
    [2, 'Sheet 3: 📅 Lịch Trình Chi Tiết Từng Ngày', 'Lịch trình chi tiết từng ngày (Ngày 1, Ngày 2...) của Tour Retreat, bao gồm ẩm thực & hoạt động.', 'Ngày 1: Đón Tuy Hòa - Check-in Đồi San Hô'],
    [3, 'Sheet 4: 🛍️ Sản Phẩm Kollection 4U', 'Dành cho các sản phẩm Quà Tặng, Trà Thảo Mộc, Vật Phẩm Thiền, Tinh Dầu, Thời Trang Dưỡng Sinh 4U.', 'Trà Sen Bách Diệp Tây Hồ Thượng Hạng'],
    [4, 'Công Thức Tính Giá Tour (Danny @260825)', 'Chỉ cần nhập Giá Vốn (Cost) và % Margin. Excel tự tính Trị giá niêm yết = ROUNDUP(Cost / (1 - %Margin), -4).', 'Cost = 5.472.000 ₫, Margin = 40% -> Trị giá = 9.120.000 ₫'],
    [5, 'Giá Tour ĐẶC BIỆT Khuyến Mãi', 'Nhập % Khuyến mãi (% Promotion cho 1-2 khách). Excel tự tính Giá Đặc Biệt = Trị giá * (1 - % Promotion).', 'Promotion = 23.36% -> Giá Đặc Biệt = 6.990.000 ₫'],
    [6, 'Chính Sách Nhóm & Trẻ Em', 'Nhập % Giảm Nhóm 3-4 NL, % Giảm Nhóm 5+ NL, % Giảm Trẻ Em (6-11t) và % Giảm Em Bé (<6t).', 'Nhóm 3-4: 27%, Nhóm 5+: 30%, Trẻ em: 50%, Em bé: 80%'],
    [7, 'Thuế VAT', 'Mặc định là 8%. Giá hiển thị trên web là giá chưa thuế, VAT sẽ được tự động tính ở bước thanh toán.', '8%'],
    [8, 'Hình Ảnh & Media', 'Gửi đường link Google Drive chứa ảnh chất lượng cao hoặc link ảnh trực tiếp dạng https://...', 'https://images.unsplash.com/... hoặc Folder Drive'],
    [9, 'Quy Cách & Thông Số Kollection 4U', 'Điền vào cột Thông Số Kỹ Thuật (Kích thước, Trọng lượng, Chất liệu, Hạn sử dụng, Xuất xứ...).', 'Trọng lượng: 100g | HSD: 12 tháng | Xuất xứ: Hà Nội']
  ];

  guideData.forEach(r => {
    const row = s1.addRow(r);
    row.height = 28;
    row.eachCell((c, col) => {
      c.font = fontData; c.border = borderThin;
      c.alignment = { vertical: 'middle', horizontal: col === 1 ? 'center' : 'left', wrapText: true };
    });
  });

  // =========================================================================
  // SHEET 2: DANH SÁCH TOUR RETREAT (ĐẦY ĐỦ 43 CỘT)
  // =========================================================================
  const s2 = workbook.addWorksheet('🌿 Danh Sách Tour Retreat', { views: [{ showGridLines: true, freezePane: { ySplit: 2 } }] });

  s2.mergeCells('A1:L1');
  s2.getCell('A1').value = '1. THÔNG TIN CHUNG TOUR RETREAT';
  s2.getCell('A1').font = fontHeader; s2.getCell('A1').fill = fillEmerald; s2.getCell('A1').alignment = { vertical: 'middle', horizontal: 'center' };

  s2.mergeCells('M1:V1');
  s2.getCell('M1').value = '2. BẢNG TÍNH GIÁ VỐN & CHIẾT KHẤU (CÔNG THỨC DANNY @260825)';
  s2.getCell('M1').font = fontHeader; s2.getCell('M1').fill = fillTeal; s2.getCell('M1').alignment = { vertical: 'middle', horizontal: 'center' };

  s2.mergeCells('W1:AB1');
  s2.getCell('W1').value = '3. BẢNG GIÁ TỰ ĐỘNG XUẤT RA WEBSITE';
  s2.getCell('W1').font = fontHeader; s2.getCell('W1').fill = fillPurple; s2.getCell('W1').alignment = { vertical: 'middle', horizontal: 'center' };

  s2.mergeCells('AC1:AF1');
  s2.getCell('AC1').value = '4. CHÍNH SÁCH & GHI CHÚ QUYỀN LỢI';
  s2.getCell('AC1').font = fontHeader; s2.getCell('AC1').fill = fillSlate; s2.getCell('AC1').alignment = { vertical: 'middle', horizontal: 'center' };

  s2.mergeCells('AG1:AK1');
  s2.getCell('AG1').value = '5. DỊCH VỤ & NỘI DUNG ĐIỂM NHẤN';
  s2.getCell('AG1').font = fontHeader; s2.getCell('AG1').fill = fillBlue; s2.getCell('AG1').alignment = { vertical: 'middle', horizontal: 'center' };

  s2.mergeCells('AL1:AN1');
  s2.getCell('AL1').value = '6. MEDIA & BẢN ĐỒ';
  s2.getCell('AL1').font = fontHeader; s2.getCell('AL1').fill = fillAmber; s2.getCell('AL1').alignment = { vertical: 'middle', horizontal: 'center' };

  s2.mergeCells('AO1:AQ1');
  s2.getCell('AO1').value = '7. KHỞI HÀNH & ĐÁNH GIÁ';
  s2.getCell('AO1').font = fontHeader; s2.getCell('AO1').fill = fillEmerald; s2.getCell('AO1').alignment = { vertical: 'middle', horizontal: 'center' };

  s2.getRow(1).height = 26;

  const tourCols = [
    { key: 'id', label: 'ID', width: 6 },
    { key: 'slug', label: 'Slug (URL)', width: 28 },
    { key: 'title', label: 'Tên Tour Retreat (* Bắt buộc)', width: 34 },
    { key: 'subtitle', label: 'Tiêu Đề Phụ / Khẩu Hiệu', width: 38 },
    { key: 'category', label: 'Chủ Đề Chính (chua-lanh / bao-ton / thien-nhien / thien-nguyen)', width: 32 },
    { key: 'categories', label: 'Tất Cả Danh Mục & Nhãn (Cách nhau dấu ;)', width: 36 },
    { key: 'country', label: 'Quốc Gia', width: 14 },
    { key: 'city', label: 'Tỉnh / Thành Phố', width: 18 },
    { key: 'duration', label: 'Thời Lượng (VD: 4 Ngày 3 Đêm)', width: 20 },
    { key: 'durationDays', label: 'Số Ngày (Số: 4)', width: 14 },
    { key: 'airline', label: 'Hãng Bay / Xe Đón Xa', width: 26 },
    { key: 'hotel', label: 'Khách Sạn / Resort Lưu Trú (5 sao)', width: 30 },

    // Bảng giá nhập
    { key: 'cost', label: 'Giá Vốn Cho 01 NL (Cost - VNĐ) (*)', width: 22 },
    { key: 'marginPercent', label: '% Tỷ Suất LN (% Margin) (*)', width: 18 },
    { key: 'promotionPercent', label: '% Giảm 1-2 Khách (% Promo)', width: 18 },
    { key: 'group3Percent', label: '% Giảm Nhóm 3-4 NL', width: 18 },
    { key: 'group5Percent', label: '% Giảm Nhóm 5+ NL', width: 18 },
    { key: 'childDiscountPercent', label: '% Giảm Trẻ Em (6-11t)', width: 18 },
    { key: 'infantDiscountPercent', label: '% Giảm Em Bé (<6t)', width: 18 },
    { key: 'vatPercent', label: '% Thuế VAT (Mặc định 8%)', width: 18 },
    { key: 'transportation', label: 'Phương Tiện Di Chuyển Nội Địa', width: 26 },
    { key: 'destinationMap', label: 'Link Google Maps', width: 24 },

    // Giá tự động tính
    { key: 'listPrice', label: 'Trị Giá Niêm Yết (Gạch Ngang)', width: 24 },
    { key: 'price', label: 'Giá ĐẶC BIỆT 1-2 Khách', width: 22 },
    { key: 'group3Price', label: 'Giá Nhóm 3-4 Người Lớn', width: 22 },
    { key: 'group5Price', label: 'Giá Nhóm 5+ Người Lớn', width: 22 },
    { key: 'childPrice', label: 'Giá Vé Trẻ Em (6-11t)', width: 20 },
    { key: 'infantPrice', label: 'Giá Vé Em Bé (<6t)', width: 20 },

    // Ghi chú & Chính sách
    { key: 'adultNote', label: 'Ghi Chú Quyền Lợi Khách Người Lớn', width: 30 },
    { key: 'childNote', label: 'Ghi Chú Trẻ Em & Em Bé', width: 30 },
    { key: 'infantNote', label: 'Ghi Chú Em Bé & Nôi Cũi', width: 26 },
    { key: 'bookingPolicyNotes', label: 'Chính Sách Đổi Ngày / Bảo Lưu / Hoàn Hủy', width: 34 },

    // Dịch vụ & Nội dung
    { key: 'highlights', label: 'Điểm Nổi Bật (Cách nhau dấu ;)', width: 42 },
    { key: 'included', label: 'Dịch Vụ Bao Gồm (Cách nhau dấu ;)', width: 38 },
    { key: 'excluded', label: 'Không Bao Gồm (Cách nhau dấu ;)', width: 32 },
    { key: 'notes', label: 'Lưu Ý Cho Khách Hàng (Cách nhau dấu ;)', width: 32 },
    { key: 'travelTips', label: 'Cẩm Nang Du Lịch (Cách nhau dấu ;)', width: 32 },

    // Media
    { key: 'heroImage', label: 'Link Ảnh Bìa Chính (Hero Image)', width: 35 },
    { key: 'gallery', label: 'Bộ Sưu Tập Ảnh (Cách nhau dấu ;)', width: 38 },
    { key: 'landingSectionTemplateId', label: 'Template ID Landing (Tùy chọn)', width: 24 },

    // Khởi hành & Review
    { key: 'departureDates', label: 'Các Ngày Khởi Hành (Cách nhau dấu ;)', width: 30 },
    { key: 'rating', label: 'Đánh Giá (Rating)', width: 14 },
    { key: 'reviewsCount', label: 'Số Lượt Đánh Giá', width: 16 }
  ];

  s2.columns = tourCols.map(c => ({ header: c.label, key: c.key, width: c.width }));

  const h2 = s2.getRow(2);
  h2.height = 32;
  h2.eachCell((c, col) => {
    c.font = fontHeader;
    if (col <= 12) c.fill = fillEmerald;
    else if (col <= 22) c.fill = fillTeal;
    else if (col <= 28) c.fill = fillPurple;
    else if (col <= 32) c.fill = fillSlate;
    else if (col <= 37) c.fill = fillBlue;
    else if (col <= 40) c.fill = fillAmber;
    else c.fill = fillEmerald;
    c.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    c.border = borderThin;
  });

  // Example Tour 1 (Zannier)
  const tour1 = [
    1,
    'zannier-bai-san-ho-phu-yen-retreat',
    'Hành Trình Tĩnh Dưỡng Zannier Bãi San Hô',
    'Nghỉ dưỡng biệt lập giữa 98 hecta thiên nhiên hoang sơ và liệu trình spa thảo mộc truyền thống.',
    'chua-lanh',
    'chua-lanh; doc-quyen; hot; trung; last-minute; sap-khoi-hanh; khong-the-bo-lo; uu-dai-gio-chot; Wellness',
    'Việt Nam',
    'Phú Yên',
    '4 Ngày 3 Đêm',
    4,
    'Vietnam Airlines (Business)',
    'Zannier Hotels Bãi San Hô 5* Ultra Luxury',
    5472000,
    40,
    23.36,
    27,
    30,
    50,
    80,
    8,
    'Xe Limousine riêng đưa đón',
    'https://maps.google.com/?q=Zannier+Bai+San+Ho',
    { formula: 'ROUNDUP(M3/(1-N3/100), -4)' },
    { formula: 'ROUND(W3*(1-O3/100), -3)' },
    { formula: 'ROUND(W3*(1-P3/100), -3)' },
    { formula: 'ROUND(W3*(1-Q3/100), -3)' },
    { formula: 'ROUND(X3*(1-R3/100), -3)' },
    { formula: 'ROUND(X3*(1-S3/100), -3)' },
    'Bao gồm trọn gói tất cả trị liệu spa và ẩm thực 5 sao',
    'Trẻ em ngủ chung giường với bố mẹ, giảm 50% giá tour',
    'Miễn phí nôi em bé theo yêu cầu',
    'Hỗ trợ đổi ngày miễn phí trước 15 ngày khởi hành; Bảo lưu trong vòng 12 tháng',
    'Nghỉ dưỡng tại Hill Pool Villa view biển trọn vẹn; Liệu trình phục hồi thân tâm Hoa Sen 90 phút; Ăn tối thực dưỡng 5 món riêng tư bên bãi biển',
    'Vé máy bay khứ hồi hạng thương gia; Villa riêng tư bao gồm bữa sáng hàng ngày; Xe riêng đưa đón sân bay Tuy Hòa; Gói trị liệu spa và thiền trà sáng',
    'Chi phí cá nhân ngoài chương trình; Đồ uống có cồn ngoài gói ẩm thực',
    'Phù hợp cho các cặp đôi và khách tìm kiếm sự tĩnh lặng; Trang phục lịch sự, thoải mái khi tham gia thiền',
    'Nên mang theo kem chống nắng, mũ rộng vành và đồ bơi',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1600&auto=format&fit=crop&q=85',
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1600; https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1600',
    '',
    '15/09/2026; 01/10/2026; 20/10/2026',
    5,
    24
  ];

  // Example Tour 2 (Yên Tử)
  const tour2 = [
    4,
    'dau-an-di-san-thien-dinh-yen-tu',
    'Dấu Ấn Di Sản & Thiền Định Yên Tử',
    'Hành trình trở về cội nguồn tâm linh tại Legacy Yên Tử - Mgallery kiến trúc thời Trần thế kỷ 13.',
    'khong-the-bo-lo',
    'khong-the-bo-lo; Heritage; Wellness; sap-khoi-hanh',
    'Việt Nam',
    'Yên Tử',
    '3 Ngày 2 Đêm',
    3,
    'Xe Limousine Dcar cao cấp từ Hà Nội',
    'Legacy Yên Tử - MGallery 5 sao',
    8880000,
    40,
    20,
    25,
    28,
    50,
    80,
    8,
    'Xe Limousine riêng suốt tuyến',
    'https://maps.google.com/?q=Legacy+Yen+Tu',
    { formula: 'ROUNDUP(M4/(1-N4/100), -4)' },
    { formula: 'ROUND(W4*(1-O4/100), -3)' },
    { formula: 'ROUND(W4*(1-P4/100), -3)' },
    { formula: 'ROUND(W4*(1-Q4/100), -3)' },
    { formula: 'ROUND(X4*(1-R4/100), -3)' },
    { formula: 'ROUND(X4*(1-S4/100), -3)' },
    'Miễn phí tham gia các buổi thiền chuông xoay và yoga sáng',
    'Trẻ em dưới 6 tuổi miễn phí tiền phòng',
    'Cũi trẻ em miễn phí',
    'Đổi ngày trước 7 ngày khởi hành không tính phí',
    'Lưu trú tại cung điện thời Trần Legacy Yên Tử; Khóa thiền định thở & Trải nghiệm tắm thảo dược Dao Đỏ; Thưởng thức ẩm thực chay cung đình thanh tịnh',
    'Xe Limousine 9 chỗ đón trả tận nơi tại Hà Nội; 2 đêm phòng Junior Suite Legacy Yên Tử; Toàn bộ các bữa ăn chay & thực dưỡng theo chương trình; Vé cáp treo Yên Tử khứ hồi 2 chặng',
    'Chi phí chi tiêu cá nhân ngoài thực đơn; VAT 8%',
    'Nên chuẩn bị giày đi bộ êm ái khi tham quan chùa Đồng; Giữ không gian thanh tịnh khi tham gia các buổi thiền',
    'Thời tiết vùng núi mát mẻ, nên mang áo khoác nhẹ',
    'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=1600',
    '',
    '18/09/2026; 08/10/2026; 25/10/2026',
    4.9,
    38
  ];

  [tour1, tour2].forEach(rowVal => {
    const row = s2.addRow(rowVal);
    row.height = 26;
    row.eachCell((c, col) => {
      c.font = fontData; c.border = borderThin;
      if (col === 13 || (col >= 23 && col <= 28)) {
        c.numFmt = '#,##0 "₫"'; c.alignment = { vertical: 'middle', horizontal: 'right' };
      } else if (col >= 14 && col <= 20) {
        c.numFmt = '0.00"%"'; c.alignment = { vertical: 'middle', horizontal: 'right' };
      } else if (col === 1 || col === 10 || col === 42 || col === 43) {
        c.alignment = { vertical: 'middle', horizontal: 'center' };
      } else {
        c.alignment = { vertical: 'middle', horizontal: 'left' };
      }
    });
  });

  // Empty rows for entry (rows 5..15)
  for (let i = 3; i <= 15; i++) {
    const rowIdx = i + 2;
    const emptyRow = [
      i, '', '', '', 'chua-lanh', '', 'Việt Nam', '', '', '', '', '',
      '', 40, 20, 25, 28, 50, 80, 8, '', '',
      { formula: `ROUNDUP(M${rowIdx}/(1-N${rowIdx}/100), -4)` },
      { formula: `ROUND(W${rowIdx}*(1-O${rowIdx}/100), -3)` },
      { formula: `ROUND(W${rowIdx}*(1-P${rowIdx}/100), -3)` },
      { formula: `ROUND(W${rowIdx}*(1-Q${rowIdx}/100), -3)` },
      { formula: `ROUND(X${rowIdx}*(1-R${rowIdx}/100), -3)` },
      { formula: `ROUND(X${rowIdx}*(1-S${rowIdx}/100), -3)` },
      '', '', '', '', '', '', '', '', '', '', '', '', '', 5, 0
    ];
    const r = s2.addRow(emptyRow);
    r.height = 24;
    r.eachCell((c, col) => {
      c.font = fontData; c.border = borderThin;
      if (col === 13 || (col >= 23 && col <= 28)) {
        c.numFmt = '#,##0 "₫"'; c.alignment = { vertical: 'middle', horizontal: 'right' };
      } else if (col >= 14 && col <= 20) {
        c.numFmt = '0.00"%"'; c.alignment = { vertical: 'middle', horizontal: 'right' };
      } else if (col === 1 || col === 10 || col === 42 || col === 43) {
        c.alignment = { vertical: 'middle', horizontal: 'center' };
      }
    });
  }

  // =========================================================================
  // SHEET 3: LỊCH TRÌNH CHI TIẾT TỪNG NGÀY (ITINERARY)
  // =========================================================================
  const s3 = workbook.addWorksheet('📅 Lịch Trình Chi Tiết', { views: [{ showGridLines: true, freezePane: { ySplit: 1 } }] });

  s3.columns = [
    { header: 'Mã Tour (ID)', key: 'tourId', width: 12 },
    { header: 'Tên Tour Khớp Sheet 2 (*)', key: 'tourTitle', width: 36 },
    { header: 'Ngày Thứ (*)', key: 'dayNumber', width: 12 },
    { header: 'Tiêu Đề Ngày (VD: Đón Tuy Hòa - Check-in)', key: 'title', width: 36 },
    { header: 'Mô Tả Tổng Quan Trải Nghiệm Trong Ngày', key: 'description', width: 48 },
    { header: 'Các Hoạt Động Cụ Thể (Activities - Cách nhau dấu ;)', key: 'activities', width: 48 },
    { header: 'Ẩm Thực & Nhà Hàng (Culinary)', key: 'culinary', width: 32 },
    { header: 'Phương Tiện Di Chuyển (Transport)', key: 'transport', width: 28 },
    { header: 'Điểm Tham Quan Nổi Bật (Attractions)', key: 'attractions', width: 30 },
    { header: 'Link Ảnh Hoạt Động Trong Ngày (Image URL)', key: 'image', width: 35 }
  ];

  const h3 = s3.getRow(1);
  h3.height = 30;
  h3.eachCell(c => { c.font = fontHeader; c.fill = fillEmerald; c.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true }; c.border = borderThin; });

  const itinData = [
    [1, 'Hành Trình Tĩnh Dưỡng Zannier Bãi San Hô', 1, 'Đón Tuy Hòa - Check-in Đồi San Hô', 'Xe đón quý khách tại sân bay Tuy Hòa về resort nhận phòng Villa hướng đồi.', 'Đón sân bay bằng Limousine; Thưởng trà chào mừng; Bữa tối ẩm thực Làng Chài', 'Bữa tối ẩm thực Làng Chài hải sản tươi sống', 'Xe Limousine riêng đưa đón', 'Resort Zannier Bãi San Hô', 'https://images.unsplash.com/photo-1540555700478-4be289fbecef'],
    [1, 'Hành Trình Tĩnh Dưỡng Zannier Bãi San Hô', 2, 'Yoga Bình Minh - Trị Liệu Thảo Dược', 'Khởi đầu ngày mới với bài tập hít thở ven biển và liệu trình spa thảo dược cổ truyền.', 'Yoga bãi biển; Spa Hoa Sen 90 phút; Chèo thuyền Kayak vịnh san hô', 'Ăn 3 bữa thực dưỡng organic tại resort', 'Nghỉ dưỡng & đi lại nội khu', 'Vịnh san hô hoang sơ', 'https://images.unsplash.com/photo-1571896349842-33c89424de2d'],
    [1, 'Hành Trình Tĩnh Dưỡng Zannier Bãi San Hô', 3, 'Thưởng Ngoạn Hoàng Hôn - Bữa Tối Lãng Mạn', 'Tận hưởng ngày thư giãn tuyệt đối bên hồ bơi vô cực và tiệc tối BBQ hải sản riêng tư.', 'Thiền chuông xoay; Ngắm hoàng hôn trên vách đá; Bữa tối bãi biển riêng biệt', 'Tiệc BBQ bãi biển riêng biệt', 'Xe buggy resort', 'Vách đá ngắm hoàng hôn', ''],
    [1, 'Hành Trình Tĩnh Dưỡng Zannier Bãi San Hô', 4, 'Trà Sáng Tĩnh Tâm - Tiễn Sân Bay', 'Dùng bữa sáng chậm rãi, tĩnh tâm trước khi xe tiễn quý khách ra sân bay.', 'Bữa sáng thực dưỡng; Mua quà đặc sản bản địa; Tiễn sân bay', 'Bữa sáng buffet thượng hạng', 'Xe Limousine tiễn sân bay', 'Sân bay Tuy Hòa', ''],
    [4, 'Dấu Ấn Di Sản & Thiền Định Yên Tử', 1, 'Hà Nội - Đất Phật Yên Tử', 'Khởi hành từ Hà Nội đến Yên Tử, check-in Legacy Yên Tử kiến trúc gỗ đồng độc đáo.', 'Đón tại Hà Nội; Thưởng thức trà sen; Ăn tối chay cung đình Thọ Quang', 'Ăn tối chay cung đình Thọ Quang', 'Xe Limousine 9 chỗ đón trả tận nơi', 'Legacy Yên Tử', 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6'],
    [4, 'Dấu Ấn Di Sản & Thiền Định Yên Tử', 2, 'Chiêm Bái Đỉnh Phù Vân - Thiền Trầm', 'Đi cáp treo lên chùa Hoa Yên, tượng Phật Hoàng Trần Nhân Tông và đỉnh chùa Đồng.', 'Cáp treo ngắm mây ngàn; Chiêm bái chùa Đồng; Liệu trình tắm lá thuốc Dao Đỏ', 'Bữa trưa thực dưỡng núi rừng', 'Cáp treo 2 chặng khứ hồi', 'Chùa Hoa Yên & Chùa Đồng', ''],
    [4, 'Dấu Ấn Di Sản & Thiền Định Yên Tử', 3, 'Thiền Hành Buổi Sáng - Về Lại Thủ Đô', 'Tập thở và thiền hành trong rừng trúc trước khi trở về Hà Nội.', 'Thiền hành rừng trúc; Bữa trưa thực dưỡng; Xe đưa về Hà Nội', 'Bữa trưa thanh tịnh', 'Xe Limousine về Hà Nội', 'Rừng trúc Yên Tử', '']
  ];

  itinData.forEach(r => {
    const row = s3.addRow(r);
    row.height = 25;
    row.eachCell((c, col) => {
      c.font = fontData; c.border = borderThin;
      c.alignment = { vertical: 'middle', horizontal: (col === 1 || col === 3) ? 'center' : 'left' };
    });
  });

  for (let i = 1; i <= 15; i++) {
    const r = s3.addRow(['', '', i <= 4 ? i : 1, '', '', '', '', '', '', '']);
    r.height = 24;
    r.eachCell(c => { c.font = fontData; c.border = borderThin; });
  }

  // =========================================================================
  // SHEET 4: SẢN PHẨM KOLLECTION 4U (SHOP / PRODUCTS)
  // =========================================================================
  const s4 = workbook.addWorksheet('🛍️ Sản Phẩm Kollection 4U', { views: [{ showGridLines: true, freezePane: { ySplit: 1 } }] });

  s4.columns = [
    { header: 'Mã ID', key: 'id', width: 8 },
    { header: 'Mã SKU (*)', key: 'sku', width: 16 },
    { header: 'Slug (URL)', key: 'slug', width: 28 },
    { header: 'Tên Sản Phẩm Kollection (*)', key: 'title', width: 36 },
    { header: 'Tiêu Đề Phụ / Khẩu Hiệu Ngắn', key: 'subtitle', width: 38 },
    { header: 'Danh Mục Sản Phẩm (*)', key: 'category', width: 26 },
    { header: 'Giá Bán Ưu Đãi (VNĐ) (*)', key: 'price', width: 22 },
    { header: 'Giá Niêm Yết Gốc (VNĐ)', key: 'originalPrice', width: 22 },
    { header: 'Tồn Kho (Stock)', key: 'stock', width: 14 },
    { header: 'Nổi Bật? (Có/Không)', key: 'isFeatured', width: 16 },
    { header: 'Hàng Mới? (Có/Không)', key: 'isNewArrival', width: 16 },
    { header: 'Bán Chạy? (Có/Không)', key: 'isBestSeller', width: 16 },
    { header: 'Đánh Giá (Rating)', key: 'rating', width: 14 },
    { header: 'Số Đánh Giá', key: 'reviewsCount', width: 14 },
    { header: 'Mô Tả Chi Tiết Sản Phẩm', key: 'description', width: 50 },
    { header: 'Thông Số Kỹ Thuật / Quy Cách (Specifications)', key: 'specifications', width: 45 },
    { header: 'Link Ảnh Bìa Chính (Hero Image)', key: 'heroImage', width: 35 },
    { header: 'Bộ Sưu Tập Ảnh (Gallery - Cách nhau dấu ;)', key: 'gallery', width: 38 }
  ];

  const h4 = s4.getRow(1);
  h4.height = 30;
  h4.eachCell(c => { c.font = fontHeader; c.fill = fillAmber; c.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true }; c.border = borderThin; });

  const productData = [
    [
      6,
      '4U-HEA-006',
      'goi-chum-thao-duoc-mat-co-vai-ngai-cuu',
      'Gối Chườm Thảo Dược Thư Giãn Mắt & Cổ Vai Gáy',
      'Thảo mộc tự nhiên: Ngải cứu, quế chi, hồi hương và hạt củ cải giúp giảm mỏi mắt tức thì.',
      'Trà & Thảo Mộc Cổ Thụ',
      390000,
      500000,
      80,
      'Có',
      'Có',
      'Có',
      4.9,
      16,
      'Gối thảo dược tự nhiên chườm nóng (dùng lò vi sóng) hoặc chườm lạnh. Hương thơm dịu ngọt của cây cỏ thiên nhiên làm dịu các cơ vùng mắt và giảm căng thẳng sau nhiều giờ làm việc.',
      'Kích thước: 22 x 10 cm | Vỏ gối: Lụa tơ tằm tháo rời giặt được | Ruột: 100% Thảo dược tự nhiên sấy khô',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80'
    ],
    [
      5,
      '4U-ACC-005',
      'binh-giu-nhiet-titanium-khac-ten-doc-ban',
      'Bình Giữ Nhiệt Titanium 4U Retreat Edition',
      'Vật liệu Titanium siêu nhẹ chuẩn hàng không vũ trụ, giữ trọn hương vị trà và nước ion kiềm.',
      'Trà & Thảo Mộc Cổ Thụ',
      1280000,
      1600000,
      25,
      'Có',
      'Không',
      'Có',
      5,
      42,
      'Bình giữ nhiệt Titanium cao cấp không rỉ sét, không phản ứng hóa học với axit hữu cơ trong trà hay nước ép. Giữ nóng 18h và giữ lạnh 24h, thiết kế tinh xảo với logo 4U chạm khắc laze.',
      'Dung tích: 600ml | Trọng lượng: 210g | Chất liệu: 99.8% Pure Titanium | Tặng kèm túi vải nhung chống xước',
      'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=1200&q=80'
    ],
    [
      4,
      '4U-OIL-004',
      'set-tinh-dau-chua-lanh-khuech-tan-da-khoang',
      'Set Tinh Dầu & Đá Khoáng Khuếch Tán Năng Lượng',
      'Hộp đá thạch anh tự nhiên kèm 3 lọ tinh dầu trị liệu: Oải hương, Cam ngọt & Xô thơm.',
      'Trà & Thảo Mộc Cổ Thụ',
      920000,
      1200000,
      50,
      'Không',
      'Có',
      'Không',
      4.8,
      15,
      'Phương pháp khuếch tán hương thơm không nhiệt bằng đá thạch anh tự nhiên giúp bảo tồn trọn vẹn đặc tính trị liệu của tinh dầu nguyên chất, hỗ trợ cải thiện giấc ngủ và cân bằng cảm xúc.',
      'Bộ gồm: 1 Bát thủy tinh chịu lực, 350g Đá thạch anh thô, 3 chai tinh dầu 10ml | Hạn sử dụng: 3 năm',
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1200&q=80'
    ],
    [
      3,
      '4U-CLO-003',
      'ao-choang-thien-linen-organic-tu-nhien',
      'Áo Choàng Thiền & Dưỡng Sinh Linen Organic',
      'Dệt từ 100% sợi gai dầu và sợi lanh tự nhiên, thoáng khí, mềm mại và thân thiện làn da.',
      'Trà & Thảo Mộc Cổ Thụ',
      1450000,
      1800000,
      30,
      'Có',
      'Không',
      'Có',
      5,
      34,
      'Thiết kế dáng suông tối giản mang âm hưởng thiền định phương Đông, phù hợp cho các buổi thiền hành, yoga sớm mai hoặc thư giãn tĩnh dưỡng tại các khu nghỉ dưỡng retreat.',
      'Chất liệu: 100% Premium Linen Organic | Màu sắc: Trắng Ngà / Xanh Rêu Mộc / Nâu Đất | Size: Freesize (45kg - 75kg)',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80; https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1200&q=80'
    ],
    [
      2,
      '4U-CND-002',
      'nen-thom-go-tram-tinh-lang-thien-tam',
      'Nến Thơm Gỗ Trầm & Hoàng Đàn Tĩnh Tâm',
      'Tinh dầu trầm hương nguyên chất và sáp cọ tự nhiên giúp thanh lọc không gian và an định tâm trí.',
      'Trà & Thảo Mộc Cổ Thụ',
      680000,
      850000,
      60,
      'Có',
      'Có',
      'Không',
      4.9,
      19,
      'Nến thơm thủ công đúc khuôn sứ nghệ nhân Bát Tràng. Nốt hương ấm áp của Trầm Hương Khánh Hòa quyện cùng gỗ Hoàng Đàn và chút thanh mát của Vỏ Quế giúp thư giãn sâu sau ngày dài.',
      'Trọng lượng sáp: 220g | Thời gian cháy: 50-55 giờ | Thành phần: Sáp cọ hữu cơ, Tinh dầu trầm hương, Bấc gỗ tự nhiên',
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1200&q=80; https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=1200&q=80'
    ],
    [
      1,
      '4U-TEA-001',
      'tra-sen-bach-diep-tay-ho-thuong-hang',
      'Trà Sen Bách Diệp Tây Hồ Thượng Hạng',
      'Tuyển chọn từ búp sen trăm cánh Tây Hồ ngậm sương sớm, ướp cùng trà Shan Tuyết cổ thụ.',
      'Trà & Thảo Mộc Cổ Thụ',
      850000,
      1100000,
      45,
      'Có',
      'Không',
      'Có',
      5,
      28,
      'Hộp trà sen Bách Diệp độc bản thuộc Kollection 4U là tuyệt tác hội tụ tinh hoa đất trời Thăng Long. Từng bông sen được hái trước bình minh khi hương thơm đọng lại tinh khiết nhất, kết hợp vị chát dịu ngọt hậu của búp trà Shan Tuyết cổ thụ Hà Giang.',
      'Trọng lượng: 100g (10 búp sen sấy thăng hoa) | Hạn sử dụng: 12 tháng | Xuất xứ: Tây Hồ, Hà Nội | Bảo quản: Nơi khô ráo thoáng mát',
      'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80; https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1200&q=80'
    ]
  ];

  productData.forEach(r => {
    const row = s4.addRow(r);
    row.height = 26;
    row.eachCell((c, col) => {
      c.font = fontData; c.border = borderThin;
      if (col === 7 || col === 8) {
        c.numFmt = '#,##0 "₫"'; c.alignment = { vertical: 'middle', horizontal: 'right' };
      } else if (col === 1 || col === 9 || col === 10 || col === 11 || col === 12 || col === 13 || col === 14) {
        c.alignment = { vertical: 'middle', horizontal: 'center' };
      } else {
        c.alignment = { vertical: 'middle', horizontal: 'left' };
      }
    });
  });

  // Empty rows for Kollection input
  for (let i = 7; i <= 20; i++) {
    const r = s4.addRow([i, `4U-PRD-00${i}`, '', '', '', 'Trà & Thảo Mộc Cổ Thụ', '', '', 50, 'Có', 'Có', 'Không', 5, 0, '', '', '', '']);
    r.height = 24;
    r.eachCell((c, col) => {
      c.font = fontData; c.border = borderThin;
      if (col === 7 || col === 8) {
        c.numFmt = '#,##0 "₫"'; c.alignment = { vertical: 'middle', horizontal: 'right' };
      } else if (col === 1 || col === 9 || col === 10 || col === 11 || col === 12 || col === 13 || col === 14) {
        c.alignment = { vertical: 'middle', horizontal: 'center' };
      }
    });
  }

  const outputPath1 = path.resolve(__dirname, '../Mau_Nhap_Lieu_Tour_Va_Kollection_4U_Chuan.xlsx');
  await workbook.xlsx.writeFile(outputPath1);
  console.log(`Excel file created successfully: ${outputPath1}`);

  try {
    const outputPath2 = path.resolve(__dirname, '../Mau_Nhap_Lieu_Tour_Va_Kollection_4U.xlsx');
    await workbook.xlsx.writeFile(outputPath2);
    console.log(`Excel file created successfully: ${outputPath2}`);
  } catch (err) {
    console.log(`Note: Mau_Nhap_Lieu_Tour_Va_Kollection_4U.xlsx is currently open in another program. File saved as Mau_Nhap_Lieu_Tour_Va_Kollection_4U_Chuan.xlsx.`);
  }
}

createFullTemplate().catch(console.error);
