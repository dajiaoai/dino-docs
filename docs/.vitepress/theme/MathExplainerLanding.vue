<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useData, withBase } from 'vitepress';
import MathExplainerClassroom from './MathExplainerClassroom.vue';
import MathExplainerCaseGallery from './MathExplainerCaseGallery.vue';
import MathExplainerPlatforms from './MathExplainerPlatforms.vue';
import MathExplainerMascot from './MathExplainerMascot.vue';
import MathExplainerJumpText from './MathExplainerJumpText.vue';
import './mathExplainerLanding.css';

const { lang } = useData();
const locale = computed(() => lang.value.startsWith('en') ? 'en' : 'zh');
const guide = computed(() => withBase(`${locale.value === 'en' ? '/en' : ''}/ai/skill/math-explainer`));
const repository = 'https://github.com/dajiaoai/skill-math-explainer/tree/main';
const landing = ref<HTMLElement>();
const showEquation = ref(false);
const equation = '3² + 4² = 5²';
let revealObserver: IntersectionObserver | undefined;

const messages = {
  zh: {
    name: '数学动态讲解',
    headlines: [
      ['把 数学题', '变成动态演示。'],
      ['把 知识点', '变成动态讲解。'],
    ],
    intro: '给 Agent 一道题或一个知识点，先确认怎么讲，再做成课堂上可以逐步推进的交互课件。',
    sketch: '查看三条边的勾股关系',
    install: '安装与使用',
    tryDemo: '体验分步讲解',
    workflowLabel: '备课流程',
    workflowTitle: '怎么讲，由你决定。',
    workflow: [
      { title: '确认讲解方案', description: '告诉 Agent 学段、题目和目标，一起定下观察、提问和揭晓的顺序。' },
      { title: '先看完整预览', description: '在同一份 HTML 里从头走到尾，核对题干、公式、图形和每一步的衔接。' },
      { title: '带进课堂演示', description: '用图形变化、拖拽或音效突出关键一步。上课时按学生的反应推进或回退。' },
    ],
    closeTitle: '从你下一节数学课开始。',
    source: '查看 GitHub 仓库',
  },
  en: {
    name: 'Interactive Math',
    headlines: [['Make math visible,', 'step by step.']],
    intro: 'Give your agent a problem or concept. Review the teaching plan, then get an interactive lesson you can step through in class.',
    sketch: 'Explore the Pythagorean relationship',
    install: 'Get the Skill',
    tryDemo: 'Try the demo',
    workflowLabel: 'Lesson planning',
    workflowTitle: 'You set the pace.',
    workflow: [
      { title: 'Review the plan', description: 'Give your agent the grade level, problem, and goal. Decide what students observe, when to ask, and what to reveal.' },
      { title: 'Preview the whole lesson', description: 'Work through one HTML file and check the problem statement, formulas, diagrams, and transitions.' },
      { title: 'Teach at your own pace', description: 'Use animation, drag interactions, or sound cues to highlight a key step. Move forward or back as the class responds.' },
    ],
    closeTitle: 'Start with your next math lesson.',
    source: 'View on GitHub',
  },
};

const copy = computed(() => messages[locale.value]);
const headlineIndex = ref(0);
const headline = computed(() => copy.value.headlines[headlineIndex.value] ?? copy.value.headlines[0]);

onMounted(() => {
  // Keep the server and initial browser render in sync, then choose once per visit.
  headlineIndex.value = Math.floor(Math.random() * copy.value.headlines.length);

  if (!landing.value || typeof IntersectionObserver === 'undefined'
    || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      (entry.target as HTMLElement).dataset.mathReveal = 'visible';
      revealObserver?.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -16px 0px' });

  const items = landing.value.querySelectorAll<HTMLElement>(
    '.math-classroom-heading, .math-classroom-layout, .math-workflow > .math-kicker, .math-workflow h2, .math-workflow li, .math-case-heading, .math-case-carousel, .math-platform-section h2, .math-platform-stack li, .math-close > *',
  );
  for (const item of items) {
    if (item.getBoundingClientRect().top < window.innerHeight) {
      item.dataset.mathTextVisible = '';
      continue;
    }
    item.dataset.mathReveal = 'pending';
    revealObserver.observe(item);
  }
});

onUnmounted(() => revealObserver?.disconnect());
</script>

<template>
  <main ref="landing" class="math-explainer" :lang="lang">
    <section class="math-hero" aria-labelledby="math-title">
      <div class="math-shell math-hero-inner">
        <div class="math-hero-copy">
          <p class="math-kicker"><MathExplainerJumpText :text="copy.name" /> <span class="math-hero-skill"><MathExplainerJumpText text="Agent Skill" /></span></p>
          <h1 id="math-title"><MathExplainerJumpText :text="headline[0]" /><br><em><MathExplainerJumpText :text="headline[1]" /></em></h1>
          <p class="math-intro"><MathExplainerJumpText :text="copy.intro" /></p>
          <div class="math-actions">
            <a class="math-button math-primary math-install-link" href="#math-platform-title">
              <MathExplainerJumpText :text="copy.install" />
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 4v16m-7-7 7 7 7-7" />
              </svg>
            </a>
            <a class="math-button math-secondary" href="#math-demo"><MathExplainerJumpText :text="copy.tryDemo" /></a>
          </div>
        </div>

        <div class="math-hero-art">
          <button class="math-sketch" type="button" :aria-label="showEquation ? `${copy.sketch} · ${equation}` : copy.sketch" :aria-pressed="showEquation" @click="showEquation = !showEquation">
            <span class="math-sketch-triangle" aria-hidden="true"></span>
            <span class="math-sketch-leg" aria-hidden="true"><MathExplainerJumpText text="3" /></span>
            <span class="math-sketch-base" aria-hidden="true"><MathExplainerJumpText text="4" /></span>
            <span class="math-sketch-hypotenuse" aria-hidden="true"><MathExplainerJumpText text="5" /></span>
            <span v-if="showEquation" class="math-sketch-equation" aria-hidden="true"><MathExplainerJumpText :text="equation" /></span>
          </button>
          <MathExplainerMascot :locale="locale" />
        </div>
      </div>
    </section>

    <MathExplainerClassroom :locale="locale" />

    <section class="math-shell math-workflow" aria-labelledby="math-workflow-title">
      <p class="math-kicker"><MathExplainerJumpText :text="copy.workflowLabel" /></p>
      <h2 id="math-workflow-title"><MathExplainerJumpText :text="copy.workflowTitle" /></h2>
      <ol>
        <li v-for="item in copy.workflow" :key="item.title">
          <h3><MathExplainerJumpText :text="item.title" /></h3>
          <p><MathExplainerJumpText :text="item.description" /></p>
        </li>
      </ol>
    </section>

    <MathExplainerCaseGallery :locale="locale" />
    <MathExplainerPlatforms :locale="locale" :guide="guide" />

    <section class="math-shell math-close" aria-labelledby="math-close-title">
      <h2 id="math-close-title"><MathExplainerJumpText :text="copy.closeTitle" /></h2>
      <div class="math-actions">
        <a class="math-button math-primary" href="#math-platform-title"><MathExplainerJumpText :text="copy.install" /></a>
        <a class="math-button math-secondary" :href="repository"><MathExplainerJumpText :text="copy.source" /></a>
      </div>
    </section>
  </main>
</template>
