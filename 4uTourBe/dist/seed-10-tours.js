"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SEED_10_TOURS = void 0;
const client_1 = require("@prisma/client");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const prisma = new client_1.PrismaClient();
exports.SEED_10_TOURS = [
    {
        slug: 'zannier-bai-san-ho-phu-yen-retreat',
        title: 'Hành Trình Tĩnh Dưỡng Zannier Bãi San Hô',
        subtitle: 'Nghỉ dưỡng biệt lập giữa 98 hecta thiên nhiên hoang sơ và liệu trình spa thảo mộc truyền thống.',
        category: 'Doc-Quyen',
        categories: JSON.stringify(['sap-khoi-hanh', 'khong-the-bo-lo', 'Doc-Quyen', 'Wellness']),
        country: 'Việt Nam',
        city: 'Phú Yên',
        duration: '4 Ngày 3 Đêm',
        durationDays: 4,
        departureDates: JSON.stringify(['15/09/2026', '01/10/2026', '20/10/2026']),
        airline: 'Vietnam Airlines (Business)',
        hotel: 'Zannier Hotels Bãi San Hô 5* Ultra Luxury',
        transportation: 'Xe Limousine riêng đưa đón',
        price: 28500000,
        originalPrice: 34000000,
        childPrice: 14000000,
        infantPrice: 0,
        rating: 5.0,
        reviewsCount: 24,
        isHot: true,
        isFeatured: true,
        isExclusive: true,
        isAdminApproved: true,
        highlights: JSON.stringify([
            'Nghỉ dưỡng tại Hill Pool Villa view biển trọn vẹn',
            'Liệu trình phục hồi thân tâm Hoa Sen 90 phút',
            'Ăn tối thực dưỡng 5 món riêng tư bên bãi biển'
        ]),
        included: JSON.stringify([
            'Vé máy bay khứ hồi hạng thương gia',
            'Villa riêng tư bao gồm bữa sáng hàng ngày',
            'Xe riêng đưa đón sân bay Tuy Hòa',
            'Gói trị liệu spa và thiền trà sáng'
        ]),
        excluded: JSON.stringify([
            'Chi phí cá nhân ngoài chương trình',
            'Đồ uống có cồn ngoài gói ẩm thực'
        ]),
        notes: JSON.stringify([
            'Phù hợp cho các cặp đôi và khách tìm kiếm sự tĩnh lặng',
            'Trang phục lịch sự, thoải mái khi tham gia thiền'
        ]),
        heroImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1600&auto=format&fit=crop',
        gallery: JSON.stringify([
            'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1600&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1600&auto=format&fit=crop'
        ]),
        itinerary: JSON.stringify([
            {
                day: 1,
                title: 'Đón Tuy Hòa - Check-in Đồi San Hô',
                description: 'Xe đón quý khách tại sân bay Tuy Hòa về resort nhận phòng Villa hướng đồi.',
                activities: ['Đón sân bay bằng Limousine', 'Thưởng trà chào mừng', 'Bữa tối ẩm thực Làng Chài']
            },
            {
                day: 2,
                title: 'Yoga Bình Minh - Trị Liệu Thảo Dược',
                description: 'Khởi đầu ngày mới với bài tập hít thở ven biển và liệu trình spa thảo dược cổ truyền.',
                activities: ['Yoga bãi biển', 'Spa Hoa Sen 90 phút', 'Chèo thuyền Kayak vịnh san hô']
            },
            {
                day: 3,
                title: 'Thưởng Ngoạn Hoàng Hôn - Bữa Tối Lãng Mạn',
                description: 'Tận hưởng ngày thư giãn tuyệt đối bên hồ bơi vô cực và tiệc tối BBQ hải sản riêng tư.',
                activities: ['Thiền chuông xoay', 'Ngắm hoàng hôn trên vách đá', 'Bữa tối bãi biển riêng biệt']
            },
            {
                day: 4,
                title: 'Trà Sáng Tĩnh Tâm - Tiễn Sân Bay',
                description: 'Dùng bữa sáng chậm rãi, tĩnh tâm trước khi xe tiễn quý khách ra sân bay.',
                activities: ['Bữa sáng thực dưỡng', 'Mua quà đặc sản bản địa', 'Tiễn sân bay']
            }
        ])
    },
    {
        slug: 'dau-an-di-san-thien-dinh-yen-tu',
        title: 'Dấu Ấn Di Sản & Thiền Định Yên Tử',
        subtitle: 'Hành trình trở về cội nguồn tâm linh tại Legacy Yên Tử - Mgallery kiến trúc thời Trần thế kỷ 13.',
        category: 'Heritage',
        categories: JSON.stringify(['khong-the-bo-lo', 'Heritage', 'Wellness', 'sap-khoi-hanh']),
        country: 'Việt Nam',
        city: 'Yên Tử',
        duration: '3 Ngày 2 Đêm',
        durationDays: 3,
        departureDates: JSON.stringify(['18/09/2026', '08/10/2026', '25/10/2026']),
        airline: 'Xe Limousine Dcar cao cấp từ Hà Nội',
        hotel: 'Legacy Yên Tử - MGallery 5 sao',
        transportation: 'Xe Limousine riêng suốt tuyến',
        price: 14800000,
        originalPrice: 18500000,
        childPrice: 7500000,
        infantPrice: 0,
        rating: 4.9,
        reviewsCount: 38,
        isHot: false,
        isFeatured: true,
        isExclusive: true,
        isAdminApproved: true,
        highlights: JSON.stringify([
            'Lưu trú tại cung điện thời Trần Legacy Yên Tử',
            'Khóa thiền định thở & Trải nghiệm tắm thảo dược Dao Đỏ',
            'Thưởng thức ẩm thực chay cung đình thanh tịnh'
        ]),
        included: JSON.stringify([
            'Xe Limousine 9 chỗ đón trả tận nơi tại Hà Nội',
            '2 đêm phòng Junior Suite Legacy Yên Tử',
            'Toàn bộ các bữa ăn chay & thực dưỡng theo chương trình',
            'Vé cáp treo Yên Tử khứ hồi 2 chặng'
        ]),
        excluded: JSON.stringify([
            'Chi phí chi tiêu cá nhân ngoài thực đơn',
            'VAT 8%'
        ]),
        notes: JSON.stringify([
            'Nên chuẩn bị giày đi bộ êm ái khi tham quan chùa Đồng',
            'Giữ không gian thanh tịnh khi tham gia các buổi thiền'
        ]),
        heroImage: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=1600&auto=format&fit=crop',
        gallery: JSON.stringify([
            'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=1600&auto=format&fit=crop'
        ]),
        itinerary: JSON.stringify([
            {
                day: 1,
                title: 'Hà Nội - Đất Phật Yên Tử',
                description: 'Khởi hành từ Hà Nội đến Yên Tử, check-in Legacy Yên Tử kiến trúc gỗ đồng độc đáo.',
                activities: ['Đón tại Hà Nội', 'Thưởng thức trà sen', 'Ăn tối chay cung đình Thọ Quang']
            },
            {
                day: 2,
                title: 'Chiêm Bái Đỉnh Phù Vân - Thiền Trầm',
                description: 'Đi cáp treo lên chùa Hoa Yên, tượng Phật Hoàng Trần Nhân Tông và đỉnh chùa Đồng.',
                activities: ['Cáp treo ngắm mây ngàn', 'Chiêm bái chùa Đồng', 'Liệu trình tắm lá thuốc Dao Đỏ']
            },
            {
                day: 3,
                title: 'Thiền Hành Buổi Sáng - Về Lại Thủ Đô',
                description: 'Tập thở và thiền hành trong rừng trúc trước khi trở về Hà Nội.',
                activities: ['Thiền hành rừng trúc', 'Bữa trưa thực dưỡng', 'Xe đưa về Hà Nội']
            }
        ])
    },
    {
        slug: 'du-thuyen-sieu-sang-vinh-lan-ha',
        title: 'Du Thuyền Siêu Sang & Tĩnh Lặng Vịnh Lan Hạ',
        subtitle: 'Nghỉ dưỡng thượng lưu trên du thuyền Boutique 6 sao giữa miền di sản kỳ vĩ.',
        category: 'Luxury',
        categories: JSON.stringify(['uu-dai-gio-chot', 'khong-the-bo-lo', 'Luxury']),
        country: 'Việt Nam',
        city: 'Vịnh Hạ Long',
        duration: '3 Ngày 2 Đêm',
        durationDays: 3,
        departureDates: JSON.stringify(['22/09/2026', '05/10/2026', '19/10/2026']),
        airline: 'Xe Limousine đưa đón Hải Phòng / Hà Nội',
        hotel: 'Grand Boutique Cruise 6 sao (Executive Suite)',
        transportation: 'Xe Limousine cao cấp & Tàu cano cao tốc',
        price: 19500000,
        originalPrice: 26000000,
        childPrice: 9500000,
        infantPrice: 0,
        rating: 5.0,
        reviewsCount: 42,
        isHot: true,
        isFeatured: true,
        isExclusive: true,
        isAdminApproved: true,
        highlights: JSON.stringify([
            'Suite rộng 65m² với ban công riêng và bồn tắm hướng vịnh',
            'Chèo thuyền kayak khám phá hang Sáng Tối bí ẩn',
            'Tiệc canapé hoàng hôn và ẩm thực Michelin Selected'
        ]),
        included: JSON.stringify([
            'Phòng Executive Suite trên du thuyền 6 sao',
            'Trọn gói 4 bữa ăn cao cấp chuẩn Fine Dining',
            'Chèo thuyền kayak, chèo sup và câu mực đêm',
            'Xe Limousine đưa đón tận nơi'
        ]),
        excluded: JSON.stringify([
            'Dịch vụ massage spa trên tàu',
            'Rượu vang cao cấp gọi ngoài menu'
        ]),
        notes: JSON.stringify([
            'Ưu đãi giờ chót tiết kiệm 25% duy nhất trong tháng',
            'Vui lòng mang theo CMND/CCCD hoặc Hộ chiếu'
        ]),
        heroImage: 'https://images.unsplash.com/photo-1528127269322-539801943592?w=1600&auto=format&fit=crop',
        gallery: JSON.stringify([
            'https://images.unsplash.com/photo-1528127269322-539801943592?w=1600&auto=format&fit=crop'
        ]),
        itinerary: JSON.stringify([
            {
                day: 1,
                title: 'Hải Phòng - Lên Tàu - Khám Phá Vịnh Lan Hạ',
                description: 'Cano đưa quý khách lên du thuyền, thưởng thức welcome drink và ngắm cảnh vịnh.',
                activities: ['Check-in du thuyền', 'Ăn trưa Fine Dining', 'Chèo kayak hang Sáng Tối', 'Sunset Party']
            },
            {
                day: 2,
                title: 'Làng Chài Cổ Việt Hải - Bãi Biển Ba Trái Đào',
                description: 'Đạp xe xuyên rừng nguyên sinh đến làng cổ Việt Hải và tắm biển bãi Ba Trái Đào.',
                activities: ['Thái Cực Quyền sáng sớm', 'Đạp xe làng Việt Hải', 'Tắm biển bãi cát tự nhiên']
            },
            {
                day: 3,
                title: 'Đón Bình Minh Trên Vịnh - Cập Bến',
                description: 'Tận hưởng bữa sáng trên boong tàu trong ánh bình minh kỳ ảo trước khi cập bến.',
                activities: ['Ngắm bình minh tầng thượng', 'Brunch cao cấp', 'Cập cảng tiễn đoàn']
            }
        ])
    },
    {
        slug: 'nghi-duong-thao-moc-rung-thong-da-lat',
        title: 'Nghỉ Dưỡng Thảo Mộc Rừng Thông Đà Lạt',
        subtitle: 'Thanh lọc cơ thể và tìm lại sự cân bằng giữa rừng thông nguyên sinh bên hồ Tuyền Lâm.',
        category: 'Wellness',
        categories: JSON.stringify(['sap-khoi-hanh', 'Wellness', 'Nature']),
        country: 'Việt Nam',
        city: 'Đà Lạt',
        duration: '3 Ngày 2 Đêm',
        durationDays: 3,
        departureDates: JSON.stringify(['12/09/2026', '26/09/2026', '15/10/2026']),
        airline: 'Vietnam Airlines',
        hotel: 'Bình An Village Resort / Ana Mandara Villas',
        transportation: 'Xe riêng cao cấp suốt tuyến',
        price: 16900000,
        originalPrice: 21000000,
        childPrice: 8000000,
        infantPrice: 0,
        rating: 4.8,
        reviewsCount: 19,
        isHot: false,
        isFeatured: true,
        isExclusive: false,
        isAdminApproved: true,
        highlights: JSON.stringify([
            'Biệt thự Pháp cổ ẩn mình giữa rừng thông xanh ngắt',
            'Liệu trình xông hơi tinh dầu thông & massage đá ấm',
            'Thưởng thức ẩm thực nông trại hữu cơ Farm-to-Table'
        ]),
        included: JSON.stringify([
            'Vé máy bay khứ hồi Đà Lạt',
            '2 đêm nghỉ tại biệt thự di sản Pháp',
            'Toàn bộ bữa ăn organic bổ dưỡng',
            'Gói trị liệu spa toàn thân 90 phút'
        ]),
        excluded: JSON.stringify([
            'Chi phí giặt ủi và các dịch vụ cá nhân khác'
        ]),
        notes: JSON.stringify([
            'Đà Lạt buổi tối se lạnh, quý khách nên chuẩn bị áo khoác nhẹ'
        ]),
        heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1600&auto=format&fit=crop',
        gallery: JSON.stringify([
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1600&auto=format&fit=crop'
        ]),
        itinerary: JSON.stringify([
            {
                day: 1,
                title: 'Đón Sân Bay Liên Khương - Về Miền Thông Xanh',
                description: 'Đón khách về resort, thưởng trà atiso nóng và ngắm hồ Tuyền Lâm.',
                activities: ['Check-in villa di sản', 'Thưởng trà chiều bên hồ', 'Bữa tối ấm cúng bên lò sưởi']
            },
            {
                day: 2,
                title: 'Tắm Rừng Shinrin-yoku - Trị Liệu Thảo Mộc',
                description: 'Đi bộ thở sâu giữa rừng thông cổ thụ, giải phóng căng thẳng với liệu trình thảo mộc.',
                activities: ['Đi bộ tắm rừng thông', 'Liệu trình đá nóng & tinh dầu thông', 'Ăn tối nông trại hữu cơ']
            },
            {
                day: 3,
                title: 'Thu Hái Nông Trại - Tiễn Sân Bay',
                description: 'Thăm vườn dâu tây và hoa thảo dược trước khi xe tiễn ra sân bay Liên Khương.',
                activities: ['Thăm nông trại sạch', 'Mua quà mứt thảo mộc', 'Xe tiễn sân bay']
            }
        ])
    },
    {
        slug: 'thien-tra-di-san-song-hoai-hoi-an',
        title: 'Thiền Trà & Di Sản Sông Hoài Hội An',
        subtitle: 'Trải nghiệm không gian hoài cổ, chèo thuyền ngắm hoàng hôn và tĩnh dưỡng bên sông Thu Bồn.',
        category: 'Doc-Quyen',
        categories: JSON.stringify(['khong-the-bo-lo', 'sap-khoi-hanh', 'Doc-Quyen']),
        country: 'Việt Nam',
        city: 'Hội An',
        duration: '4 Ngày 3 Đêm',
        durationDays: 4,
        departureDates: JSON.stringify(['16/09/2026', '30/09/2026', '14/10/2026']),
        airline: 'Vietnam Airlines',
        hotel: 'Four Seasons Resort The Nam Hai / Anantara Hoi An 5*',
        transportation: 'Xe Limousine riêng & Thuyền gỗ riêng biệt',
        price: 22000000,
        originalPrice: 27500000,
        childPrice: 11000000,
        infantPrice: 0,
        rating: 5.0,
        reviewsCount: 31,
        isHot: true,
        isFeatured: true,
        isExclusive: true,
        isAdminApproved: true,
        highlights: JSON.stringify([
            'Biệt thự ven sông cổ kính với hồ bơi riêng biệt',
            'Buổi thưởng trà đạo sớm cùng nghệ nhân Hội An',
            'Du thuyền gỗ ngắm hoàng hôn sông Hoài và thả đèn hoa đăng'
        ]),
        included: JSON.stringify([
            'Vé máy bay khứ hồi Đà Nẵng',
            '3 đêm nghỉ dưỡng tại resort 5 sao chuẩn quốc tế',
            'Tất cả bữa ăn đặc sản di sản Hội An tinh tế',
            'Thuyền riêng du ngoạn sông Hoài'
        ]),
        excluded: JSON.stringify([
            'Chi tiêu cá nhân ngoài lịch trình'
        ]),
        notes: JSON.stringify([
            'Trải nghiệm tuyệt vời nhất vào các ngày rằm hoặc đầu tháng'
        ]),
        heroImage: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=1600&auto=format&fit=crop',
        gallery: JSON.stringify([
            'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=1600&auto=format&fit=crop'
        ]),
        itinerary: JSON.stringify([
            {
                day: 1,
                title: 'Đón Đà Nẵng - Về Với Phố Hội',
                description: 'Đón tại sân bay Đà Nẵng về nhận phòng tại resort ven sông Thu Bồn.',
                activities: ['Đón sân bay bằng Limousine', 'Check-in phòng hướng sông', 'Thưởng thức ẩm thực Cao Lầu']
            },
            {
                day: 2,
                title: 'Trà Sáng Di Sản - Dạo Bước Phố Cổ',
                description: 'Thưởng trà thiền tại quán trà cổ và dạo phố cổ sáng sớm khi chưa đông đúc.',
                activities: ['Thiền trà nghệ nhân', 'Tham quan nhà cổ & Chùa Cầu', 'Spa thảo dược truyền thống']
            },
            {
                day: 3,
                title: 'Làng Gốm Thanh Hà - Thuyền Hoàng Hôn',
                description: 'Trải nghiệm nặn gốm mộc mạc và lên thuyền gỗ ngắm hoàng hôn buông trên sông.',
                activities: ['Thăm làng gốm di sản', 'Thuyền ngắm hoàng hôn', 'Thả đèn hoa đăng cầu an']
            },
            {
                day: 4,
                title: 'Chợ Sớm Phố Cổ - Tiễn Đoàn',
                description: 'Dạo chợ mua quà lưu niệm tinh xảo trước khi xe đưa ra sân bay Đà Nẵng.',
                activities: ['Dạo chợ mua lụa Hội An', 'Bữa trưa chia tay', 'Xe tiễn sân bay']
            }
        ])
    },
    {
        slug: 'an-cu-biet-lap-vinh-vinh-hy',
        title: 'Ẩn Cư Biệt Lập Vịnh Vĩnh Hy',
        subtitle: 'Tuyệt tác nghỉ dưỡng giữa vườn quốc gia Núi Chúa và bờ vịnh san hô ngọc bích.',
        category: 'Luxury',
        categories: JSON.stringify(['Doc-Quyen', 'Luxury', 'uu-dai-gio-chot']),
        country: 'Việt Nam',
        city: 'Vịnh Vĩnh Hy',
        duration: '4 Ngày 3 Đêm',
        durationDays: 4,
        departureDates: JSON.stringify(['20/09/2026', '10/10/2026', '28/10/2026']),
        airline: 'Vietnam Airlines (Business Class)',
        hotel: 'Amanoi Resort 6* / Vĩnh Hy Sanctuary Pavilion',
        transportation: 'Xe Limousine riêng đưa đón từ sân bay Cam Ranh',
        price: 38000000,
        originalPrice: 48000000,
        childPrice: 19000000,
        infantPrice: 0,
        rating: 5.0,
        reviewsCount: 16,
        isHot: true,
        isFeatured: true,
        isExclusive: true,
        isAdminApproved: true,
        highlights: JSON.stringify([
            'Ocean Pool Pavilion với tầm nhìn 180 độ ôm trọn vịnh biển',
            'Liệu trình thủy liệu pháp Hydrotherapy độc quyền',
            'Du thuyền riêng khám phá rạn san hô hoang sơ'
        ]),
        included: JSON.stringify([
            'Vé máy bay khứ hồi hạng thương gia',
            '3 đêm nghỉ dưỡng tại Ocean Pavilion đẳng cấp nhất châu Á',
            'Toàn bộ bữa ăn 5 sao thiết kế riêng theo khẩu vị',
            'Xe riêng đưa đón sân bay Cam Ranh'
        ]),
        excluded: JSON.stringify([
            'Các loại rượu vang vintage quý hiếm ngoài gói'
        ]),
        notes: JSON.stringify([
            'Suất ưu đãi giờ chót tiết kiệm 10 triệu đồng dành cho 2 khách đầu tiên'
        ]),
        heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&auto=format&fit=crop',
        gallery: JSON.stringify([
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&auto=format&fit=crop'
        ]),
        itinerary: JSON.stringify([
            {
                day: 1,
                title: 'Đón Cam Ranh - Cung Đường Biển Vĩnh Hy',
                description: 'Xe Limousine đón quý khách qua cung đường ven biển đẹp nhất Việt Nam.',
                activities: ['Đón sân bay', 'Check-in Pavilion hướng biển', 'Tiệc cocktail hoàng hôn trên vách đá']
            },
            {
                day: 2,
                title: 'Yoga Vách Đá - Liệu Pháp Thủy Trị Liệu',
                description: 'Tập yoga đón bình minh trên đài sen trên hồ và trải nghiệm Hydrotherapy.',
                activities: ['Yoga bình minh', 'Liệu trình Hydrotherapy 120 phút', 'Ăn tối hải sản tươi sống']
            },
            {
                day: 3,
                title: 'Trekking Vườn Quốc Gia Núi Chúa - Lặn San Hô',
                description: 'Khám phá thảm thực vật bán khô hạn độc đáo và lặn ngắm san hô bằng du thuyền.',
                activities: ['Trekking nhẹ nhàng', 'Du thuyền riêng vịnh Vĩnh Hy', 'Tiệc BBQ bãi biển riêng']
            },
            {
                day: 4,
                title: 'Thưởng Trà Sáng - Tiễn Sân Bay Cam Ranh',
                description: 'Tận hưởng khoảnh khắc bình yên cuối cùng trước khi xe tiễn ra sân bay.',
                activities: ['Bữa sáng ngắm vịnh', 'Tĩnh tâm', 'Xe tiễn sân bay']
            }
        ])
    },
    {
        slug: 'tri-lieu-khoang-nong-co-do-hue',
        title: 'Trị Liệu Khoáng Nóng Suối Nguồn Cố Đô',
        subtitle: 'Nghỉ dưỡng Onsen khoáng nóng tự nhiên kết hợp tinh hoa dưỡng sinh cung đình Huế.',
        category: 'Wellness',
        categories: JSON.stringify(['Wellness', 'khong-the-bo-lo', 'Heritage']),
        country: 'Việt Nam',
        city: 'Cố Đô Huế',
        duration: '3 Ngày 2 Đêm',
        durationDays: 3,
        departureDates: JSON.stringify(['14/09/2026', '28/09/2026', '12/10/2026']),
        airline: 'Vietnam Airlines',
        hotel: 'Kawakin Onsen Resort & Spa 5*',
        transportation: 'Xe riêng cao cấp suốt hành trình',
        price: 15500000,
        originalPrice: 19000000,
        childPrice: 7000000,
        infantPrice: 0,
        rating: 4.9,
        reviewsCount: 22,
        isHot: false,
        isFeatured: true,
        isExclusive: false,
        isAdminApproved: true,
        highlights: JSON.stringify([
            'Tắm khoáng nóng Onsen Nhật Bản giữa núi rừng Cố Đô',
            'Liệu trình châm cứu bấm huyệt ngự y hoàng gia',
            'Thưởng thức yến tiệc cung đình Huế thanh tao'
        ]),
        included: JSON.stringify([
            'Vé máy bay khứ hồi Huế',
            '2 đêm phòng Onsen Villa cao cấp',
            'Toàn bộ dịch vụ tắm khoáng không giới hạn',
            'Gói trị liệu dưỡng sinh ngự y 90 phút'
        ]),
        excluded: JSON.stringify([
            'Chi tiêu cá nhân ngoài chương trình'
        ]),
        notes: JSON.stringify([
            'Phù hợp tái tạo năng lượng cho người bận rộn và người lớn tuổi'
        ]),
        heroImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600&auto=format&fit=crop',
        gallery: JSON.stringify([
            'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600&auto=format&fit=crop'
        ]),
        itinerary: JSON.stringify([
            {
                day: 1,
                title: 'Đón Phú Bài - Check-in Onsen Sanctuary',
                description: 'Xe đón về khu nghỉ dưỡng suối khoáng nóng, ngâm mình thư giãn.',
                activities: ['Đón sân bay', 'Thưởng trà thảo dược Cố Đô', 'Ngâm khoáng nóng Onsen']
            },
            {
                day: 2,
                title: 'Dưỡng Sinh Ngự Y - Thưởng Ngoạn Lăng Tự',
                description: 'Liệu trình bấm huyệt ngự y buổi sáng và viếng thăm lăng Tự Đức u tịch.',
                activities: ['Liệu trình bấm huyệt ngự y', 'Viếng thăm lăng Tự Đức', 'Yến tiệc cung đình']
            },
            {
                day: 3,
                title: 'Thưởng Trà Sen Hồ Tịnh Tâm - Tiễn Sân Bay',
                description: 'Tận hưởng trà sen sớm và mua quà mè xửng, tinh dầu tràm trước khi bay.',
                activities: ['Trà sen sáng', 'Mua quà đặc sản Huế', 'Xe tiễn sân bay']
            }
        ])
    },
    {
        slug: 'thien-nhien-nguyen-ban-bien-con-dao',
        title: 'Thiên Nhiên Nguyên Bản & Spa Bên Biển Côn Đảo',
        subtitle: 'Nghỉ dưỡng Six Senses 5 sao tách biệt, nơi rùa biển đẻ trứng và thiên nhiên kỳ thú.',
        category: 'Doc-Quyen',
        categories: JSON.stringify(['uu-dai-gio-chot', 'Doc-Quyen', 'sap-khoi-hanh']),
        country: 'Việt Nam',
        city: 'Côn Đảo',
        duration: '4 Ngày 3 Đêm',
        durationDays: 4,
        departureDates: JSON.stringify(['25/09/2026', '15/10/2026', '02/11/2026']),
        airline: 'Bamboo Airways / Vietnam Airlines',
        hotel: 'Six Senses Côn Đảo 5* Ocean View Villa',
        transportation: 'Xe riêng đưa đón tại sân bay Cỏ Ống',
        price: 32500000,
        originalPrice: 42000000,
        childPrice: 16000000,
        infantPrice: 0,
        rating: 5.0,
        reviewsCount: 28,
        isHot: true,
        isFeatured: true,
        isExclusive: true,
        isAdminApproved: true,
        highlights: JSON.stringify([
            'Biệt thự gỗ mộc mạc hướng biển có hồ bơi vô cực riêng',
            'Trải nghiệm thả rùa con về đại dương lúc rạng đông',
            'Liệu trình spa thảo mộc hữu cơ Six Senses'
        ]),
        included: JSON.stringify([
            'Vé máy bay khứ hồi Côn Đảo',
            '3 đêm nghỉ dưỡng tại Ocean View Villa',
            'Bữa sáng buffet thượng hạng mỗi ngày',
            'Dịch vụ quản gia riêng biệt (GEM)'
        ]),
        excluded: JSON.stringify([
            'Chi phí tour tâm linh ban đêm ngoài chương trình'
        ]),
        notes: JSON.stringify([
            'Ưu đãi giờ chót giảm trực tiếp 9.5 triệu đồng khi đặt trong tuần'
        ]),
        heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&auto=format&fit=crop',
        gallery: JSON.stringify([
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&auto=format&fit=crop'
        ]),
        itinerary: JSON.stringify([
            {
                day: 1,
                title: 'Đón Cỏ Ống - Thiên Đường Biển Vắng',
                description: 'Xe đón về Six Senses Côn Đảo, nhận villa bên bãi biển Đất Dốc cát trắng mịn.',
                activities: ['Đón sân bay', 'Welcome drink dừa tươi', 'Ăn tối hải sản nướng bên bờ biển']
            },
            {
                day: 2,
                title: 'Thả Rùa Con Về Biển - Spa Hữu Cơ',
                description: 'Thức dậy cùng bình minh tham gia hoạt động thả rùa và thư giãn tại spa.',
                activities: ['Thả rùa con về biển', 'Liệu trình massage Six Senses 90 phút', 'Xem phim ngoài trời']
            },
            {
                day: 3,
                title: 'Khám Phá Di Tích Lịch Sử - Thuyền Vịnh Côn Sơn',
                description: 'Viếng nghĩa trang Hàng Dương và đi cano khám phá vịnh Côn Sơn ngắm san hô.',
                activities: ['Viếng nghĩa trang Hàng Dương', 'Cano ngắm san hô', 'Tiệc tối riêng tư']
            },
            {
                day: 4,
                title: 'Chào Buổi Sáng Côn Đảo - Tiễn Sân Bay',
                description: 'Tận hưởng khoảnh khắc thư thái bên hồ bơi trước khi xe tiễn ra sân bay Cỏ Ống.',
                activities: ['Bữa sáng thịnh soạn', 'Mua hạt bàng đặc sản', 'Tiễn sân bay']
            }
        ])
    },
    {
        slug: 'huong-sac-may-ngan-tinh-tam-sa-pa',
        title: 'Hương Sắc Mây Ngàn & Tĩnh Tâm Sa Pa',
        subtitle: 'Nghỉ dưỡng biệt lập trên đỉnh đồi nhìn ra thung lũng Mường Hoa và dãy Hoàng Liên Sơn.',
        category: 'Nature',
        categories: JSON.stringify(['sap-khoi-hanh', 'Nature', 'Wellness']),
        country: 'Việt Nam',
        city: 'Sa Pa',
        duration: '3 Ngày 2 Đêm',
        durationDays: 3,
        departureDates: JSON.stringify(['17/09/2026', '01/10/2026', '16/10/2026']),
        airline: 'Xe Limousine Dcar cao cấp từ Hà Nội',
        hotel: 'Topas Ecolodge / Hotel de la Coupole 5*',
        transportation: 'Xe riêng cao cấp đón tận nơi',
        price: 18200000,
        originalPrice: 23000000,
        childPrice: 8500000,
        infantPrice: 0,
        rating: 4.9,
        reviewsCount: 35,
        isHot: false,
        isFeatured: true,
        isExclusive: true,
        isAdminApproved: true,
        highlights: JSON.stringify([
            'Bungalow đá tự nhiên view biển mây bồng bềnh 360 độ',
            'Hồ bơi vô cực nước ấm nhìn thẳng ra ruộng bậc thang Mường Hoa',
            'Tắm lá thuốc người Dao đỏ gia truyền trên đỉnh núi'
        ]),
        included: JSON.stringify([
            'Xe Limousine đưa đón khứ hồi Hà Nội - Sa Pa',
            '2 đêm nghỉ dưỡng tại Topas Ecolodge',
            'Toàn bộ bữa ăn Tây Bắc tinh chế',
            'Gói tắm lá thuốc Dao đỏ và spa chân thảo mộc'
        ]),
        excluded: JSON.stringify([
            'Vé cáp treo Fansipan (nếu có nhu cầu)'
        ]),
        notes: JSON.stringify([
            'Thời điểm lý tưởng nhất ngắm mùa lúa chín vàng óng ả'
        ]),
        heroImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600&auto=format&fit=crop',
        gallery: JSON.stringify([
            'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600&auto=format&fit=crop'
        ]),
        itinerary: JSON.stringify([
            {
                day: 1,
                title: 'Hà Nội - Đỉnh Đồi Topas Sa Pa',
                description: 'Xe Limousine đưa quý khách vượt cao tốc lên Sa Pa, nhận phòng đồi view mây.',
                activities: ['Đón tại Hà Nội', 'Check-in đồi Topas', 'Bữa tối ẩm thực Tây Bắc cao cấp']
            },
            {
                day: 2,
                title: 'Săn Mây Bình Minh - Tắm Lá Thuốc Dao Đỏ',
                description: 'Thức dậy trong biển mây, bơi hồ bơi vô cực và ngâm bồn lá thuốc người Dao.',
                activities: ['Bơi hồ nước ấm ngắm mây', 'Ngâm bồn lá thuốc Dao đỏ', 'Dạo bản làng Nậm Cang']
            },
            {
                day: 3,
                title: 'Thung Lũng Mường Hoa - Về Lại Hà Nội',
                description: 'Dạo bước qua thung lũng ruộng bậc thang trước khi lên xe về lại thủ đô.',
                activities: ['Check-in thung lũng Mường Hoa', 'Mua quà thổ cẩm', 'Xe đưa về Hà Nội']
            }
        ])
    },
    {
        slug: 'tinh-duong-mien-xanh-pu-luong',
        title: 'Tĩnh Dưỡng Miền Xanh Thung Lũng Pù Luông',
        subtitle: 'Hành trình chữa lành giữa núi rừng Tây Bắc, ruộng bậc thang tầng tầng lớp lớp và suối trong.',
        category: 'Nature',
        categories: JSON.stringify(['khong-the-bo-lo', 'uu-dai-gio-chot', 'Nature']),
        country: 'Việt Nam',
        city: 'Pù Luông',
        duration: '3 Ngày 2 Đêm',
        durationDays: 3,
        departureDates: JSON.stringify(['19/09/2026', '03/10/2026', '24/10/2026']),
        airline: 'Xe Limousine đưa đón từ Hà Nội',
        hotel: 'Pù Luông Retreat / Bocbandi Eco Resort 4*',
        transportation: 'Xe Limousine cao cấp suốt tuyến',
        price: 11500000,
        originalPrice: 15000000,
        childPrice: 5500000,
        infantPrice: 0,
        rating: 4.8,
        reviewsCount: 20,
        isHot: false,
        isFeatured: true,
        isExclusive: false,
        isAdminApproved: true,
        highlights: JSON.stringify([
            'Khu nghỉ dưỡng sinh thái nhìn thẳng ra thung lũng Pù Luông hùng vĩ',
            'Chèo bè tre trên dòng suối Chàm êm đềm',
            'Thưởng thức vịt Cổ Lũng và mâm cỗ cơm lam người Thái'
        ]),
        included: JSON.stringify([
            'Xe Limousine khứ hồi Hà Nội - Pù Luông',
            '2 đêm tại Deluxe Suite view thung lũng',
            'Trọn gói tất cả các bữa ăn bản địa đặc sắc',
            'Trải nghiệm chèo bè tre và hướng dẫn viên bản địa'
        ]),
        excluded: JSON.stringify([
            'Chi tiêu cá nhân ngoài thực đơn'
        ]),
        notes: JSON.stringify([
            'Khí hậu trong lành, mát mẻ quanh năm rất tốt cho việc phục hồi sức khỏe'
        ]),
        heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1600&auto=format&fit=crop',
        gallery: JSON.stringify([
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1600&auto=format&fit=crop'
        ]),
        itinerary: JSON.stringify([
            {
                day: 1,
                title: 'Hà Nội - Thung Lũng Xanh Pù Luông',
                description: 'Khởi hành từ Hà Nội, qua đèo Thung Khe ngắm cảnh hùng vĩ về Pù Luông.',
                activities: ['Đón tại Hà Nội', 'Dừng chân ngắm đèo Thung Khe', 'Bữa tối ẩm thực người Thái']
            },
            {
                day: 2,
                title: 'Bản Đôn - Chèo Bè Tre Suối Chàm',
                description: 'Đi bộ ngắm ruộng bậc thang bản Đôn và trải nghiệm chèo bè tre mộc mạc.',
                activities: ['Đi bộ ngắm lúa chín', 'Chèo bè tre suối Chàm', 'Thưởng thức vịt Cổ Lũng']
            },
            {
                day: 3,
                title: 'Chợ Phiên Phố Đoàn - Về Lại Hà Nội',
                description: 'Khám phá chợ phiên dân tộc rực rỡ sắc màu trước khi lên xe về Hà Nội.',
                activities: ['Dạo chợ phiên vùng cao', 'Mua mật ong rừng', 'Xe đưa về Hà Nội']
            }
        ])
    }
];
async function seed() {
    console.log('🌱 Seeding 10 luxury retreat tours into PostgreSQL database...');
    try {
        for (const tour of exports.SEED_10_TOURS) {
            const existing = await prisma.tour.findUnique({
                where: { slug: tour.slug }
            });
            if (existing) {
                await prisma.tour.update({
                    where: { slug: tour.slug },
                    data: tour
                });
                console.log(`  ✓ Updated tour: [${tour.city}] ${tour.title}`);
            }
            else {
                await prisma.tour.create({
                    data: tour
                });
                console.log(`  + Created tour: [${tour.city}] ${tour.title}`);
            }
        }
        const count = await prisma.tour.count();
        console.log(`✨ Successfully seeded! Total tours in DB: ${count}`);
    }
    catch (err) {
        console.error('Error seeding tours:', err);
    }
    finally {
        await prisma.$disconnect();
    }
}
if (require.main === module) {
    seed();
}
//# sourceMappingURL=seed-10-tours.js.map