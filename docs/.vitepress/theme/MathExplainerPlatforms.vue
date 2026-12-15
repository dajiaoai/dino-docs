<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref } from 'vue';
import { withBase } from 'vitepress';
import MathExplainerJumpText from './MathExplainerJumpText.vue';
import { installPrompt, mathExplainerPlatformAssets, mathExplainerPlatforms, type MathExplainerPlatform } from './mathExplainerPlatforms';

const props = defineProps<{ locale: 'zh' | 'en'; guide: string }>();
const labels = {
  zh: {
    title: '支持的 AI 智能体工作台',
    copy: '复制安装指令', copied: '指令已复制', failed: '复制失败，请手动复制上方指令。',
    desktop: '打开客户端', prefill: '打开并预填指令', web: '打开网页版', terminal: '查看启动命令',
    fallback: '客户端没有打开？', visit: '访问官网', start: '在项目目录下运行', paste: '，然后粘贴指令并发送。', docs: '查看文档',
    webHelp: '如需上传技能包，请按安装指南操作。',
  },
  en: {
    title: 'Supported AI workspaces',
    copy: 'Copy install prompt', copied: 'Prompt copied', failed: 'Copy failed. Copy the prompt above manually.',
    desktop: 'Open desktop app', prefill: 'Open with prompt', web: 'Open web app', terminal: 'Show command',
    fallback: 'App didn’t open?', visit: 'Visit website', start: 'In your project directory, run', paste: ', then paste and send the prompt.', docs: 'Read docs',
    webHelp: 'If your workspace requires a Skill ZIP, follow the setup guide.',
  },
};
const t = computed(() => labels[props.locale]);
const prompt = ref<HTMLElement>();
const stack = ref<HTMLElement>();
const selected = ref<MathExplainerPlatform>();
const state = ref<'idle' | 'copied' | 'failed'>('idle');
let reset: ReturnType<typeof setTimeout> | undefined;

function linkProps(platform: MathExplainerPlatform) {
  switch (platform.kind) {
    case 'terminal': return { type: 'button' };
    case 'web': return { href: platform.website, target: '_blank', rel: 'noopener noreferrer' };
    default: return { href: platform.uri(props.locale) };
  }
}

// Keep the link's default navigation in the original click, even while clipboard access is pending.
async function copy(platform?: MathExplainerPlatform) {
  clearTimeout(reset);
  selected.value = platform;
  state.value = 'idle';
  try {
    await navigator.clipboard.writeText(installPrompt[props.locale]);
    state.value = 'copied';
    reset = setTimeout(() => { state.value = 'idle'; }, 3000);
  } catch {
    state.value = 'failed';
    if (prompt.value) {
      window.getSelection()?.selectAllChildren(prompt.value);
      prompt.value.scrollIntoView({ block: 'center' });
    }
    return;
  }
  if (platform?.kind === 'terminal') {
    await nextTick();
    stack.value?.querySelector('.math-install-feedback')?.scrollIntoView({ block: 'nearest' });
  }
}

onBeforeUnmount(() => clearTimeout(reset));
</script>

<template>
  <section class="math-platform-section" aria-labelledby="math-platform-title">
    <div class="math-shell">
      <header class="math-install-heading">
        <h2 id="math-platform-title"><MathExplainerJumpText :text="t.title" /></h2>
        <a :href="guide" target="_blank" rel="noopener noreferrer">{{ t.docs }} ↗</a>
      </header>
      <div class="math-install-note">
        <img :src="withBase('/images/math-explainer-triceratops-wave.webp')" alt="" loading="lazy" width="156" height="156">
        <p ref="prompt">{{ installPrompt[locale] }}</p>
        <button class="math-button math-primary" type="button" aria-live="polite" @click="copy()">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path v-if="state === 'copied'" d="m5 12 4 4L19 6" />
            <g v-else>
              <rect x="8" y="8" width="13" height="13" rx="2.5" />
              <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1" />
            </g>
          </svg>
          {{ state === 'copied' ? t.copied : t.copy }}
        </button>
      </div>
      <p v-if="state === 'failed'" class="math-install-hint" role="alert">
        <strong>{{ t.failed }}</strong>
      </p>
      <ul ref="stack" class="math-platform-stack">
        <template v-for="platform in mathExplainerPlatforms" :key="platform.icon">
          <li>
            <component
              :is="platform.kind === 'terminal' ? 'button' : 'a'"
              v-bind="linkProps(platform)"
              class="math-platform-link"
              :class="{ 'is-selected': selected?.icon === platform.icon }"
              @click="copy(platform)"
            >
              <img :src="withBase(mathExplainerPlatformAssets + platform.icon)" alt="" width="32" height="32" loading="lazy" decoding="async">
              <span>
                {{ locale === 'en' ? platform.nameEn ?? platform.name : platform.name }}
                <small>{{ platform.kind === 'desktop' && platform.action ? platform.action[locale] : t[platform.kind] }}</small>
              </span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path v-if="platform.kind === 'terminal'" d="m4 6 6 6-6 6m9 0h7" />
                <path v-else d="M5 19 19 5M6 5h13v13" />
              </svg>
            </component>
          </li>
          <li v-if="selected?.icon === platform.icon" class="math-install-feedback" role="presentation">
            <strong v-if="state === 'copied'">✓ {{ t.copied }}</strong>
            <template v-if="platform.kind === 'terminal'">
              <span>{{ t.start }} <code>{{ platform.command }}</code>{{ t.paste }}</span>
              <a :href="platform.website" target="_blank" rel="noopener noreferrer">{{ t.docs }} ↗</a>
            </template>
            <template v-else-if="platform.kind === 'web'">
              <span>{{ t.webHelp }}</span><a :href="guide" target="_blank" rel="noopener noreferrer">{{ t.docs }} ↗</a>
            </template>
            <template v-else>
              <span>{{ t.fallback }}</span>
              <a v-if="platform.kind === 'desktop' && platform.alternate" :href="platform.uri(locale === 'zh' ? 'en' : 'zh')" @click="copy(platform)">
                {{ platform.alternate[locale] }} ↗
              </a>
              <a :href="platform.website" target="_blank" rel="noopener noreferrer">{{ t.visit }} ↗</a>
            </template>
          </li>
        </template>
      </ul>
    </div>
  </section>
</template>
