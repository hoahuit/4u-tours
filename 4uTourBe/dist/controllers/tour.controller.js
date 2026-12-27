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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TourController = void 0;
const core_1 = require("@loopback/core");
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const fs_1 = __importDefault(require("fs"));
const models_1 = require("../models");
const repositories_1 = require("../repositories");
const services_1 = require("../services");
// Columns that belong to the Tour table itself (scalar fields only)
const VALID_TOUR_COLUMNS = new Set([
    'slug', 'title', 'subtitle', 'category', 'country', 'city',
    'duration', 'durationDays', 'airline', 'hotel', 'transportation',
    'price', 'originalPrice', 'childPrice', 'infantPrice',
    // Pricing Formula Fields (Danny @260825)
    'cost', 'marginPercent', 'promotionPercent',
    'group3Percent', 'group5Percent',
    'childDiscountPercent', 'infantDiscountPercent', 'vatPercent',
    'adultNote', 'childNote', 'infantNote', 'bookingPolicyNotes',
    'rating', 'reviewsCount', 'isHot', 'isFeatured', 'isExclusive', 'isCustomer', 'isAdminApproved',
    'seriesType', 'heroImage', 'destinationMap', 'landingSectionTemplateId', 'addonDiscountPercent',
    // Simple text list fields (stored as JSON string, parsed at API layer)
    'highlights', 'included', 'excluded', 'notes', 'travelTips', 'recommendedProductIds',
    // Legacy stringify columns (kept for seamless backward compat)
    'categories', 'departureDates', 'itinerary', 'gallery', 'faq', 'reviews'
]);
// Default inclusion filter to load all child relations
const DEFAULT_TOUR_INCLUDE = [
    { relation: 'tourItineraries', scope: { order: ['orderIndex ASC', 'dayNumber ASC'] } },
    { relation: 'tourDepartureDates', scope: { order: ['orderIndex ASC'] } },
    { relation: 'tourFaqs', scope: { order: ['orderIndex ASC'] } },
    { relation: 'tourReviews', scope: { order: ['orderIndex ASC'] } },
    { relation: 'tourImages', scope: { order: ['orderIndex ASC'] } },
    { relation: 'tourCategoryMappings' },
];
/**
 * Parse a value that might be a JSON string or comma-separated into a native array.
 */
function safeJsonParseArray(val) {
    if (!val)
        return [];
    if (Array.isArray(val))
        return val;
    if (typeof val !== 'string')
        return [val];
    const trimmed = val.trim();
    if (trimmed.startsWith('[')) {
        try {
            const parsed = JSON.parse(trimmed);
            return Array.isArray(parsed) ? parsed : [parsed];
        }
        catch {
            return [];
        }
    }
    if (trimmed.includes(',')) {
        return trimmed.split(',').map(s => s.trim()).filter(Boolean);
    }
    return trimmed ? [trimmed] : [];
}
/**
 * Stringify array/object fields that must be stored as NVARCHAR(MAX) JSON in MSSQL.
 */
function stringifyIfNeeded(val) {
    if (val === null || val === undefined)
        return undefined;
    if (typeof val === 'string')
        return val;
    if (typeof val === 'object')
        return JSON.stringify(val);
    return String(val);
}
/**
 * Extract scalar Tour columns from the raw DTO and normalize boolean/legacy fields.
 */
