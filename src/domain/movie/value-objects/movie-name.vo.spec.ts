import { MovieName } from './movie-name.vo';
import { ValidationException } from '../../../shared/exceptions/validation.exception';

describe('MovieName Value Object', () => {
  describe('create', () => {
    it('should create a valid movie name', () => {
      const movieName = MovieName.create('Inception');

      expect(movieName.value).toBe('Inception');
    });

    it('should trim whitespace from name', () => {
      const movieName = MovieName.create('  Inception  ');

      expect(movieName.value).toBe('Inception');
    });

    it('should throw ValidationException for empty name', () => {
      expect(() => MovieName.create('')).toThrow(ValidationException);
      expect(() => MovieName.create('')).toThrow('Movie name cannot be empty');
    });

    it('should throw ValidationException for whitespace-only name', () => {
      expect(() => MovieName.create('   ')).toThrow(ValidationException);
    });

    it('should throw ValidationException for name exceeding 255 characters', () => {
      const longName = 'a'.repeat(256);

      expect(() => MovieName.create(longName)).toThrow(ValidationException);
      expect(() => MovieName.create(longName)).toThrow(
        'Movie name cannot exceed 255 characters',
      );
    });

    it('should accept name with exactly 255 characters', () => {
      const maxLengthName = 'a'.repeat(255);
      const movieName = MovieName.create(maxLengthName);

      expect(movieName.value).toBe(maxLengthName);
    });
  });
});
