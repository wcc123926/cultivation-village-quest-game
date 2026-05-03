import { MapElement } from '../types';
import { Player } from './Player';
import { GameMap } from './Map';
import { Inventory } from './Inventory';
import { Dialog } from './Dialog';
import { QuestSystem } from './QuestSystem';

export class Game {
  private player: Player;
  private map: GameMap;
  private inventory: Inventory;
  private dialog: Dialog;
  private questSystem: QuestSystem;
  
  private actionHint: HTMLElement;
  private actionKey: HTMLElement;
  private actionText: HTMLElement;
  private actionBtn: HTMLElement;
  
  private nearbyElement: MapElement | null = null;
  private interactDistance: number = 100;
  private isGameComplete: boolean = false;

  constructor() {
    this.player = new Player();
    this.map = new GameMap();
    this.inventory = new Inventory();
    this.dialog = new Dialog();
    this.questSystem = new QuestSystem();
    
    this.actionHint = document.getElementById('action-hint')!;
    this.actionKey = document.getElementById('action-key')!;
    this.actionText = document.getElementById('action-text')!;
    this.actionBtn = document.getElementById('action-btn')!;
    
    this.init();
  }

  private init(): void {
    this.bindEvents();
    this.questSystem.updateUI();
    this.gameLoop();
    this.centerCameraOnPlayer();
  }

