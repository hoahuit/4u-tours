"use strict";
// @ts-nocheck
/**
 * migrate-json-to-relational.ts
 *
 * One-time migration script that reads existing Tours with stringify JSON columns
 * and populates the new relational child tables:
 *   - TourItineraries
 *   - TourDepartureDates
 *   - TourFaqs
 *   - TourReviews
 *   - TourImages (from gallery)
 *   - TourCategoryMappings (from categories)
 *
 * Usage:
 *   npx ts-node src/migrate-json-to-relational.ts
 *   -- OR after build --
 *   node dist/migrate-json-to-relational.js
 */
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
const client_1 = require("@prisma/client");
const dotenv = __importStar(require("dotenv"));
dotenv.config();
const prisma = new client_1.PrismaClient();
function safeJsonParse(val) {
    if (!val || typeof val !== 'string')
        return [];
    const trimmed = val.trim();
    if (!trimmed.startsWith('[') && !trimmed.startsWith('{')) {
        // Might be comma-separated
        if (trimmed.includes(',')) {
            return trimmed.split(',').map(s => s.trim()).filter(Boolean);
        }
        return trimmed ? [trimmed] : [];
    }
    try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed))
            return parsed;
        if (typeof parsed === 'object')
            return [parsed];
        return [parsed];
    }
    catch {
        return [];
    }
}
async function migrateTourItineraries(tourId, itineraryJson) {
    const items = safeJsonParse(itineraryJson);
    if (items.length === 0)
        return 0;
    let count = 0;
    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (typeof item !== 'object')
            continue;
        await prisma.tourItinerary.create({
            data: {
                tourId,
                dayNumber: item.dayNumber ?? item.day ?? (i + 1),
                title: item.title || `Ngày ${i + 1}`,
                description: item.description || '',
                image: item.image || '',
                activities: Array.isArray(item.activities)
                    ? JSON.stringify(item.activities)
                    : (item.activities || ''),
                transport: item.transport || item.transportAndCulinary || '',
                attractions: item.attractions || '',
                orderIndex: i,
            },
        });
        count++;
    }
    return count;
}
async function migrateTourDepartureDates(tourId, datesJson) {
    const items = safeJsonParse(datesJson);
    if (items.length === 0)
        return 0;
    let count = 0;
    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const dateStr = typeof item === 'string' ? item : (item.departureDate || item.date || String(item));
        await prisma.tourDepartureDate.create({
            data: {
                tourId,
                departureDate: dateStr,
                availableSeats: typeof item === 'object' ? (item.availableSeats ?? 0) : 0,
                status: typeof item === 'object' ? (item.status || 'available') : 'available',
                orderIndex: i,
            },
        });
        count++;
    }
    return count;
}
async function migrateTourFaqs(tourId, faqJson) {
    const items = safeJsonParse(faqJson);
    if (items.length === 0)
        return 0;
    let count = 0;
    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (typeof item !== 'object' || !item.question)
            continue;
        await prisma.tourFaq.create({
            data: {
                tourId,
                question: item.question || '',
                answer: item.answer || '',
                orderIndex: i,
            },
        });
        count++;
    }
    return count;
}
async function migrateTourReviews(tourId, reviewsJson) {
    const items = safeJsonParse(reviewsJson);
    if (items.length === 0)
        return 0;
    let count = 0;
    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (typeof item !== 'object')
            continue;
        await prisma.tourReview.create({
            data: {
                tourId,
                authorName: item.authorName || item.name || 'Ẩn danh',
                rating: item.rating ?? 5,
                comment: item.comment || item.text || '',
                avatar: item.avatar || '',
                createdAt: item.createdAt || new Date().toISOString(),
                orderIndex: i,
            },
        });
        count++;
    }
    return count;
}
async function migrateTourImages(tourId, galleryJson) {
    const items = safeJsonParse(galleryJson);
    if (items.length === 0)
        return 0;
    let count = 0;
    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const imageUrl = typeof item === 'string' ? item : (item.imageUrl || item.url || item.src || '');
        if (!imageUrl)
            continue;
        await prisma.tourImage.create({
            data: {
                tourId,
                imageUrl,
                caption: typeof item === 'object' ? (item.caption || '') : '',
                orderIndex: i,
            },
        });
        count++;
    }
    return count;
}
async function migrateTourCategories(tourId, categoriesJson) {
    const items = safeJsonParse(categoriesJson);
    if (items.length === 0)
        return 0;
    let count = 0;
    for (const item of items) {
        const slug = typeof item === 'string' ? item : (item.slug || item.categorySlug || '');
        if (!slug)
            continue;
        // Check if mapping already exists (upsert behavior)
        const existing = await prisma.tourCategoryMapping.findFirst({
            where: { tourId, categorySlug: slug },
        });
        if (!existing) {
            await prisma.tourCategoryMapping.create({
                data: { tourId, categorySlug: slug },
            });
            count++;
        }
    }
    return count;
}
async function main() {
    console.log('=== Migration: Stringify JSON → Relational Tables ===\n');
    const allTours = await prisma.tour.findMany();
    console.log(`Found ${allTours.length} tours to migrate.\n`);
    let totalItineraries = 0;
    let totalDates = 0;
    let totalFaqs = 0;
    let totalReviews = 0;
    let totalImages = 0;
    let totalCategories = 0;
    for (const tour of allTours) {
        console.log(`--- Tour #${tour.id}: "${tour.title}" (${tour.slug}) ---`);
        const itCount = await migrateTourItineraries(tour.id, tour.itinerary);
        totalItineraries += itCount;
        if (itCount > 0)
            console.log(`  ✓ Itineraries: ${itCount} rows`);
        const dateCount = await migrateTourDepartureDates(tour.id, tour.departureDates);
        totalDates += dateCount;
        if (dateCount > 0)
            console.log(`  ✓ DepartureDates: ${dateCount} rows`);
        const faqCount = await migrateTourFaqs(tour.id, tour.faq);
        totalFaqs += faqCount;
        if (faqCount > 0)
            console.log(`  ✓ FAQs: ${faqCount} rows`);
        const revCount = await migrateTourReviews(tour.id, tour.reviews);
        totalReviews += revCount;
        if (revCount > 0)
            console.log(`  ✓ Reviews: ${revCount} rows`);
        const imgCount = await migrateTourImages(tour.id, tour.gallery);
        totalImages += imgCount;
        if (imgCount > 0)
            console.log(`  ✓ Images: ${imgCount} rows`);
        const catCount = await migrateTourCategories(tour.id, tour.categories);
        totalCategories += catCount;
        if (catCount > 0)
            console.log(`  ✓ Categories: ${catCount} mappings`);
    }
    console.log('\n=== Migration Summary ===');
    console.log(`Tours processed:      ${allTours.length}`);
    console.log(`TourItineraries:      ${totalItineraries}`);
    console.log(`TourDepartureDates:   ${totalDates}`);
    console.log(`TourFaqs:             ${totalFaqs}`);
    console.log(`TourReviews:          ${totalReviews}`);
    console.log(`TourImages:           ${totalImages}`);
    console.log(`TourCategoryMappings: ${totalCategories}`);
    console.log('\n✅ Migration complete!');
}
main()
    .then(() => prisma.$disconnect())
    .catch((e) => {
    console.error('❌ Migration failed:', e);
    prisma.$disconnect();
    process.exit(1);
});
//# sourceMappingURL=migrate-json-to-relational.js.map