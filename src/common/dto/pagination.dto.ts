import { Type } from 'class-transformer';
import { IsOptional, IsPositive, Max } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * Data Transfer Object for pagination parameters
 *
 * Provides standardized pagination functionality with validation
 * and transformation. Supports page-based navigation with configurable
 * limits and automatic skip calculation.
 */
export class PaginationDto {
  /** Page number (1-based indexing) */
  @ApiPropertyOptional({ default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsPositive()
  page: number = 1;

  /** Number of items per page (maximum 100) */
  @ApiPropertyOptional({ default: 10, maximum: 100 })
  @IsOptional()
  @Type(() => Number)
  @IsPositive()
  @Max(100)
  limit: number = 10;

  /**
   * Calculates the number of items to skip for pagination
   * @returns Number of items to skip
   */
  get skip(): number {
    return (this.page - 1) * this.limit;
  }
}

/**
 * Generic paginated response wrapper
 *
 * Provides a standardized structure for paginated API responses
 * with metadata about the current page, total items, and navigation.
 */
export class PaginatedResponse<T> {
  /** Array of items for the current page */
  @ApiProperty({ isArray: true }) data: T[];

  /** Total number of items across all pages */
  @ApiProperty() total: number;

  /** Current page number */
  @ApiProperty() page: number;

  /** Total number of pages */
  @ApiProperty() totalPages: number;

  /** Number of items per page */
  @ApiProperty() limit: number;

  /** Number of items on the current page */
  @ApiProperty() itemCount: number;

  /** Whether there is a next page */
  @ApiProperty() hasNextPage: boolean;

  /** Whether there is a previous page */
  @ApiProperty() hasPrevPage: boolean;

  /** Next page number (null if no next page) */
  @ApiProperty({ nullable: true }) nextPage?: number | null;

  /** Previous page number (null if no previous page) */
  @ApiProperty({ nullable: true }) prevPage?: number | null;

  /**
   * Creates a new PaginatedResponse instance
   *
   * @param data - Array of items for the current page
   * @param total - Total number of items across all pages
   * @param page - Current page number
   * @param limit - Number of items per page
   * @returns Configured PaginatedResponse instance
   */
  static create<T>(data: T[], total: number, page: number, limit: number): PaginatedResponse<T> {
    const totalPages = Math.ceil(total / limit);
    const itemCount = data.length;
    const hasPrevPage = page > 1;
    const hasNextPage = page < totalPages;
    const prevPage = hasPrevPage ? page - 1 : null;
    const nextPage = hasNextPage ? page + 1 : null;

    return {
      data,
      total,
      page,
      totalPages,
      limit,
      itemCount,
      hasNextPage,
      hasPrevPage,
      nextPage,
      prevPage,
    };
  }
}

/**
 * Utility function to paginate data arrays
 *
 * Slices the data array based on pagination parameters and
 * returns a properly formatted PaginatedResponse.
 *
 * @param data - Full array of data to paginate
 * @param total - Total number of items in the array
 * @param pagination - Pagination parameters
 * @returns PaginatedResponse with sliced data and metadata
 */
export function paginate<T>(data: T[], total: number, pagination: PaginationDto): PaginatedResponse<T> {
  const page = pagination.page ?? 1;
  const limit = pagination.limit ?? 10;
  const start = (page - 1) * limit;
  const sliced = data.slice(start, start + limit);
  return PaginatedResponse.create(sliced, total, page, limit);
}
