<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { withBase } from 'vitepress';
import { mathExplainerCases as cases } from './mathExplainerCases';
import MathExplainerJumpText from './MathExplainerJumpText.vue';

const props = defineProps<{ locale: 'zh' | 'en' }>();
const labels = {
  zh: { title: '课件案例', pause: '暂停滚动', play: '继续滚动', previous: '上一个课件', next: '下一个课件' },
  en: { title: 'Lesson gallery', pause: 'Pause scrolling', play: 'Resume scrolling', previous: 'Previous lesson', next: 'Next lesson' },
};
const copy = computed(() => labels[props.locale]);
const viewport = ref<HTMLElement>();
const carousel = ref<HTMLElement>();
const motionAllowed = ref(false);
const visible = ref(false);
const paused = ref(false);
const hovering = ref(false);
const focused = ref(false);
const canLoop = computed(() => cases.length >= 3 && motionAllowed.value);
const playing = computed(() =>
  canLoop.value && visible.value && !paused.value && !hovering.value && !focused.value,
);

const scrollPixelsPerSecond = 24;
let frame = 0;
let previousTime: number | undefined;
let offset = 0;
let lastScroll = 0;
let media: MediaQueryList | undefined;
let observer: IntersectionObserver | undefined;

function scroll(now: number) {
  const element = viewport.value;
  if (!element) return;

  // Both sequences include the same trailing gap, so this reset is visually seamless.
  const loopWidth = element.scrollWidth / 2;
  if (element.scrollLeft !== lastScroll) offset = element.scrollLeft;
  if (loopWidth >= element.clientWidth && previousTime !== undefined) {
    const elapsed = Math.min(now - previousTime, 50);
    offset = (offset + elapsed * scrollPixelsPerSecond / 1000) % loopWidth;
    element.scrollLeft = Math.floor(offset);
    lastScroll = element.scrollLeft;
  }
  previousTime = now;
  frame = requestAnimationFrame(scroll);
}

function stopScrolling() {
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
  previousTime = undefined;
}

function syncMotion() {
  motionAllowed.value = media?.matches === false;
}

function handleFocusOut(event: FocusEvent) {
  const next = event.relatedTarget;
  focused.value = next instanceof Node && (carousel.value?.contains(next) ?? false);
}

function moveByCard(direction: -1 | 1) {
  const element = viewport.value;
  const first = element?.querySelector<HTMLElement>('.math-case-card');
  const second = first?.nextElementSibling;
  if (!element || !first || !(second instanceof HTMLElement)) return;

  const cardStep = second.offsetLeft - first.offsetLeft;
  const target = element.scrollLeft + direction * cardStep;
  const loopWidth = element.scrollWidth / 2;
  element.scrollLeft = canLoop.value && loopWidth >= element.clientWidth
    ? ((target % loopWidth) + loopWidth) % loopWidth
    : target;
}

watch(playing, (active) => {
  stopScrolling();
  if (active) frame = requestAnimationFrame(scroll);
}, { flush: 'post' });

onMounted(() => {
  media = window.matchMedia('(prefers-reduced-motion: reduce)');
  syncMotion();
  media.addEventListener('change', syncMotion);
  if (!viewport.value) return;
  observer = new IntersectionObserver(([entry]) => { visible.value = entry.isIntersecting; });
  observer.observe(viewport.value);
});

onBeforeUnmount(() => {
  stopScrolling();
  media?.removeEventListener('change', syncMotion);
  observer?.disconnect();
});
</script>

<template>
  <section v-if="cases.length" class="math-cases" aria-labelledby="math-cases-title">
    <div class="math-shell">
      <header class="math-case-heading">
        <h2 id="math-cases-title"><MathExplainerJumpText :text="copy.title" /></h2>
        <button v-if="canLoop" type="button" @click="paused = !paused"><MathExplainerJumpText :text="paused ? copy.play : copy.pause" /></button>
      </header>
      <div
        ref="carousel"
        class="math-case-carousel"
        @mouseenter="hovering = true"
        @mouseleave="hovering = false"
        @focusin="focused = true"
        @focusout="handleFocusOut"
        @touchstart.passive="paused = true"
      >
        <div ref="viewport" class="math-case-viewport" tabindex="0" @keydown.left.self.prevent="moveByCard(-1)" @keydown.right.self.prevent="moveByCard(1)">
          <div class="math-case-track">
            <ul v-for="group in (canLoop ? 2 : 1)" :key="group" class="math-case-list" :aria-hidden="group === 2 || undefined">
              <li v-for="item in cases" :key="item.id" class="math-case-card">
                <a
                  :href="withBase(item.href)"
                  :hreflang="item.lang"
                  :tabindex="group === 2 ? -1 : undefined"
                  :aria-label="locale === 'en' && item.lang.startsWith('zh') ? `${item.en} (Chinese)` : undefined"
                  target="_blank"
                  rel="noopener"
                >
                  <img v-if="item.cover" :src="withBase(item.cover)" alt="" loading="lazy" decoding="async">
                  <div v-else class="math-case-illustration" :class="item.coverArt && `math-case-illustration--${item.coverArt}`" aria-hidden="true">
                    <span v-if="item.coverFormula" class="math-case-formula"><MathExplainerJumpText :text="item.coverFormula" /></span>
                    <div v-else-if="item.coverArt === 'measurement'" class="math-case-flagpole"></div>
                  </div>
                  <h3><MathExplainerJumpText :text="item[locale]" /></h3>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <template v-if="cases.length > 1">
          <button class="math-case-arrow math-case-arrow--previous" type="button" :aria-label="copy.previous" @click="moveByCard(-1)"></button>
          <button class="math-case-arrow math-case-arrow--next" type="button" :aria-label="copy.next" @click="moveByCard(1)"></button>
        </template>
      </div>
    </div>
  </section>
</template>
