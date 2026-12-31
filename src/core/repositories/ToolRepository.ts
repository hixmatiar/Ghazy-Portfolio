import toolsJson from "@/data/tools.json";
import { Tool } from "@/core/models";
import type { ToolData } from "@/core/types";

export class ToolRepository {
  private readonly items: readonly Tool[];

  constructor(items: readonly Tool[] = (toolsJson as ToolData[]).map((item) => new Tool(item))) {
    this.items = items;
  }

  getAll(): readonly Tool[] {
    return this.items;
  }
}
