import { MapElement, Position } from '../types';

export class GameMap {
  private element: HTMLElement;
  private elements: Map<string, MapElement> = new Map();
  private effectIdCounter: number = 0;
  private offsetX: number = 0;
  private offsetY: number = 0;
  private mapWidth: number = 2000;
  private mapHeight: number = 2000;

  constructor() {
    this.element = document.getElementById('game-map')!;
    this.initMapElements();
  }

  private initMapElements(): void {
    const elements: MapElement[] = [
      {
        id: 'village_elder',
        type: 'villager',
        position: { x: 300, y: 330 },
        size: { width: 70, height: 120 },
        interactive: true,
        questStepId: 'talk_to_villager',
        html: `
          <div class="villager" id="npc-village_elder">
            <div class="villager-marker">❗</div>
            <div class="villager-body">
              <div class="villager-hat"></div>
              <div class="villager-head">
                <div class="villager-eyes">
                  <div class="villager-eye left"></div>
                  <div class="villager-eye right"></div>
                </div>
              </div>
              <div class="villager-robe">
                <div class="villager-inner-robe"></div>
                <div class="villager-belt-buckle"></div>
              </div>
            </div>
          </div>
        `
      },
      {
        id: 'pine_forest',
        type: 'tree',
        position: { x: 800, y: 200 },
        size: { width: 200, height: 150 },
        interactive: true,
        questStepId: 'collect_wood',
        html: `
          <div style="display: flex; gap: 10px; align-items: flex-end;">
            <div class="tree">
              <div class="tree-leaves"></div>
              <div class="tree-trunk"></div>
            </div>
            <div class="tree" style="transform: scale(1.2);">
              <div class="tree-leaves"></div>
              <div class="tree-trunk"></div>
            </div>
            <div class="tree">
              <div class="tree-leaves"></div>
              <div class="tree-trunk"></div>
            </div>
          </div>
        `
      },
      {
        id: 'pine_forest_2',
        type: 'tree',
        position: { x: 900, y: 100 },
        size: { width: 150, height: 120 },
        interactive: false,
        html: `
          <div style="display: flex; gap: 10px; align-items: flex-end;">
            <div class="tree" style="transform: scale(0.9);">
              <div class="tree-leaves"></div>
              <div class="tree-trunk"></div>
            </div>
            <div class="tree" style="transform: scale(1.1);">
              <div class="tree-leaves"></div>
              <div class="tree-trunk"></div>
            </div>
          </div>
        `
      },
      {
        id: 'pine_forest_3',
        type: 'tree',
        position: { x: 700, y: 50 },
        size: { width: 120, height: 100 },
        interactive: false,
        html: `
          <div style="display: flex; gap: 10px; align-items: flex-end;">
            <div class="tree" style="transform: scale(0.8);">
              <div class="tree-leaves"></div>
              <div class="tree-trunk"></div>
            </div>
            <div class="tree">
              <div class="tree-leaves"></div>
              <div class="tree-trunk"></div>
            </div>
          </div>
        `
      },
      {
        id: 'herb_garden',
        type: 'herb',
        position: { x: 200, y: 700 },
        size: { width: 150, height: 100 },
        interactive: true,
        questStepId: 'collect_herbs',
        html: `
          <div class="herb-patch">
            <div class="herb-plant"></div>
            <div class="herb-plant"></div>
            <div class="herb-plant"></div>
            <div class="herb-plant"></div>
            <div class="herb-plant"></div>
            <div class="herb-plant"></div>
            <div class="herb-plant"></div>
            <div class="herb-plant"></div>
          </div>
        `
      },
      {
        id: 'herb_garden_2',
        type: 'herb',
        position: { x: 100, y: 800 },
        size: { width: 100, height: 80 },
        interactive: false,
        html: `
          <div class="herb-patch">
            <div class="herb-plant"></div>
            <div class="herb-plant"></div>
            <div class="herb-plant"></div>
            <div class="herb-plant"></div>
          </div>
        `
      },
      {
        id: 'alchemy_furnace',
        type: 'furnace',
        position: { x: 600, y: 600 },
        size: { width: 100, height: 130 },
        interactive: true,
        questStepId: 'refine_pill',
        html: `
          <div class="furnace">
            <div class="furnace-top">
              <div class="furnace-smoke"></div>
            </div>
            <div class="furnace-body">
              <div class="furnace-fire" id="furnace-fire"></div>
              <div class="furnace-door"></div>
            </div>
          </div>
        `
      },
      {
        id: 'rock_1',
        type: 'rock',
        position: { x: 500, y: 250 },
        size: { width: 45, height: 32 },
        interactive: false,
        html: `<div class="rock"></div>`
      },
      {
        id: 'rock_2',
        type: 'rock',
        position: { x: 350, y: 500 },
        size: { width: 45, height: 32 },
        interactive: false,
        html: `<div class="rock"></div>`
      },
      {
        id: 'rock_3',
        type: 'rock',
        position: { x: 750, y: 450 },
        size: { width: 40, height: 28 },
        interactive: false,
        html: `<div class="rock"></div>`
      },
      {
        id: 'flower_1',
        type: 'flower',
        position: { x: 150, y: 300 },
        size: { width: 22, height: 28 },
        interactive: false,
        html: `
          <div class="flower">
            <div class="flower-petals"></div>
            <div class="flower-stem"></div>
          </div>
        `
      },
      {
        id: 'flower_2',
        type: 'flower',
        position: { x: 450, y: 350 },
        size: { width: 22, height: 28 },
        interactive: false,
        html: `
          <div class="flower">
            <div class="flower-petals"></div>
            <div class="flower-stem"></div>
          </div>
        `
      },
      {
        id: 'flower_3',
        type: 'flower',
        position: { x: 550, y: 200 },
        size: { width: 22, height: 28 },
        interactive: false,
        html: `
          <div class="flower">
            <div class="flower-petals"></div>
            <div class="flower-stem"></div>
          </div>
        `
      },
      {
        id: 'tree_decor_1',
        type: 'tree',
        position: { x: 100, y: 150 },
        size: { width: 80, height: 100 },
        interactive: false,
        html: `
          <div class="tree">
            <div class="tree-leaves"></div>
            <div class="tree-trunk"></div>
          </div>
        `
      },
      {
        id: 'tree_decor_2',
        type: 'tree',
        position: { x: 900, y: 750 },
        size: { width: 80, height: 100 },
        interactive: false,
        html: `
          <div class="tree">
            <div class="tree-leaves"></div>
            <div class="tree-trunk"></div>
          </div>
        `
      },
      {
        id: 'tree_decor_3',
        type: 'tree',
        position: { x: 50, y: 600 },
        size: { width: 80, height: 100 },
        interactive: false,
        html: `
          <div class="tree">
            <div class="tree-leaves"></div>
            <div class="tree-trunk"></div>
          </div>
        `
      }
    ];

    elements.forEach(el => this.elements.set(el.id, el));
    this.renderElements();
  }

