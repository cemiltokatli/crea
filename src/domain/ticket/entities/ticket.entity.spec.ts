import { Ticket } from './ticket.entity';
import { ValidationException } from '../../../shared/exceptions/validation.exception';

describe('Ticket Entity', () => {
  describe('create', () => {
    it('should create a ticket with valid data', () => {
      const ticket = Ticket.create(1, 1);

      expect(ticket.userId).toBe(1);
      expect(ticket.sessionId).toBe(1);
      expect(ticket.isUsed).toBe(false);
      expect(ticket.usedAt).toBeNull();
      expect(ticket.purchaseDate).toBeInstanceOf(Date);
    });

    it('should throw ValidationException for missing userId', () => {
      expect(() => Ticket.create(0, 1)).toThrow(ValidationException);
      expect(() => Ticket.create(0, 1)).toThrow('User ID is required');
    });

    it('should throw ValidationException for missing sessionId', () => {
      expect(() => Ticket.create(1, 0)).toThrow(ValidationException);
      expect(() => Ticket.create(1, 0)).toThrow('Session ID is required');
    });
  });

  describe('reconstitute', () => {
    it('should reconstitute a ticket from database values', () => {
      const purchaseDate = new Date('2024-01-01');

      const ticket = Ticket.reconstitute(1, 1, 1, purchaseDate, false, null);

      expect(ticket.id).toBe(1);
      expect(ticket.userId).toBe(1);
      expect(ticket.sessionId).toBe(1);
      expect(ticket.purchaseDate).toBe(purchaseDate);
      expect(ticket.isUsed).toBe(false);
      expect(ticket.usedAt).toBeNull();
    });

    it('should reconstitute a used ticket', () => {
      const purchaseDate = new Date('2024-01-01');
      const usedAt = new Date('2024-01-02');

      const ticket = Ticket.reconstitute(1, 1, 1, purchaseDate, true, usedAt);

      expect(ticket.isUsed).toBe(true);
      expect(ticket.usedAt).toBe(usedAt);
    });
  });

  describe('markAsUsed', () => {
    it('should mark the ticket as used', () => {
      const ticket = Ticket.create(1, 1);

      ticket.markAsUsed();

      expect(ticket.isUsed).toBe(true);
      expect(ticket.usedAt).toBeInstanceOf(Date);
    });

    it('should throw ValidationException if ticket already used', () => {
      const ticket = Ticket.create(1, 1);
      ticket.markAsUsed();

      expect(() => ticket.markAsUsed()).toThrow(ValidationException);
      expect(() => ticket.markAsUsed()).toThrow('Ticket has already been used');
    });
  });

  describe('canBeUsedBy', () => {
    it('should return true if user owns the ticket and it is not used', () => {
      const ticket = Ticket.create(1, 1);

      expect(ticket.canBeUsedBy(1)).toBe(true);
    });

    it('should return false if user does not own the ticket', () => {
      const ticket = Ticket.create(1, 1);

      expect(ticket.canBeUsedBy(2)).toBe(false);
    });

    it('should return false if ticket is already used', () => {
      const ticket = Ticket.create(1, 1);
      ticket.markAsUsed();

      expect(ticket.canBeUsedBy(1)).toBe(false);
    });
  });
});
