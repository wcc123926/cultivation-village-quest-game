import { QuestStep } from '../types';

export class QuestSystem {
  private steps: QuestStep[] = [];
  private currentStepIndex: number = 0;
  private questContentElement: HTMLElement;
  private questHintElement: HTMLElement;
  private completionAnimation: HTMLElement;
  private completionText: HTMLElement;

  constructor() {
    this.questContentElement = document.getElementById('quest-content')!;
    this.questHintElement = document.getElementById('quest-hint')!;
    this.completionAnimation = document.getElementById('completion-animation')!;
    this.completionText = document.getElementById('completion-text')!;
    
    this.initSteps();
  }

  private initSteps(): void {
    this.steps = [
      {
        id: 'talk_to_villager',
        name: '初入仙村',
        description: '村口的老村长似乎有事相求，去和他聊聊吧。',
        targetType: 'villager',
        targetId: 'village_elder',
        actionKey: 'E',
        actionText: '与村长对话',
        hint: '提示：找到村口的老村长，按 E 键与他对话',
        dialogs: [
          { speaker: '老村长', text: '小友，你终于来了！老朽是这青牛村的村长。' },
          { speaker: '老村长', text: '近来村中怪事频发，先是后山的灵草无故枯萎，接着炼丹炉也无人能点燃...' },
          { speaker: '老村长', text: '老朽夜观星象，发现是村中灵气紊乱所致。唯有炼制一枚【聚气丹】，方能稳定气场。' },
          { speaker: '老村长', text: '小友，老朽想请你帮忙完成此事。不知意下如何？' }
        ],
        completeDialogs: [
          { speaker: '老村长', text: '太好了！有小友相助，青牛村有望了！' },
          { speaker: '老村长', text: '炼制聚气丹需要三步：先去后山伐取【松木】，再到草药园采集【灵草】，最后到炼丹房炼制。' },
          { speaker: '老村长', text: '小友，这是地图，上面标好了各个地点。快去快回！' }
        ]
      },
      {
        id: 'collect_wood',
        name: '伐取松木',
        description: '前往后山的树林，砍伐松木获取木材。',
        targetType: 'tree',
        targetId: 'pine_forest',
        reward: {
          id: 'wood',
          name: '松木',
          icon: '🪵',
          count: 3,
          description: '炼制丹药所需的燃料'
        },
        requiredCount: 3,
        actionKey: 'E',
        actionText: '砍伐树木',
        hint: '提示：找到后山的松树林，靠近后按 E 键砍伐（需要3根松木）',
        dialogs: [
          { speaker: '系统', text: '发现一片松树林，松木质地坚硬，是炼丹的好燃料。' }
        ],
        completeDialogs: [
          { speaker: '系统', text: '获得松木 x3！这些木材足够点燃炼丹炉了。' },
          { speaker: '系统', text: '下一步：前往村东的草药园采集灵草。' }
        ]
      },
      {
        id: 'collect_herbs',
        name: '采集灵草',
        description: '前往村东的草药园，采集炼制聚气丹所需的灵草。',
        targetType: 'herb',
        targetId: 'herb_garden',
        requiredItem: 'wood',
        requiredCount: 3,
        reward: {
          id: 'herb',
          name: '灵草',
          icon: '🌿',
          count: 1,
          description: '炼制聚气丹的主要药材'
        },
        actionKey: 'E',
        actionText: '采集灵草',
        hint: '提示：找到村东的草药园，靠近后按 E 键采集',
        dialogs: [
          { speaker: '系统', text: '草药园里的灵草散发出淡淡的灵气，正是炼制聚气丹所需的药材。' }
        ],
        completeDialogs: [
          { speaker: '系统', text: '获得灵草 x1！这株灵草品质上乘，定能炼出好丹。' },
          { speaker: '系统', text: '下一步：前往村中央的炼丹房，炼制聚气丹。' }
        ]
      },
      {
        id: 'refine_pill',
        name: '炼制丹药',
        description: '前往村中央的炼丹房，使用松木和灵草炼制聚气丹。',
        targetType: 'furnace',
        targetId: 'alchemy_furnace',
        requiredItem: 'herb',
        requiredCount: 1,
        reward: {
          id: 'pill',
          name: '聚气丹',
          icon: '💊',
          count: 1,
          description: '稳定气场的神奇丹药'
        },
        actionKey: 'E',
        actionText: '开始炼丹',
        hint: '提示：找到村中央的炼丹炉，靠近后按 E 键开始炼丹',
        dialogs: [
          { speaker: '系统', text: '古老的炼丹炉散发着神秘的气息，炉中似乎还残留着往日的丹火余温。' },
          { speaker: '系统', text: '放入松木作为燃料，灵草作为药材，应该就能炼出聚气丹了。' }
        ],
        completeDialogs: [
          { speaker: '系统', text: '🔥 炼丹炉启动！松木燃烧，灵草在高温下慢慢融化...' },
          { speaker: '系统', text: '✨ 丹成！一枚散发着淡淡金光的聚气丹出现在炉中！' },
          { speaker: '系统', text: '获得聚气丹 x1！' },
          { speaker: '系统', text: '最后一步：将丹药交给老村长，完成任务！' }
        ]
      },
      {
        id: 'deliver_pill',
        name: '交付丹药',
        description: '将炼制好的聚气丹交给老村长，完成任务。',
        targetType: 'villager',
        targetId: 'village_elder',
        requiredItem: 'pill',
        requiredCount: 1,
        actionKey: 'E',
        actionText: '交付丹药',
        hint: '提示：回到村口找到老村长，按 E 键将聚气丹交给他',
        dialogs: [
          { speaker: '老村长', text: '小友回来了！丹药可曾炼成？' }
        ],
        completeDialogs: [
          { speaker: '老村长', text: '太好了！这就是聚气丹！果然不同凡响！' },
          { speaker: '老村长', text: '小友，你为青牛村做了一件大好事！老朽代表全村感谢你！' },
          { speaker: '老村长', text: '这枚聚气丹不仅能稳定气场，还能助小友在修仙之路上更进一步。' },
          { speaker: '老村长', text: '收下吧，这是你应得的！' },
          { speaker: '系统', text: '🎊 恭喜！任务完成！' },
          { speaker: '系统', text: '你成功帮助青牛村解决了灵气紊乱的问题，获得了老村长的感谢和珍贵的聚气丹！' }
        ]
      }
    ];
  }