  private renderElements(): void {
    this.element.innerHTML = '';

    this.elements.forEach((el) => {
      const elementDiv = document.createElement('div');
      elementDiv.className = `map-element ${el.type} ${el.interactive ? 'interactive' : ''}`;
      elementDiv.id = `map-element-${el.id}`;
      elementDiv.style.left = `${el.position.x}px`;
      elementDiv.style.top = `${el.position.y}px`;
      elementDiv.style.width = `${el.size.width}px`;
      elementDiv.style.height = `${el.size.height}px`;
      elementDiv.dataset.elementId = el.id;
      elementDiv.dataset.elementType = el.type;
      elementDiv.innerHTML = el.html;

      this.element.appendChild(elementDiv);
    });
  }

  getElementById(id: string): MapElement | undefined {
    return this.elements.get(id);
  }

  getElementByPosition(x: number, y: number): MapElement | null {
    for (const el of this.elements.values()) {
      const left = el.position.x;
      const top = el.position.y;
      const right = left + el.size.width;
      const bottom = top + el.size.height;

      if (x >= left && x <= right && y >= top && y <= bottom) {
        return el;
      }
    }
    return null;
  }

  getElementCenter(element: MapElement): Position {
    return {
      x: element.position.x + element.size.width / 2,
      y: element.position.y + element.size.height / 2
    };
  }

  updateElementState(elementId: string, locked: boolean): void {
    const elementDiv = document.getElementById(`map-element-${elementId}`);
    if (!elementDiv) return;

    if (locked) {
      elementDiv.classList.add('locked');
      elementDiv.classList.remove('interactive');
    } else {
      elementDiv.classList.remove('locked');
      elementDiv.classList.add('interactive');
    }
  }

  setElementNearby(elementId: string, nearby: boolean): void {
    const elementDiv = document.getElementById(`map-element-${elementId}`);
    if (!elementDiv) return;

    if (nearby) {
      elementDiv.classList.add('nearby');
    } else {
      elementDiv.classList.remove('nearby');
    }
  }

  updateNPCMarker(elementId: string, marker: string): void {
    const markerEl = document.querySelector(`#map-element-${elementId} .villager-marker`);
    if (markerEl) {
      markerEl.textContent = marker;
    }
  }

  activateFurnace(): void {
    const fire = document.getElementById('furnace-fire');
    const smoke = document.querySelector('.furnace-smoke');

    if (fire) {
      fire.classList.add('active');
    }
    if (smoke) {
      smoke.classList.add('active');
    }
  }

  deactivateFurnace(): void {
    const fire = document.getElementById('furnace-fire');
    const smoke = document.querySelector('.furnace-smoke');

    if (fire) {
      fire.classList.remove('active');
    }
    if (smoke) {
      smoke.classList.remove('active');
    }
  }

  addClickEffect(x: number, y: number): void {
    const effectId = this.effectIdCounter++;
    const effectDiv = document.createElement('div');
    effectDiv.className = 'click-effect';
    effectDiv.id = `click-effect-${effectId}`;
    effectDiv.style.left = `${x}px`;
    effectDiv.style.top = `${y}px`;

    this.element.appendChild(effectDiv);

    setTimeout(() => {
      const el = document.getElementById(`click-effect-${effectId}`);
      if (el) el.remove();
    }, 600);
  }

  scrollTo(centerX: number, centerY: number): void {
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    this.offsetX = centerX - viewportWidth / 2;
    this.offsetY = centerY - viewportHeight / 2;

    this.offsetX = Math.max(0, Math.min(this.offsetX, this.mapWidth - viewportWidth));
    this.offsetY = Math.max(0, Math.min(this.offsetY, this.mapHeight - viewportHeight));

    this.element.style.transform = `translate(${-this.offsetX}px, ${-this.offsetY}px)`;
  }

  getOffset(): Position {
    return { x: this.offsetX, y: this.offsetY };
  }

  getMapElement(): HTMLElement {
    return this.element;
  }
}
