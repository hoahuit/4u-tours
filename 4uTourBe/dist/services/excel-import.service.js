"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.importProductsFromExcel = exports.importToursFromExcel = exports.resolveFilePath = void 0;
const exceljs_1 = __importDefault(require("exceljs"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const prisma_1 = require("../lib/prisma");
function getCellString(val) {
    if (val === null || val === undefined)
        return '';
    if (typeof val === 'string')
        return val.trim();
    if (typeof val === 'number')
        return String(val);
    if (typeof val === 'boolean')
        return val ? 'true' : 'false';
    if (typeof val === 'object') {
        if (val.richText && Array.isArray(val.richText)) {
            return val.richText.map((t) => t.text).join('').trim();
        }
        if (val.result !== undefined) {
            return getCellString(val.result);
        }
        if (val.text !== undefined) {
            return getCellString(val.text);
        }
    }
    return String(val).trim();
}
function getCellNumber(val, fallback = 0) {
    if (val === null || val === undefined)
        return fallback;
    if (typeof val === 'number')
        return isNaN(val) ? fallback : val;
    const str = getCellString(val).replace(/[^\d.-]/g, '');
    const num = parseFloat(str);
    return isNaN(num) ? fallback : num;
}
function getCellBool(val, fallback = false) {
    if (val === null || val === undefined)
        return fallback;
    if (typeof val === 'boolean')
        return val;
    const str = getCellString(val).toLowerCase();
    if (['có', 'yes', 'true', '1', 'y'].includes(str))
        return true;
    if (['không', 'no', 'false', '0', 'n'].includes(str))
        return false;
    return fallback;
}
function slugify(text) {
    return text
        .toString()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[đĐ]/g, 'd')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}
function parseNumberedList(text) {
    if (!text)
        return [];
    const lines = text.split('\n');
    const items = [];
    for (let line of lines) {
        line = line.trim();
        if (!line)
            continue;
        // Remove leading numbering like "1. ", "2) ", "- "
        const cleaned = line.replace(/^\d+[\.\)\-]\s*/, '').trim();
        if (cleaned)
            items.push(cleaned);
    }
    return items;
}
function resolveFilePath(providedPath, defaultFilename = 'tour-update.xlsx') {
    if (providedPath && fs_1.default.existsSync(providedPath))
        return providedPath;
    const possiblePaths = [
        path_1.default.join(process.cwd(), defaultFilename),
        path_1.default.join(process.cwd(), '..', defaultFilename),
        path_1.default.join(__dirname, '../../..', defaultFilename),
        path_1.default.join(__dirname, '../..', defaultFilename),
    ];
    for (const p of possiblePaths) {
        if (fs_1.default.existsSync(p))
            return p;
    }
    throw new Error(`Không tìm thấy file Excel "${defaultFilename}". Vui lòng kiểm tra lại đường dẫn file.`);
}
exports.resolveFilePath = resolveFilePath;
/**
 * ============================================================================
 * 1. IMPORT TOURS FROM tour-update.xlsx (5 TABS)
 * ============================================================================
 */
