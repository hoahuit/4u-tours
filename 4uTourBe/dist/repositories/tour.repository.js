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
exports.TourRepository = void 0;
const core_1 = require("@loopback/core");
const repository_1 = require("@loopback/repository");
const datasources_1 = require("../datasources");
const models_1 = require("../models");
let TourRepository = class TourRepository extends repository_1.DefaultCrudRepository {
    constructor(dataSource, tourItineraryRepoGetter, tourDepartureDateRepoGetter, tourFaqRepoGetter, tourReviewRepoGetter, tourImageRepoGetter, tourCategoryMappingRepoGetter) {
        super(models_1.Tour, dataSource);
        this.tourItineraryRepoGetter = tourItineraryRepoGetter;
        this.tourDepartureDateRepoGetter = tourDepartureDateRepoGetter;
        this.tourFaqRepoGetter = tourFaqRepoGetter;
        this.tourReviewRepoGetter = tourReviewRepoGetter;
        this.tourImageRepoGetter = tourImageRepoGetter;
        this.tourCategoryMappingRepoGetter = tourCategoryMappingRepoGetter;
        this.tourItineraries = this.createHasManyRepositoryFactoryFor('tourItineraries', tourItineraryRepoGetter);
        this.registerInclusionResolver('tourItineraries', this.tourItineraries.inclusionResolver);
        this.tourDepartureDates = this.createHasManyRepositoryFactoryFor('tourDepartureDates', tourDepartureDateRepoGetter);
        this.registerInclusionResolver('tourDepartureDates', this.tourDepartureDates.inclusionResolver);
        this.tourFaqs = this.createHasManyRepositoryFactoryFor('tourFaqs', tourFaqRepoGetter);
        this.registerInclusionResolver('tourFaqs', this.tourFaqs.inclusionResolver);
        this.tourReviews = this.createHasManyRepositoryFactoryFor('tourReviews', tourReviewRepoGetter);
        this.registerInclusionResolver('tourReviews', this.tourReviews.inclusionResolver);
        this.tourImages = this.createHasManyRepositoryFactoryFor('tourImages', tourImageRepoGetter);
        this.registerInclusionResolver('tourImages', this.tourImages.inclusionResolver);
        this.tourCategoryMappings = this.createHasManyRepositoryFactoryFor('tourCategoryMappings', tourCategoryMappingRepoGetter);
        this.registerInclusionResolver('tourCategoryMappings', this.tourCategoryMappings.inclusionResolver);
    }
};
exports.TourRepository = TourRepository;
exports.TourRepository = TourRepository = __decorate([
    __param(0, (0, core_1.inject)('datasources.db')),
    __param(1, repository_1.repository.getter('TourItineraryRepository')),
    __param(2, repository_1.repository.getter('TourDepartureDateRepository')),
    __param(3, repository_1.repository.getter('TourFaqRepository')),
    __param(4, repository_1.repository.getter('TourReviewRepository')),
    __param(5, repository_1.repository.getter('TourImageRepository')),
    __param(6, repository_1.repository.getter('TourCategoryMappingRepository')),
    __metadata("design:paramtypes", [datasources_1.DbDataSource, Function, Function, Function, Function, Function, Function])
], TourRepository);
//# sourceMappingURL=tour.repository.js.map