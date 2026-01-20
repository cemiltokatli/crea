import { Movie } from './movie.entity';
import { ValidationException } from '../../../shared/exceptions/validation.exception';

describe('Movie Entity', () => {
  describe('create', () => {
    it('should create a movie with valid data', () => {
      const movie = Movie.create('Inception', 13);

      expect(movie.name).toBe('Inception');
      expect(movie.ageRestriction).toBe(13);
      expect(movie.id).toBeUndefined();
    });

    it('should throw ValidationException for empty name', () => {
      expect(() => Movie.create('', 13)).toThrow(ValidationException);
      expect(() => Movie.create('', 13)).toThrow('Movie name cannot be empty');
    });

    it('should throw ValidationException for name exceeding 255 characters', () => {
      const longName = 'a'.repeat(256);
      expect(() => Movie.create(longName, 13)).toThrow(ValidationException);
    });

    it('should throw ValidationException for negative age restriction', () => {
      expect(() => Movie.create('Inception', -1)).toThrow(ValidationException);
      expect(() => Movie.create('Inception', -1)).toThrow(
        'Age restriction cannot be negative',
      );
    });

    it('should throw ValidationException for age restriction exceeding 18', () => {
      expect(() => Movie.create('Inception', 19)).toThrow(ValidationException);
      expect(() => Movie.create('Inception', 19)).toThrow(
        'Age restriction cannot exceed 18',
      );
    });
  });

  describe('reconstitute', () => {
    it('should reconstitute a movie from database values', () => {
      const createdAt = new Date('2024-01-01');
      const updatedAt = new Date('2024-01-02');

      const movie = Movie.reconstitute(
        1,
        'Inception',
        13,
        createdAt,
        updatedAt,
      );

      expect(movie.id).toBe(1);
      expect(movie.name).toBe('Inception');
      expect(movie.ageRestriction).toBe(13);
      expect(movie.createdAt).toBe(createdAt);
      expect(movie.updatedAt).toBe(updatedAt);
    });
  });

  describe('updateName', () => {
    it('should update the movie name', () => {
      const movie = Movie.create('Inception', 13);
      movie.updateName('Interstellar');

      expect(movie.name).toBe('Interstellar');
    });

    it('should throw ValidationException for invalid name', () => {
      const movie = Movie.create('Inception', 13);

      expect(() => movie.updateName('')).toThrow(ValidationException);
    });
  });

  describe('updateAgeRestriction', () => {
    it('should update the age restriction', () => {
      const movie = Movie.create('Inception', 13);
      movie.updateAgeRestriction(16);

      expect(movie.ageRestriction).toBe(16);
    });

    it('should throw ValidationException for invalid age restriction', () => {
      const movie = Movie.create('Inception', 13);

      expect(() => movie.updateAgeRestriction(25)).toThrow(ValidationException);
    });
  });

  describe('isAllowedForAge', () => {
    it('should return true if user age meets restriction', () => {
      const movie = Movie.create('Inception', 13);

      expect(movie.isAllowedForAge(13)).toBe(true);
      expect(movie.isAllowedForAge(18)).toBe(true);
    });

    it('should return false if user age does not meet restriction', () => {
      const movie = Movie.create('Inception', 13);

      expect(movie.isAllowedForAge(12)).toBe(false);
      expect(movie.isAllowedForAge(10)).toBe(false);
    });
  });
});