async function importToursFromExcel(excelPath, base64Data) {
    const workbook = new exceljs_1.default.Workbook();
    if (base64Data) {
        const cleanBase64 = base64Data.replace(/^data:.*?;base64,/, '');
        const buffer = Buffer.from(cleanBase64, 'base64');
        await workbook.xlsx.load(buffer);
    }
    else {
        const filePath = resolveFilePath(excelPath, 'tour-update.xlsx');
        await workbook.xlsx.readFile(filePath);
    }
    const toursMap = new Map();
    const itinerariesMap = new Map();
    const highlightsMap = new Map();
    const galleryMap = new Map();
    // 1. Parse Sheet "Thông Tin & Phân Phối"
    const s1 = workbook.getWorksheet('Thông Tin & Phân Phối') || workbook.worksheets[0];
    if (s1) {
        s1.eachRow((row, rowNumber) => {
            if (rowNumber <= 3)
                return; // Skip headers (Rows 1 & 2: Banners, Row 3: Headers)
            const title = getCellString(row.getCell(2).value);
            if (!title)
                return;
            const subtitle = getCellString(row.getCell(3).value);
            const landingPage = getCellString(row.getCell(4).value);
            const slug = landingPage || slugify(title);
            const categoriesRaw = getCellString(row.getCell(5).value);
            const country = getCellString(row.getCell(6).value) || 'Việt Nam';
            const city = getCellString(row.getCell(7).value);
            const destinationMap = getCellString(row.getCell(8).value);
            const duration = getCellString(row.getCell(9).value) || '3 ngày 2 đêm';
            const durationDays = parseInt(duration.match(/\d+/)?.[0] || '3', 10);
            const departureDatesRaw = getCellString(row.getCell(10).value);
            const hotel = getCellString(row.getCell(11).value);
            const transportation = getCellString(row.getCell(12).value) || 'Xe du lịch';
            const airline = getCellString(row.getCell(13).value);
            const includedRaw = getCellString(row.getCell(14).value);
            const excludedRaw = getCellString(row.getCell(15).value);
            const heroImage = getCellString(row.getCell(16).value) || '/uploads/hero-default.jpg';
            const categoriesList = categoriesRaw ? categoriesRaw.split(/[,;\n]+/).map(s => s.trim()).filter(Boolean) : ['chua-lanh'];
            const departureDatesList = departureDatesRaw ? departureDatesRaw.split(/[,;\n]+/).map(s => s.trim()).filter(Boolean) : [];
            const includedList = parseNumberedList(includedRaw);
            const excludedList = parseNumberedList(excludedRaw);
            toursMap.set(title.toLowerCase(), {
                title,
                slug,
                subtitle,
                landingSectionTemplateId: landingPage || null,
                category: categoriesList[0] || 'chua-lanh',
                categories: JSON.stringify(categoriesList),
                country,
                city,
                destinationMap,
                duration,
                durationDays,
                departureDates: JSON.stringify(departureDatesList),
                rawDepartureDates: departureDatesList,
                hotel,
                transportation,
                airline,
                included: JSON.stringify(includedList),
                excluded: JSON.stringify(excludedList),
                heroImage,
                categoriesList,
            });
        });
    }
    // 2. Parse Sheet "Bảng Giá & Dịch Vụ"
    const s2 = workbook.getWorksheet('Bảng Giá & Dịch Vụ') || workbook.worksheets[1];
    if (s2) {
        s2.eachRow((row, rowNumber) => {
            if (rowNumber <= 3)
                return;
            const title = getCellString(row.getCell(2).value);
            if (!title)
                return;
            const key = title.toLowerCase();
            const tour = toursMap.get(key) || { title, slug: slugify(title) };
            const cost = getCellNumber(row.getCell(3).value, 5000000);
            const marginPercent = getCellNumber(row.getCell(4).value, 40);
            const listPriceInput = getCellNumber(row.getCell(5).value, 0);
            const promotionPercent = getCellNumber(row.getCell(6).value, 20);
            const finalPriceInput = getCellNumber(row.getCell(7).value, 0);
            // Danny @260825 Formula: listPrice = ROUNDUP(cost / (1 - margin%), -4)
            const calculatedListPrice = listPriceInput > 0
                ? listPriceInput
                : Math.ceil(cost / Math.max(0.01, (1 - marginPercent / 100)) / 10000) * 10000;
            // finalPrice = listPrice * (1 - promotion%)
            const calculatedFinalPrice = finalPriceInput > 0
                ? finalPriceInput
                : Math.round(calculatedListPrice * (1 - promotionPercent / 100));
            const group3Percent = getCellNumber(row.getCell(8).value, 25);
            const group5Percent = getCellNumber(row.getCell(9).value, 30);
            const childDiscountPercent = getCellNumber(row.getCell(10).value, 0);
            const infantDiscountPercent = getCellNumber(row.getCell(11).value, 50);
            const vatPercent = getCellNumber(row.getCell(12).value, 8);
            const adultNote = getCellString(row.getCell(13).value) || 'Từ 12 tuổi trở lên';
            const childNote = getCellString(row.getCell(14).value) || 'Từ 6 đến dưới 12 tuổi';
            const infantNote = getCellString(row.getCell(15).value) || 'Dưới 6 tuổi';
            const bookingPolicyNotes = getCellString(row.getCell(16).value) || '-';
            const childPrice = childDiscountPercent > 0
                ? Math.round(calculatedFinalPrice * (1 - childDiscountPercent / 100))
                : calculatedFinalPrice;
            const infantPrice = infantDiscountPercent > 0
                ? Math.round(calculatedFinalPrice * (1 - infantDiscountPercent / 100))
                : 0;
            toursMap.set(key, {
                ...tour,
                cost,
                marginPercent,
                originalPrice: calculatedListPrice,
                price: calculatedFinalPrice,
                promotionPercent,
                group3Percent,
                group5Percent,
                childDiscountPercent,
                infantDiscountPercent,
                vatPercent,
                adultNote,
                childNote,
                infantNote,
                bookingPolicyNotes,
                childPrice,
                infantPrice,
            });
        });
    }
    // 3. Parse Sheet "Điểm Nổi Bật"
    const s3 = workbook.getWorksheet('Điểm Nổi Bật') || workbook.worksheets[2];
    if (s3) {
        s3.eachRow((row, rowNumber) => {
            if (rowNumber <= 3)
                return;
            const title = getCellString(row.getCell(2).value);
            if (!title)
                return;
            const highlights = [];
            for (let col = 3; col <= 8; col++) {
                const val = getCellString(row.getCell(col).value);
                if (val)
                    highlights.push(val);
            }
            highlightsMap.set(title.toLowerCase(), highlights);
        });
    }
    // 4. Parse Sheet "Lịch Trình Chi Tiết"
    const s4 = workbook.getWorksheet('Lịch Trình Chi Tiết') || workbook.worksheets[3];
    if (s4) {
        s4.eachRow((row, rowNumber) => {
            if (rowNumber <= 3)
                return;
            const title = getCellString(row.getCell(2).value);
            if (!title)
                return;
            const dayRaw = getCellString(row.getCell(3).value);
            const dayNumber = parseInt(dayRaw.match(/\d+/)?.[0] || '1', 10);
            const dayTitle = getCellString(row.getCell(4).value) || `Ngày ${dayNumber}`;
            const dayDesc = getCellString(row.getCell(5).value);
            const activitiesRaw = getCellString(row.getCell(6).value);
            const transport = getCellString(row.getCell(7).value) || 'Xe du lịch';
            const attractions = getCellString(row.getCell(8).value);
            const image = getCellString(row.getCell(9).value);
            const activitiesList = parseNumberedList(activitiesRaw);
            const dayItem = {
                dayNumber,
                title: dayTitle,
                description: dayDesc,
                activities: JSON.stringify(activitiesList.length > 0 ? activitiesList : [activitiesRaw]),
                transport,
                attractions,
                image,
                orderIndex: dayNumber - 1,
            };
            const key = title.toLowerCase();
            const existing = itinerariesMap.get(key) || [];
            existing.push(dayItem);
            itinerariesMap.set(key, existing);
        });
    }
    // 5. Parse Sheet "Bộ Sưu Tập Ảnh"
    const s5 = workbook.getWorksheet('Bộ Sưu Tập Ảnh') || workbook.worksheets[4];
    if (s5) {
        s5.eachRow((row, rowNumber) => {
            if (rowNumber <= 3)
                return;
            const title = getCellString(row.getCell(2).value);
            if (!title)
                return;
            const folder = getCellString(row.getCell(3).value);
            const images = [];
            for (let col = 4; col <= 8; col++) {
                const img = getCellString(row.getCell(col).value);
                if (img)
                    images.push(img);
            }
            galleryMap.set(title.toLowerCase(), { folder, images });
        });
    }
    // Execute Database Upserts
    const result = {
        success: true,
        importedCount: 0,
        createdCount: 0,
        updatedCount: 0,
        items: [],
        errors: [],
    };
    for (const [key, tourData] of toursMap.entries()) {
        try {
            const highlights = highlightsMap.get(key) || [];
            if (highlights.length > 0) {
                tourData.highlights = JSON.stringify(highlights);
            }
            const galleryData = galleryMap.get(key);
            if (galleryData && galleryData.images.length > 0) {
                tourData.gallery = JSON.stringify(galleryData.images);
            }
            // Check existing by slug OR title
            let existingTour = await prisma_1.prisma.tour.findFirst({
                where: {
                    OR: [
                        { slug: tourData.slug },
                        { title: tourData.title },
                    ],
                },
            });
            let tourId;
            let action;
            const { categoriesList, rawDepartureDates, ...tourRecord } = tourData;
            if (existingTour) {
                existingTour = await prisma_1.prisma.tour.update({
                    where: { id: existingTour.id },
                    data: tourRecord,
                });
                tourId = existingTour.id;
                action = 'updated';
                result.updatedCount++;
            }
            else {
                const createdTour = await prisma_1.prisma.tour.create({
                    data: tourRecord,
                });
                tourId = createdTour.id;
                action = 'created';
                result.createdCount++;
            }
            result.importedCount++;
            result.items.push({ id: tourId, slug: tourData.slug, title: tourData.title, action });
            // Clean old child records
            await prisma_1.prisma.tourItinerary.deleteMany({ where: { tourId } });
            await prisma_1.prisma.tourDepartureDate.deleteMany({ where: { tourId } });
            await prisma_1.prisma.tourCategoryMapping.deleteMany({ where: { tourId } });
            await prisma_1.prisma.tourImage.deleteMany({ where: { tourId } });
            // Insert Itineraries
            const days = itinerariesMap.get(key) || [];
            for (const d of days) {
                await prisma_1.prisma.tourItinerary.create({
                    data: {
                        tourId,
                        dayNumber: d.dayNumber,
                        title: d.title,
                        description: d.description,
                        activities: d.activities,
                        transport: d.transport,
                        attractions: d.attractions,
                        image: d.image,
                        orderIndex: d.orderIndex,
                    },
                });
            }
            // Insert Departure Dates
            if (rawDepartureDates && rawDepartureDates.length > 0) {
                for (let i = 0; i < rawDepartureDates.length; i++) {
                    await prisma_1.prisma.tourDepartureDate.create({
                        data: {
                            tourId,
                            departureDate: rawDepartureDates[i],
                            availableSeats: 25,
                            status: 'available',
                            orderIndex: i,
                        },
                    });
                }
            }
            // Insert Category Mappings
            if (categoriesList && categoriesList.length > 0) {
                for (const cat of categoriesList) {
                    await prisma_1.prisma.tourCategoryMapping.create({
                        data: {
                            tourId,
                            categorySlug: cat,
                        },
                    });
                }
            }
            // Insert Gallery Images
            if (galleryData && galleryData.images.length > 0) {
                for (let i = 0; i < galleryData.images.length; i++) {
                    await prisma_1.prisma.tourImage.create({
                        data: {
                            tourId,
                            imageUrl: galleryData.images[i],
                            caption: `${tourData.title} - Ảnh ${i + 1}`,
                            orderIndex: i,
                        },
                    });
                }
            }
        }
        catch (err) {
            result.errors.push(`Lỗi khi import tour "${tourData.title}": ${err?.message || err}`);
        }
    }
    return result;
}
exports.importToursFromExcel = importToursFromExcel;
/**
 * ============================================================================
 * 2. IMPORT PRODUCTS FROM kollection4u-update.xlsx
 * ============================================================================
 */
