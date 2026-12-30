import type { ToolData } from "@/core/types";

export class Tool {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly url: string;
  readonly icon: string;

  constructor(data: ToolData) {
    this.id = data.id;
    this.name = data.name;
    this.description = data.description;
    this.url = data.url;
    this.icon = data.icon;
  }
}
