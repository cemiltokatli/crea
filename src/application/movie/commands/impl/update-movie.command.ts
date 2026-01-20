export class UpdateMovieCommand {
  constructor(
    public readonly id: number,
    public readonly name?: string,
    public readonly ageRestriction?: number,
  ) {}
}