async function importProductsFromExcel(excelPath, base64Data) {
    const workbook = new exceljs_1.default.Workbook();
    if (base64Data) {
        const cleanBase64 = base64Data.replace(/^data:.*?;base64,/, '');
        const buffer = Buffer.from(cleanBase64, 'base64');
        await workbook.xlsx.load(buffer);
    }
    else {
        const filePath = resolveFilePath(excelPath, 'kollection4u-update.xlsx');
        await workbook.xlsx.readFile(filePath);
    }
    const sheet = workbook.getWorksheet('🛍️ Nhập Nhiều Sản Phẩm') || workbook.worksheets[0];
    if (!sheet) {
        throw new Error('Không tìm thấy sheet danh sách sản phẩm trong file Excel.');
    }
    const result = {
        success: true,
        importedCount: 0,
        createdCount: 0,
        updatedCount: 0,
        items: [],
        errors: [],
    };
    const rowsToProcess = [];
    sheet.eachRow((row, rowNumber) => {
        if (rowNumber <= 3)
            return; // Skip headers
        const title = getCellString(row.getCell(2).value);
        if (!title)
            return;
        const sku = getCellString(row.getCell(3).value) || `4U-SKU-${rowNumber}`;
        const subtitle = getCellString(row.getCell(4).value);
        const category = getCellString(row.getCell(5).value) || 'Trà & Thảo Mộc';
        const stock = Math.max(0, Math.floor(getCellNumber(row.getCell(6).value, 50)));
        const price = getCellNumber(row.getCell(7).value, 100000);
        const originalPrice = getCellNumber(row.getCell(8).value, 0) || Math.round(price * 1.25);
        const heroImage = getCellString(row.getCell(9).value) || '/uploads/product-default.jpg';
        const galleryRaw = getCellString(row.getCell(10).value);
        const specifications = getCellString(row.getCell(11).value);
        const description = getCellString(row.getCell(12).value);
        const isFeatured = getCellBool(row.getCell(13).value, false);
        const isNewArrival = getCellBool(row.getCell(14).value, false);
        const isBestSeller = getCellBool(row.getCell(15).value, false);
        const slug = slugify(title);
        const galleryList = galleryRaw ? galleryRaw.split(/[,;\n]+/).map(s => s.trim()).filter(Boolean) : [heroImage];
        rowsToProcess.push({
            title,
            slug,
            sku,
            subtitle,
            category,
            stock,
            price,
            originalPrice,
            heroImage,
            gallery: JSON.stringify(galleryList),
            specifications,
            description,
            isFeatured,
            isNewArrival,
            isBestSeller,
            galleryList,
        });
    });
    for (const prodData of rowsToProcess) {
        try {
            const { galleryList, ...productRecord } = prodData;
            let existingProduct = await prisma_1.prisma.product.findFirst({
                where: {
                    OR: [
                        ...(prodData.sku ? [{ sku: prodData.sku }] : []),
                        { slug: prodData.slug },
                        { title: prodData.title },
                    ],
                },
            });
            let productId;
            let action;
            if (existingProduct) {
                const { slug, ...dataWithoutSlug } = productRecord;
                existingProduct = await prisma_1.prisma.product.update({
                    where: { id: existingProduct.id },
                    data: dataWithoutSlug,
                });
                productId = existingProduct.id;
                action = 'updated';
                result.updatedCount++;
            }
            else {
                const createdProduct = await prisma_1.prisma.product.create({
                    data: productRecord,
                });
                productId = createdProduct.id;
                action = 'created';
                result.createdCount++;
            }
            result.importedCount++;
            result.items.push({ id: productId, slug: prodData.slug, title: prodData.title, action });
            // Clean & Re-insert child ProductImage records
            await prisma_1.prisma.productImage.deleteMany({ where: { productId } });
            if (galleryList && galleryList.length > 0) {
                for (let i = 0; i < galleryList.length; i++) {
                    await prisma_1.prisma.productImage.create({
                        data: {
                            productId,
                            imageUrl: galleryList[i],
                            caption: `${prodData.title} - Ảnh ${i + 1}`,
                            orderIndex: i,
                        },
                    });
                }
            }
            // Clean & Re-insert child ProductSpecification records
            await prisma_1.prisma.productSpecification.deleteMany({ where: { productId } });
            if (prodData.specifications) {
                const specLines = prodData.specifications.split(/[\n|;]+/).map((s) => s.trim()).filter(Boolean);
                for (let i = 0; i < specLines.length; i++) {
                    const parts = specLines[i].split(/[:=]/);
                    if (parts.length >= 2) {
                        const specKey = parts[0].trim();
                        const specValue = parts.slice(1).join(':').trim();
                        if (specKey && specValue) {
                            await prisma_1.prisma.productSpecification.create({
                                data: {
                                    productId,
                                    specKey,
                                    specValue,
                                    orderIndex: i,
                                },
                            });
                        }
                    }
                }
            }
        }
        catch (err) {
            result.errors.push(`Lỗi khi import sản phẩm "${prodData.title}": ${err?.message || err}`);
        }
    }
    return result;
}
exports.importProductsFromExcel = importProductsFromExcel;
//# sourceMappingURL=excel-import.service.js.map