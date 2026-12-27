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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tour = void 0;
const repository_1 = require("@loopback/repository");
const tour_itinerary_model_1 = require("./tour-itinerary.model");
const tour_departure_date_model_1 = require("./tour-departure-date.model");
const tour_faq_model_1 = require("./tour-faq.model");
const tour_review_model_1 = require("./tour-review.model");
const tour_image_model_1 = require("./tour-image.model");
const tour_category_mapping_model_1 = require("./tour-category-mapping.model");
let Tour = class Tour extends repository_1.Entity {
    constructor(data) {
        super(data);
    }
};
exports.Tour = Tour;
__decorate([
    (0, repository_1.property)({
        type: 'number',
        id: true,
        generated: true,
    }),
    __metadata("design:type", Number)
], Tour.prototype, "id", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true }),
    __metadata("design:type", String)
], Tour.prototype, "slug", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true }),
    __metadata("design:type", String)
], Tour.prototype, "title", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string' }),
    __metadata("design:type", String)
], Tour.prototype, "subtitle", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true }),
    __metadata("design:type", String)
], Tour.prototype, "category", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', default: 'Việt Nam' }),
    __metadata("design:type", String)
], Tour.prototype, "country", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true }),
    __metadata("design:type", String)
], Tour.prototype, "city", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true }),
    __metadata("design:type", String)
], Tour.prototype, "duration", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', default: 3, mysql: { columnName: 'durationDays' }, postgresql: { columnName: 'durationDays' } }),
    __metadata("design:type", Number)
], Tour.prototype, "durationDays", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string' }),
    __metadata("design:type", String)
], Tour.prototype, "airline", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string' }),
    __metadata("design:type", String)
], Tour.prototype, "hotel", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string' }),
    __metadata("design:type", String)
], Tour.prototype, "transportation", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', required: true }),
    __metadata("design:type", Number)
], Tour.prototype, "price", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', mysql: { columnName: 'originalPrice' }, postgresql: { columnName: 'originalPrice' } }),
    __metadata("design:type", Number)
], Tour.prototype, "originalPrice", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', mysql: { columnName: 'childPrice' }, postgresql: { columnName: 'childPrice' } }),
    __metadata("design:type", Number)
], Tour.prototype, "childPrice", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', mysql: { columnName: 'infantPrice' }, postgresql: { columnName: 'infantPrice' } }),
    __metadata("design:type", Number)
], Tour.prototype, "infantPrice", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', default: 0 }),
    __metadata("design:type", Number)
], Tour.prototype, "cost", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', default: 0, mysql: { columnName: 'marginPercent' }, postgresql: { columnName: 'marginPercent' } }),
    __metadata("design:type", Number)
], Tour.prototype, "marginPercent", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', default: 0, mysql: { columnName: 'promotionPercent' }, postgresql: { columnName: 'promotionPercent' } }),
    __metadata("design:type", Number)
], Tour.prototype, "promotionPercent", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', default: 0, mysql: { columnName: 'group3Percent' }, postgresql: { columnName: 'group3Percent' } }),
    __metadata("design:type", Number)
], Tour.prototype, "group3Percent", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', default: 0, mysql: { columnName: 'group5Percent' }, postgresql: { columnName: 'group5Percent' } }),
    __metadata("design:type", Number)
], Tour.prototype, "group5Percent", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', default: 0, mysql: { columnName: 'childDiscountPercent' }, postgresql: { columnName: 'childDiscountPercent' } }),
    __metadata("design:type", Number)
], Tour.prototype, "childDiscountPercent", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', default: 0, mysql: { columnName: 'infantDiscountPercent' }, postgresql: { columnName: 'infantDiscountPercent' } }),
    __metadata("design:type", Number)
], Tour.prototype, "infantDiscountPercent", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', default: 8, mysql: { columnName: 'vatPercent' }, postgresql: { columnName: 'vatPercent' } }),
    __metadata("design:type", Number)
], Tour.prototype, "vatPercent", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { columnName: 'adultNote', dataType: 'text' }, postgresql: { columnName: 'adultNote', dataType: 'text' } }),
    __metadata("design:type", String)
], Tour.prototype, "adultNote", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { columnName: 'childNote', dataType: 'text' }, postgresql: { columnName: 'childNote', dataType: 'text' } }),
    __metadata("design:type", String)
], Tour.prototype, "childNote", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { columnName: 'infantNote', dataType: 'text' }, postgresql: { columnName: 'infantNote', dataType: 'text' } }),
    __metadata("design:type", String)
], Tour.prototype, "infantNote", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { columnName: 'bookingPolicyNotes', dataType: 'text' }, postgresql: { columnName: 'bookingPolicyNotes', dataType: 'text' } }),
    __metadata("design:type", String)
], Tour.prototype, "bookingPolicyNotes", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', default: 5 }),
    __metadata("design:type", Number)
], Tour.prototype, "rating", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', default: 0, mysql: { columnName: 'reviewsCount' }, postgresql: { columnName: 'reviewsCount' } }),
    __metadata("design:type", Number)
], Tour.prototype, "reviewsCount", void 0);
__decorate([
    (0, repository_1.property)({ type: 'boolean', default: false, mysql: { columnName: 'isHot' }, postgresql: { columnName: 'isHot' } }),
    __metadata("design:type", Boolean)
], Tour.prototype, "isHot", void 0);
__decorate([
    (0, repository_1.property)({ type: 'boolean', default: false, mysql: { columnName: 'isFeatured' }, postgresql: { columnName: 'isFeatured' } }),
    __metadata("design:type", Boolean)
], Tour.prototype, "isFeatured", void 0);
__decorate([
    (0, repository_1.property)({ type: 'boolean', default: false, mysql: { columnName: 'isExclusive' }, postgresql: { columnName: 'isExclusive' } }),
    __metadata("design:type", Boolean)
], Tour.prototype, "isExclusive", void 0);
__decorate([
    (0, repository_1.property)({ type: 'boolean', default: false, mysql: { columnName: 'isCustomer' }, postgresql: { columnName: 'isCustomer' } }),
    __metadata("design:type", Boolean)
], Tour.prototype, "isCustomer", void 0);
__decorate([
    (0, repository_1.property)({ type: 'boolean', default: true, mysql: { columnName: 'isAdminApproved' }, postgresql: { columnName: 'isAdminApproved' } }),
    __metadata("design:type", Boolean)
], Tour.prototype, "isAdminApproved", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { columnName: 'seriesType' }, postgresql: { columnName: 'seriesType' } }),
    __metadata("design:type", String)
], Tour.prototype, "seriesType", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true, mysql: { columnName: 'heroImage' }, postgresql: { columnName: 'heroImage' } }),
    __metadata("design:type", String)
], Tour.prototype, "heroImage", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { columnName: 'destinationMap' }, postgresql: { columnName: 'destinationMap' } }),
    __metadata("design:type", String)
], Tour.prototype, "destinationMap", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { columnName: 'landingSectionTemplateId' }, postgresql: { columnName: 'landingSectionTemplateId' } }),
    __metadata("design:type", String)
], Tour.prototype, "landingSectionTemplateId", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } }),
    __metadata("design:type", Object)
], Tour.prototype, "highlights", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } }),
    __metadata("design:type", Object)
], Tour.prototype, "included", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } }),
    __metadata("design:type", Object)
], Tour.prototype, "excluded", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } }),
    __metadata("design:type", Object)
], Tour.prototype, "notes", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { columnName: 'travelTips', dataType: 'text' }, postgresql: { columnName: 'travelTips', dataType: 'text' } }),
    __metadata("design:type", Object)
], Tour.prototype, "travelTips", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { columnName: 'recommendedProductIds', dataType: 'text' }, postgresql: { columnName: 'recommendedProductIds', dataType: 'text' } }),
    __metadata("design:type", Object)
], Tour.prototype, "recommendedProductIds", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', mysql: { columnName: 'addonDiscountPercent' }, postgresql: { columnName: 'addonDiscountPercent' } }),
    __metadata("design:type", Number)
], Tour.prototype, "addonDiscountPercent", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } }),
    __metadata("design:type", Object)
], Tour.prototype, "categories", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { columnName: 'departureDates', dataType: 'text' }, postgresql: { columnName: 'departureDates', dataType: 'text' } }),
    __metadata("design:type", Object)
], Tour.prototype, "departureDates", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } }),
    __metadata("design:type", Object)
], Tour.prototype, "itinerary", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } }),
    __metadata("design:type", Object)
], Tour.prototype, "gallery", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } }),
    __metadata("design:type", Object)
], Tour.prototype, "faq", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } }),
    __metadata("design:type", Object)
], Tour.prototype, "reviews", void 0);
__decorate([
    (0, repository_1.hasMany)(() => tour_itinerary_model_1.TourItinerary, { keyTo: 'tourId' }),
    __metadata("design:type", Array)
], Tour.prototype, "tourItineraries", void 0);
__decorate([
    (0, repository_1.hasMany)(() => tour_departure_date_model_1.TourDepartureDate, { keyTo: 'tourId' }),
    __metadata("design:type", Array)
], Tour.prototype, "tourDepartureDates", void 0);
__decorate([
    (0, repository_1.hasMany)(() => tour_faq_model_1.TourFaq, { keyTo: 'tourId' }),
    __metadata("design:type", Array)
], Tour.prototype, "tourFaqs", void 0);
__decorate([
    (0, repository_1.hasMany)(() => tour_review_model_1.TourReview, { keyTo: 'tourId' }),
    __metadata("design:type", Array)
], Tour.prototype, "tourReviews", void 0);
__decorate([
    (0, repository_1.hasMany)(() => tour_image_model_1.TourImage, { keyTo: 'tourId' }),
    __metadata("design:type", Array)
], Tour.prototype, "tourImages", void 0);
__decorate([
    (0, repository_1.hasMany)(() => tour_category_mapping_model_1.TourCategoryMapping, { keyTo: 'tourId' }),
    __metadata("design:type", Array)
], Tour.prototype, "tourCategoryMappings", void 0);
exports.Tour = Tour = __decorate([
    (0, repository_1.model)({
        settings: {
            strict: false,
            mysql: { table: 'Tours' }, postgresql: { table: 'Tours' },
        },
    }),
    __metadata("design:paramtypes", [Object])
], Tour);
//# sourceMappingURL=tour.model.js.map