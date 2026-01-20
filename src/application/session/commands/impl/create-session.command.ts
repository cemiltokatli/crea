export class CreateSessionCommand {
  constructor(
    public readonly movieId: number,
    public readonly date: string,
    public readonly timeSlot: string,
    public readonly roomNumber: number,
  ) {}
}
