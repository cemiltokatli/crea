export class PurchaseTicketCommand {
  constructor(
    public readonly userId: number,
    public readonly sessionId: number,
  ) {}
}
