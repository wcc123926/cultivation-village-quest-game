import { InventoryItem } from '../types';

export class Inventory {
  private items: Map<string, InventoryItem> = new Map();
  private container: HTMLElement;
  private slotCount: number = 8;

  constructor() {
    this.container = document.getElementById('inventory-items')!;
    this.initSlots();
  }

  private initSlots(): void {
    this.container.innerHTML = '';
    for (let i = 0; i < this.slotCount; i++) {
      const slot = document.createElement('div');
      slot.className = 'inventory-slot';
      slot.dataset.slotIndex = i.toString();
      this.container.appendChild(slot);
    }
  }

  addItem(item: Omit<InventoryItem, 'count'>, count: number = 1): void {
    const existingItem = this.items.get(item.id);
    if (existingItem) {
      existingItem.count += count;
    } else {
      this.items.set(item.id, {
        ...item,
        count
      });
    }
    this.render();
    this.highlightNewItem(item.id);
  }

  removeItem(itemId: string, count: number = 1): boolean {
    const item = this.items.get(itemId);
    if (!item || item.count < count) {
      return false;
    }
    item.count -= count;
    if (item.count <= 0) {
      this.items.delete(itemId);
    }
    this.render();
    return true;
  }

  getItemCount(itemId: string): number {
    const item = this.items.get(itemId);
    return item ? item.count : 0;
  }

  hasItem(itemId: string, count: number = 1): boolean {
    return this.getItemCount(itemId) >= count;
  }

  private highlightNewItem(itemId: string): void {
    const slots = this.container.querySelectorAll<HTMLElement>('.inventory-slot');
    slots.forEach(slot => {
      if (slot.dataset.itemId === itemId) {
        slot.classList.add('new');
        setTimeout(() => slot.classList.remove('new'), 1000);
      }
    });
  }

  private render(): void {
    const slots = this.container.querySelectorAll<HTMLElement>('.inventory-slot');
    slots.forEach(slot => {
      slot.innerHTML = '';
      slot.classList.remove('has-item');
      delete slot.dataset.itemId;
    });

    const itemsArray = Array.from(this.items.values());
    itemsArray.forEach((item, index) => {
      if (index < this.slotCount) {
        const slot = slots[index];
        slot.classList.add('has-item');
        slot.dataset.itemId = item.id;
        
        const icon = document.createElement('span');
        icon.className = 'item-icon';
        icon.textContent = item.icon;
        
        const count = document.createElement('span');
        count.className = 'item-count';
        count.textContent = item.count.toString();
        
        slot.appendChild(icon);
        slot.appendChild(count);
      }
    });
  }

  clear(): void {
    this.items.clear();
    this.render();
  }
}
