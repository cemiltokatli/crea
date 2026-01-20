import { TimeSlot } from './time-slot.vo';
import { ValidationException } from '../../../shared/exceptions/validation.exception';

describe('TimeSlot Value Object', () => {
  describe('create', () => {
    it('should create valid time slots', () => {
      const validSlots = [
        '10:00-12:00',
        '12:00-14:00',
        '14:00-16:00',
        '16:00-18:00',
        '18:00-20:00',
        '20:00-22:00',
        '22:00-00:00',
      ];

      validSlots.forEach((slot) => {
        const timeSlot = TimeSlot.create(slot);
        expect(timeSlot.value).toBe(slot);
      });
    });

    it('should throw ValidationException for empty time slot', () => {
      expect(() => TimeSlot.create('')).toThrow(ValidationException);
      expect(() => TimeSlot.create('')).toThrow('Time slot cannot be empty');
    });

    it('should throw ValidationException for invalid time slot', () => {
      expect(() => TimeSlot.create('09:00-11:00')).toThrow(ValidationException);
      expect(() => TimeSlot.create('invalid')).toThrow(ValidationException);
      expect(() => TimeSlot.create('10:00-13:00')).toThrow(ValidationException);
    });
  });

  describe('getValidSlots', () => {
    it('should return all valid time slots', () => {
      const validSlots = TimeSlot.getValidSlots();

      expect(validSlots).toHaveLength(7);
      expect(validSlots).toContain('10:00-12:00');
      expect(validSlots).toContain('22:00-00:00');
    });
  });
});
