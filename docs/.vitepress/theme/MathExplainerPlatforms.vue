<script setup lang="ts">
import { withBase } from 'vitepress';
import MathExplainerJumpText from './MathExplainerJumpText.vue';
import { mathExplainerPlatformAssets, mathExplainerPlatforms } from './mathExplainerPlatforms';

defineProps<{ locale: 'zh' | 'en' }>();
</script>

<template>
  <section class="math-platform-section" aria-labelledby="math-platform-title">
    <div class="math-shell">
      <h2 id="math-platform-title"><MathExplainerJumpText :text="locale === 'en' ? 'Supported AI workspaces' : '支持的 AI 智能体工作台'" /></h2>
      <ul class="math-platform-stack">
        <li v-for="platform in mathExplainerPlatforms" :key="platform.icon">
          <img :src="withBase(mathExplainerPlatformAssets + platform.icon)" alt="" width="32" height="32" loading="lazy" decoding="async">
          <MathExplainerJumpText :text="locale === 'en' ? (platform.nameEn ?? platform.name) : platform.name" />
        </li>
      </ul>
    </div>
  </section>
</template>
