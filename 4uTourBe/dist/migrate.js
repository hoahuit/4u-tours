"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.migrate = void 0;
const prisma_1 = require("./lib/prisma");
const dotenv = __importStar(require("dotenv"));
const seed_10_tours_1 = require("./seed-10-tours");
const seed_destinations_1 = require("./seed-destinations");
dotenv.config();
async function migrate(args) {
    if (args.includes('--clean') || args.includes('--rebuild')) {
        console.log('🧹 Cleaning existing records from all 14 tables...');
        await prisma_1.prisma.tour.deleteMany();
        await prisma_1.prisma.booking.deleteMany();
        await prisma_1.prisma.consultation.deleteMany();
        await prisma_1.prisma.blog.deleteMany();
        await prisma_1.prisma.destination.deleteMany();
        await prisma_1.prisma.menuCategory.deleteMany();
        await prisma_1.prisma.about.deleteMany();
        await prisma_1.prisma.setting.deleteMany();
        await prisma_1.prisma.faq.deleteMany();
        await prisma_1.prisma.partner.deleteMany();
        await prisma_1.prisma.promotion.deleteMany();
        await prisma_1.prisma.service.deleteMany();
        await prisma_1.prisma.teamMember.deleteMany();
        await prisma_1.prisma.testimonial.deleteMany();
    }
    console.log('🌱 Seeding sample records into MySQL via Prisma...');
    try {
        for (const t of seed_10_tours_1.SEED_10_TOURS) {
            await prisma_1.prisma.tour.upsert({
                where: { slug: t.slug },
                update: {},
                create: t,
            });
        }
        console.log('  [1/15] Seeded Tours (10 luxury retreat tours)');
        for (const d of seed_destinations_1.SEED_DESTINATIONS) {
            await prisma_1.prisma.destination.upsert({
                where: { slug: d.slug },
                update: {},
                create: d,
            });
        }
        console.log('  [2/15] Seeded Destinations (20 destination regions)');
        const menuCatCount = await prisma_1.prisma.menuCategory.count();
        if (menuCatCount === 0) {
            const seedCategories = [
                // 1. Fixed Top Badges (Hàng trên menu cố định)
                { name: 'Retreats ĐỘC QUYỀN', slug: 'doc-quyen', parentSlug: null, menuType: 'fixed_top', orderIndex: 1, icon: 'Crown', color: '#00ff15ff', iconColor: '#facc15' },
                { name: 'Sắp Khởi hành', slug: 'sap-khoi-hanh', parentSlug: null, menuType: 'fixed_top', orderIndex: 2, icon: 'Calendar', color: '#ffffff' },
                { name: 'KHÔNG THỂ BỎ LỠ', slug: 'khong-the-bo-lo', parentSlug: null, menuType: 'fixed_top', orderIndex: 3, icon: 'Flame', color: '#ffffff' },
                { name: 'Ưu đãi GIỜ CHÓT', slug: 'uu-dai-gio-chot', parentSlug: null, menuType: 'fixed_top', orderIndex: 4, icon: 'Zap', color: '#ffffff' },
                // 2. Main Mega Menu Categories (Hàng dưới)
                { name: 'Series Retreat', slug: 'series-retreat', parentSlug: null, menuType: 'mega_menu', orderIndex: 1, icon: 'Leaf', color: '#ffffff' },
                { name: 'Khám Phá Điểm Đến', slug: 'diem-den', parentSlug: null, menuType: 'mega_menu', orderIndex: 2, icon: 'Compass', color: '#ffffff' },
                { name: '101 Điều Hay', slug: 'dieu-hay', parentSlug: null, menuType: 'mega_menu', orderIndex: 3, icon: 'BookOpen', color: '#ffffff' },
                { name: 'Kollection 4U', slug: 'kollection-4u', parentSlug: null, menuType: 'mega_menu', orderIndex: 4, icon: 'Sparkles', color: '#ffffff' },
                { name: 'Vì Sao Chọn 4U?', slug: 'vi-sao-chon-4u', parentSlug: null, menuType: 'mega_menu', orderIndex: 5, icon: 'Star', color: '#ffffff' },
                // 3. Submenu Items for Series Retreat
                { name: 'Retreat Chữa Lành', slug: 'chua-lanh', parentSlug: 'series-retreat', menuType: 'mega_menu', orderIndex: 1, icon: 'Heart', color: '#4ade80', description: 'Chữa lành Thân - Tâm - Trí giữa thiên nhiên' },
                { name: 'Retreat Bảo Tồn', slug: 'bao-ton', parentSlug: 'series-retreat', menuType: 'mega_menu', orderIndex: 2, icon: 'Shield', color: '#38bdf8', description: 'Bảo tồn rừng nguyên sinh & hệ sinh thái' },
                { name: 'Retreat Thiên Nhiên', slug: 'thien-nhien', parentSlug: 'series-retreat', menuType: 'mega_menu', orderIndex: 3, icon: 'Leaf', color: '#facc15', description: 'Hòa mình cùng non xanh nước biếc' },
                { name: 'Retreat Thiện Nguyện', slug: 'thien-nguyen', parentSlug: 'series-retreat', menuType: 'mega_menu', orderIndex: 4, icon: 'Sparkles', color: '#f472b6', description: 'Gắn kết yêu thương và sẻ chia cộng đồng' },
                // 4. Submenu Items for Khám Phá Điểm Đến
                { name: 'Miền Bắc', slug: 'bac', parentSlug: 'diem-den', menuType: 'mega_menu', orderIndex: 1, icon: 'Compass', color: '#4ade80', description: 'Vẻ đẹp hùng vĩ ngút ngàn non nước miền Bắc' },
                { name: 'Miền Trung', slug: 'trung', parentSlug: 'diem-den', menuType: 'mega_menu', orderIndex: 2, icon: 'Compass', color: '#38bdf8', description: 'Di sản cổ kính và bãi biển nguyên sơ miền Trung' },
                { name: 'Miền Nam', slug: 'nam', parentSlug: 'diem-den', menuType: 'mega_menu', orderIndex: 3, icon: 'Compass', color: '#facc15', description: 'Miền sông nước thanh bình & đảo ngọc phương Nam' },
                // 5. Submenu Items for 101 Điều Hay
                { name: 'Cẩm Nang Tĩnh Dưỡng & Thiền Trà', slug: 'cam-nang-tinh-duong', parentSlug: 'dieu-hay', menuType: 'mega_menu', orderIndex: 1, icon: 'BookOpen', color: '#38bdf8', description: 'Bí quyết phục hồi năng lượng thân tâm' },
                { name: 'Bản Đồ Năng Lượng Chữa Lành', slug: 'ban-do-nang-luong', parentSlug: 'dieu-hay', menuType: 'mega_menu', orderIndex: 2, icon: 'BookOpen', color: '#facc15', description: 'Khám phá các tọa độ địa linh Việt Nam' },
                { name: 'Câu Chuyện Hành Trình Khách Hàng', slug: 'cau-chuyen-khach-hang', parentSlug: 'dieu-hay', menuType: 'mega_menu', orderIndex: 3, icon: 'BookOpen', color: '#f472b6', description: 'Chia sẻ chân thực từ những chuyến đi' },
                // 6. Submenu Items for Kollection 4U
                { name: 'Trà & Thảo Mộc Cổ Thụ', slug: 'tra-thao-moc', parentSlug: 'kollection-4u', menuType: 'mega_menu', orderIndex: 1, icon: 'Leaf', color: '#4ade80', description: 'Trà Shan Tuyết, Trà Sen Tây Hồ' },
                { name: 'Nến Thơm & Tinh Dầu Trầm', slug: 'nen-thom-tinh-dau', parentSlug: 'kollection-4u', menuType: 'mega_menu', orderIndex: 2, icon: 'Sparkles', color: '#facc15', description: 'Hương thơm an định tinh thần' },
                { name: 'Thiền Phục Linen Hữu Cơ', slug: 'thien-phuc-linen', parentSlug: 'kollection-4u', menuType: 'mega_menu', orderIndex: 3, icon: 'Sparkles', color: '#38bdf8', description: 'Trang phục thoáng mát tự nhiên' },
                { name: 'Phụ Kiện Du Lịch Thủ Công', slug: 'phu-kien-du-lich', parentSlug: 'kollection-4u', menuType: 'mega_menu', orderIndex: 4, icon: 'Sparkles', color: '#f472b6', description: 'Túi da canvas, bình giữ nhiệt gốm sứ' },
                // 7. Submenu Items for Vì Sao Chọn 4U?
                { name: 'Triết Lý Thiết Kế Hành Trình', slug: 'triet-ly-thiet-ke', parentSlug: 'vi-sao-chon-4u', menuType: 'mega_menu', orderIndex: 1, icon: 'Star', color: '#e5c158', description: 'Định nghĩa chuẩn mực nghỉ dưỡng thượng lưu' },
                { name: 'Đội Ngũ Chuyên Gia & Trợ Lý Riêng', slug: 'doi-ngu-chuyen-gia', parentSlug: 'vi-sao-chon-4u', menuType: 'mega_menu', orderIndex: 2, icon: 'Star', color: '#4ade80', description: 'Đồng hành tận tâm trên mọi cung đường' },
                { name: 'Cam Kết Bảo Tồn & Bền Vững', slug: 'cam-ket-ben-vung', parentSlug: 'vi-sao-chon-4u', menuType: 'mega_menu', orderIndex: 3, icon: 'Star', color: '#38bdf8', description: 'Chung tay gìn giữ thiên nhiên và di sản' }
            ];
            for (const cat of seedCategories) {
                await prisma_1.prisma.menuCategory.create({ data: cat });
            }
            console.log('  [13/15] Seeded MenuCategories (26 full menu items)');
        }
        const prodCount = await prisma_1.prisma.product.count();
        if (prodCount === 0) {
            const seedProducts = [
                {
                    slug: 'tra-sen-bach-diep-tay-ho-thuong-hang',
                    title: 'Trà Sen Bách Diệp Tây Hồ Thượng Hạng',
                    subtitle: 'Tuyển chọn từ búp sen trăm cánh Tây Hồ ngậm sương sớm, ướp cùng trà Shan Tuyết cổ thụ.',
                    category: 'Trà & Thảo Mộc',
                    sku: '4U-TEA-001',
                    price: 850000,
                    originalPrice: 1100000,
                    stock: 45,
                    heroImage: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80',
                    gallery: JSON.stringify([
                        'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80',
                        'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1200&q=80'
                    ]),
                    description: 'Hộp trà sen Bách Diệp độc bản thuộc Kollection 4U là tuyệt tác hội tụ tinh hoa đất trời Thăng Long. Từng bông sen được hái trước bình minh khi hương thơm đọng lại tinh khiết nhất, kết hợp vị chát dịu ngọt hậu của búp trà Shan Tuyết cổ thụ Hà Giang.',
                    specifications: 'Trọng lượng: 100g (10 búp sen sấy thăng hoa) | Hạn sử dụng: 12 tháng | Xuất xứ: Tây Hồ, Hà Nội | Bảo quản: Nơi khô ráo thoáng mát',
                    isFeatured: true,
                    isBestSeller: true,
                    isNewArrival: false,
                    rating: 5.0,
                    reviewsCount: 28
                },
                {
                    slug: 'nen-thom-go-tram-tinh-lang-thien-tam',
                    title: 'Nến Thơm Gỗ Trầm & Hoàng Đàn Tĩnh Tâm',
                    subtitle: 'Tinh dầu trầm hương nguyên chất và sáp cọ tự nhiên giúp thanh lọc không gian và an định tâm trí.',
                    category: 'Nến Thơm & Tinh Dầu',
                    sku: '4U-CND-002',
                    price: 680000,
                    originalPrice: 850000,
                    stock: 60,
                    heroImage: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1200&q=80',
                    gallery: JSON.stringify([
                        'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1200&q=80',
                        'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=1200&q=80'
                    ]),
                    description: 'Nến thơm thủ công đúc khuôn sứ nghệ nhân Bát Tràng. Nốt hương ấm áp của Trầm Hương Khánh Hòa quyện cùng gỗ Hoàng Đàn và chút thanh mát của Vỏ Quế giúp thư giãn sâu sau ngày dài.',
                    specifications: 'Trọng lượng sáp: 220g | Thời gian cháy: 50-55 giờ | Thành phần: Sáp cọ hữu cơ, Tinh dầu trầm hương, Bấc gỗ tự nhiên',
                    isFeatured: true,
                    isBestSeller: false,
                    isNewArrival: true,
                    rating: 4.9,
                    reviewsCount: 19
                },
                {
                    slug: 'ao-choang-thien-linen-organic-tu-nhien',
                    title: 'Áo Choàng Thiền & Dưỡng Sinh Linen Organic',
                    subtitle: 'Dệt từ 100% sợi gai dầu và sợi lanh tự nhiên, thoáng khí, mềm mại và thân thiện làn da.',
                    category: 'Trang Phục Tĩnh Dưỡng',
                    sku: '4U-CLO-003',
                    price: 1450000,
                    originalPrice: 1800000,
                    stock: 30,
                    heroImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
                    gallery: JSON.stringify([
                        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
                        'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1200&q=80'
                    ]),
                    description: 'Thiết kế dáng suông tối giản mang âm hưởng thiền định phương Đông, phù hợp cho các buổi thiền hành, yoga sớm mai hoặc thư giãn tĩnh dưỡng tại các khu nghỉ dưỡng retreat.',
                    specifications: 'Chất liệu: 100% Premium Linen Organic | Màu sắc: Trắng Ngà / Xanh Rêu Mộc / Nâu Đất | Size: Freesize (Phù hợp 45kg - 75kg)',
                    isFeatured: true,
                    isBestSeller: true,
                    isNewArrival: false,
                    rating: 5.0,
                    reviewsCount: 34
                },
                {
                    slug: 'set-tinh-dau-chua-lanh-khuech-tan-da-khoang',
                    title: 'Set Tinh Dầu & Đá Khoáng Khuếch Tán Năng Lượng',
                    subtitle: 'Hộp đá thạch anh tự nhiên kèm 3 lọ tinh dầu trị liệu: Oải hương, Cam ngọt & Xô thơm.',
                    category: 'Nến Thơm & Tinh Dầu',
                    sku: '4U-OIL-004',
                    price: 920000,
                    originalPrice: 1200000,
                    stock: 50,
                    heroImage: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1200&q=80',
                    gallery: JSON.stringify([
                        'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1200&q=80'
                    ]),
                    description: 'Phương pháp khuếch tán hương thơm không nhiệt bằng đá thạch anh tự nhiên giúp bảo tồn trọn vẹn đặc tính trị liệu của tinh dầu nguyên chất, hỗ trợ cải thiện giấc ngủ và cân bằng cảm xúc.',
                    specifications: 'Bộ gồm: 1 Bát thủy tinh chịu lực, 350g Đá thạch anh thô, 3 chai tinh dầu 10ml | Hạn sử dụng: 3 năm',
                    isFeatured: false,
                    isBestSeller: false,
                    isNewArrival: true,
                    rating: 4.8,
                    reviewsCount: 15
                },
                {
                    slug: 'binh-giu-nhiet-titanium-khac-ten-doc-ban',
                    title: 'Bình Giữ Nhiệt Titanium 4U Retreat Edition',
                    subtitle: 'Vật liệu Titanium siêu nhẹ chuẩn hàng không vũ trụ, giữ trọn hương vị trà và nước ion kiềm.',
                    category: 'Phụ Kiện Du Lịch',
                    sku: '4U-ACC-005',
                    price: 1280000,
                    originalPrice: 1600000,
                    stock: 25,
                    heroImage: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=1200&q=80',
                    gallery: JSON.stringify([
                        'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=1200&q=80'
                    ]),
                    description: 'Bình giữ nhiệt Titanium cao cấp không rỉ sét, không phản ứng hóa học với axit hữu cơ trong trà hay nước ép. Giữ nóng 18h và giữ lạnh 24h, thiết kế tinh xảo với logo 4U chạm khắc laze.',
                    specifications: 'Dung tích: 600ml | Trọng lượng: 210g | Chất liệu: 99.8% Pure Titanium | Tặng kèm túi vải nhung chống xước',
                    isFeatured: true,
                    isBestSeller: true,
                    isNewArrival: false,
                    rating: 5.0,
                    reviewsCount: 42
                },
                {
                    slug: 'goi-chum-thao-duoc-mat-co-vai-ngai-cuu',
                    title: 'Gối Chườm Thảo Dược Thư Giãn Mắt & Cổ Vai Gáy',
                    subtitle: 'Thảo mộc tự nhiên: Ngải cứu, quế chi, hồi hương và hạt củ cải giúp giảm mỏi mắt tức thì.',
                    category: 'Trà & Thảo Mộc',
                    sku: '4U-HEA-006',
                    price: 390000,
                    originalPrice: 500000,
                    stock: 80,
                    heroImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
                    gallery: JSON.stringify([
                        'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80'
                    ]),
                    description: 'Gối thảo dược tự nhiên chườm nóng (dùng lò vi sóng) hoặc chườm lạnh. Hương thơm dịu ngọt của cây cỏ thiên nhiên làm dịu các cơ vùng mắt và giảm căng thẳng sau nhiều giờ làm việc.',
                    specifications: 'Kích thước: 22 x 10 cm | Vỏ gối: Lụa tơ tằm tháo rời giặt được | Ruột: 100% Thảo dược tự nhiên sấy khô',
                    isFeatured: false,
                    isBestSeller: false,
                    isNewArrival: true,
                    rating: 4.9,
                    reviewsCount: 16
                }
            ];
            for (const p of seedProducts) {
                await prisma_1.prisma.product.create({ data: p });
            }
            console.log('  [14/15] Seeded Products (6 items)');
        }
        const userCount = await prisma_1.prisma.user.count();
        if (userCount === 0) {
            const bcrypt = require('bcryptjs');
            const seedUsers = [
                {
                    username: 'admin',
                    email: 'admin@4utours.com',
                    password: await bcrypt.hash('123', 10),
                    fullName: 'Quản Trị Viên Tối Cao',
                    role: 'superadmin',
                    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
                    isActive: true,
                    createdAt: new Date().toISOString()
                },
                {
                    username: 'manager',
                    email: 'manager@4utours.com',
                    password: await bcrypt.hash('Manager@123', 10),
                    fullName: 'Trưởng Phòng Điều Hành',
                    role: 'manager',
                    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
                    isActive: true,
                    createdAt: new Date().toISOString()
                },
                {
                    username: 'consultant',
                    email: 'consultant@4utours.com',
                    password: await bcrypt.hash('Consultant@123', 10),
                    fullName: 'Chuyên Viên Tư Vấn 4U',
                    role: 'consultant',
                    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
                    isActive: true,
                    createdAt: new Date().toISOString()
                },
                {
                    username: 'editor',
                    email: 'editor@4utours.com',
                    password: await bcrypt.hash('Editor@123', 10),
                    fullName: 'Biên Tập Viên Nội Dung',
                    role: 'editor',
                    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
                    isActive: true,
                    createdAt: new Date().toISOString()
                }
            ];
            for (const u of seedUsers) {
                await prisma_1.prisma.user.create({ data: u });
            }
            console.log('  [15/16] Seeded Users (4 RBAC accounts: admin, manager, consultant, editor)');
        }
        const tplCount = await prisma_1.prisma.landingSectionTemplate.count();
        if (tplCount === 0) {
            const { SEED_DEFAULT_LANDING_SECTION_TEMPLATES } = require('./controllers/landing-section-template.controller');
            for (const t of SEED_DEFAULT_LANDING_SECTION_TEMPLATES) {
                await prisma_1.prisma.landingSectionTemplate.create({ data: t });
            }
            console.log('  [16/16] Seeded LandingSectionTemplates (3 default section templates)');
        }
        console.log('✨ Seeded sample rows into all tables via Prisma!');
    }
    catch (err) {
        console.warn('Seed warning:', err);
    }
    finally {
        await prisma_1.prisma.$disconnect();
        process.exit(0);
    }
}
exports.migrate = migrate;
migrate(process.argv).catch(err => {
    console.error('Cannot migrate database schema', err);
    process.exit(1);
});
//# sourceMappingURL=migrate.js.map