function extractTourScalarPayload(tour) {
    const tourData = { ...tour };
    if (tourData.id)
        delete tourData.id;
    // Normalize isAdminApproved from legacy isAdminAprove
    const approvedVal = tourData.isAdminApproved !== undefined ? tourData.isAdminApproved : tourData.isAdminAprove;
    if (approvedVal !== undefined) {
        tourData.isAdminApproved = Boolean(approvedVal);
    }
    else if (tourData.isAdminApproved === undefined) {
        tourData.isAdminApproved = tourData.isCustomer ? false : true;
    }
    delete tourData.isAdminAprove;
    // Merge legacy region into categories
    if (tourData.region) {
        const cats = safeJsonParseArray(tourData.categories);
        if (!cats.includes(String(tourData.region))) {
            cats.push(String(tourData.region));
        }
        tourData.categories = JSON.stringify(cats);
        delete tourData.region;
    }
    // Harmonize category with categories[0]
    const parsedCats = safeJsonParseArray(tourData.categories);
    if (parsedCats.length > 0) {
        if (!tourData.category || tourData.category.trim() === '') {
            tourData.category = parsedCats[0];
        }
    }
    else if (tourData.category) {
        parsedCats.push(tourData.category);
        tourData.categories = JSON.stringify(parsedCats);
    }
    // Stringify simple text list fields that stay in the Tour table
    const jsonTextFields = [
        'highlights', 'included', 'excluded', 'notes', 'travelTips', 'recommendedProductIds',
        'categories', 'departureDates', 'itinerary', 'gallery', 'faq', 'reviews'
    ];
    for (const field of jsonTextFields) {
        if (tourData[field] !== undefined && tourData[field] !== null) {
            tourData[field] = stringifyIfNeeded(tourData[field]);
        }
    }
    // Whitelist only valid Tour scalar columns
    const sanitized = {};
    for (const key of Object.keys(tourData)) {
        if (VALID_TOUR_COLUMNS.has(key) && tourData[key] !== undefined) {
            sanitized[key] = tourData[key];
        }
    }
    return sanitized;
}
/**
 * Dual-bridge response enrichment:
 * 1. Parses JSON strings for simple list fields (highlights, included, etc.)
 * 2. Bridges relational data (tourItineraries -> itinerary, tourImages -> gallery, etc.)
 *    so BOTH old and new frontend consumers get pure arrays and work flawlessly!
 */
