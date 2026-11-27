<script setup lang="ts">
import { computed, nextTick, ref } from 'vue';
import { withBase } from 'vitepress';
import { mathExplainerCases } from './mathExplainerCases';
import MathExplainerJumpText from './MathExplainerJumpText.vue';
import { mathExplainerPlatformAssets as brandDirectory, mathExplainerPlatforms } from './mathExplainerPlatforms';

const props = defineProps<{ locale: 'zh' | 'en' }>();
const lessons = mathExplainerCases.filter(lesson => lesson.featuredDemo && lesson.cover);
const selected = ref(0);
const lesson = computed(() => lessons[selected.value]);
const playing = ref(false);
const coverButton = ref<HTMLButtonElement>();
const player = ref<HTMLIFrameElement>();

const platforms = mathExplainerPlatforms.slice(0, 5);

const labels = {
  zh: { title: '课堂演示', open: '播放课件', close: '返回封面', platforms: '支持的 Agent Skills 平台示例' },
  en: { title: 'Classroom demos', open: 'Play lesson', close: 'Back to cover', platforms: 'Examples of supported Agent Skills platforms' },
};
const copy = computed(() => labels[props.locale]);

async function showPlayer() {
  playing.value = true;
  await nextTick();
  player.value?.focus({ preventScroll: true });
}

async function showCover() {
  playing.value = false;
  await nextTick();
  coverButton.value?.focus({ preventScroll: true });
}
</script>

<template>
  <section v-if="lesson?.cover" id="math-demo" class="math-demo-section" tabindex="-1" aria-labelledby="math-demo-title">
    <div class="math-shell math-classroom">
      <header class="math-classroom-heading">
        <h2 id="math-demo-title"><MathExplainerJumpText :text="copy.title" /></h2>
        <div class="math-classroom-platforms">
          <img
            class="math-classroom-platforms-art"
            :src="withBase(brandDirectory + 'pencil-sweep.webp')"
            alt=""
            width="480"
            height="160"
            loading="lazy"
          >
          <ul :aria-label="copy.platforms">
            <li v-for="platform in platforms" :key="platform.icon">
              <img
                :src="withBase(brandDirectory + platform.icon)"
                :alt="locale === 'en' ? (platform.nameEn ?? platform.name) : platform.name"
                width="24"
                height="24"
                loading="lazy"
              >
            </li>
          </ul>
        </div>
      </header>
      <div class="math-classroom-layout">
        <div class="math-classroom-controls">
          <ul class="math-classroom-lessons">
            <li v-for="(item, index) in lessons" :key="item.id">
              <button type="button" :aria-pressed="selected === index" aria-controls="math-classroom-viewer" @click="selected = index">
                <MathExplainerJumpText :text="item[locale]" />
              </button>
            </li>
          </ul>
          <button v-if="playing" class="math-classroom-close" type="button" aria-controls="math-classroom-viewer" @click="showCover">
            <MathExplainerJumpText :text="copy.close" />
          </button>
        </div>

        <div id="math-classroom-viewer" class="math-classroom-screen" :class="{ 'is-playing': playing }">
          <iframe
            v-if="playing"
            :key="lesson.id"
            ref="player"
            :src="withBase(lesson.href)"
            :title="lesson[locale]"
            :lang="lesson.lang"
            allowfullscreen
          ></iframe>
          <button v-else ref="coverButton" type="button" :aria-label="`${copy.open} · ${lesson[locale]}`" @click="showPlayer">
            <img :src="withBase(lesson.cover)" alt="" loading="lazy" decoding="async">
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
