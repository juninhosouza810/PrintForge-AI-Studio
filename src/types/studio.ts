export type ToolCategory = "todas" | "negocios" | "presentes" | "oficina";

export interface ToolDefinition {
  id: string;
  name: string;
  description: string;
  category: Exclude<ToolCategory, "todas">;
  ready3D: boolean;
}

export interface PrintProfile {
  bedX: number;
  bedY: number;
  bedZ: number;
  xyClearance: number;
  minWallMm: number;
  filamentPriceKg: number;
  amsMode: boolean;
}

export interface StudioParams {
  toolId: string;
  text: string;
  secondaryText?: string;
  widthMm: number;
  heightMm: number;
  thicknessMm: number;
  primaryColor: string;
  secondaryColor: string;
  exploded: boolean;
}
