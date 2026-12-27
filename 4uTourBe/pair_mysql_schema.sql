-- CreateTable
CREATE TABLE `Tours` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `subtitle` VARCHAR(191) NULL,
    `category` VARCHAR(191) NOT NULL,
    `country` VARCHAR(191) NOT NULL DEFAULT 'Việt Nam',
    `city` VARCHAR(191) NOT NULL,
    `duration` VARCHAR(191) NOT NULL,
    `durationDays` INTEGER NOT NULL DEFAULT 3,
    `airline` VARCHAR(191) NULL,
    `hotel` VARCHAR(191) NULL,
    `transportation` VARCHAR(191) NULL,
    `price` DOUBLE NOT NULL,
    `originalPrice` DOUBLE NULL,
    `childPrice` DOUBLE NULL,
    `infantPrice` DOUBLE NULL,
    `adultNote` TEXT NULL,
    `childNote` TEXT NULL,
    `infantNote` TEXT NULL,
    `bookingPolicyNotes` TEXT NULL,
    `rating` DOUBLE NULL DEFAULT 5,
    `reviewsCount` INTEGER NULL DEFAULT 0,
    `isHot` BOOLEAN NULL DEFAULT false,
    `isFeatured` BOOLEAN NULL DEFAULT false,
    `isExclusive` BOOLEAN NULL DEFAULT false,
    `isCustomer` BOOLEAN NULL DEFAULT false,
    `isAdminApproved` BOOLEAN NULL DEFAULT true,
    `seriesType` VARCHAR(191) NULL,
    `heroImage` VARCHAR(191) NOT NULL,
    `destinationMap` VARCHAR(191) NULL,
    `landingSectionTemplateId` VARCHAR(191) NULL,
    `highlights` TEXT NULL,
    `included` TEXT NULL,
    `excluded` TEXT NULL,
    `notes` TEXT NULL,
    `travelTips` TEXT NULL,
    `categories` TEXT NULL,
    `departureDates` TEXT NULL,
    `itinerary` TEXT NULL,
    `gallery` TEXT NULL,
    `faq` TEXT NULL,
    `reviews` TEXT NULL,

    UNIQUE INDEX `Tours_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `TourItineraries` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tourId` INTEGER NOT NULL,
    `dayNumber` INTEGER NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `description` TEXT NULL,
    `image` VARCHAR(191) NULL,
    `activities` TEXT NULL,
    `transport` VARCHAR(191) NULL,
    `attractions` VARCHAR(191) NULL,
    `orderIndex` INTEGER NULL DEFAULT 0,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `TourDepartureDates` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tourId` INTEGER NOT NULL,
    `departureDate` VARCHAR(191) NOT NULL,
    `availableSeats` INTEGER NULL DEFAULT 0,
    `status` VARCHAR(191) NULL DEFAULT 'available',
    `priceOverride` DOUBLE NULL,
    `orderIndex` INTEGER NULL DEFAULT 0,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `TourFaqs` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tourId` INTEGER NOT NULL,
    `question` TEXT NOT NULL,
    `answer` TEXT NOT NULL,
    `orderIndex` INTEGER NULL DEFAULT 0,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `TourReviews` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tourId` INTEGER NOT NULL,
    `authorName` VARCHAR(191) NOT NULL,
    `rating` DOUBLE NULL DEFAULT 5,
    `comment` TEXT NULL,
    `avatar` VARCHAR(191) NULL,
    `createdAt` VARCHAR(191) NULL,
    `orderIndex` INTEGER NULL DEFAULT 0,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `TourImages` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tourId` INTEGER NOT NULL,
    `imageUrl` VARCHAR(191) NOT NULL,
    `caption` VARCHAR(191) NULL,
    `orderIndex` INTEGER NULL DEFAULT 0,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `TourCategoryMappings` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tourId` INTEGER NOT NULL,
    `categorySlug` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `TourCategoryMappings_tourId_categorySlug_key`(`tourId`, `categorySlug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Products` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `subtitle` VARCHAR(191) NULL,
    `category` VARCHAR(191) NOT NULL DEFAULT 'Trà & Thảo Mộc',
    `sku` VARCHAR(191) NULL,
    `price` DOUBLE NOT NULL,
    `originalPrice` DOUBLE NULL,
    `stock` INTEGER NULL DEFAULT 100,
    `heroImage` VARCHAR(191) NOT NULL,
    `description` TEXT NULL,
    `isFeatured` BOOLEAN NULL DEFAULT false,
    `isNewArrival` BOOLEAN NULL DEFAULT false,
    `isBestSeller` BOOLEAN NULL DEFAULT false,
    `rating` DOUBLE NULL DEFAULT 5,
    `reviewsCount` INTEGER NULL DEFAULT 0,
    `gallery` TEXT NULL,
    `specifications` TEXT NULL,

    UNIQUE INDEX `Products_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ProductImages` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `productId` INTEGER NOT NULL,
    `imageUrl` VARCHAR(191) NOT NULL,
    `caption` VARCHAR(191) NULL,
    `orderIndex` INTEGER NULL DEFAULT 0,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ProductSpecifications` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `productId` INTEGER NOT NULL,
    `specKey` VARCHAR(191) NOT NULL,
    `specValue` VARCHAR(191) NOT NULL,
    `orderIndex` INTEGER NULL DEFAULT 0,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Bookings` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `bookingCode` VARCHAR(191) NULL,
    `customerName` VARCHAR(191) NOT NULL,
    `customerEmail` VARCHAR(191) NULL,
    `customerPhone` VARCHAR(191) NOT NULL,
    `preferredCallTime` VARCHAR(191) NULL DEFAULT 'Sáng (8h - 12h)',
    `tourName` VARCHAR(191) NULL,
    `travelDate` VARCHAR(191) NULL,
    `guestsCount` INTEGER NULL DEFAULT 1,
    `amount` DOUBLE NULL,
    `status` VARCHAR(191) NULL DEFAULT 'Chưa tư vấn',
    `createdAt` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Consultations` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `customerName` VARCHAR(191) NOT NULL,
    `customerPhone` VARCHAR(191) NOT NULL,
    `customerEmail` VARCHAR(191) NULL,
    `preferredCallTime` VARCHAR(191) NULL DEFAULT 'Sáng (8h - 12h)',
    `tourName` VARCHAR(191) NULL,
    `tourSlug` VARCHAR(191) NULL,
    `note` TEXT NULL,
    `status` VARCHAR(191) NULL DEFAULT 'Chưa tư vấn',
    `createdAt` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `CustomTourRequests` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `requestCode` VARCHAR(191) NULL,
    `customerName` VARCHAR(191) NOT NULL,
    `customerPhone` VARCHAR(191) NOT NULL,
    `customerEmail` VARCHAR(191) NULL,
    `preferredCallTime` VARCHAR(191) NULL DEFAULT 'Sáng (8h - 12h)',
    `destination` VARCHAR(191) NULL,
    `durationDays` INTEGER NULL DEFAULT 3,
    `numberOfGuests` INTEGER NULL DEFAULT 2,
    `budgetPerPerson` DOUBLE NULL,
    `travelStyle` VARCHAR(191) NULL,
    `departureMonth` VARCHAR(191) NULL,
    `specialRequests` TEXT NULL,
    `status` VARCHAR(191) NULL DEFAULT 'Chưa tư vấn',
    `createdAt` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ShopOrders` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `orderCode` VARCHAR(191) NULL,
    `customerName` VARCHAR(191) NOT NULL,
    `customerPhone` VARCHAR(191) NOT NULL,
    `customerEmail` VARCHAR(191) NULL,
    `shippingAddress` TEXT NULL,
    `paymentMethod` VARCHAR(191) NULL DEFAULT 'COD',
    `orderNotes` TEXT NULL,
    `totalAmount` DOUBLE NOT NULL DEFAULT 0,
    `shippingFee` DOUBLE NULL DEFAULT 0,
    `status` VARCHAR(191) NULL DEFAULT 'Chờ xác nhận',
    `createdAt` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ShopOrderItems` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `orderId` INTEGER NOT NULL,
    `productId` INTEGER NULL,
    `productTitle` VARCHAR(191) NOT NULL,
    `productSku` VARCHAR(191) NULL,
    `price` DOUBLE NOT NULL DEFAULT 0,
    `quantity` INTEGER NOT NULL DEFAULT 1,
    `subtotal` DOUBLE NOT NULL DEFAULT 0,
    `heroImage` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `TourBookings` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `bookingCode` VARCHAR(191) NULL,
    `customerName` VARCHAR(191) NOT NULL,
    `customerPhone` VARCHAR(191) NOT NULL,
    `customerEmail` VARCHAR(191) NULL,
    `shippingAddress` TEXT NULL,
    `tourTitle` VARCHAR(191) NOT NULL,
    `tourSlug` VARCHAR(191) NULL,
    `tourPrice` DOUBLE NOT NULL DEFAULT 0,
    `departureDate` VARCHAR(191) NULL,
    `numberOfGuests` INTEGER NULL DEFAULT 1,
    `addonItemsJson` TEXT NULL,
    `totalAmount` DOUBLE NOT NULL DEFAULT 0,
    `paymentMethod` VARCHAR(191) NULL DEFAULT 'Chuyển khoản QR',
    `notes` TEXT NULL,
    `status` VARCHAR(191) NULL DEFAULT 'Chờ xác nhận',
    `createdAt` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Blogs` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `subtitle` VARCHAR(191) NULL,
    `category` VARCHAR(191) NOT NULL,
    `authorName` VARCHAR(191) NOT NULL,
    `authorRole` VARCHAR(191) NULL,
    `heroImage` VARCHAR(191) NULL,
    `readTime` VARCHAR(191) NULL DEFAULT '5 min read',
    `publishedDate` VARCHAR(191) NULL,

    UNIQUE INDEX `Blogs_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Destinations` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `country` VARCHAR(191) NOT NULL,
    `region` VARCHAR(191) NOT NULL,
    `heroImage` VARCHAR(191) NULL,
    `overview` VARCHAR(191) NULL,

    UNIQUE INDEX `Destinations_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `MenuCategories` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,
    `parentSlug` VARCHAR(191) NULL,
    `menuType` VARCHAR(191) NULL DEFAULT 'mega_menu',
    `orderIndex` INTEGER NULL DEFAULT 0,
    `icon` VARCHAR(191) NULL,
    `color` VARCHAR(191) NULL,
    `iconColor` VARCHAR(191) NULL,
    `description` VARCHAR(191) NULL,
    `subItems` TEXT NULL,

    UNIQUE INDEX `MenuCategories_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `About` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `companyName` VARCHAR(191) NOT NULL,
    `tagline` VARCHAR(191) NOT NULL,
    `story` VARCHAR(191) NULL,
    `vision` VARCHAR(191) NULL,
    `mission` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Settings` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `paypalClientId` VARCHAR(191) NULL,
    `supportHotline` VARCHAR(191) NULL,
    `adminEmail` VARCHAR(191) NULL,
    `seoTitle` VARCHAR(191) NULL,
    `seoDescription` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Faqs` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `category` VARCHAR(191) NOT NULL,
    `question` VARCHAR(191) NOT NULL,
    `answer` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Partners` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `category` VARCHAR(191) NOT NULL,
    `logoText` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Promotions` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `code` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `subtitle` VARCHAR(191) NULL,
    `discountBadge` VARCHAR(191) NOT NULL,
    `discountPercent` DOUBLE NULL DEFAULT 0,
    `category` VARCHAR(191) NOT NULL,
    `expiryDate` VARCHAR(191) NOT NULL,
    `applicableTourSlugs` TEXT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Services` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `subtitle` VARCHAR(191) NULL,
    `heroImage` VARCHAR(191) NULL,
    `iconName` VARCHAR(191) NULL DEFAULT 'Heart',
    `description` VARCHAR(191) NULL,

    UNIQUE INDEX `Services_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `TeamMembers` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `role` VARCHAR(191) NOT NULL,
    `department` VARCHAR(191) NULL,
    `portrait` VARCHAR(191) NULL,
    `bio` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Testimonials` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `customerName` VARCHAR(191) NULL,
    `occupation` VARCHAR(191) NULL,
    `rating` DOUBLE NULL DEFAULT 5,
    `visitedTour` VARCHAR(191) NULL,
    `comment` VARCHAR(191) NULL,
    `color` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Users` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `username` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `fullName` VARCHAR(191) NOT NULL,
    `role` VARCHAR(191) NOT NULL DEFAULT 'consultant',
    `avatar` VARCHAR(191) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` VARCHAR(191) NULL,
    `lastLoginAt` VARCHAR(191) NULL,

    UNIQUE INDEX `Users_username_key`(`username`),
    UNIQUE INDEX `Users_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `LandingSectionTemplates` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `description` TEXT NULL,
    `isDefault` BOOLEAN NOT NULL DEFAULT false,
    `status` VARCHAR(191) NOT NULL DEFAULT 'active',
    `data` TEXT NOT NULL,
    `createdAt` VARCHAR(191) NULL,
    `updatedAt` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `TourItineraries` ADD CONSTRAINT `TourItineraries_tourId_fkey` FOREIGN KEY (`tourId`) REFERENCES `Tours`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `TourDepartureDates` ADD CONSTRAINT `TourDepartureDates_tourId_fkey` FOREIGN KEY (`tourId`) REFERENCES `Tours`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `TourFaqs` ADD CONSTRAINT `TourFaqs_tourId_fkey` FOREIGN KEY (`tourId`) REFERENCES `Tours`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `TourReviews` ADD CONSTRAINT `TourReviews_tourId_fkey` FOREIGN KEY (`tourId`) REFERENCES `Tours`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `TourImages` ADD CONSTRAINT `TourImages_tourId_fkey` FOREIGN KEY (`tourId`) REFERENCES `Tours`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `TourCategoryMappings` ADD CONSTRAINT `TourCategoryMappings_tourId_fkey` FOREIGN KEY (`tourId`) REFERENCES `Tours`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ProductImages` ADD CONSTRAINT `ProductImages_productId_fkey` FOREIGN KEY (`productId`) REFERENCES `Products`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ProductSpecifications` ADD CONSTRAINT `ProductSpecifications_productId_fkey` FOREIGN KEY (`productId`) REFERENCES `Products`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ShopOrderItems` ADD CONSTRAINT `ShopOrderItems_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `ShopOrders`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

