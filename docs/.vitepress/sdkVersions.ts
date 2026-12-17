import type { DefaultTheme } from 'vitepress';

export const sdkVersionConfig = {
  latestV2: '2',
} as const;

type LocalePrefix = '' | 'en/';

function localizePath(localePrefix: LocalePrefix, path: string): string {
  return `/${localePrefix}${path}`;
}

function getStableV2Path(localePrefix: LocalePrefix, page: string): string {
  return localizePath(localePrefix, `sdk/${sdkVersionConfig.latestV2}/${page}`);
}

export function createSdkSidebar(
  localePrefix: LocalePrefix,
): DefaultTheme.SidebarItem[] {
  const isEnglish = localePrefix === 'en/';

  return [
    {
      text: isEnglish ? 'SDK Hub' : 'SDK 文档中心',
      items: [
        {
          text: isEnglish ? 'Overview' : '概览',
          link: localizePath(localePrefix, 'sdk/'),
        },
        {
          text: isEnglish ? 'Authorization' : '鉴权说明',
          link: getStableV2Path(localePrefix, 'auth'),
        },
        {
          text: isEnglish ? 'Error Codes' : '错误码',
          link: localizePath(localePrefix, 'sdk/error-codes'),
        },
        {
          text: 'REPL',
          link: localizePath(localePrefix, 'sdk/repl'),
        },
      ],
    },
    {
      text: isEnglish ? 'Access & Licensing' : '接入与授权',
      items: [
        {
          text: isEnglish ? 'Free Use' : '免费使用说明',
          link: localizePath(localePrefix, 'sdk/FREE_USE'),
        },
        {
          text: isEnglish ? 'Commercial License' : '商业许可说明',
          link: localizePath(localePrefix, 'sdk/COMMERCIAL_LICENSE'),
        },
      ],
    },
    {
      text: isEnglish ? 'Latest SDK 2.x' : '最新 SDK 2.x',
      items: [
        {
          text: isEnglish ? 'Getting Started' : '快速开始',
          link: getStableV2Path(localePrefix, 'getting-started'),
        },
        {
          text: isEnglish ? 'Presentation Mode' : '演示模式',
          collapsed: true,
          items: [
            {
              text: isEnglish ? 'Presentation Mode Integration' : '演示模式接入',
              link: getStableV2Path(localePrefix, 'presentation'),
            },
            {
              text: isEnglish ? 'Interactive Lesson Playback' : '动态课件播放',
              link: getStableV2Path(localePrefix, 'lesson-playback'),
            },
          ],
        },

        {
          text: isEnglish ? 'Editor Mode' : '编辑模式',
          items: [
            {
              text: isEnglish ? 'Editor Mode Integration' : '编辑模式接入',
              link: getStableV2Path(localePrefix, 'editor'),
            },
            {
              text: isEnglish ? 'AI Chat in Editor' : '编辑器 AI 对话',
              link: getStableV2Path(localePrefix, 'ai-chat'),
            },
            {
              text: isEnglish
                ? 'Insert Images from a Material Library'
                : '画板插入图片素材',
              link: getStableV2Path(localePrefix, 'image-material-library'),
            },
            {
              text: isEnglish
                ? 'Export Images in Editor Mode'
                : '编辑模式导出图片',
              link: getStableV2Path(localePrefix, 'export-image'),
            },

            {
              text: isEnglish ? 'Using Master Templates' : '使用风格母版',
              link: getStableV2Path(localePrefix, 'master-templates'),
            },
            {
              text: isEnglish ? 'Custom Fonts' : '自定义字体',
              link: getStableV2Path(localePrefix, 'fonts'),
            },
          ],
        },
        {
          text: isEnglish ? 'Examples' : '示例中心',
          link: 'https://dajiaoai.github.io/algeo-sdk/',
        },
      ],
    },
  ];
}
