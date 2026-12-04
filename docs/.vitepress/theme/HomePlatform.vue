<script setup lang="ts">
import { computed, ref } from 'vue';
import { useData } from 'vitepress';

const { frontmatter, lang } = useData();
const isEnglish = lang.value.startsWith('en');

type ScenarioId = 'question-bank' | 'batch-generation';

const activeScenario = ref<ScenarioId>('batch-generation');

const scenarios = computed(() => {
  if (isEnglish) {
    return [
      {
        id: 'batch-generation' as const,
        number: '01',
        label: 'BATCH GENERATION',
        title: 'Generate geometry figures at content-production scale.',
        description: 'Use the Dino model to turn question text or reference images into editable geometry projects, then render them into deliverable assets in batches.',
        tags: ['Agent API', 'Batch workflow', 'PNG / SVG / TikZ'],
        input: 'Question text or reference image',
        output: 'Editable project + rendered assets',
      },
      {
        id: 'question-bank' as const,
        number: '02',
        label: 'QUESTION BANK',
        title: 'Make geometry content editable and interactive.',
        description: 'Embed a professional geometry canvas into a question-bank or learning product. Learners can explore figures directly, while authors retain editable source files.',
        tags: ['Embedded SDK', 'Interactive canvas', 'Editable source'],
        input: 'Question content + geometry project',
        output: 'Interactive figure in your product',
      },
    ];
  }

  return [
    {
      id: 'batch-generation' as const,
      number: '01',
      label: '批量题图生成',
      title: '让几何题图进入规模化生产。',
      description: '借助大角模型，将题干或参考图转为可编辑的几何工程，再批量渲染为可以直接交付的图形素材。',
      tags: ['Agent API', '批量工作流', 'PNG / SVG / TikZ'],
      input: '题干文本或参考图片',
      output: '可编辑工程 + 渲染素材',
    },
    {
      id: 'question-bank' as const,
      number: '02',
      label: '题库管理',
      title: '让几何图形可编辑、可交互。',
      description: '将专业几何画板嵌入题库或学习产品。学生可以直接探索图形，内容团队仍保有可持续修改的原始工程文件。',
      tags: ['嵌入式 SDK', '交互画板', '可编辑源文件'],
      input: '题目内容 + 几何工程文件',
      output: '产品内的交互式几何图',
    },
  ];
});

const currentScenario = computed(() =>
  scenarios.value.find((scenario) => scenario.id === activeScenario.value)!,
);

const demoSrc = computed(() =>
  activeScenario.value === 'question-bank'
    ? '/demos/smart-classroom/'
    : activeScenario.value === 'batch-generation'
      ? '/demos/question-bank/?embed=workspace'
      : '',
);

const demoHref = computed(() =>
  activeScenario.value === 'question-bank'
    ? '/demos/smart-classroom/'
    : '/demos/question-bank/',
);

</script>

