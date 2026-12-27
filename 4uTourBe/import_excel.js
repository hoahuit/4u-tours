const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '.env') });

async function runImport() {
  // Use compiled dist services
  let importToursFromExcel, importProductsFromExcel;
  try {
    const services = require('./dist/services');
    importToursFromExcel = services.importToursFromExcel;
    importProductsFromExcel = services.importProductsFromExcel;
  } catch (e) {
    console.error('⚠️ Chưa biên dịch file dist. Vui lòng chạy "npm run build" trước khi import.', e);
    process.exit(1);
  }

  const args = process.argv.slice(2);
  const doTours = args.includes('--tours') || args.includes('-t') || args.includes('--all') || args.length === 0;
  const doProducts = args.includes('--products') || args.includes('-p') || args.includes('--all') || args.length === 0;

  console.log('====================================================');
  console.log('🚀 4U RETREAT - TIẾN HÀNH IMPORT DỮ LIỆU TỪ FILE EXCEL');
  console.log('====================================================');

  if (doTours) {
    console.log('\n🌿 [1/2] Đang đọc và import Tours từ "tour-update.xlsx"...');
    try {
      const tourRes = await importToursFromExcel();
      console.log(`✅ Hoàn thành import Tours!`);
      console.log(`   - Tổng số tour đã xử lý: ${tourRes.importedCount}`);
      console.log(`   - Tạo mới: ${tourRes.createdCount}`);
      console.log(`   - Cập nhật: ${tourRes.updatedCount}`);
      tourRes.items.forEach(t => {
        console.log(`   • [${t.action.toUpperCase()}] ID: ${t.id} | Slug: ${t.slug} | Title: "${t.title}"`);
      });
      if (tourRes.errors.length > 0) {
        console.warn(`   ⚠️ Có ${tourRes.errors.length} cảnh báo/lỗi:`, tourRes.errors);
      }
    } catch (err) {
      console.error('❌ Lỗi khi import Tours:', err.message || err);
    }
  }

  if (doProducts) {
    console.log('\n🛍️ [2/2] Đang đọc và import Sản phẩm từ "kollection4u-update.xlsx"...');
    try {
      const prodRes = await importProductsFromExcel();
      console.log(`✅ Hoàn thành import Sản phẩm Kollection!`);
      console.log(`   - Tổng số sản phẩm đã xử lý: ${prodRes.importedCount}`);
      console.log(`   - Tạo mới: ${prodRes.createdCount}`);
      console.log(`   - Cập nhật: ${prodRes.updatedCount}`);
      prodRes.items.forEach(p => {
        console.log(`   • [${p.action.toUpperCase()}] ID: ${p.id} | Slug: ${p.slug} | Title: "${p.title}"`);
      });
      if (prodRes.errors.length > 0) {
        console.warn(`   ⚠️ Có ${prodRes.errors.length} cảnh báo/lỗi:`, prodRes.errors);
      }
    } catch (err) {
      console.error('❌ Lỗi khi import Sản phẩm:', err.message || err);
    }
  }

  console.log('\n====================================================');
  console.log('✨ TẤT CẢ TIẾN TRÌNH IMPORT ĐÃ HOÀN TẤT!');
  console.log('====================================================');
  process.exit(0);
}

runImport().catch(err => {
  console.error('Lỗi nghiêm trọng:', err);
  process.exit(1);
});
