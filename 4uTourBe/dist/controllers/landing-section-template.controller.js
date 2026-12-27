"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LandingSectionTemplateController = exports.SEED_DEFAULT_LANDING_SECTION_TEMPLATES = exports.SEED_DEFAULT_LANDING_SECTION_DATA = void 0;
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const models_1 = require("../models");
const repositories_1 = require("../repositories");
function safeParseData(tpl) {
    if (!tpl)
        return tpl;
    const item = typeof tpl.toJSON === 'function' ? tpl.toJSON() : { ...tpl };
    if (typeof item.data === 'string' && item.data.length > 0) {
        try {
            item.data = JSON.parse(item.data);
        }
        catch {
            // keep as is
        }
    }
    return item;
}
function stringifyData(val) {
    if (!val)
        return '{}';
    if (typeof val === 'string')
        return val;
    return JSON.stringify(val);
}
exports.SEED_DEFAULT_LANDING_SECTION_DATA = {
    hero: {
        badge: 'Chương trình Thực Hành 3Đ 21 ngày liên tục',
        title: 'Thể Dục ĐÚNG',
        titleItalic: '"Chia tay Đau Cổ, Vai, Gáy"',
        description: 'Phương pháp Vận Động & Hít Thở Cổ điển từ Sivananda, giúp Ta thoát khỏi Đau nhức Cơ thể, cải thiện Giấc ngủ và phục hồi Năng lượng. Chỉ 60 phút mỗi sáng, liên tục 21 ngày.',
        ctaText: 'Tham gia Info Session để tìm hiểu thêm',
        subInfo: 'Khai giảng 16 / 9 · 07:00 Sáng · 60 phút mỗi ngày · Online qua ZOOM'
    },
    signals: {
        eyebrow: 'Cơ thể đang gửi Tín hiệu',
        heading: 'Ta có đang "sống chung với Đau"?',
        description: '8 giờ ngồi máy tính mỗi ngày, ít vận động, căng thẳng kéo dài. Cơ thể không nói được, nhưng đang lên tiếng theo cách riêng của nó.',
        items: [
            {
                title: '"Đau Cổ, Vai, Gáy không dứt"',
                description: 'Cứng cổ mỗi sáng. Nhức vai cuối ngày. Đau đầu thường xuyên. Đã đi massage, châm cứu, dán cao..., cứ vài tuần lại quay lại. Đó là tín hiệu cột sống đang "kêu cứu".',
                quote: 'Đau Cổ, Vai, Gáy không dứt'
            },
            {
                title: '"Giấc ngủ không trọn vẹn"',
                description: 'Khó vào giấc, hay trằn trọc. Đêm thức giấc 2 - 3 lần rồi khó ngủ lại. Sáng dậy uể oải, người nặng nề dù đã "nằm trên giường 8 tiếng".',
                quote: 'Giấc ngủ không trọn vẹn'
            },
            {
                title: '"Đau Thắt lưng, Cột sống kêu cứu"',
                description: 'Ngồi lâu đứng dậy thấy ê buốt. Thỉnh thoảng nhói buốt xuống hông hoặc chân. Đi khám được chẩn đoán "thoái hoá nhẹ", nhưng không biết làm gì ngoài uống thuốc giảm đau.',
                quote: 'Đau Thắt lưng, Cột sống kêu cứu'
            },
            {
                title: '"Mệt mỏi mãn tính, thiếu năng lượng"',
                description: 'Luôn thấy thiếu sức sống dù không làm gì nặng. Cần Cà phê để "khởi động" buổi sáng và "cầm cự" buổi chiều. Cảm giác Cơ thể đang già đi nhanh hơn tuổi thật.',
                quote: 'Mệt mỏi mãn tính, thiếu năng lượng'
            }
        ]
    },
    about: {
        eyebrow: 'Phương pháp 3Đ là gì',
        heading: 'Không phải vận động uốn dẻo, mà là Phương pháp tác động đồng thời vào Thân thể, Hơi thở và Tâm trí',
        headingHighlight: 'uốn dẻo',
        para1: 'Phương pháp 3Đ là 3 Điểm Vàng đã được Truyền thống Sivananda gìn giữ hơn 5,000 năm: Thể Dục ĐÚNG, Hít Thở ĐÚNG, Thư Giãn ĐÚNG.',
        para2: 'KHÔNG cần dẻo dai, KHÔNG cần thuộc Kinh sách. Chỉ cần 60 phút mỗi sáng, liên tục 21 ngày, để thấy Cơ thể và Tâm trí thay đổi rõ rệt.',
        image: '/images/yoga-practice-guide.jpg'
    },
    method: {
        eyebrow: 'Phương pháp Cổ điển từ Sivananda',
        heading: 'Sự kết hợp 3 Điểm Vàng Thân - Tâm - Trí',
        description: 'Không phải để khoe những tư thế khó. Phương pháp 3Đ là 3 Yếu tố Nền tảng gìn giữ hơn 5,000 năm, tác động đồng thời vào Cơ thể, Hơi thở và Tâm trí.',
        items: [
            {
                point: 'Điểm 01 · Vận Động',
                title: 'Thể Dục ĐÚNG',
                sanskrit: 'Asana, Tư thế & Vận động',
                description: 'Các tư thế vận động kéo giãn và giải tỏa áp lực đĩa đệm, giải phóng tắc nghẽn vùng cổ vai gáy và cột sống nhẹ nhàng.'
            },
            {
                point: 'Điểm 02 · Hơi Thở',
                title: 'Hít Thở ĐÚNG',
                sanskrit: 'Pranayama, Điều hòa Sinh khí',
                description: 'Tận dụng toàn bộ dung tích phổi, nạp oxy tươi cho từng tế bào và xoa dịu hệ thần kinh giao cảm căng thẳng.'
            },
            {
                point: 'Điểm 03 · Tĩnh Lặng',
                title: 'Thư Giãn ĐÚNG',
                sanskrit: 'Savasana, Tái tạo Năng lượng',
                description: 'Thả lỏng sâu 3 tầng Cơ thể - Tâm trí - Linh hồn, đưa sóng não về trạng thái nghỉ ngơi phục hồi tối đa.'
            }
        ]
    },
    benefits: {
        eyebrow: 'Giá trị chuyển hóa',
        heading: '21 Ngày Thực Hành Mang Lại Điều Gì Cho Bạn?',
        description: 'Không chỉ là vài động tác thể dục đơn thuần. Đây là hành trình tái thiết lập lại toàn bộ thói quen và cảm nhận của cơ thể.',
        items: [
            {
                title: 'Giải Tỏa Đau Mỏi Tận Gốc',
                description: 'Các nhóm cơ cổ, vai, gáy và thắt lưng được kéo giãn đúng biên độ, khôi phục đường cong sinh lý tự nhiên.'
            },
            {
                title: 'Ngủ Ngon & Sâu Giấc Hơn',
                description: 'Hệ thần kinh được xoa dịu giúp bạn dễ dàng vào giấc, ngủ liền mạch và thức dậy tràn đầy sinh lực.'
            },
            {
                title: 'Tăng Cường Năng Lượng Tự Nhiên',
                description: 'Không còn cảm giác uể oải buổi chiều. Tinh thần minh mẫn, tươi vui và tập trung làm việc hiệu quả.'
            },
            {
                title: 'Thấu Hiểu & Lắng Nghe Cơ Thể',
                description: 'Học cách nhận biết sớm các tín hiệu quá tải để tự điều chỉnh tư thế ngồi, đi, đứng chuẩn xác mỗi ngày.'
            }
        ]
    },
    trust: {
        eyebrow: 'Cam kết chất lượng',
        heading: 'Được Dẫn Dắt Bởi Đội Ngũ Chuyên Gia Giàu Kinh Nghiệm',
        description: 'Chương trình được bảo trợ chuyên môn bởi Viện Yoga Sivananda và các Master Trainer chuẩn Quốc tế.',
        stats: [
            { number: '2,500+', label: 'Học viên đã chuyển hóa' },
            { number: '98%', label: 'Giảm đau sau 21 ngày' },
            { number: '15+', label: 'Năm kinh nghiệm giảng dạy' },
            { number: '100%', label: 'Cam kết đồng hành tận tâm' }
        ],
        features: [
            {
                title: 'Giáo trình chuẩn Quốc tế',
                description: 'Được biên soạn khoa học, chuẩn xác theo truyền thống Yoga cổ điển hàng ngàn năm.'
            },
            {
                title: 'Chỉnh sửa tư thế 1-1',
                description: 'Đội ngũ trợ giảng theo sát từng buổi học để bảo đảm bạn thực hành an toàn tuyệt đối.'
            },
            {
                title: 'Cộng đồng đồng hành tích cực',
                description: 'Nhóm Zalo hỗ trợ nhắc bài, giải đáp thắc mắc và chia sẻ năng lượng lành mạnh mỗi ngày.'
            }
        ],
        teacher: {
            badge: 'Master Trainer',
            title: 'Cô Đinh Kim Dung',
            bio: 'Chuyên gia Trị liệu Thân - Tâm với hơn 12 năm nghiên cứu và giảng dạy phương pháp Sivananda truyền thống.',
            image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&auto=format&fit=crop'
        },
        organization: {
            badge: 'Bảo trợ chuyên môn',
            title: 'Trung Tâm Yoga Sivananda Quốc Tế',
            bio: 'Tổ chức giáo dục Yoga phi lợi nhuận uy tín toàn cầu, hiện diện tại hơn 40 quốc gia trên thế giới.',
            logo: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&auto=format&fit=crop'
        }
    },
    steps: {
        eyebrow: 'Lộ trình tham gia',
        heading: '3 Bước Đơn Giản Để Bắt Đầu',
        items: [
            {
                step: '01',
                title: 'Đăng Ký Info Session',
                description: 'Điền form thông tin để nhận vé mời tham gia buổi chia sẻ trực tuyến miễn phí cùng Master Trainer.'
            },
            {
                step: '02',
                title: 'Lắng Nghe & Trải Nghiệm Thử',
                description: 'Hiểu rõ nguyên nhân gốc rễ gây đau nhức và trải nghiệm thử 20 phút hít thở phục hồi năng lượng.'
            },
            {
                step: '03',
                title: 'Chính Thức Vào Khóa 21 Ngày',
                description: 'Nhận tài liệu, vào nhóm học viên và bắt đầu 60 phút thực hành mỗi sáng để chuyển hóa sức khỏe.'
            }
        ]
    },
    pricing: {
        eyebrow: 'Học phí ưu đãi',
        heading: 'Đầu Tư Cho Sức Khỏe Bền Vững Của Chính Bạn',
        originalPrice: '3.500.000đ',
        discountedPrice: '1.990.000đ',
        badge: 'Ưu đãi 43% cho 20 học viên đầu tiên',
        inclusions: [
            '21 Buổi học trực tiếp qua Zoom cùng Chuyên gia',
            'Giáo trình Vận Động & Hít Thở chuẩn Sivananda',
            'Tham gia cộng đồng thực hành Sống Không Bệnh',
            'Tư vấn trực tiếp 1-1 về tình trạng Cổ Vai Gáy'
        ],
        ctaText: 'Đăng Ký Tham Gia Info Session'
    },
    faq: {
        eyebrow: 'Giải đáp thắc mắc',
        heading: 'Câu hỏi thường gặp',
        items: [
            {
                question: 'Tôi chưa từng tập vận động bao giờ, có theo được không?',
                answer: 'Hoàn toàn được. Phương pháp 3Đ được thiết kế đặc biệt cho người mới bắt đầu hoặc người chưa từng vận động thể chất. Giáo viên sẽ chỉnh sửa từng tư thế an toàn.'
            },
            {
                question: 'Tôi bị đau cổ vai gáy nặng hoặc thoái hóa cột sống có tập được không?',
                answer: 'Chính xác là lớp học này dành cho bạn. Các bài tập trị liệu Sivananda tập trung giải tỏa áp lực đĩa đệm và thư giãn cơ bắp sâu mà không gây chấn thương.'
            },
            {
                question: 'Nếu tôi bận một buổi sáng thì có video xem lại không?',
                answer: 'Mỗi buổi học đều có bản ghi lại (Record) chất lượng cao gửi riêng cho học viên để bạn có thể ôn tập bất cứ lúc nào trong ngày.'
            }
        ]
    }
};
exports.SEED_DEFAULT_LANDING_SECTION_TEMPLATES = [
    {
        id: 'van-dong-co-vai-gay',
        name: 'Vận Động 3Đ • Chia tay Đau Cổ, Vai, Gáy (Loại 1 - Mặc Định)',
        description: 'Chương trình 21 ngày liên tục trị liệu Cổ Vai Gáy & Cải thiện Giấc ngủ theo phương pháp Cổ điển Sivananda',
        isDefault: true,
        status: 'active',
        createdAt: '2026-08-01',
        updatedAt: '2026-08-24',
        data: stringifyData(exports.SEED_DEFAULT_LANDING_SECTION_DATA)
    },
    {
        id: 'van-dong-tri-lieu-cot-song',
        name: 'Vận Động Trị Liệu • Phục Hồi Cột Sống & Thắt Lưng (Loại 2)',
        description: 'Phương pháp giải phóng áp lực đĩa đệm cột sống thắt lưng, cân chỉnh dáng đi & tăng độ dẻo dai',
        isDefault: false,
        status: 'active',
        createdAt: '2026-08-10',
        updatedAt: '2026-08-24',
        data: stringifyData({
            ...exports.SEED_DEFAULT_LANDING_SECTION_DATA,
            hero: {
                ...exports.SEED_DEFAULT_LANDING_SECTION_DATA.hero,
                title: 'Trị Liệu Cột Sống',
                titleItalic: '"Giải Tỏa Đau Thắt Lưng & Thoái Hóa"',
                description: 'Chương trình chuyên sâu 21 ngày phục hồi cấu trúc cột sống tự nhiên, giải phóng chèn ép dây thần kinh tọa và tái tạo năng lượng nguyên bản.',
                ctaText: 'Đăng Ký Tư Vấn Lộ Trình Cột Sống'
            },
            about: {
                ...exports.SEED_DEFAULT_LANDING_SECTION_DATA.about,
                heading: 'Phục hồi đường cong sinh lý Cột Sống bằng các tư thế định tuyến chuẩn xác',
                para1: 'Tập trung kéo giãn và củng cố nhóm cơ lõi (Core) nâng đỡ khung xương sống vững chắc.',
                para2: 'Phù hợp người ngồi văn phòng lâu, người có dấu hiệu thoái hóa hoặc thoát vị đĩa đệm nhẹ.'
            },
            pricing: {
                ...exports.SEED_DEFAULT_LANDING_SECTION_DATA.pricing,
                heading: 'Khóa Vận Động Trị Liệu Cột Sống 21 Ngày',
                discountedPrice: '2.290.000đ',
                originalPrice: '3.900.000đ'
            }
        })
    },
    {
        id: 'hit-tho-thien-dinh',
        name: 'Hít Thở & Thiền Định • Pranayama Chữa Lành Thân Tâm (Loại 3)',
        description: 'Khơi thông dòng chảy sinh khí Prana, giải tỏa căng thẳng tâm trí và nuôi dưỡng giấc ngủ sâu',
        isDefault: false,
        status: 'active',
        createdAt: '2026-08-15',
        updatedAt: '2026-08-24',
        data: stringifyData({
            ...exports.SEED_DEFAULT_LANDING_SECTION_DATA,
            hero: {
                ...exports.SEED_DEFAULT_LANDING_SECTION_DATA.hero,
                title: 'Hít Thở ĐÚNG',
                titleItalic: '"Đánh Thức Sinh Khí & An Yên Tâm Trí"',
                description: 'Thực hành các kỹ thuật thở Pranayama cổ xưa giúp thanh lọc độc tố, giảm stress tức thì và tái tạo sinh lực tràn đầy.',
                ctaText: 'Tham Gia Trải Nghiệm Hơi Thở'
            },
            about: {
                ...exports.SEED_DEFAULT_LANDING_SECTION_DATA.about,
                heading: 'Kiểm soát hơi thở là làm chủ tâm trí và sinh lực cơ thể',
                para1: 'Khoa học thở Pranayama điều hòa hệ thần kinh giao cảm, đưa tâm trí về trạng thái tĩnh lặng tuyệt đối.',
                para2: 'Giúp ngủ sâu không mộng mị, tăng khả năng tập trung cao độ trong công việc và cuộc sống.'
            },
            pricing: {
                ...exports.SEED_DEFAULT_LANDING_SECTION_DATA.pricing,
                heading: 'Khóa Huấn Luyện Pranayama & Hơi Thở 21 Ngày',
                discountedPrice: '1.890.000đ',
                originalPrice: '3.200.000đ'
            }
        })
    }
];
let LandingSectionTemplateController = class LandingSectionTemplateController {
    constructor(templateRepo) {
        this.templateRepo = templateRepo;
    }
    async ensureDefaultsIfEmpty() {
        const count = await this.templateRepo.count();
        if (count.count === 0) {
            for (const t of exports.SEED_DEFAULT_LANDING_SECTION_TEMPLATES) {
                await this.templateRepo.create(t);
            }
        }
    }
    async create(body) {
        const payload = { ...body };
        payload.data = stringifyData(payload.data);
        payload.createdAt = payload.createdAt || new Date().toISOString().split('T')[0];
        payload.updatedAt = new Date().toISOString().split('T')[0];
        if (payload.isDefault) {
            const all = await this.templateRepo.find();
            for (const t of all) {
                if (t.isDefault) {
                    await this.templateRepo.updateById(t.id, { isDefault: false });
                }
            }
        }
        const created = await this.templateRepo.create(payload);
        return safeParseData(created);
    }
    async count(where) {
        return this.templateRepo.count(where);
    }
    async find(filter) {
        await this.ensureDefaultsIfEmpty();
        const list = await this.templateRepo.find(filter);
        return list.map(safeParseData);
    }
    async findById(id) {
        await this.ensureDefaultsIfEmpty();
        const tpl = await this.templateRepo.findById(id);
        return safeParseData(tpl);
    }
    async updateById(id, body) {
        const payload = { ...body };
        if (payload.data !== undefined) {
            payload.data = stringifyData(payload.data);
        }
        payload.updatedAt = new Date().toISOString().split('T')[0];
        if (payload.isDefault) {
            const all = await this.templateRepo.find();
            for (const t of all) {
                if (t.id !== id && t.isDefault) {
                    await this.templateRepo.updateById(t.id, { isDefault: false });
                }
            }
        }
        await this.templateRepo.updateById(id, payload);
        const updated = await this.templateRepo.findById(id);
        return safeParseData(updated);
    }
    async deleteById(id) {
        const count = await this.templateRepo.count();
        if (count.count <= 1) {
            throw new Error('Hệ thống phải có ít nhất 1 mẫu Section!');
        }
        const tpl = await this.templateRepo.findById(id);
        await this.templateRepo.deleteById(id);
        if (tpl.isDefault) {
            const remaining = await this.templateRepo.find();
            if (remaining.length > 0) {
                await this.templateRepo.updateById(remaining[0].id, { isDefault: true });
            }
        }
    }
    async duplicate(id) {
        const source = await this.templateRepo.findById(id);
        const newId = `${source.id}-copy-${Date.now().toString().slice(-4)}`;
        const duplicatedData = {
            id: newId,
            name: `${source.name} (Bản Sao)`,
            description: source.description || '',
            isDefault: false,
            status: source.status || 'active',
            data: source.data,
            createdAt: new Date().toISOString().split('T')[0],
            updatedAt: new Date().toISOString().split('T')[0],
        };
        const created = await this.templateRepo.create(duplicatedData);
        return safeParseData(created);
    }
    async resetDefaults() {
        await this.templateRepo.deleteAll();
        for (const t of exports.SEED_DEFAULT_LANDING_SECTION_TEMPLATES) {
            await this.templateRepo.create(t);
        }
        return { success: true, count: exports.SEED_DEFAULT_LANDING_SECTION_TEMPLATES.length };
    }
    // --------------------------------------------------------------------------
    // ALIAS ROUTES FOR /landing-page
    // --------------------------------------------------------------------------
    async findLandingPage(filter) {
        return this.find(filter);
    }
    async findLandingPageById(id) {
        return this.findById(id);
    }
    async createLandingPage(body) {
        return this.create(body);
    }
    async updateLandingPageById(id, body) {
        return this.updateById(id, body);
    }
    async deleteLandingPageById(id) {
        return this.deleteById(id);
    }
};
exports.LandingSectionTemplateController = LandingSectionTemplateController;
__decorate([
    (0, rest_1.post)('/landing-section-templates'),
    (0, rest_1.response)(200, {
        description: 'LandingSectionTemplate model instance',
        content: { 'application/json': { schema: { type: 'object' } } },
    }),
    __param(0, (0, rest_1.requestBody)({
        content: {
            'application/json': {
                schema: { type: 'object', additionalProperties: true },
            },
        },
    })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LandingSectionTemplateController.prototype, "create", null);
__decorate([
    (0, rest_1.get)('/landing-section-templates/count'),
    (0, rest_1.response)(200, {
        description: 'LandingSectionTemplate model count',
        content: { 'application/json': { schema: repository_1.CountSchema } },
    }),
    __param(0, rest_1.param.where(models_1.LandingSectionTemplate)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LandingSectionTemplateController.prototype, "count", null);
__decorate([
    (0, rest_1.get)('/landing-section-templates'),
    (0, rest_1.response)(200, {
        description: 'Array of LandingSectionTemplate model instances',
        content: {
            'application/json': {
                schema: {
                    type: 'array',
                    items: { type: 'object' },
                },
            },
        },
    }),
    __param(0, rest_1.param.filter(models_1.LandingSectionTemplate)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LandingSectionTemplateController.prototype, "find", null);
__decorate([
    (0, rest_1.get)('/landing-section-templates/{id}'),
    (0, rest_1.response)(200, {
        description: 'LandingSectionTemplate model instance',
        content: {
            'application/json': {
                schema: { type: 'object' },
            },
        },
    }),
    __param(0, rest_1.param.path.string('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LandingSectionTemplateController.prototype, "findById", null);
__decorate([
    (0, rest_1.patch)('/landing-section-templates/{id}'),
    (0, rest_1.response)(200, {
        description: 'LandingSectionTemplate PATCH success',
        content: { 'application/json': { schema: { type: 'object' } } },
    }),
    __param(0, rest_1.param.path.string('id')),
    __param(1, (0, rest_1.requestBody)({
        content: {
            'application/json': {
                schema: { type: 'object', additionalProperties: true },
            },
        },
    })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], LandingSectionTemplateController.prototype, "updateById", null);
__decorate([
    (0, rest_1.del)('/landing-section-templates/{id}'),
    (0, rest_1.response)(204, {
        description: 'LandingSectionTemplate DELETE success',
    }),
    __param(0, rest_1.param.path.string('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LandingSectionTemplateController.prototype, "deleteById", null);
__decorate([
    (0, rest_1.post)('/landing-section-templates/{id}/duplicate'),
    (0, rest_1.response)(200, {
        description: 'Duplicate LandingSectionTemplate instance',
        content: { 'application/json': { schema: { type: 'object' } } },
    }),
    __param(0, rest_1.param.path.string('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LandingSectionTemplateController.prototype, "duplicate", null);
__decorate([
    (0, rest_1.post)('/landing-section-templates/reset-defaults'),
    (0, rest_1.response)(200, {
        description: 'Reset all LandingSectionTemplates to defaults',
        content: { 'application/json': { schema: { type: 'object' } } },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], LandingSectionTemplateController.prototype, "resetDefaults", null);
__decorate([
    (0, rest_1.get)('/landing-page'),
    (0, rest_1.response)(200, {
        description: 'Array of LandingSectionTemplate model instances (alias route)',
        content: {
            'application/json': {
                schema: {
                    type: 'array',
                    items: { type: 'object' },
                },
            },
        },
    }),
    __param(0, rest_1.param.filter(models_1.LandingSectionTemplate)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LandingSectionTemplateController.prototype, "findLandingPage", null);
__decorate([
    (0, rest_1.get)('/landing-page/{id}'),
    (0, rest_1.response)(200, {
        description: 'LandingSectionTemplate model instance by ID (alias route)',
        content: {
            'application/json': {
                schema: { type: 'object' },
            },
        },
    }),
    __param(0, rest_1.param.path.string('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LandingSectionTemplateController.prototype, "findLandingPageById", null);
__decorate([
    (0, rest_1.post)('/landing-page'),
    (0, rest_1.response)(200, {
        description: 'LandingSectionTemplate model instance (alias route)',
        content: { 'application/json': { schema: { type: 'object' } } },
    }),
    __param(0, (0, rest_1.requestBody)({
        content: {
            'application/json': {
                schema: { type: 'object', additionalProperties: true },
            },
        },
    })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LandingSectionTemplateController.prototype, "createLandingPage", null);
__decorate([
    (0, rest_1.patch)('/landing-page/{id}'),
    (0, rest_1.response)(200, {
        description: 'LandingSectionTemplate PATCH success (alias route)',
        content: { 'application/json': { schema: { type: 'object' } } },
    }),
    __param(0, rest_1.param.path.string('id')),
    __param(1, (0, rest_1.requestBody)({
        content: {
            'application/json': {
                schema: { type: 'object', additionalProperties: true },
            },
        },
    })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], LandingSectionTemplateController.prototype, "updateLandingPageById", null);
__decorate([
    (0, rest_1.del)('/landing-page/{id}'),
    (0, rest_1.response)(204, {
        description: 'LandingSectionTemplate DELETE success (alias route)',
    }),
    __param(0, rest_1.param.path.string('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LandingSectionTemplateController.prototype, "deleteLandingPageById", null);
exports.LandingSectionTemplateController = LandingSectionTemplateController = __decorate([
    __param(0, (0, repository_1.repository)(repositories_1.LandingSectionTemplateRepository)),
    __metadata("design:paramtypes", [repositories_1.LandingSectionTemplateRepository])
], LandingSectionTemplateController);
//# sourceMappingURL=landing-section-template.controller.js.map