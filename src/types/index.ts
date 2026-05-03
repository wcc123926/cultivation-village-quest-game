export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  icon: string;
  count: number;
  description: string;
}

export interface QuestStep {
  id: string;
  name: string;
  description: string;
  targetType: string;
  targetId: string;
  requiredItem?: string;
  requiredCount?: number;
  reward?: InventoryItem;
  dialogs: DialogLine[];
  completeDialogs: DialogLine[];
  actionKey: string;
  actionText: string;
  hint: string;
}

export interface DialogLine {
  speaker: string;
  text: string;
}

export interface MapElement {
  id: string;
  type: string;
  position: Position;
  size: Size;
  interactive: boolean;
  questStepId?: string;
  locked?: boolean;
  html: string;
}

export interface ClickEffect {
  id: number;
  x: number;
  y: number;
}