function enrichTourResponse(tour) {
    if (!tour)
        return tour;
    const tourObj = typeof tour.toJSON === 'function' ? tour.toJSON() : { ...tour };
    // Parse simple text list fields
    const simpleListFields = ['highlights', 'included', 'excluded', 'notes', 'travelTips', 'recommendedProductIds'];
    for (const field of simpleListFields) {
        tourObj[field] = safeJsonParseArray(tourObj[field]);
    }
    // Fallback extraction of recommended Kollection IDs from notes or travelTips
    if (!tourObj.recommendedProductIds || tourObj.recommendedProductIds.length === 0) {
        const rawLists = [...(tourObj.notes || []), ...(tourObj.travelTips || [])];
        for (const item of rawLists) {
            if (typeof item === 'string' && item.includes('__kollections__:')) {
                try {
                    const parsed = JSON.parse(item.split('__kollections__:')[1]);
                    if (Array.isArray(parsed)) {
                        tourObj.recommendedProductIds = parsed;
                        break;
                    }
                }
                catch { }
            }
        }
    }
    // Dual-bridge: Map relational tables to traditional property names if relations exist
    if (Array.isArray(tourObj.tourItineraries) && tourObj.tourItineraries.length > 0) {
        tourObj.itinerary = tourObj.tourItineraries.map((it) => ({
            day: it.dayNumber,
            dayNumber: it.dayNumber,
            title: it.title,
            description: it.description || '',
            image: it.image || '',
            activities: safeJsonParseArray(it.activities),
            transport: it.transport || '',
            transportAndCulinary: typeof it.transport === 'string' && it.transport.trim()
                ? it.transport.split(',').map((s) => s.trim()).filter(Boolean)
                : safeJsonParseArray(it.transport),
            attractions: typeof it.attractions === 'string' && it.attractions.trim()
                ? it.attractions.split(',').map((s) => s.trim()).filter(Boolean)
                : safeJsonParseArray(it.attractions),
        }));
    }
    else {
        tourObj.itinerary = safeJsonParseArray(tourObj.itinerary);
    }
    if (Array.isArray(tourObj.tourDepartureDates) && tourObj.tourDepartureDates.length > 0) {
        tourObj.departureDates = tourObj.tourDepartureDates.map((d) => d.departureDate);
    }
    else {
        tourObj.departureDates = safeJsonParseArray(tourObj.departureDates);
    }
    if (Array.isArray(tourObj.tourImages) && tourObj.tourImages.length > 0) {
        tourObj.gallery = tourObj.tourImages.map((img) => img.imageUrl);
    }
    else {
        tourObj.gallery = safeJsonParseArray(tourObj.gallery);
    }
    if (Array.isArray(tourObj.tourFaqs) && tourObj.tourFaqs.length > 0) {
        tourObj.faq = tourObj.tourFaqs.map((f) => ({
            question: f.question,
            answer: f.answer,
        }));
    }
    else {
        tourObj.faq = safeJsonParseArray(tourObj.faq);
    }
    if (Array.isArray(tourObj.tourReviews) && tourObj.tourReviews.length > 0) {
        tourObj.reviews = tourObj.tourReviews.map((r) => ({
            authorName: r.authorName,
            name: r.authorName,
            rating: r.rating ?? 5,
            comment: r.comment || '',
            avatar: r.avatar || '',
            createdAt: r.createdAt || '',
        }));
    }
    else {
        tourObj.reviews = safeJsonParseArray(tourObj.reviews);
    }
    if (Array.isArray(tourObj.tourCategoryMappings) && tourObj.tourCategoryMappings.length > 0) {
        tourObj.categories = tourObj.tourCategoryMappings.map((c) => c.categorySlug);
    }
    else {
        tourObj.categories = safeJsonParseArray(tourObj.categories);
    }
    // Unified Category Consolidation: Primary category is always categories[0]
    if (tourObj.categories.length > 0) {
        tourObj.category = tourObj.categories[0];
    }
    else if (!tourObj.category) {
        tourObj.category = 'Retreat';
        tourObj.categories = ['Retreat'];
    }
    else {
        tourObj.categories = [tourObj.category];
    }
    // ===== Pricing Formula Calculation (Danny @260825) =====
    // If cost & marginPercent are set, compute derived prices automatically.
    // Otherwise, fall back to legacy price/originalPrice/childPrice/infantPrice.
    const hasCostFormula = typeof tourObj.cost === 'number' && tourObj.cost > 0
        && typeof tourObj.marginPercent === 'number' && tourObj.marginPercent > 0;
    if (hasCostFormula) {
        const cost = tourObj.cost;
        const marginDecimal = tourObj.marginPercent / 100;
        const promotionDecimal = (tourObj.promotionPercent || 0) / 100;
        const group3Decimal = (tourObj.group3Percent || 0) / 100;
        const group5Decimal = (tourObj.group5Percent || 0) / 100;
        const childDiscountDecimal = (tourObj.childDiscountPercent || 0) / 100;
        const infantDiscountDecimal = (tourObj.infantDiscountPercent || 0) / 100;
        // Trị giá = ROUNDUP(Cost / (1 - %Margin), -4) — round up to nearest 10,000
        const rawListPrice = cost / (1 - marginDecimal);
        const listPrice = Math.ceil(rawListPrice / 10000) * 10000;
        // Giá ĐẶC BIỆT = Trị giá × (1 - %Promotion)
        const specialPrice = Math.round((listPrice * (1 - promotionDecimal)) / 1000) * 1000;
        // Group prices
        const group3Price = Math.round((listPrice * (1 - group3Decimal)) / 1000) * 1000;
        const group5Price = Math.round((listPrice * (1 - group5Decimal)) / 1000) * 1000;
        // Child / Infant = Giá Người lớn × (1 - %Discount)
        const computedChildPrice = Math.round((specialPrice * (1 - childDiscountDecimal)) / 1000) * 1000;
        const computedInfantPrice = Math.round((specialPrice * (1 - infantDiscountDecimal)) / 1000) * 1000;
        // Map computed values to response fields
        tourObj.originalPrice = listPrice; // Trị giá (hiển thị gạch ngang)
        tourObj.price = specialPrice; // Giá ĐẶC BIỆT (active price)
        tourObj.childPrice = computedChildPrice; // Giá Trẻ em
        tourObj.infantPrice = computedInfantPrice; // Giá Em bé
        tourObj.group3Price = group3Price; // Giá nhóm 3-4 NL
        tourObj.group5Price = group5Price; // Giá nhóm 5+ NL
        tourObj.listPrice = listPrice; // Alias for Trị giá
    }
    else {
        // Legacy fallback — keep existing price/originalPrice as-is
        tourObj.group3Price = tourObj.price || 0;
        tourObj.group5Price = tourObj.price || 0;
        tourObj.listPrice = tourObj.originalPrice || tourObj.price || 0;
    }
    // Always expose pricing formula inputs so frontend can re-calculate
    tourObj.vatPercent = tourObj.vatPercent ?? 8;
    return tourObj;
}
let TourController = class TourController {
    constructor(tourRepository, tourItineraryRepo, tourDepartureDateRepo, tourFaqRepo, tourReviewRepo, tourImageRepo, tourCategoryMappingRepo) {
        this.tourRepository = tourRepository;
        this.tourItineraryRepo = tourItineraryRepo;
        this.tourDepartureDateRepo = tourDepartureDateRepo;
        this.tourFaqRepo = tourFaqRepo;
        this.tourReviewRepo = tourReviewRepo;
        this.tourImageRepo = tourImageRepo;
        this.tourCategoryMappingRepo = tourCategoryMappingRepo;
    }
    /**
     * Dual-Bridge Upsert: Accepts either explicit relational arrays (tourItineraries, tourDepartureDates, etc.)
     * OR legacy arrays/strings (itinerary, departureDates, gallery, faq, reviews, categories)
     * and populates the relational child tables seamlessly.
     */
    async upsertChildren(tourId, dto) {
        // 1. Itineraries
        const rawItineraries = dto.tourItineraries ?? safeJsonParseArray(dto.itinerary);
        if (Array.isArray(rawItineraries) && rawItineraries.length > 0) {
            await this.tourItineraryRepo.deleteAll({ tourId });
            for (let i = 0; i < rawItineraries.length; i++) {
                const item = rawItineraries[i];
                if (!item || typeof item !== 'object')
                    continue;
                await this.tourItineraryRepo.create({
                    tourId,
                    dayNumber: item.dayNumber ?? item.day ?? (i + 1),
                    title: item.title || `Ngày ${i + 1}`,
                    description: item.description || '',
                    image: item.image || '',
                    activities: typeof item.activities === 'object' ? JSON.stringify(item.activities) : (item.activities || ''),
                    transport: item.transport || item.transportAndCulinary || '',
                    attractions: item.attractions || '',
                    orderIndex: item.orderIndex ?? i,
                });
            }
        }
        // 2. Departure Dates
        const rawDates = dto.tourDepartureDates ?? safeJsonParseArray(dto.departureDates);
        if (Array.isArray(rawDates) && rawDates.length > 0) {
            await this.tourDepartureDateRepo.deleteAll({ tourId });
            for (let i = 0; i < rawDates.length; i++) {
                const item = rawDates[i];
                const dateStr = typeof item === 'string' ? item : (item.departureDate || item.date || '');
                if (!dateStr)
                    continue;
                await this.tourDepartureDateRepo.create({
                    tourId,
                    departureDate: dateStr,
                    availableSeats: typeof item === 'object' ? (item.availableSeats ?? 0) : 0,
                    status: typeof item === 'object' ? (item.status || 'available') : 'available',
                    priceOverride: typeof item === 'object' ? item.priceOverride : undefined,
                    orderIndex: typeof item === 'object' ? (item.orderIndex ?? i) : i,
                });
            }
        }
        // 3. FAQs
        const rawFaqs = dto.tourFaqs ?? safeJsonParseArray(dto.faq);
        if (Array.isArray(rawFaqs) && rawFaqs.length > 0) {
            await this.tourFaqRepo.deleteAll({ tourId });
            for (let i = 0; i < rawFaqs.length; i++) {
                const item = rawFaqs[i];
                if (!item || typeof item !== 'object' || !item.question)
                    continue;
                await this.tourFaqRepo.create({
                    tourId,
                    question: item.question || '',
                    answer: item.answer || '',
                    orderIndex: item.orderIndex ?? i,
                });
            }
        }
        // 4. Reviews
        const rawReviews = dto.tourReviews ?? safeJsonParseArray(dto.reviews);
        if (Array.isArray(rawReviews) && rawReviews.length > 0) {
            await this.tourReviewRepo.deleteAll({ tourId });
            for (let i = 0; i < rawReviews.length; i++) {
                const item = rawReviews[i];
                if (!item || typeof item !== 'object')
                    continue;
                await this.tourReviewRepo.create({
                    tourId,
                    authorName: item.authorName || item.name || 'Ẩn danh',
                    rating: item.rating ?? 5,
                    comment: item.comment || '',
                    avatar: item.avatar || '',
                    createdAt: item.createdAt || new Date().toISOString(),
                    orderIndex: item.orderIndex ?? i,
                });
            }
        }
        // 5. Gallery Images
        const rawImages = dto.tourImages ?? safeJsonParseArray(dto.gallery);
        if (Array.isArray(rawImages) && rawImages.length > 0) {
            await this.tourImageRepo.deleteAll({ tourId });
            for (let i = 0; i < rawImages.length; i++) {
                const item = rawImages[i];
                const imageUrl = typeof item === 'string' ? item : (item.imageUrl || item.url || '');
                if (!imageUrl)
                    continue;
                await this.tourImageRepo.create({
                    tourId,
                    imageUrl,
                    caption: typeof item === 'object' ? (item.caption || '') : '',
                    orderIndex: typeof item === 'object' ? (item.orderIndex ?? i) : i,
                });
            }
        }
        // 6. Category Mappings
        const rawCategories = dto.tourCategoryMappings ?? safeJsonParseArray(dto.categories);
        if (Array.isArray(rawCategories)) {
            await this.tourCategoryMappingRepo.deleteAll({ tourId });
            const addedSlugs = new Set();
            for (const item of rawCategories) {
                const slug = typeof item === 'string' ? item : (item.categorySlug || item.slug || '');
                if (slug && !addedSlugs.has(slug)) {
                    addedSlugs.add(slug);
                    await this.tourCategoryMappingRepo.create({ tourId, categorySlug: slug });
                }
            }
        }
    }
    async downloadTemplate(res) {
        const filePath = (0, services_1.resolveFilePath)(undefined, 'tour-update.xlsx');
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', 'attachment; filename="tour-update.xlsx"');
        const fileStream = fs_1.default.createReadStream(filePath);
        return fileStream.pipe(res);
    }
    async importExcel(body) {
        return (0, services_1.importToursFromExcel)(body?.filePath, body?.fileData);
    }
    async create(tour) {
        const tourData = extractTourScalarPayload(tour);
        const created = await this.tourRepository.create(tourData);
        if (created.id) {
            await this.upsertChildren(created.id, tour);
        }
        const result = await this.tourRepository.findById(created.id, { include: DEFAULT_TOUR_INCLUDE });
        return enrichTourResponse(result);
    }
    async count(where) {
        return this.tourRepository.count(where);
    }
    async find(filter) {
        const effectiveFilter = {
            ...filter,
            include: filter?.include ?? DEFAULT_TOUR_INCLUDE,
        };
        const tours = await this.tourRepository.find(effectiveFilter);
        return tours.map(enrichTourResponse);
    }
    async findBySlug(slug) {
        const tours = await this.tourRepository.find({
            where: { slug },
            include: DEFAULT_TOUR_INCLUDE,
        });
        if (tours[0])
            return enrichTourResponse(tours[0]);
        return null;
    }
    async findById(id, filter) {
        const effectiveFilter = {
            ...filter,
            include: filter?.include ?? DEFAULT_TOUR_INCLUDE,
        };
        const tour = await this.tourRepository.findById(id, effectiveFilter);
        return enrichTourResponse(tour);
    }
    async updateById(id, tour) {
        const tourData = extractTourScalarPayload(tour);
        await this.tourRepository.updateById(id, tourData);
        await this.upsertChildren(id, tour);
        const result = await this.tourRepository.findById(id, { include: DEFAULT_TOUR_INCLUDE });
        return enrichTourResponse(result);
    }
    async updateBySlug(slug, tour) {
        const tourData = extractTourScalarPayload(tour);
        const existing = await this.tourRepository.find({ where: { slug } });
        if (existing && existing.length > 0 && existing[0].id) {
            await this.tourRepository.updateById(existing[0].id, tourData);
            await this.upsertChildren(existing[0].id, tour);
            const result = await this.tourRepository.findById(existing[0].id, { include: DEFAULT_TOUR_INCLUDE });
            return enrichTourResponse(result);
        }
        else {
            const created = await this.tourRepository.create({ ...tourData, slug });
            if (created.id) {
                await this.upsertChildren(created.id, tour);
            }
            const result = await this.tourRepository.findById(created.id, { include: DEFAULT_TOUR_INCLUDE });
            return enrichTourResponse(result);
        }
    }
    async replaceById(id, tour) {
        const tourData = extractTourScalarPayload(tour);
        await this.tourRepository.replaceById(id, tourData);
        await this.upsertChildren(id, tour);
        const result = await this.tourRepository.findById(id, { include: DEFAULT_TOUR_INCLUDE });
        return enrichTourResponse(result);
    }
    async deleteById(id) {
        const num = Number(id);
        if (!isNaN(num) && num > 0) {
            await this.tourItineraryRepo.deleteAll({ tourId: num });
            await this.tourDepartureDateRepo.deleteAll({ tourId: num });
            await this.tourFaqRepo.deleteAll({ tourId: num });
            await this.tourReviewRepo.deleteAll({ tourId: num });
            await this.tourImageRepo.deleteAll({ tourId: num });
            await this.tourCategoryMappingRepo.deleteAll({ tourId: num });
            await this.tourRepository.deleteById(num);
        }
        else {
            const existing = await this.tourRepository.find({ where: { slug: id } });
            if (existing && existing.length > 0 && existing[0].id) {
                const tourId = existing[0].id;
                await this.tourItineraryRepo.deleteAll({ tourId });
                await this.tourDepartureDateRepo.deleteAll({ tourId });
                await this.tourFaqRepo.deleteAll({ tourId });
                await this.tourReviewRepo.deleteAll({ tourId });
                await this.tourImageRepo.deleteAll({ tourId });
                await this.tourCategoryMappingRepo.deleteAll({ tourId });
                await this.tourRepository.deleteById(tourId);
            }
        }
    }
    async deleteBySlug(slug) {
        const existing = await this.tourRepository.find({ where: { slug } });
        if (existing && existing.length > 0 && existing[0].id) {
            const tourId = existing[0].id;
            await this.tourItineraryRepo.deleteAll({ tourId });
            await this.tourDepartureDateRepo.deleteAll({ tourId });
            await this.tourFaqRepo.deleteAll({ tourId });
            await this.tourReviewRepo.deleteAll({ tourId });
            await this.tourImageRepo.deleteAll({ tourId });
            await this.tourCategoryMappingRepo.deleteAll({ tourId });
            await this.tourRepository.deleteById(tourId);
        }
    }
};
exports.TourController = TourController;
__decorate([
    (0, rest_1.get)('/tours/download-template'),
    (0, rest_1.response)(200, {
        description: 'Download tour-update.xlsx template',
    }),
    __param(0, (0, core_1.inject)(rest_1.RestBindings.Http.RESPONSE)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TourController.prototype, "downloadTemplate", null);
__decorate([
    (0, rest_1.post)('/tours/import-excel'),
    (0, rest_1.response)(200, {
        description: 'Import or update tours from tour-update.xlsx or base64 payload',
        content: { 'application/json': { schema: { type: 'object' } } },
    }),
    __param(0, (0, rest_1.requestBody)({
        content: {
            'application/json': {
                schema: {
                    type: 'object',
                    properties: {
                        filePath: { type: 'string' },
                        fileData: { type: 'string' },
                        filename: { type: 'string' },
                    },
                },
            },
        },
    })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TourController.prototype, "importExcel", null);
__decorate([
    (0, rest_1.post)('/tours'),
    (0, rest_1.response)(200, {
        description: 'Tour model instance',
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
], TourController.prototype, "create", null);
__decorate([
    (0, rest_1.get)('/tours/count'),
    (0, rest_1.response)(200, {
        description: 'Tour model count',
        content: { 'application/json': { schema: repository_1.CountSchema } },
    }),
    __param(0, rest_1.param.where(models_1.Tour)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TourController.prototype, "count", null);
__decorate([
    (0, rest_1.get)('/tours'),
    (0, rest_1.response)(200, {
        description: 'Array of Tour model instances with relations',
        content: {
            'application/json': {
                schema: {
                    type: 'array',
                    items: { type: 'object' },
                },
            },
        },
    }),
    __param(0, rest_1.param.filter(models_1.Tour)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TourController.prototype, "find", null);
__decorate([
    (0, rest_1.get)('/tours/slug/{slug}'),
    (0, rest_1.response)(200, {
        description: 'Tour model instance by slug',
        content: { 'application/json': { schema: { type: 'object' } } },
    }),
    __param(0, rest_1.param.path.string('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TourController.prototype, "findBySlug", null);
__decorate([
    (0, rest_1.get)('/tours/{id}'),
    (0, rest_1.response)(200, {
        description: 'Tour model instance',
        content: {
            'application/json': {
                schema: { type: 'object' },
            },
        },
    }),
    __param(0, rest_1.param.path.number('id')),
    __param(1, rest_1.param.filter(models_1.Tour, { exclude: 'where' })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], TourController.prototype, "findById", null);
__decorate([
    (0, rest_1.patch)('/tours/{id}'),
    (0, rest_1.response)(200, {
        description: 'Tour PATCH success',
        content: { 'application/json': { schema: { type: 'object' } } },
    }),
    __param(0, rest_1.param.path.number('id')),
    __param(1, (0, rest_1.requestBody)({
        content: {
            'application/json': {
                schema: { type: 'object', additionalProperties: true },
            },
        },
    })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], TourController.prototype, "updateById", null);
__decorate([
    (0, rest_1.patch)('/tours/slug/{slug}'),
    (0, rest_1.response)(200, {
        description: 'Tour PATCH by slug success',
        content: { 'application/json': { schema: { type: 'object' } } },
    }),
    __param(0, rest_1.param.path.string('slug')),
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
], TourController.prototype, "updateBySlug", null);
__decorate([
    (0, rest_1.put)('/tours/{id}'),
    (0, rest_1.response)(200, {
        description: 'Tour PUT success',
        content: { 'application/json': { schema: { type: 'object' } } },
    }),
    __param(0, rest_1.param.path.number('id')),
    __param(1, (0, rest_1.requestBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], TourController.prototype, "replaceById", null);
__decorate([
    (0, rest_1.del)('/tours/{id}'),
    (0, rest_1.response)(204, {
        description: 'Tour DELETE success',
    }),
    __param(0, rest_1.param.path.string('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TourController.prototype, "deleteById", null);
__decorate([
    (0, rest_1.del)('/tours/slug/{slug}'),
    (0, rest_1.response)(204, {
        description: 'Tour DELETE by slug success',
    }),
    __param(0, rest_1.param.path.string('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TourController.prototype, "deleteBySlug", null);
exports.TourController = TourController = __decorate([
    __param(0, (0, repository_1.repository)(repositories_1.TourRepository)),
    __param(1, (0, repository_1.repository)(repositories_1.TourItineraryRepository)),
    __param(2, (0, repository_1.repository)(repositories_1.TourDepartureDateRepository)),
    __param(3, (0, repository_1.repository)(repositories_1.TourFaqRepository)),
    __param(4, (0, repository_1.repository)(repositories_1.TourReviewRepository)),
    __param(5, (0, repository_1.repository)(repositories_1.TourImageRepository)),
    __param(6, (0, repository_1.repository)(repositories_1.TourCategoryMappingRepository)),
    __metadata("design:paramtypes", [repositories_1.TourRepository,
        repositories_1.TourItineraryRepository,
        repositories_1.TourDepartureDateRepository,
        repositories_1.TourFaqRepository,
        repositories_1.TourReviewRepository,
        repositories_1.TourImageRepository,
        repositories_1.TourCategoryMappingRepository])
], TourController);
//# sourceMappingURL=tour.controller.js.map