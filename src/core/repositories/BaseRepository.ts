export abstract class BaseRepository<T extends { slug: string }> {
  private readonly items: readonly T[];

  protected constructor(items: readonly T[]) {
    this.items = items;
  }

  getAll(): readonly T[] {
    return this.items;
  }

  findBySlug(slug: string): T | undefined {
    return this.items.find((item) => item.slug === slug);
  }
}
