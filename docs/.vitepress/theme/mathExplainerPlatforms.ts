type MathExplainerPlatform = { icon: string; name: string; nameEn?: string };

// Brand marks from Lobe Icons.
// Doubao Work: https://lf-flow-web-cdn.doubao.com/obj/flow-doubao/flow/open_platform/static/image/hero-avatar.64aedd4683.png
export const mathExplainerPlatformAssets = '/images/math-explainer-platforms/';

export const mathExplainerPlatforms: readonly MathExplainerPlatform[] = [
  { icon: 'workbuddy-color.svg', name: 'WorkBuddy' },
  { icon: 'doubao-work.png', name: '豆包工作', nameEn: 'Doubao Work' },
  { icon: 'claude-color.svg', name: 'Claude Code' },
  { icon: 'codex.svg', name: 'Codex' },
  { icon: 'cursor.svg', name: 'Cursor' },
  { icon: 'coze.svg', name: '扣子', nameEn: 'Coze' },
  { icon: 'trae.svg', name: 'TRAE' },
  { icon: 'openai.svg', name: 'ChatGPT' },
  { icon: 'githubcopilot.svg', name: 'GitHub Copilot' },
  { icon: 'gemini.svg', name: 'Gemini CLI' },
  { icon: 'openclaw.svg', name: 'OpenClaw' },
  { icon: 'qwen.svg', name: 'Qwen Code' },
];
