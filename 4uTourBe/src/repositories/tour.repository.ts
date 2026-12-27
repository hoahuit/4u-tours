import { inject, Getter } from '@loopback/core';
import { DefaultCrudRepository, HasManyRepositoryFactory, repository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { Tour, TourItinerary, TourDepartureDate, TourFaq, TourReview, TourImage, TourCategoryMapping } from '../models';
import { TourItineraryRepository } from './tour-itinerary.repository';
import { TourDepartureDateRepository } from './tour-departure-date.repository';
import { TourFaqRepository } from './tour-faq.repository';
import { TourReviewRepository } from './tour-review.repository';
import { TourImageRepository } from './tour-image.repository';
import { TourCategoryMappingRepository } from './tour-category-mapping.repository';

export class TourRepository extends DefaultCrudRepository<
  Tour,
  typeof Tour.prototype.id
> {
  public readonly tourItineraries: HasManyRepositoryFactory<TourItinerary, typeof Tour.prototype.id>;
  public readonly tourDepartureDates: HasManyRepositoryFactory<TourDepartureDate, typeof Tour.prototype.id>;
  public readonly tourFaqs: HasManyRepositoryFactory<TourFaq, typeof Tour.prototype.id>;
  public readonly tourReviews: HasManyRepositoryFactory<TourReview, typeof Tour.prototype.id>;
  public readonly tourImages: HasManyRepositoryFactory<TourImage, typeof Tour.prototype.id>;
  public readonly tourCategoryMappings: HasManyRepositoryFactory<TourCategoryMapping, typeof Tour.prototype.id>;

  constructor(
    @inject('datasources.db') dataSource: DbDataSource,
    @repository.getter('TourItineraryRepository') protected tourItineraryRepoGetter: Getter<TourItineraryRepository>,
    @repository.getter('TourDepartureDateRepository') protected tourDepartureDateRepoGetter: Getter<TourDepartureDateRepository>,
    @repository.getter('TourFaqRepository') protected tourFaqRepoGetter: Getter<TourFaqRepository>,
    @repository.getter('TourReviewRepository') protected tourReviewRepoGetter: Getter<TourReviewRepository>,
    @repository.getter('TourImageRepository') protected tourImageRepoGetter: Getter<TourImageRepository>,
    @repository.getter('TourCategoryMappingRepository') protected tourCategoryMappingRepoGetter: Getter<TourCategoryMappingRepository>,
  ) {
    super(Tour, dataSource);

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
}
