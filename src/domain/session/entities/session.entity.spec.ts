import { Session } from './session.entity';
import { ValidationException } from '../../../shared/exceptions/validation.exception';

describe('Session Entity', () => {
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 7);
  const futureDateStr = futureDate.toISOString().split('T')[0];

  describe('create', () => {
    it('should create a session with valid data', () => {
      const session = Session.create(1, futureDateStr, '10:00-12:00', 1);

      expect(session.movieId).toBe(1);
      expect(session.timeSlot).toBe('10:00-12:00');
      expect(session.roomNumber).toBe(1);
    });

    it('should throw ValidationException for invalid time slot', () => {
      expect(() => Session.create(1, futureDateStr, '09:00-11:00', 1)).toThrow(
        ValidationException,
      );
    });

    it('should throw ValidationException for invalid room number', () => {
      expect(() => Session.create(1, futureDateStr, '10:00-12:00', 0)).toThrow(
        ValidationException,
      );
      expect(() => Session.create(1, futureDateStr, '10:00-12:00', -1)).toThrow(
        ValidationException,
      );
    });

    it('should throw ValidationException for past date', () => {
      const pastDate = '2020-01-01';
      expect(() => Session.create(1, pastDate, '10:00-12:00', 1)).toThrow(
        ValidationException,
      );
      expect(() => Session.create(1, pastDate, '10:00-12:00', 1)).toThrow(
        'Session date cannot be in the past',
      );
    });
  });

  describe('reconstitute', () => {
    it('should reconstitute a session from database values', () => {
      const date = new Date('2024-01-15');
      const createdAt = new Date('2024-01-01');
      const updatedAt = new Date('2024-01-02');

      const session = Session.reconstitute(
        1,
        1,
        date,
        '14:00-16:00',
        2,
        createdAt,
        updatedAt,
      );

      expect(session.id).toBe(1);
      expect(session.movieId).toBe(1);
      expect(session.timeSlot).toBe('14:00-16:00');
      expect(session.roomNumber).toBe(2);
    });
  });

  describe('update methods', () => {
    it('should update time slot', () => {
      const session = Session.create(1, futureDateStr, '10:00-12:00', 1);
      session.updateTimeSlot('14:00-16:00');

      expect(session.timeSlot).toBe('14:00-16:00');
    });

    it('should update room number', () => {
      const session = Session.create(1, futureDateStr, '10:00-12:00', 1);
      session.updateRoomNumber(3);

      expect(session.roomNumber).toBe(3);
    });
  });
});
