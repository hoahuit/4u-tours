"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CATEGORY_SLUGS = exports.REVIEWS = exports.FAQS = exports.ITINERARY_DAYS = exports.KHOANG_DUNG_TOUR = void 0;
const client_1 = require("@prisma/client");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const prisma = new client_1.PrismaClient();
exports.KHOANG_DUNG_TOUR = {
    slug: 'khoang-dung-chau-doc-3n2d-retreat',
    title: 'Khoảng Dừng',
    subtitle: 'Tạm gác những Xô bồ thường nhật để sống chậm lại giữa Châu Đốc, An Giang an yên',
    category: 'chua-lanh',
    categories: JSON.stringify([
        'chua-lanh', 'thien-nhien', 'bao-ton', 'doc-quyen', 'hot',
        'sap-khoi-hanh', 'khong-the-bo-lo', 'nam', 'uu-dai-gio-chot', 'Wellness'
    ]),
    country: 'Việt Nam',
    city: 'Châu Đốc',
    duration: '3 ngày 2 đêm',
    durationDays: 3,
    airline: 'Không có',
    hotel: 'Victoria Núi Sam Lodge',
    transportation: 'Xe 45 chỗ',
    price: 6990000,
    originalPrice: 9210000,
    childPrice: 6990000,
    infantPrice: 3495000,
    cost: 5474231,
    marginPercent: 40.5,
    promotionPercent: 24.1,
    group3Percent: 27,
    group5Percent: 30,
    childDiscountPercent: 0,
    infantDiscountPercent: 50,
    vatPercent: 8,
    adultNote: '-',
    childNote: 'Từ 6 đến dưới 12 tuổi',
    infantNote: 'Dưới 6 tuổi',
    bookingPolicyNotes: '-',
    rating: 5.0,
    reviewsCount: 3,
    isHot: true,
    isFeatured: true,
    isExclusive: true,
    isCustomer: false,
    isAdminApproved: true,
    seriesType: 'chua-lanh',
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&auto=format&fit=crop',
    destinationMap: 'https://maps.app.goo.gl/Bh3t18tBKJBM2iop6',
    landingSectionTemplateId: null,
    highlights: JSON.stringify([
        'Đắm mình giữa Thiên nhiên nguyên sơ và tận hưởng sự Bình yên của miền Tây',
        'Lướt nhẹ qua những Dòng nước tĩnh lặng, nơi mọi Nhịp sống dường như chậm lại',
        'Bước chậm giữa Thiên nhiên để đón nhận Khung cảnh rộng mở từ trên cao',
        'Trải nghiệm Thiền tĩnh lặng đón Bình minh và nạp lại Năng lượng'
    ]),
    included: JSON.stringify([
        'Phương tiện di chuyển từ Tp. HCM đến Châu Đốc và ngược lại',
        'Chỗ nghỉ nằm trong lòng Thiên nhiên yên bình tại Victoria Núi Sam',
        'Các Bữa ăn thanh đạm đầy đủ Dinh dưỡng',
        'Workshop và Chia sẻ “Chữa lành"',
        'Vé vào cổng tại các điểm Tham quan',
        'Giảng viên thuộc Sivananda Yoga chia sẻ về các Chủ đề Sức khoẻ',
        'Khăn lạnh, nước uống trên xe',
        'Bảo hiểm Du lịch cho Hành trình'
    ]),
    excluded: JSON.stringify([
        'Chi phí cá nhân ngoài Chương trình'
    ]),
    notes: JSON.stringify([
        'Trang phục lịch sự, thoải mái khi tham gia Trải nghiệm Yoga & Thiền định'
    ]),
    travelTips: JSON.stringify([
        'Trang phục lịch sự, thoải mái khi tham gia Trải nghiệm Yoga & Thiền định'
    ]),
    departureDates: JSON.stringify(['23/10/2026']),
    gallery: JSON.stringify([
        'https://www.dropbox.com/scl/fo/nrbubab5nd114a4inv2u1/AOXitR9gWrQJUNlp_mTmEfA?rlkey=yewtv5p9j1rwz7yl5b19gx2z4&dl=0'
    ]),
    itinerary: JSON.stringify([
        {
            day: 1,
            dayNumber: 1,
            title: 'Khởi hành đến Châu Đốc',
            description: 'Cùng nhau tìm hiểu: "Ta đang cần Khoảng dừng cho điều gì?" trên Hành trình đến Châu Đốc',
            activities: [
                'Tham quan Thánh đường Mubarak, Chùa Tây An, Chùa Bà',
                'Tìm hiểu về Giá trị của Vải "Lãnh Mỹ A", được làm bởi Tay nghề Thủ công độc bản',
                'Đón Hoàng hôn tại Victoria Nui Sam',
                'Trải nghiệm Xe lôi dạo quanh các Điểm tham quan nổi tiếng'
            ],
            transport: 'Xe 45 chỗ',
            orderIndex: 1
        },
        {
            day: 2,
            dayNumber: 2,
            title: 'Khoảng dừng',
            description: 'Đón ngày mới tràn đầy Năng lượng',
            activities: [
                'Cảm nhận Bình yên từ bên trong qua Trải nghiệm Thiền tĩnh lặng',
                'Trải nghiệm Kết nối Thiên nhiên qua Hiking Núi Sam',
                'Tham gia Workshop "Làm Sao để Giải Tỏa Stress?"',
                'Dành cho mình Khoảng lặng để chia sẻ "Chữa lành": "Nỗi sợ nào luôn đeo bám Ta mỗi ngày?"'
            ],
            transport: 'Xe 45 chỗ',
            orderIndex: 2
        },
        {
            day: 3,
            dayNumber: 3,
            title: 'Trở về',
            description: 'Về với Tinh thần tươi mới',
            activities: [
                'Đón Bình an qua Thiền hành',
                'Trải nghiệm di chuyển bằng Xuồng Ba lá xuyên Rừng Tràm Trà Sư xanh mát',
                'Kết thúc chương trình, hẹn gặp lại trong Hành trình tiếp theo.'
            ],
            transport: 'Xe 45 chỗ',
            orderIndex: 3
        }
    ]),
    faq: JSON.stringify([
        {
            question: 'Tôi chưa từng tập Yoga hay Thiền định thì có tham gia được không?',
            answer: 'Hoàn toàn được. Các buổi thực hành Thiền và Yoga tại 4U Retreat được thiết kế với cường độ nhẹ nhàng, dành cho mọi đối tượng từ người mới bắt đầu đến người đã có kinh nghiệm, có sự hướng dẫn tận tình từ chuyên gia Sivananda Yoga.'
        },
        {
            question: 'Chế độ ăn uống trong suốt hành trình như thế nào?',
            answer: 'Chế độ ăn trong hành trình được thiết kế theo hướng thanh đạm, dinh dưỡng thực dưỡng lành mạnh từ nguyên liệu tươi ngon hữu cơ địa phương, hỗ trợ thanh lọc cơ thể tối đa.'
        },
        {
            question: 'Tôi có thể đi một mình được không?',
            answer: 'Chắc chắn rồi! Rất nhiều thành viên tham gia 4U Retreat đi một mình để tìm kiếm không gian tĩnh lặng cho bản thân và kết nối với những người bạn đồng điệu mới.'
        },
        {
            question: 'Cần chuẩn bị những gì trước chuyến đi?',
            answer: 'Quý khách nên chuẩn bị trang phục co giãn thoải mái, lịch sự để thiền/yoga, giày thể thao/hiking êm chân, bình nước cá nhân và một tâm thế rộng mở đón nhận.'
        }
    ]),
    reviews: JSON.stringify([
        {
            authorName: 'Nguyễn Thanh Hà',
            name: 'Nguyễn Thanh Hà',
            rating: 5,
            comment: 'Chuyến đi tuyệt vời giúp tôi buông bỏ hoàn toàn những áp lực công việc hàng ngày. Không gian Victoria Núi Sam và rừng tràm Trà Sư đem lại cảm giác bình yên khó tả.',
            avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop'
        },
        {
            authorName: 'Trần Minh Quân',
            name: 'Trần Minh Quân',
            rating: 5,
            comment: 'Lần đầu tiên trải nghiệm thiền đón bình minh trên đỉnh núi, cảm giác nạp lại trọn vẹn năng lượng cho cả thân và tâm. Cảm ơn đội ngũ 4U Wellness rất chu đáo!',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop'
        },
        {
            authorName: 'Lê Ngọc Bích',
            name: 'Lê Ngọc Bích',
            rating: 5,
            comment: 'Một chuyến đi đúng nghĩa "Khoảng Dừng". Mọi thứ từ chỗ nghỉ, bữa ăn đến các buổi chia sẻ đều rất tinh tế và sâu lắng.',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop'
        }
    ])
};
exports.ITINERARY_DAYS = [
    {
        dayNumber: 1,
        title: 'Khởi hành đến Châu Đốc',
        description: 'Cùng nhau tìm hiểu: "Ta đang cần Khoảng dừng cho điều gì?" trên Hành trình đến Châu Đốc',
        activities: JSON.stringify([
            'Tham quan Thánh đường Mubarak, Chùa Tây An, Chùa Bà',
            'Tìm hiểu về Giá trị của Vải "Lãnh Mỹ A", được làm bởi Tay nghề Thủ công độc bản',
            'Đón Hoàng hôn tại Victoria Nui Sam',
            'Trải nghiệm Xe lôi dạo quanh các Điểm tham quan nổi tiếng'
        ]),
        transport: 'Xe 45 chỗ',
        attractions: 'Thánh đường Mubarak, Chùa Tây An, Chùa Bà, Victoria Nui Sam',
        orderIndex: 1
    },
    {
        dayNumber: 2,
        title: 'Khoảng dừng',
        description: 'Đón ngày mới tràn đầy Năng lượng',
        activities: JSON.stringify([
            'Cảm nhận Bình yên từ bên trong qua Trải nghiệm Thiền tĩnh lặng',
            'Trải nghiệm Kết nối Thiên nhiên qua Hiking Núi Sam',
            'Tham gia Workshop "Làm Sao để Giải Tỏa Stress?"',
            'Dành cho mình Khoảng lặng để chia sẻ "Chữa lành": "Nỗi sợ nào luôn đeo bám Ta mỗi ngày?"'
        ]),
        transport: 'Xe 45 chỗ',
        attractions: 'Núi Sam, Victoria Nui Sam',
        orderIndex: 2
    },
    {
        dayNumber: 3,
        title: 'Trở về',
        description: 'Về với Tinh thần tươi mới',
        activities: JSON.stringify([
            'Đón Bình an qua Thiền hành',
            'Trải nghiệm di chuyển bằng Xuồng Ba lá xuyên Rừng Tràm Trà Sư xanh mát',
            'Kết thúc chương trình, hẹn gặp lại trong Hành trình tiếp theo.'
        ]),
        transport: 'Xe 45 chỗ',
        attractions: 'Rừng Tràm Trà Sư',
        orderIndex: 3
    }
];
exports.FAQS = [
    {
        question: 'Tôi chưa từng tập Yoga hay Thiền định thì có tham gia được không?',
        answer: 'Hoàn toàn được. Các buổi thực hành Thiền và Yoga tại 4U Retreat được thiết kế với cường độ nhẹ nhàng, dành cho mọi đối tượng từ người mới bắt đầu đến người đã có kinh nghiệm, có sự hướng dẫn tận tình từ chuyên gia Sivananda Yoga.',
        orderIndex: 1
    },
    {
        question: 'Chế độ ăn uống trong suốt hành trình như thế nào?',
        answer: 'Chế độ ăn trong hành trình được thiết kế theo hướng thanh đạm, dinh dưỡng thực dưỡng lành mạnh từ nguyên liệu tươi ngon hữu cơ địa phương, hỗ trợ thanh lọc cơ thể tối đa.',
        orderIndex: 2
    },
    {
        question: 'Tôi có thể đi một mình được không?',
        answer: 'Chắc chắn rồi! Rất nhiều thành viên tham gia 4U Retreat đi một mình để tìm kiếm không gian tĩnh lặng cho bản thân và kết nối với những người bạn đồng điệu mới.',
        orderIndex: 3
    },
    {
        question: 'Cần chuẩn bị những gì trước chuyến đi?',
        answer: 'Quý khách nên chuẩn bị trang phục co giãn thoải mái, lịch sự để thiền/yoga, giày thể thao/hiking êm chân, bình nước cá nhân và một tâm thế rộng mở đón nhận.',
        orderIndex: 4
    }
];
exports.REVIEWS = [
    {
        authorName: 'Nguyễn Thanh Hà',
        rating: 5,
        comment: 'Chuyến đi tuyệt vời giúp tôi buông bỏ hoàn toàn những áp lực công việc hàng ngày. Không gian Victoria Núi Sam và rừng tràm Trà Sư đem lại cảm giác bình yên khó tả.',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop',
        createdAt: '15/08/2026',
        orderIndex: 1
    },
    {
        authorName: 'Trần Minh Quân',
        rating: 5,
        comment: 'Lần đầu tiên trải nghiệm thiền đón bình minh trên đỉnh núi, cảm giác nạp lại trọn vẹn năng lượng cho cả thân và tâm. Cảm ơn đội ngũ 4U Wellness rất chu đáo!',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop',
        createdAt: '20/08/2026',
        orderIndex: 2
    },
    {
        authorName: 'Lê Ngọc Bích',
        rating: 5,
        comment: 'Một chuyến đi đúng nghĩa "Khoảng Dừng". Mọi thứ từ chỗ nghỉ, bữa ăn đến các buổi chia sẻ đều rất tinh tế và sâu lắng.',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop',
        createdAt: '28/08/2026',
        orderIndex: 3
    }
];
exports.CATEGORY_SLUGS = [
    'chua-lanh', 'thien-nhien', 'bao-ton', 'doc-quyen', 'hot',
    'sap-khoi-hanh', 'khong-the-bo-lo', 'nam', 'uu-dai-gio-chot', 'Wellness'
];
async function seedKhoangDung() {
    console.log('🌿 Đang nạp dữ liệu tour "Khoảng Dừng" vào Database...');
    try {
        let tour = await prisma.tour.findUnique({
            where: { slug: exports.KHOANG_DUNG_TOUR.slug }
        });
        if (tour) {
            tour = await prisma.tour.update({
                where: { slug: exports.KHOANG_DUNG_TOUR.slug },
                data: exports.KHOANG_DUNG_TOUR
            });
            console.log(`✓ Cập nhật thông tin Tour ID: ${tour.id} - ${tour.title}`);
        }
        else {
            tour = await prisma.tour.create({
                data: exports.KHOANG_DUNG_TOUR
            });
            console.log(`+ Tạo mới Tour ID: ${tour.id} - ${tour.title}`);
        }
        const tourId = tour.id;
        // 1. Xóa các bảng con cũ của tour này để nạp mới tinh
        await prisma.tourItinerary.deleteMany({ where: { tourId } });
        await prisma.tourDepartureDate.deleteMany({ where: { tourId } });
        await prisma.tourFaq.deleteMany({ where: { tourId } });
        await prisma.tourReview.deleteMany({ where: { tourId } });
        await prisma.tourImage.deleteMany({ where: { tourId } });
        await prisma.tourCategoryMapping.deleteMany({ where: { tourId } });
        // 2. Lịch trình 3 ngày
        for (const it of exports.ITINERARY_DAYS) {
            await prisma.tourItinerary.create({
                data: {
                    tourId,
                    dayNumber: it.dayNumber,
                    title: it.title,
                    description: it.description,
                    activities: it.activities,
                    transport: it.transport,
                    attractions: it.attractions,
                    orderIndex: it.orderIndex
                }
            });
        }
        console.log(`  ✓ Đã nạp 3 ngày lịch trình`);
        // 3. Ngày khởi hành
        await prisma.tourDepartureDate.create({
            data: {
                tourId,
                departureDate: '23/10/2026',
                availableSeats: 25,
                status: 'available',
                orderIndex: 1
            }
        });
        console.log(`  ✓ Đã nạp ngày khởi hành: 23/10/2026`);
        // 4. FAQ
        for (const f of exports.FAQS) {
            await prisma.tourFaq.create({
                data: {
                    tourId,
                    question: f.question,
                    answer: f.answer,
                    orderIndex: f.orderIndex
                }
            });
        }
        console.log(`  ✓ Đã nạp ${exports.FAQS.length} câu hỏi thường gặp (FAQ)`);
        // 5. Reviews
        for (const r of exports.REVIEWS) {
            await prisma.tourReview.create({
                data: {
                    tourId,
                    authorName: r.authorName,
                    rating: r.rating,
                    comment: r.comment,
                    avatar: r.avatar,
                    createdAt: r.createdAt,
                    orderIndex: r.orderIndex
                }
            });
        }
        console.log(`  ✓ Đã nạp ${exports.REVIEWS.length} đánh giá (Testimonials)`);
        // 6. Category Mappings
        for (const cat of exports.CATEGORY_SLUGS) {
            await prisma.tourCategoryMapping.create({
                data: {
                    tourId,
                    categorySlug: cat
                }
            });
        }
        console.log(`  ✓ Đã ánh xạ ${exports.CATEGORY_SLUGS.length} danh mục`);
        // 7. Tour Images / Gallery
        await prisma.tourImage.create({
            data: {
                tourId,
                imageUrl: exports.KHOANG_DUNG_TOUR.heroImage,
                caption: 'Khoảng Dừng Châu Đốc',
                orderIndex: 1
            }
        });
        console.log(`✨ Hoàn tất seed Tour "Khoảng Dừng" (ID: ${tourId}) thành công 100%!`);
    }
    catch (err) {
        console.error('Lỗi khi seed tour:', err);
    }
    finally {
        await prisma.$disconnect();
    }
}
if (require.main === module) {
    seedKhoangDung();
}
//# sourceMappingURL=seed-khoang-dung.js.map