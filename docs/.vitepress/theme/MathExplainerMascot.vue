<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { withBase } from 'vitepress';
import MathExplainerJumpText from './MathExplainerJumpText.vue';

const props = defineProps<{ locale: 'zh' | 'en' }>();
const poses = [
  { file: 'math-explainer-triceratops-purple.webp', zh: '举着粉笔', en: 'Holding chalk' },
  { file: 'math-explainer-triceratops-hands-on-hips.webp', zh: '帅气叉腰', en: 'Hands on hips' },
  { file: 'math-explainer-triceratops-wave.webp', zh: '开心挥手', en: 'Waving happily' },
];
const poseIndex = ref(0);
const pose = computed(() => poses[poseIndex.value]);
const button = ref<HTMLButtonElement>();
const x = ref(0);
const y = ref(0);
const dragging = ref(false);
let gesture: { pointer: number; startX: number; startY: number; x: number; y: number } | undefined;
let moved = false;
let observer: ResizeObserver | undefined;

function moveTo(nextX: number, nextY: number) {
  const element = button.value;
  if (!element?.parentElement) return;
  const parent = element.parentElement.getBoundingClientRect();
  const left = parent.left + element.offsetLeft;
  const top = parent.top + element.offsetTop;
  const allowance = Math.min(52, parent.width * .14);
  const xMin = Math.max(parent.left - allowance, 0) - left;
  const xMax = Math.min(parent.right + allowance, document.documentElement.clientWidth) - left - element.offsetWidth;
  const yMin = parent.top - allowance - top;
  const yMax = parent.bottom + allowance - top - element.offsetHeight;
  x.value = Math.max(xMin, Math.min(xMax, nextX));
  y.value = Math.max(yMin, Math.min(yMax, nextY));
}

function pointerDown(event: PointerEvent) {
  if (!event.isPrimary || event.button !== 0) return;
  moved = false;
  gesture = { pointer: event.pointerId, startX: event.clientX, startY: event.clientY, x: x.value, y: y.value };
  button.value?.setPointerCapture(event.pointerId);
}

function pointerMove(event: PointerEvent) {
  if (!gesture || gesture.pointer !== event.pointerId) return;
  const dx = event.clientX - gesture.startX;
  const dy = event.clientY - gesture.startY;
  if (!moved && Math.hypot(dx, dy) < 6) return;
  moved = true;
  dragging.value = true;
  moveTo(gesture.x + dx, gesture.y + dy);
}

function finishGesture(event: PointerEvent) {
  if (gesture?.pointer !== event.pointerId) return;
  gesture = undefined;
  dragging.value = false;
}

function changePose(event: MouseEvent) {
  if (event.detail > 0 && moved) return;
  poseIndex.value = (poseIndex.value + 1) % poses.length;
}

function resetPosition() {
  x.value = 0;
  y.value = 0;
}

onMounted(() => {
  const area = button.value?.parentElement;
  if (!area || typeof ResizeObserver === 'undefined') return;
  observer = new ResizeObserver(resetPosition);
  observer.observe(area);
});
onUnmounted(() => observer?.disconnect());
</script>

<template>
  <button
    ref="button"
    class="math-mascot"
    type="button"
    :class="{ 'is-dragging': dragging }"
    :style="{ translate: `${x}px ${y}px` }"
    :aria-label="locale === 'zh' ? '小三角龙，点击换姿势，方向键移动，Esc 归位' : 'Triceratops. Activate to change pose, arrow keys to move, Escape to reset.'"
    @pointerdown="pointerDown"
    @pointermove="pointerMove"
    @pointerup="finishGesture"
    @pointercancel="finishGesture"
    @lostpointercapture="finishGesture"
    @click="changePose"
    @keydown.left.prevent="moveTo(x - 16, y)"
    @keydown.right.prevent="moveTo(x + 16, y)"
    @keydown.up.prevent="moveTo(x, y - 16)"
    @keydown.down.prevent="moveTo(x, y + 16)"
    @keydown.esc="resetPosition"
  >
    <img
      v-for="(item, index) in poses"
      v-show="index === poseIndex"
      :key="item.file"
      :class="{ 'math-mascot-reaction': index === poseIndex && poseIndex !== 0 }"
      :src="withBase('/images/' + item.file)"
      alt=""
      width="768"
      height="768"
      draggable="false"
      :fetchpriority="index === 0 ? 'high' : 'low'"
    >
  </button>
  <span class="math-mascot-status" aria-live="polite">{{ pose[locale] }}</span>
  <span class="math-mascot-hint" aria-hidden="true"><MathExplainerJumpText :text="locale === 'zh' ? '互动试试' : 'Try it'" /></span>
</template>
