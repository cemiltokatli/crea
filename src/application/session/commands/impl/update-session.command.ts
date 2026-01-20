export class UpdateSessionCommand {
  constructor(
    public readonly id: number,
    public readonly date?: string,
    public readonly timeSlot?: string,
    public readonly roomNumber?: number,
  ) {}
}
