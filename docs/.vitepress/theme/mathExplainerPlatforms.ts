type Locale = 'zh' | 'en';
export type MathExplainerPlatform = { icon: string; name: string; nameEn?: string; website: string } & (
  | { kind: 'desktop'; uri: (locale: Locale) => string; action?: Record<Locale, string>; alternate?: Record<Locale, string> }
  | { kind: 'prefill'; uri: (locale: Locale) => string }
  | { kind: 'web' }
  | { kind: 'terminal'; command: string }
);

export const installPrompt = {
  zh: '请按 https://github.com/dajiaoai/skill-math-explainer 的 README\n把 dino-math-explainer 安装到当前项目，并确认工作台能识别它。',
  en: 'Follow the README at https://github.com/dajiaoai/skill-math-explainer\nto install dino-math-explainer in this project and confirm that the workspace recognizes it.',
};

const prefill = (url: string) => (locale: Locale) => url + encodeURIComponent(installPrompt[locale]);

// Brand marks from Lobe Icons.
// Doubao Work: https://lf-flow-web-cdn.doubao.com/obj/flow-doubao/flow/open_platform/static/image/hero-avatar.64aedd4683.png
export const mathExplainerPlatformAssets = '/images/math-explainer-platforms/';

export const mathExplainerPlatforms: readonly MathExplainerPlatform[] = [
  {
    icon: 'workbuddy-color.svg', name: 'WorkBuddy', website: 'https://www.workbuddy.cn/',
    kind: 'desktop', uri: () => 'workbuddy://',
  },
  {
    icon: 'doubao-work.png', name: '豆包工作', nameEn: 'Doubao Work', website: 'https://www.doubao.com/',
    kind: 'desktop', uri: () => 'doubao://',
  },
  {
    icon: 'claude-color.svg', name: 'Claude Code', website: 'https://claude.ai/download',
    kind: 'prefill', uri: prefill('claude://code/new?q='),
  },
  {
    icon: 'codex.svg', name: 'Codex', website: 'https://openai.com/codex/',
    kind: 'prefill', uri: prefill('codex://new?prompt='),
  },
  {
    icon: 'cursor.svg', name: 'Cursor', website: 'https://cursor.com/download',
    kind: 'prefill', uri: prefill('cursor://anysphere.cursor-deeplink/prompt?text='),
  },
  { icon: 'coze.svg', name: '扣子', nameEn: 'Coze', website: 'https://www.coze.cn/', kind: 'web' },
  {
    icon: 'trae.svg', name: 'TRAE', website: 'https://www.trae.cn/',
    kind: 'desktop', uri: locale => locale === 'en' ? 'trae://' : 'trae-cn://',
    alternate: { zh: '打开国际版', en: 'Open China edition' },
  },
  { icon: 'openai.svg', name: 'ChatGPT', website: 'https://chatgpt.com/', kind: 'web' },
  {
    icon: 'githubcopilot.svg', name: 'GitHub Copilot', website: 'https://code.visualstudio.com/',
    kind: 'desktop', uri: () => 'vscode://GitHub.Copilot-Chat/chat',
    action: { zh: '在 VS Code 中打开', en: 'Open in VS Code' },
  },
  { icon: 'gemini.svg', name: 'Gemini CLI', website: 'https://geminicli.com/docs/get-started/', kind: 'terminal', command: 'gemini' },
  { icon: 'openclaw.svg', name: 'OpenClaw', website: 'https://docs.openclaw.ai/cli/tui', kind: 'terminal', command: 'openclaw tui' },
  { icon: 'qwen.svg', name: 'Qwen Code', website: 'https://qwenlm.github.io/qwen-code-docs/en/users/quickstart/', kind: 'terminal', command: 'qwen' },
];
