const ExcelJS = require('exceljs');
const path = require('path');

async function generateMultiProductExcelTemplate() {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = '4U Wellness & Kollection';
  workbook.lastModifiedBy = '4U System';
  workbook.created = new Date();
  workbook.modified = new Date();

  // Color Palette
  const fillHeaderDark = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1E293B' } }; // Slate Dark
  const fillHeaderPurple = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF7E22CE' } }; // Purple
  const fillRequiredHeader = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF9333EA' } }; // Bold Purple for Required
  const fillOptionalHeader = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF6B21A8' } }; // Darker Purple
  const fillSampleRow = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF5F3FF' } }; // Light violet for samples
  const fillEvenRow = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFFFF' } };
  const fillOddRow = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFBFBFE' } };

  const fontTitle = { name: 'Segoe UI', size: 14, bold: true, color: { argb: 'FFFFFFFF' } };
  const fontHeader = { name: 'Segoe UI', size: 11, bold: true, color: { argb: 'FFFFFFFF' } };
  const fontSample = { name: 'Segoe UI', size: 10, color: { argb: 'FF581C87' } };
  const fontData = { name: 'Segoe UI', size: 10, color: { argb: 'FF1F2937' } };
  const fontNote = { name: 'Segoe UI', size: 9.5, italic: true, color: { argb: 'FF64748B' } };

  const borderAll = {
    top: { style: 'thin', color: { argb: 'FFE2E8F0' } },
    left: { style: 'thin', color: { argb: 'FFE2E8F0' } },
    bottom: { style: 'thin', color: { argb: 'FFE2E8F0' } },
    right: { style: 'thin', color: { argb: 'FFE2E8F0' } }
  };

  const borderHeader = {
    top: { style: 'thin', color: { argb: 'FFCBD5E1' } },
    left: { style: 'thin', color: { argb: 'FFCBD5E1' } },
    bottom: { style: 'medium', color: { argb: 'FF4C1D95' } },
    right: { style: 'thin', color: { argb: 'FFCBD5E1' } }
  };

  // =========================================================================
  // SHEET 1: BẢNG NHẬP LIỆU HÀNG LOẠT (MULTI-PRODUCT BULK ENTRY)
  // =========================================================================
  const s1 = workbook.addWorksheet('🛍️ Nhập Nhiều Sản Phẩm', {
    views: [{ showGridLines: true, freezePane: { ySplit: 3 } }]
  });

  // Top Banner
  s1.mergeCells('A1:O1');
  const topCell = s1.getCell('A1');
  topCell.value = '🛍️ 4U KOLLECTION - BẢNG NHẬP LIỆU HÀNG LOẠT NHIỀU SẢN PHẨM VẬT LÝ VÀO HỆ THỐNG';
  topCell.font = fontTitle;
  topCell.fill = fillHeaderDark;
  topCell.alignment = { vertical: 'middle', horizontal: 'center' };
  s1.getRow(1).height = 38;

  // Subtitle / Note
  s1.mergeCells('A2:O2');
  const subCell = s1.getCell('A2');
  subCell.value = '💡 Mỗi dòng tương ứng với 01 sản phẩm. Bạn có thể copy-paste nhiều dòng hoặc kéo thả để nhập hàng chục, hàng trăm sản phẩm một lúc. Các cột có dấu (*) là bắt buộc.';
  subCell.font = { name: 'Segoe UI', size: 10, italic: true, color: { argb: 'FF7E22CE' } };
  subCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF3E8FF' } };
  subCell.alignment = { vertical: 'middle', horizontal: 'center' };
  s1.getRow(2).height = 24;

  // Column Headers
  const columns = [
    { key: 'stt', header: 'STT', width: 7 },
    { key: 'title', header: 'TÊN SẢN PHẨM *', width: 35 },
    { key: 'sku', header: 'MÃ SKU', width: 16 },
    { key: 'subtitle', header: 'MÔ TẢ NGẮN (SUBTITLE)', width: 45 },
    { key: 'category', header: 'PHÂN LOẠI SẢN PHẨM *', width: 26 },
    { key: 'stock', header: 'SỐ LƯỢNG TỒN *', width: 16 },
    { key: 'price', header: 'GIÁ BÁN (VNĐ) *', width: 18 },
    { key: 'originalPrice', header: 'GIÁ GỐC NIÊM YẾT (VNĐ)', width: 22 },
    { key: 'heroImage', header: 'ẢNH ĐẠI DIỆN (HERO IMAGE) *', width: 40 },
    { key: 'gallery', header: 'BỘ SƯU TẬP ẢNH (GALLERY)', width: 40 },
    { key: 'specifications', header: 'THÔNG SỐ KỸ THUẬT', width: 45 },
    { key: 'description', header: 'BÀI VIẾT CHI TIẾT / CÂU CHUYỆN *', width: 55 },
    { key: 'isFeatured', header: '⭐ NỔI BẬT\n(FEATURED)', width: 15 },
    { key: 'isNewArrival', header: '✨ MỚI VỀ\n(NEW ARRIVAL)', width: 15 },
    { key: 'isBestSeller', header: '🔥 BÁN CHẠY\n(BEST SELLER)', width: 15 }
  ];

  s1.columns = columns;

  const hRow = s1.getRow(3);
  hRow.height = 36;
  columns.forEach((col, idx) => {
    const cell = hRow.getCell(idx + 1);
    cell.value = col.header;
    cell.font = fontHeader;
    cell.fill = col.header.includes('*') ? fillRequiredHeader : fillOptionalHeader;
    cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    cell.border = borderHeader;
  });

  // Dữ liệu mẫu 1 (Từ Payload người dùng cung cấp - Bình Giữ Nhiệt Titanium)
  const sampleProduct1 = [
    1,
    'Bình Giữ Nhiệt Titanium 4U Retreat Edition',
    '4U-ACC-005',
    'Vật liệu Titanium siêu nhẹ chuẩn hàng không vũ trụ, giữ trọn hương vị trà và nước ion kiềm.',
    'Trà & Thảo Mộc Cổ Thụ',
    25,
    1280000,
    1600000,
    'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=1200&q=80',
    'Dung tích: 600ml | Trọng lượng: 210g | Chất liệu: 99.8% Pure Titanium | Tặng kèm túi vải nhung chống xước',
    'Bình giữ nhiệt Titanium cao cấp không rỉ sét, không phản ứng hóa học với axit hữu cơ trong trà hay nước ép. Giữ nóng 18h và giữ lạnh 24h, thiết kế tinh xảo với logo 4U chạm khắc laze.',
    'CÓ',
    'KHÔNG',
    'CÓ'
  ];

  // Dữ liệu mẫu 2 (Thêm sản phẩm Trà mẫu để người dùng dễ hình dung nhập nhiều dòng)
  const sampleProduct2 = [
    2,
    'Trà Shan Tuyết Cổ Thụ Tà Xùa - Bạch Hạc Thượng Hạng',
    '4U-TEA-001',
    'Búp trà một tôm hai lá thu hái trên đỉnh núi cao 2.000m quanh năm sương phủ, vị ngọt hậu thanh tao.',
    'Trà & Thảo Mộc Cổ Thụ',
    50,
    650000,
    850000,
    'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80',
    'Quy cách: Hộp thiếc cao cấp 200g | Xuất xứ: Tà Xùa, Sơn La | Hạn dùng: 24 tháng | 100% tự nhiên hữu cơ',
    'Trà búp cổ thụ được các nghệ nhân bản địa sao suốt bằng tay theo phương pháp truyền thống. Nước trà vàng óng ánh mật ong, hương khói bếp mộc mạc và hậu vị ngọt sâu lưu luyến.',
    'CÓ',
    'CÓ',
    'CÓ'
  ];

  // Dữ liệu mẫu 3 (Vật phẩm Thiền & Dưỡng Sinh)
  const sampleProduct3 = [
    3,
    'Set Tinh Dầu Trầm Hương Rừng Tự Nhiên & Lư Xông Gốm',
    '4U-MED-003',
    'Tinh dầu trầm nguyên chất chưng cất tự nhiên, xoa dịu thần kinh và thanh lọc không gian thiền định.',
    'Vật Phẩm Thiền & Dưỡng Sinh',
    15,
    1850000,
    2200000,
    'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1200&q=80',
    'Dung tích: 10ml | Tặng kèm: Lư gốm Bát Tràng thủ công + 10 nụ trầm thượng hạng | Độ tuổi trầm: >15 năm',
    'Hương thơm thanh khiết của trầm tự nhiên giúp giải tỏa âu lo, cân bằng năng lượng và hỗ trợ giấc ngủ sâu. Phù hợp cho không gian thưởng trà, đọc sách và thiền định mỗi tối.',
    'CÓ',
    'KHÔNG',
    'KHÔNG'
  ];

  function formatDataRow(row, isSample = false) {
    row.height = 36;
    row.eachCell((cell, colNumber) => {
      cell.border = borderAll;
      cell.font = isSample ? fontSample : fontData;
      if (isSample) {
        cell.fill = fillSampleRow;
      } else {
        cell.fill = row.number % 2 === 0 ? fillEvenRow : fillOddRow;
      }

      // Alignment & Number format
      if (colNumber === 1 || colNumber === 3) {
        // STT, SKU
        cell.alignment = { vertical: 'middle', horizontal: 'center' };
      } else if (colNumber === 6) {
        // Stock
        cell.alignment = { vertical: 'middle', horizontal: 'right' };
        cell.numFmt = '#,##0';
      } else if (colNumber === 7 || colNumber === 8) {
        // Price, Original Price
        cell.alignment = { vertical: 'middle', horizontal: 'right' };
        cell.numFmt = '#,##0" ₫"';
      } else if ([13, 14, 15].includes(colNumber)) {
        // Badges: Featured, New Arrival, Best Seller
        cell.alignment = { vertical: 'middle', horizontal: 'center' };
      } else {
        cell.alignment = { vertical: 'middle', horizontal: 'left', wrapText: true };
      }
    });
  }

  // Thêm 3 dòng mẫu
  const r1 = s1.addRow(sampleProduct1);
  formatDataRow(r1, true);

  const r2 = s1.addRow(sampleProduct2);
  formatDataRow(r2, true);

  const r3 = s1.addRow(sampleProduct3);
  formatDataRow(r3, true);

  // Thêm 50 dòng trống sẵn sàng nhập liệu từ dòng 4 đến dòng 53
  for (let i = 4; i <= 50; i++) {
    const emptyRow = s1.addRow([
      i,  // STT tự động chạy
      '', // Tên sản phẩm
      '', // SKU
      '', // Subtitle
      '', // Category
      '', // Stock
      '', // Price
      '', // Original Price
      '', // Hero Image
      '', // Gallery
      '', // Specs
      '', // Description
      'KHÔNG', // Featured
      'KHÔNG', // New Arrival
      'KHÔNG'  // Best Seller
    ]);
    formatDataRow(emptyRow, false);
  }

  // =========================================================================
  // SHEET 2: HƯỚNG DẪN QUY ƯỚC & DANH MỤC SẢN PHẨM HỢP LỆ
  // =========================================================================
  const s2 = workbook.addWorksheet('📋 Hướng Dẫn & Danh Mục', {
    views: [{ showGridLines: true }]
  });

  s2.mergeCells('A1:D1');
  const t2 = s2.getCell('A1');
  t2.value = 'QUY ƯỚC NHẬP LIỆU & DANH MỤC CHUẨN 4U KOLLECTION';
  t2.font = fontTitle;
  t2.fill = fillHeaderDark;
  t2.alignment = { vertical: 'middle', horizontal: 'center' };
  s2.getRow(1).height = 36;

  const hRow2 = s2.getRow(3);
  hRow2.values = ['TÊN CỘT', 'TÍNH CHẤT', 'QUY TẮC NHẬP LIỆU', 'VÍ DỤ MẪU'];
  hRow2.height = 30;
  hRow2.eachCell(c => {
    c.font = fontHeader;
    c.fill = fillHeaderPurple;
    c.alignment = { vertical: 'middle', horizontal: 'center' };
    c.border = borderHeader;
  });

  s2.columns = [
    { key: 'colName', width: 28 },
    { key: 'required', width: 14 },
    { key: 'rule', width: 60 },
    { key: 'example', width: 45 }
  ];

  const guideRules = [
    ['TÊN SẢN PHẨM', 'Bắt buộc (*)', 'Tên gọi đầy đủ, viết hoa chữ cái đầu trang trọng', 'Bình Giữ Nhiệt Titanium 4U Retreat Edition'],
    ['MÃ SKU', 'Nên có', 'Mã quản lý kho duy nhất cho từng phân loại sản phẩm', '4U-ACC-005, 4U-TEA-001'],
    ['MÔ TẢ NGẮN (SUBTITLE)', 'Khuyến khích', 'Tóm tắt 1 - 2 câu nêu bật giá trị cốt lõi / tính năng nổi trội', 'Vật liệu Titanium siêu nhẹ chuẩn hàng không vũ trụ...'],
    ['PHÂN LOẠI (CATEGORY)', 'Bắt buộc (*)', 'Chọn một trong các danh mục: Trà & Thảo Mộc Cổ Thụ, Vật Phẩm Thiền & Dưỡng Sinh, Tinh Dầu & Hương Trầm, Phụ Kiện Retreat, Thời Trang Dưỡng Sinh', 'Trà & Thảo Mộc Cổ Thụ'],
    ['SỐ LƯỢNG TỒN (STOCK)', 'Bắt buộc (*)', 'Chỉ nhập số nguyên dương (hệ thống trừ dần khi có đơn hàng)', '25, 50, 100'],
    ['GIÁ BÁN (VNĐ)', 'Bắt buộc (*)', 'Giá khách thanh toán thực tế (chỉ nhập số, không nhập chữ đ)', '1280000'],
    ['GIÁ GỐC NIÊM YẾT (VNĐ)', 'Tùy chọn', 'Giá trước giảm, hệ thống tự tính % khuyến mãi gạch ngang', '1600000 (Giảm 20%)'],
    ['ẢNH ĐẠI DIỆN (HERO IMAGE)', 'Bắt buộc (*)', 'Đường dẫn link ảnh online hoặc tên file ảnh sắc nét (>=1000px)', 'https://... hoặc /uploads/binh_titanium.jpg'],
    ['BỘ SƯU TẬP ẢNH (GALLERY)', 'Khuyến khích', 'Link nhiều ảnh chi tiết hoặc link thư mục Google Drive ảnh gốc', 'Link ảnh 1, Link ảnh 2 hoặc Link Google Drive'],
    ['THÔNG SỐ KỸ THUẬT', 'Khuyến khích', 'Các thông số ngăn cách bằng dấu gạch đứng (|)', 'Dung tích: 600ml | Trọng lượng: 210g | Xuất xứ: VN'],
    ['BÀI VIẾT CHI TIẾT', 'Bắt buộc (*)', 'Mô tả chi tiết câu chuyện, nguồn gốc, công dụng và cách dùng', 'Bình giữ nhiệt Titanium cao cấp không rỉ sét...'],
    ['⭐ FEATURED', 'Bắt buộc', 'Điền "CÓ" hoặc "KHÔNG" - Đưa lên khu vực nổi bật trang chủ', 'CÓ'],
    ['✨ NEW ARRIVAL', 'Bắt buộc', 'Điền "CÓ" hoặc "KHÔNG" - Gắn huy hiệu "Hàng Mới Về"', 'KHÔNG'],
    ['🔥 BEST SELLER', 'Bắt buộc', 'Điền "CÓ" hoặc "KHÔNG" - Gắn huy hiệu "Bán Chạy Nhất"', 'CÓ']
  ];

  guideRules.forEach(r => {
    const row = s2.addRow(r);
    row.height = 28;
    row.eachCell((cell, colNumber) => {
      cell.border = borderAll;
      cell.font = fontData;
      if (colNumber === 2) {
        cell.font = { name: 'Segoe UI', size: 10, bold: true, color: { argb: r[1].includes('*') ? 'FFDC2626' : 'FF059669' } };
        cell.alignment = { vertical: 'middle', horizontal: 'center' };
      } else {
        cell.alignment = { vertical: 'middle', horizontal: 'left', wrapText: true };
      }
    });
  });

  // Save files
  const outputPath = path.join(__dirname, '../kollection4u-update.xlsx');
  const backupPath = path.join(__dirname, 'kollection4u-update.xlsx');

  await workbook.xlsx.writeFile(outputPath);
  await workbook.xlsx.writeFile(backupPath);

  console.log(`✅ Đã xuất file Excel kollection4u-update.xlsx thành công tại:`);
  console.log(`👉 ${outputPath}`);
  console.log(`👉 ${backupPath}`);
}

generateMultiProductExcelTemplate().catch(err => {
  console.error('❌ Lỗi khi tạo file Excel:', err);
  process.exit(1);
});