  private bindEvents(): void {
    const mapElement = this.map.getMapElement();
    
    mapElement.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      this.handleMapClick(e);
    });
    
    mapElement.addEventListener('click', (e) => {
      if (e.button === 0) {
        this.handleMapClick(e);
      }
    });
    
    document.addEventListener('keydown', (e) => {
      if (this.dialog.isVisible()) return;
      
      if (e.code === 'KeyE' || e.key === 'e' || e.key === 'E') {
        this.tryInteract();
      }
    });
    
    this.actionBtn.addEventListener('click', () => {
      if (!this.actionBtn.classList.contains('disabled')) {
        this.tryInteract();
      }
    });
    
    window.addEventListener('resize', () => {
      this.centerCameraOnPlayer();
    });
  }

  private handleMapClick(e: MouseEvent): void {
    if (this.dialog.isVisible()) return;
    
    const offset = this.map.getOffset();
    const mapX = e.clientX + offset.x;
    const mapY = e.clientY + offset.y;
    
    this.map.addClickEffect(mapX, mapY);
    
    const targetX = Math.max(50, Math.min(mapX, 1950));
    const targetY = Math.max(50, Math.min(mapY, 1950));
    
    this.player.moveTo(targetX, targetY);
  }

  private tryInteract(): void {
    if (!this.nearbyElement || this.dialog.isVisible()) return;
    
    const currentStep = this.questSystem.getCurrentStep();
    if (!currentStep) return;
    
    if (currentStep.requiredItem && currentStep.requiredCount) {
      if (!this.inventory.hasItem(currentStep.requiredItem, currentStep.requiredCount)) {
        this.dialog.show([
          { speaker: '系统', text: `需要 ${currentStep.requiredCount} 个【${this.getItemName(currentStep.requiredItem)}】才能进行此操作。` }
        ]);
        return;
      }
    }
    
    this.executeInteraction(this.nearbyElement, currentStep);
  }

  private getItemName(itemId: string): string {
    const names: Record<string, string> = {
      'wood': '松木',
      'herb': '灵草',
      'pill': '聚气丹'
    };
    return names[itemId] || itemId;
  }

  private executeInteraction(element: MapElement, step: ReturnType<QuestSystem['getCurrentStep']>): void {
    if (!step) return;
    
    switch (step.id) {
      case 'talk_to_villager':
        this.handleTalkToVillager(element, step);
        break;
      case 'collect_wood':
        this.handleCollectWood(element, step);
        break;
      case 'collect_herbs':
        this.handleCollectHerbs(element, step);
        break;
      case 'refine_pill':
        this.handleRefinePill(element, step);
        break;
      case 'deliver_pill':
        this.handleDeliverPill(element, step);
        break;
    }
  }

  private handleTalkToVillager(_element: MapElement, step: ReturnType<QuestSystem['getCurrentStep']>): void {
    if (!step) return;
    
    if (this.questSystem.isStepActive('talk_to_villager')) {
      this.dialog.show(step.dialogs, () => {
        this.dialog.show(step.completeDialogs, async () => {
          await this.questSystem.showCompletion('任务接受成功！');
          this.questSystem.advanceStep();
          this.questSystem.updateUI();
          this.map.updateNPCMarker('village_elder', '👴');
        });
      });
    }
  }

  private handleCollectWood(_element: MapElement, step: ReturnType<QuestSystem['getCurrentStep']>): void {
    if (!step) return;
    
    const currentWood = this.inventory.getItemCount('wood');
    const needed = step.requiredCount || 3;
    
    if (currentWood < needed) {
      this.dialog.show(step.dialogs, () => {
        const toCollect = needed - currentWood;
        for (let i = 0; i < toCollect; i++) {
          this.inventory.addItem({
            id: 'wood',
            name: '松木',
            icon: '🪵',
            description: '炼制丹药所需的燃料'
          }, 1);
        }
        
        this.dialog.show(step.completeDialogs, async () => {
          await this.questSystem.showCompletion('木材收集完成！');
          this.questSystem.advanceStep();
          this.questSystem.updateUI();
        });
      });
    }
  }

  private handleCollectHerbs(_element: MapElement, step: ReturnType<QuestSystem['getCurrentStep']>): void {
    if (!step) return;
    
    this.dialog.show(step.dialogs, () => {
      this.inventory.addItem({
        id: 'herb',
        name: '灵草',
        icon: '🌿',
        description: '炼制聚气丹的主要药材'
      }, 1);
      
      this.inventory.removeItem('wood', 3);
      
      this.dialog.show(step.completeDialogs, async () => {
        await this.questSystem.showCompletion('灵草采集完成！');
        this.questSystem.advanceStep();
        this.questSystem.updateUI();
      });
    });
  }

  private handleRefinePill(_element: MapElement, step: ReturnType<QuestSystem['getCurrentStep']>): void {
    if (!step) return;
    
    this.map.activateFurnace();
    
    this.dialog.show(step.dialogs, () => {
      this.inventory.removeItem('herb', 1);
      
      this.dialog.show(step.completeDialogs, async () => {
        this.inventory.addItem({
          id: 'pill',
          name: '聚气丹',
          icon: '💊',
          description: '稳定气场的神奇丹药'
        }, 1);
        
        this.map.deactivateFurnace();
        
        await this.questSystem.showCompletion('丹药炼制成功！');
        this.questSystem.advanceStep();
        this.questSystem.updateUI();
        this.map.updateNPCMarker('village_elder', '💬');
      });
    });
  }

  private handleDeliverPill(_element: MapElement, step: ReturnType<QuestSystem['getCurrentStep']>): void {
    if (!step) return;
    
    this.dialog.show(step.dialogs, () => {
      this.inventory.removeItem('pill', 1);
      
      this.inventory.addItem({
        id: 'pill',
        name: '聚气丹',
        icon: '💊',
        description: '老村长赠送的聚气丹，可助修仙'
      }, 1);
      
      this.dialog.show(step.completeDialogs, async () => {
        await this.questSystem.showCompletion('🎉 恭喜通关！');
        this.questSystem.advanceStep();
        this.questSystem.updateUI();
        this.isGameComplete = true;
        this.map.updateNPCMarker('village_elder', '✅');
      });
    });
  }

  private gameLoop(): void {
    this.update();
    requestAnimationFrame(() => this.gameLoop());
  }

  private update(): void {
    this.centerCameraOnPlayer();
    this.checkNearbyElements();
  }

  private centerCameraOnPlayer(): void {
    const playerPos = this.player.getPosition();
    this.map.scrollTo(playerPos.x, playerPos.y);
  }

  private checkNearbyElements(): void {
    if (this.isGameComplete || this.dialog.isVisible()) {
      this.hideActionHint();
      return;
    }
    
    const currentStep = this.questSystem.getCurrentStep();
    
    if (!currentStep) {
      this.hideActionHint();
      return;
    }
    
    const targetElement = this.map.getElementById(currentStep.targetId);
    
    if (!targetElement) {
      this.hideActionHint();
      return;
    }
    
    const elementCenter = this.map.getElementCenter(targetElement);
    const distance = this.player.distanceTo(elementCenter.x, elementCenter.y);
    
    if (distance <= this.interactDistance) {
      if (this.nearbyElement?.id !== targetElement.id) {
        this.nearbyElement = targetElement;
        this.map.setElementNearby(targetElement.id, true);
      }
      this.showActionHint(currentStep.actionKey, currentStep.actionText);
    } else {
      if (this.nearbyElement) {
        this.map.setElementNearby(this.nearbyElement.id, false);
        this.nearbyElement = null;
      }
      this.hideActionHint();
    }
  }

  private showActionHint(key: string, text: string): void {
    this.actionKey.textContent = key;
    this.actionText.textContent = text;
    this.actionHint.classList.remove('hidden');
    this.actionBtn.classList.remove('disabled');
  }

  private hideActionHint(): void {
    this.actionHint.classList.add('hidden');
    this.actionBtn.classList.add('disabled');
  }

  public start(): void {
    console.log('修仙村落任务游戏已启动！');
  }
}
