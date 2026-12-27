const ExcelJS = require('exceljs');
const path = require('path');

async function generateTourMultiSheetTemplate() {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = '4U Wellness & Retreat';
  workbook.lastModifiedBy = '4U System';
  workbook.created = new Date();
  workbook.modified = new Date();

  // Color Palette
  const fillDark = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF064E3B' } }; // Deep Emerald Forest
  const fillTeal = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0D9488' } }; // Teal
  const fillPurple = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF7E22CE' } }; // Purple
  const fillAmber = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFB45309' } }; // Amber
  const fillBlue = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0284C7' } }; // Blue
  const fillRose = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE11D48' } }; // Rose

  const fillSample = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF0FDF4' } }; // Light emerald for sample
  const fillEven = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFFFF' } };
  const fillOdd = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF8FAFC' } };

  const fontTitle = { name: 'Segoe UI', size: 13, bold: true, color: { argb: 'FFFFFFFF' } };
  const fontHeader = { name: 'Segoe UI', size: 10, bold: true, color: { argb: 'FFFFFFFF' } };
  const fontSample = { name: 'Segoe UI', size: 9.5, color: { argb: 'FF065F46' } };
  const fontData = { name: 'Segoe UI', size: 9.5, color: { argb: 'FF1F2937' } };

  const borderAll = {
    top: { style: 'thin', color: { argb: 'FFE2E8F0' } },
    left: { style: 'thin', color: { argb: 'FFE2E8F0' } },
    bottom: { style: 'thin', color: { argb: 'FFE2E8F0' } },
    right: { style: 'thin', color: { argb: 'FFE2E8F0' } }
  };

  const borderHeader = {
    top: { style: 'thin', color: { argb: 'FFCBD5E1' } },
    left: { style: 'thin', color: { argb: 'FFCBD5E1' } },
    bottom: { style: 'medium', color: { argb: 'FF064E3B' } },
    right: { style: 'thin', color: { argb: 'FFCBD5E1' } }
  };

  function createTopBanner(sheet, titleText, subtitleText, headerColor, lastColLetter) {
    sheet.views = [{ showGridLines: true, freezePane: { ySplit: 3 } }];

    sheet.mergeCells(`A1:${lastColLetter}1`);
    const titleCell = sheet.getCell('A1');
    titleCell.value = titleText;
    titleCell.font = fontTitle;
    titleCell.fill = headerColor;
    titleCell.alignment = { vertical: 'middle', horizontal: 'center' };
    sheet.getRow(1).height = 36;

    sheet.mergeCells(`A2:${lastColLetter}2`);
    const subCell = sheet.getCell('A2');
    subCell.value = subtitleText;
    subCell.font = { name: 'Segoe UI', size: 9.5, italic: true, color: { argb: 'FF065F46' } };
    subCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE6F4EA' } };
    subCell.alignment = { vertical: 'middle', horizontal: 'center' };
    sheet.getRow(2).height = 22;
  }

  function applyHeaderRow(sheet, columns, headerColor) {
    sheet.columns = columns;
    const hRow = sheet.getRow(3);
    hRow.height = 34;
    columns.forEach((col, idx) => {
      const cell = hRow.getCell(idx + 1);
      cell.value = col.header;
      cell.font = fontHeader;
      cell.fill = headerColor;
      cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
      cell.border = borderHeader;
    });
  }

  function formatRow(row, isSample, centerCols = [], rightCols = []) {
    row.height = isSample ? 52 : 32;
    row.eachCell((cell, colNumber) => {
      cell.border = borderAll;
      cell.font = isSample ? fontSample : fontData;
      cell.fill = isSample ? fillSample : (row.number % 2 === 0 ? fillEven : fillOdd);

      if (centerCols.includes(colNumber)) {
        cell.alignment = { vertical: 'middle', horizontal: 'center' };
      } else if (rightCols.includes(colNumber)) {
        cell.alignment = { vertical: 'middle', horizontal: 'right' };
      } else {
        cell.alignment = { vertical: 'middle', horizontal: 'left', wrapText: true };
      }
    });
  }

  // =========================================================================
  // SHEET 1: THÔNG TIN & PHÂN PHỐI
  // =========================================================================
  const s1 = workbook.addWorksheet('Thông Tin & Phân Phối');
  createTopBanner(
    s1,
    '🌿 TAB 1: THÔNG TIN & PHÂN PHỐI (NHẬP NHIỀU TOUR)',
    '💡 Mỗi dòng là 01 Tour. Dòng 1 là Tour "Khoảng Dừng" mẫu. Các dòng tiếp theo để nhập thêm các tour khác.',
    fillDark,
    'P'
  );

  const cols1 = [
    { key: 'stt', header: 'STT', width: 7 },
    { key: 'title', header: 'TÊN TOUR RETREAT *', width: 28 },
    { key: 'slug', header: 'SLUG (URL TĨNH)', width: 26 },
    { key: 'subtitle', header: 'SUBTITLE / TAGLINE MỚI *', width: 44 },
    { key: 'landingPage', header: 'LANDING PAGE', width: 26 },
    { key: 'categories', header: 'PHÂN LOẠI SERIES & VỊ TRÍ HIỂN THỊ *', width: 34 },
    { key: 'country', header: 'QUỐC GIA (COUNTRY) *', width: 15 },
    { key: 'city', header: 'THÀNH PHỐ (CITY) *', width: 18 },
    { key: 'destinationMap', header: '📍 VỊ TRÍ BẢN ĐỒ TƯƠNG TÁC *', width: 30 },
    { key: 'duration', header: 'THỜI LƯỢNG *', width: 16 },
    { key: 'departureDates', header: 'LỊCH KHỞI HÀNH *', width: 18 },
    { key: 'hotel', header: 'KHÁCH SẠN / RESORT *', width: 24 },
    { key: 'transportation', header: 'PHƯƠNG TIỆN DI CHUYỂN *', width: 20 },
    { key: 'airline', header: 'HÃNG HÀNG KHÔNG', width: 18 },
    { key: 'included', header: 'DỊCH VỤ BAO GỒM NỔI BẬT (1, 2, 3...) *', width: 45 },
    { key: 'excluded', header: 'DỊCH VỤ KHÔNG BAO GỒM (1, 2, 3...) *', width: 36 },
    { key: 'heroImage', header: 'HERO : IMAGE *', width: 35 }
  ];
  applyHeaderRow(s1, cols1, fillTeal);

  const sample1 = [
    1,
    'Khoảng Dừng',
    'khoang-dung-chau-doc-3n2d-retreat',
    'Tạm gác những Xô bồ thường nhật để sống chậm lại giữa Châu Đốc, An Giang an yên',
    'khoang-dung-chau-doc-3n2d-retreat',
    'chua-lanh, thien-nhien, bao-ton, doc-quyen, hot, Wellness',
    'Việt Nam',
    'Châu Đốc',
    'https://maps.google.com/maps?q=Ch%C3%A2u%20%C4%90%E1%BB%91c&t=&z=14&ie=UTF8&iwloc=&output=embed',
    '3 ngày 2 đêm',
    '23/10/2026',
    'Victoria Núi Sam Lodge',
    'Xe 45 chỗ',
    'Không áp dụng (Đường bộ)',
    '1. Phương tiện di chuyển từ Tp. HCM đến Châu Đốc và ngược lại\n2. Chỗ nghỉ nằm trong lòng Thiên nhiên yên bình tại Victoria Núi Sam\n3. Các Bữa ăn thanh đạm đầy đủ Dinh dưỡng\n4. Workshop và Chia sẻ "Chữa lành"\n5. Vé vào cổng tại các điểm Tham quan\n6. Giảng viên thuộc Sivananda Yoga chia sẻ về các Chủ đề Sức khoẻ\n7. Khăn lạnh, nước uống trên xe\n8. Bảo hiểm Du lịch cho Hành trình',
    '1. Chi phí cá nhân ngoài Chương trình (giặt ủi, mua sắm riêng)\n2. Hóa đơn VAT (nếu có nhu cầu xuất hóa đơn công ty)',
    '/uploads/4URe___CDC___Hero.jpg'
  ];

  const r1_sample = s1.addRow(sample1);
  formatRow(r1_sample, true, [1, 7, 10, 11]);

  for (let i = 2; i <= 25; i++) {
    const row = s1.addRow([i, '', '', '', '', 'chua-lanh, hot', 'Việt Nam', '', '', '3 ngày 2 đêm', '', '', 'Xe 45 chỗ', '', '', '', '']);
    formatRow(row, false, [1, 7, 10, 11]);
  }

  // =========================================================================
  // SHEET 2: BẢNG GIÁ & DỊCH VỤ
  // =========================================================================
  const s2 = workbook.addWorksheet('Bảng Giá & Dịch Vụ');
  createTopBanner(
    s2,
    '💰 TAB 2: BẢNG GIÁ & DỊCH VỤ (CÔNG THỨC DANNY @260825)',
    '💡 Nhập Giá vốn (Cost) và các tỷ lệ % chiết khấu. Cột "TÊN TOUR RETREAT" dùng để khớp với Tab 1.',
    fillPurple,
    'O'
  );

  const cols2 = [
    { key: 'stt', header: 'STT', width: 7 },
    { key: 'title', header: 'TÊN TOUR RETREAT *', width: 28 },
    { key: 'cost', header: 'GIÁ VỐN CHO 01 NL (COST) *', width: 22 },
    { key: 'marginPercent', header: '% TỶ SUẤT LN (% MARGIN) *', width: 16 },
    { key: 'listPrice', header: 'GIÁ NIÊM YẾT GỐC (TỰ TÍNH)', width: 22 },
    { key: 'promotionPercent', header: '% KHUYẾN MÃI 1 - 2 KHÁCH *', width: 18 },
    { key: 'finalPrice', header: 'GIÁ BÁN THỰC TẾ (TỰ TÍNH)', width: 20 },
    { key: 'group3Percent', header: '% GIẢM NHÓM 3 - 4 NL', width: 16 },
    { key: 'group5Percent', header: '% GIẢM NHÓM 5+ NL', width: 16 },
    { key: 'childDiscountPercent', header: '% GIẢM TRẺ EM (6-11T)', width: 16 },
    { key: 'infantDiscountPercent', header: '% GIẢM EM BÉ (<6T)', width: 16 },
    { key: 'vatPercent', header: '% THUẾ VAT', width: 13 },
    { key: 'adultNote', header: 'GHI CHÚ NGƯỜI LỚN', width: 24 },
    { key: 'childNote', header: 'GHI CHÚ TRẺ EM (5-11T)', width: 22 },
    { key: 'infantNote', header: 'GHI CHÚ EM BÉ (<5T)', width: 20 },
    { key: 'bookingPolicyNotes', header: 'CHÍNH SÁCH BẢO LƯU & ĐỔI NGÀY ĐẶC QUYỀN *', width: 34 }
  ];
  applyHeaderRow(s2, cols2, fillPurple);

  const sample2 = [
    1,
    'Khoảng Dừng',
    5474231,
    '40.5%',
    9210000,
    '24.1%',
    6990000,
    '27.0%',
    '30.0%',
    '0.0%',
    '50.0%',
    '8.0%',
    'Áp dụng từ 12 tuổi trở lên, tiêu chuẩn phòng 2 khách',
    'Từ 6 đến dưới 12 tuổi (Ngủ chung phòng bố mẹ)',
    'Dưới 6 tuổi (Miễn phí tiền tour)',
    'Được bảo lưu/đổi ngày miễn phí trước 14 ngày, chuyển nhượng không thu phí'
  ];

  const r2_sample = s2.addRow(sample2);
  formatRow(r2_sample, true, [1, 4, 6, 8, 9, 10, 11, 12], [3, 5, 7]);
  r2_sample.getCell(3).numFmt = '#,##0" ₫"';
  r2_sample.getCell(5).numFmt = '#,##0" ₫"';
  r2_sample.getCell(7).numFmt = '#,##0" ₫"';

  for (let i = 2; i <= 25; i++) {
    const row = s2.addRow([
      i, '', '', '40%', '', '20%', '', '25%', '30%', '0%', '50%', '8%',
      'Áp dụng từ 12 tuổi trở lên', 'Từ 6 đến dưới 12 tuổi', 'Dưới 6 tuổi',
      'Được bảo lưu hoặc đổi ngày miễn phí trước 14 ngày'
    ]);
    formatRow(row, false, [1, 4, 6, 8, 9, 10, 11, 12], [3, 5, 7]);
    row.getCell(3).numFmt = '#,##0" ₫"';
    row.getCell(5).numFmt = '#,##0" ₫"';
    row.getCell(7).numFmt = '#,##0" ₫"';
  }

  // =========================================================================
  // SHEET 3: ĐIỂM NỔI BẬT
  // =========================================================================
  const s3 = workbook.addWorksheet('Điểm Nổi Bật');
  createTopBanner(
    s3,
    '⭐ TAB 3: DANH SÁCH ĐIỂM NỔI BẬT (HIGHLIGHTS)',
    '💡 Mỗi tour có thể điền từ 4 đến 6 điểm nổi bật độc bản. Phân biệt theo từng cột để dễ quản trị.',
    fillAmber,
    'H'
  );

  const cols3 = [
    { key: 'stt', header: 'STT', width: 7 },
    { key: 'title', header: 'TÊN TOUR RETREAT *', width: 28 },
    { key: 'h1', header: 'ĐIỂM NỔI BẬT 1 *', width: 42 },
    { key: 'h2', header: 'ĐIỂM NỔI BẬT 2 *', width: 42 },
    { key: 'h3', header: 'ĐIỂM NỔI BẬT 3 *', width: 42 },
    { key: 'h4', header: 'ĐIỂM NỔI BẬT 4 *', width: 42 },
    { key: 'h5', header: 'ĐIỂM NỔI BẬT 5', width: 42 },
    { key: 'h6', header: 'ĐIỂM NỔI BẬT 6', width: 42 }
  ];
  applyHeaderRow(s3, cols3, fillAmber);

  const sample3 = [
    1,
    'Khoảng Dừng',
    'Đắm mình giữa Thiên nhiên nguyên sơ và tận hưởng sự Bình yên của miền Tây',
    'Lướt nhẹ qua những Dòng nước tĩnh lặng, nơi mọi Nhịp sống dường như chậm lại',
    'Bước chậm giữa Thiên nhiên để đón nhận Khung cảnh rộng mở từ trên cao',
    'Trải nghiệm Thiền tĩnh lặng đón Bình minh và nạp lại Năng lượng',
    'Thưởng thức ẩm thực thanh đạm hữu cơ kết tinh từ tinh hoa văn hóa bản địa',
    'Nghỉ dưỡng biệt lập tại Victoria Núi Sam Lodge với tầm nhìn thung lũng'
  ];
  const r3_sample = s3.addRow(sample3);
  formatRow(r3_sample, true, [1]);

  for (let i = 2; i <= 25; i++) {
    const row = s3.addRow([i, '', '', '', '', '', '', '']);
    formatRow(row, false, [1]);
  }

  // =========================================================================
  // SHEET 4: LỊCH TRÌNH CHI TIẾT
  // =========================================================================
  const s4 = workbook.addWorksheet('Lịch Trình Chi Tiết');
  createTopBanner(
    s4,
    '📅 TAB 4: LỊCH TRÌNH CHI TIẾT TỪNG NGÀY',
    '💡 Mỗi dòng là lịch trình của 01 ngày. Cột "TÊN TOUR RETREAT" để gom nhóm các ngày thuộc cùng một tour.',
    fillBlue,
    'I'
  );

  const cols4 = [
    { key: 'stt', header: 'STT', width: 7 },
    { key: 'tourTitle', header: 'TÊN TOUR RETREAT *', width: 26 },
    { key: 'dayNumber', header: 'NGÀY MẤY? *', width: 14 },
    { key: 'dayTitle', header: 'TIÊU ĐỀ NGÀY *', width: 30 },
    { key: 'dayDesc', header: 'MÔ TẢ TỔNG QUAN *', width: 45 },
    { key: 'activities', header: 'HOẠT ĐỘNG CHI TIẾT (ĐÁNH SỐ 1, 2, 3...) *', width: 55 },
    { key: 'transport', header: 'PHƯƠNG TIỆN TRONG NGÀY *', width: 24 },
    { key: 'attractions', header: 'ĐIỂM THAM QUAN CHÍNH', width: 35 },
    { key: 'image', header: 'HÌNH ẢNH KHOẢNH KHẮC NGÀY *', width: 34 }
  ];
  applyHeaderRow(s4, cols4, fillBlue);

  const sample4_days = [
    [
      1,
      'Khoảng Dừng',
      'Ngày 1',
      'Khởi hành đến Châu Đốc',
      'Cùng nhau tìm hiểu: "Ta đang cần Khoảng dừng cho điều gì?" trên Hành trình đến Châu Đốc',
      '1. Tham quan Thánh đường Mubarak, Chùa Tây An, Chùa Bà\n2. Tìm hiểu về Giá trị của Vải "Lãnh Mỹ A", được làm bởi Tay nghề Thủ công độc bản\n3. Đón Hoàng hôn tại Victoria Nui Sam\n4. Trải nghiệm Xe lôi dạo quanh các Điểm tham quan nổi tiếng',
      'Xe 45 chỗ + Xe lôi',
      'Thánh đường Mubarak, Chùa Tây An, Chùa Bà, Victoria Nui Sam',
      '/uploads/1788544654812_day1.jpg'
    ],
    [
      2,
      'Khoảng Dừng',
      'Ngày 2',
      'Khoảng dừng',
      'Đón ngày mới tràn đầy Năng lượng',
      '1. Cảm nhận Bình yên từ bên trong qua Trải nghiệm Thiền tĩnh lặng\n2. Trải nghiệm Kết nối Thiên nhiên qua Hiking Núi Sam\n3. Tham gia Workshop "Làm Sao để Giải Tỏa Stress?"\n4. Dành cho mình Khoảng lặng để chia sẻ "Chữa lành": "Nỗi sợ nào luôn đeo bám Ta mỗi ngày?"',
      'Xe 45 chỗ + Hiking Núi Sam',
      'Núi Sam, Victoria Nui Sam Lodge',
      '/uploads/day2.jpg'
    ],
    [
      3,
      'Khoảng Dừng',
      'Ngày 3',
      'Trở về',
      'Về với Tinh thần tươi mới',
      '1. Đón Bình an qua Thiền hành\n2. Trải nghiệm di chuyển bằng Xuồng Ba lá xuyên Rừng Tràm Trà Sư xanh mát\n3. Thưởng thức bữa trưa thanh đạm hữu cơ\n4. Kết thúc chương trình, hẹn gặp lại trong Hành trình tiếp theo.',
      'Xuồng ba lá + Xe 45 chỗ',
      'Rừng Tràm Trà Sư',
      '/uploads/day3.jpg'
    ]
  ];

  sample4_days.forEach(dayRow => {
    const r = s4.addRow(dayRow);
    formatRow(r, true, [1, 3]);
  });

  for (let i = 4; i <= 35; i++) {
    const row = s4.addRow([i, '', `Ngày ${(i % 3) + 1}`, '', '', '', 'Xe du lịch', '', '']);
    formatRow(row, false, [1, 3]);
  }

  // =========================================================================
  // SHEET 5: BỘ SƯU TẬP ẢNH
  // =========================================================================
  const s5 = workbook.addWorksheet('Bộ Sưu Tập Ảnh');
  createTopBanner(
    s5,
    '🖼️ TAB 5: BỘ SƯU TẬP ẢNH TOUR (GALLERY)',
    '💡 Mỗi tour tương ứng với 01 dòng bao gồm Link Google Drive ảnh gốc và danh sách các ảnh nổi bật trên web.',
    fillRose,
    'I'
  );

  const cols5 = [
    { key: 'stt', header: 'STT', width: 7 },
    { key: 'title', header: 'TÊN TOUR RETREAT *', width: 28 },
    { key: 'driveFolder', header: 'FOLDER GOOGLE DRIVE CHỨA TOÀN BỘ ẢNH *', width: 44 },
    { key: 'img1', header: 'ẢNH BỘ SƯU TẬP 1 *', width: 34 },
    { key: 'img2', header: 'ẢNH BỘ SƯU TẬP 2 *', width: 34 },
    { key: 'img3', header: 'ẢNH BỘ SƯU TẬP 3 *', width: 34 },
    { key: 'img4', header: 'ẢNH BỘ SƯU TẬP 4 *', width: 34 },
    { key: 'img5', header: 'ẢNH BỘ SƯU TẬP 5', width: 34 },
    { key: 'notes', header: 'GHI CHÚ BẢN QUYỀN / TÁC GIẢ ẢNH', width: 35 }
  ];
  applyHeaderRow(s5, cols5, fillRose);

  const sample5 = [
    1,
    'Khoảng Dừng',
    'https://drive.google.com/drive/folders/4U_Retreat_ChauDoc_KhoangDung_Photo_Archive',
    '/uploads/4URe___CDC___Highlight_1.jpg',
    '/uploads/4URe___CDC___Highlight_2.jpg',
    '/uploads/4URe___CDC___Highlight_3.jpg',
    '/uploads/4URe___CDC___Highlight_4.jpg',
    '/uploads/4URe___CDC___Highlight_5.jpg',
    'Bản quyền ảnh thuộc về 4U Wellness & Victoria Nui Sam Lodge'
  ];
  const r5_sample = s5.addRow(sample5);
  formatRow(r5_sample, true, [1]);

  for (let i = 2; i <= 25; i++) {
    const row = s5.addRow([i, '', '', '', '', '', '', '', '']);
    formatRow(row, false, [1]);
  }

  // Save tour-update.xlsx
  const outputPath = path.join(__dirname, '../tour-update.xlsx');
  const backupPath = path.join(__dirname, 'tour-update.xlsx');

  await workbook.xlsx.writeFile(outputPath);
  await workbook.xlsx.writeFile(backupPath);

  console.log(`✅ Đã xuất file tour-update.xlsx (5 Tabs chuẩn hóa) thành công tại:`);
  console.log(`👉 ${outputPath}`);
  console.log(`👉 ${backupPath}`);
}

generateTourMultiSheetTemplate().catch(err => {
  console.error('❌ Lỗi khi tạo file Excel:', err);
  process.exit(1);
});