  getCurrentStep(): QuestStep | null {
    if (this.currentStepIndex >= this.steps.length) {
      return null;
    }
    return this.steps[this.currentStepIndex];
  }

  isStepActive(stepId: string): boolean {
    const currentStep = this.getCurrentStep();
    return currentStep?.id === stepId;
  }

  canInteract(targetType: string, targetId: string): boolean {
    const currentStep = this.getCurrentStep();
    if (!currentStep) return false;
    return currentStep.targetType === targetType && currentStep.targetId === targetId;
  }

  advanceStep(): boolean {
    if (this.currentStepIndex < this.steps.length - 1) {
      this.currentStepIndex++;
      this.updateUI();
      return true;
    }
    return false;
  }

  isComplete(): boolean {
    return this.currentStepIndex >= this.steps.length;
  }

  updateUI(): void {
    const currentStep = this.getCurrentStep();
    if (currentStep) {
      this.questContentElement.innerHTML = `
        <div style="margin-bottom: 8px; color: var(--accent-color); font-weight: bold;">
          第 ${this.currentStepIndex + 1}/${this.steps.length} 步：${currentStep.name}
        </div>
        <div>${currentStep.description}</div>
      `;
      this.questHintElement.textContent = currentStep.hint;
    } else {
      this.questContentElement.innerHTML = `
        <div style="text-align: center; padding: 20px;">
          <div style="font-size: 24px; margin-bottom: 10px;">🎉</div>
          <div style="color: var(--success-color); font-weight: bold; font-size: 18px;">
            任务已完成！
          </div>
          <div style="margin-top: 10px; font-size: 14px;">
            感谢你游玩修仙村落任务小游戏！
          </div>
        </div>
      `;
      this.questHintElement.textContent = '';
    }
  }

  showCompletion(message: string): Promise<void> {
    return new Promise((resolve) => {
      this.completionText.textContent = message;
      this.completionAnimation.classList.remove('hidden');
      
      setTimeout(() => {
        this.completionAnimation.classList.add('hidden');
        resolve();
      }, 2000);
    });
  }

  reset(): void {
    this.currentStepIndex = 0;
    this.updateUI();
  }

  getStepById(stepId: string): QuestStep | undefined {
    return this.steps.find(s => s.id === stepId);
  }
}