<template>
  <div v-if="frontmatter.layout === 'home'" class="home-platform">
    <section class="home-demo" aria-labelledby="home-demo-title">
      <div class="home-demo__intro">
        <h2 id="home-demo-title">{{ isEnglish ? 'Try it yourself.' : '亲自试试。' }}</h2>
        <p>
          {{
            isEnglish
              ? 'Choose a common geometry workflow. The interactive example will be available in this workspace.'
              : '选择一个常见的几何业务场景，交互示例将在下方工作台中呈现。'
          }}
        </p>
      </div>

      <div class="home-demo__tabs" role="tablist" :aria-label="isEnglish ? 'Scenario examples' : '场景案例'">
        <button
          v-for="scenario in scenarios"
          :key="scenario.id"
          class="home-demo__tab"
          :class="{ 'is-active': activeScenario === scenario.id }"
          type="button"
          role="tab"
          :aria-selected="activeScenario === scenario.id"
          @click="activeScenario = scenario.id"
        >
          <span>{{ scenario.number }}</span>{{ scenario.label }}
        </button>
      </div>

      <div class="home-demo__workspace">
        <div class="home-demo__case">
          <p>{{ currentScenario.label }}</p>
          <h3>{{ currentScenario.title }}</h3>
          <div class="home-demo__tags">
            <span v-for="tag in currentScenario.tags" :key="tag">{{ tag }}</span>
          </div>
          <p class="home-demo__description">{{ currentScenario.description }}</p>
          <a
            v-if="demoSrc"
            class="home-demo__full-link"
            :href="demoHref"
            target="_blank"
            rel="noreferrer"
          >
            {{ isEnglish ? 'View the full example' : '查看完整案例' }} <span aria-hidden="true">↗</span>
          </a>
          <div class="home-demo__flow">
            <div>
              <span>{{ isEnglish ? 'INPUT' : '输入' }}</span>
              <strong>{{ currentScenario.input }}</strong>
            </div>
            <i aria-hidden="true">→</i>
            <div>
              <span>{{ isEnglish ? 'OUTPUT' : '输出' }}</span>
              <strong>{{ currentScenario.output }}</strong>
            </div>
          </div>
        </div>

        <div class="home-demo__frame-wrap">
          <iframe
            v-if="demoSrc"
            class="home-demo__frame"
            :title="`${currentScenario.label} Demo`"
            :src="demoSrc"
            loading="lazy"
          />
          <div v-if="!demoSrc" class="home-demo__placeholder" aria-hidden="true">
            <span class="home-demo__badge">DEMO AREA</span>
            <span>{{ isEnglish ? 'Interactive demo placeholder' : '交互式 Demo 占位区' }}</span>
          </div>
        </div>
      </div>
    </section>

    <footer class="home-footer">
      <div class="home-footer__inner">
        <div class="home-footer__brand">
          <a
            class="home-footer__logo"
            :href="isEnglish ? '/en/' : '/'"
            target="_blank"
            rel="noreferrer"
            :aria-label="isEnglish ? 'Dino Open Platform home' : '大角开放平台首页'"
          >
            <img src="/logo.svg" alt="" width="28" height="28" />
            <span>{{ isEnglish ? 'Dino Open Platform' : '大角开放平台' }}</span>
          </a>
          <p>{{ isEnglish ? 'Professional dynamic geometry for your product.' : '将专业动态几何能力接入你的产品。' }}</p>
        </div>

        <nav class="home-footer__links" :aria-label="isEnglish ? 'Footer links' : '页脚链接'">
          <div>
            <h2>{{ isEnglish ? 'Platform Capabilities' : '开放平台能力' }}</h2>
            <a :href="isEnglish ? '/en/guide/capabilities' : '/guide/capabilities'" target="_blank" rel="noreferrer">{{ isEnglish ? 'Capabilities Overview' : '能力总览' }}</a>
            <a :href="isEnglish ? '/en/sdk/' : '/sdk/'" target="_blank" rel="noreferrer">{{ isEnglish ? 'SDK Access (Math Canvas)' : 'SDK 接入（数学画板）' }}</a>
            <a :href="isEnglish ? '/en/api/' : '/api/'" target="_blank" rel="noreferrer">{{ isEnglish ? 'API Access (AI Generation)' : 'API 接入（智能生成）' }}</a>
            <a :href="isEnglish ? '/en/ai/' : '/ai/'" target="_blank" rel="noreferrer">{{ isEnglish ? 'AI Access (MCP / Skill)' : 'AI 接入（MCP / Skill）' }}</a>
          </div>
          <div>
            <h2>{{ isEnglish ? 'Other Products' : '其他产品' }}</h2>
            <a href="https://dajiaoai.com" target="_blank" rel="noreferrer">{{ isEnglish ? 'Dino-GSP' : '大角几何画板' }}</a>
          </div>
          <div>
            <h2>{{ isEnglish ? 'Resources and Support' : '资源与支持' }}</h2>
            <a :href="isEnglish ? '/en/announcements/' : '/announcements/'" target="_blank" rel="noreferrer">{{ isEnglish ? 'Updates' : '更新公告' }}</a>
            <a href="https://github.com/dajiaoai/" target="_blank" rel="noreferrer">GitHub</a>
            <a :href="isEnglish ? '/en/CONTACT' : '/CONTACT'" target="_blank" rel="noreferrer">{{ isEnglish ? 'Contact us' : '联系我们' }}</a>
          </div>
        </nav>
      </div>
      <div class="home-footer__bottom">
        <span>© {{ new Date().getFullYear() }} {{ isEnglish ? 'Dino-GSP' : '大角几何' }}</span>
        <nav class="home-footer__legal" :aria-label="isEnglish ? 'Legal documents' : '法律文件'">
          <a :href="isEnglish ? '/en/privacy-policy' : '/privacy-policy'">
            {{ isEnglish ? 'Privacy Policy' : '隐私政策' }}
          </a>
          <a :href="isEnglish ? '/en/terms-of-service' : '/terms-of-service'">
            {{ isEnglish ? 'Terms of Service' : '服务协议' }}
          </a>
        </nav>
        <span class="home-footer__registrations">
          <a href="https://beian.miit.gov.cn/" target="_blank" rel="noreferrer">浙ICP备2023047252号-4</a>
          <a
            href="https://beian.mps.gov.cn/#/query/webSearch?code=33010502012478"
            target="_blank"
            rel="noreferrer"
          >浙公网安备33010502012478号</a>
        </span>
      </div>
    </footer>
  </div>
</template>
