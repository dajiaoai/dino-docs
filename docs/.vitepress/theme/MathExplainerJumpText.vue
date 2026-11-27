<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{ text: string }>();
const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : undefined;
const chunks = computed(() => {
  const words = props.text.match(/\s+|[「『（“]?[\p{Script=Han}][，。！？、；：）」』”]*|[^\s\p{Script=Han}]+/gu) ?? [];
  let index = 0;
  return words.map(word => {
    if (/^\s+$/u.test(word)) return { space: word, letters: [] };
    const graphemes = segmenter ? Array.from(segmenter.segment(word), item => item.segment) : Array.from(word);
    return { space: '', letters: graphemes.map(letter => ({ letter, delay: Math.min(index++ * 13, 480) })) };
  });
});
</script>

<template>
  <span class="math-jump-text">
    <span class="math-sr-text">{{ text }}</span>
    <span :key="text" aria-hidden="true">
      <template v-for="(chunk, index) in chunks" :key="index">
        <template v-if="chunk.space">{{ chunk.space }}</template>
        <span v-else class="math-jump-word">
          <span
            v-for="(item, letterIndex) in chunk.letters"
            :key="letterIndex"
            class="math-jump-letter"
            :style="{ '--math-letter-delay': `${item.delay}ms` }"
          >{{ item.letter }}</span>
        </span>
      </template>
    </span>
  </span>
</template>
