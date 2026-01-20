export class GetMoviesQuery {
  constructor(
    public readonly name?: string,
    public readonly ageRestriction?: number,
    public readonly sortBy?:
      | 'name'
      | 'ageRestriction'
      | 'createdAt'
      | 'updatedAt',
    public readonly sortOrder?: 'ASC' | 'DESC',
  ) {}
}
