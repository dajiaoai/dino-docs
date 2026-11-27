type MathExplainerCase = {
  id: string;
  href: string;
  cover?: string;
  coverFormula?: string;
  coverArt?: 'congruence' | 'inverse' | 'measurement';
  lang: string;
  zh: string;
  en: string;
  featuredDemo?: true;
};

// Put local covers in docs/public and set cover to their site path.
export const mathExplainerCases: readonly MathExplainerCase[] = [
  {
    id: 'congruent-triangles',
    href: '/skills-math-explainer/全等三角形-动态讲解.html',
    cover: '/skills-math-explainer/covers/congruent-triangles.webp',
    lang: 'zh-CN',
    zh: '全等三角形',
    en: 'Congruent Triangles',
    featuredDemo: true,
  },
  {
    id: 'inverse-variation',
    href: '/skills-math-explainer/反比例函数课堂练习.html',
    cover: '/skills-math-explainer/covers/inverse-variation.webp',
    lang: 'zh-CN',
    zh: '反比例函数课堂练习',
    en: 'Inverse Variation Practice',
    featuredDemo: true,
  },
  {
    id: 'right-triangle-applications',
    href: '/skills-math-explainer/用三角函数和勾股定理解决实际应用问题-课件.html',
    cover: '/skills-math-explainer/covers/right-triangle-applications.webp',
    lang: 'zh-CN',
    zh: '用直角三角形解决实际问题',
    en: 'Right Triangles in Real Life',
  },
  {
    id: 'inequalities',
    href: '/skills-math-explainer/不等式与不等式组.html',
    cover: '/skills-math-explainer/covers/inequalities.webp',
    lang: 'zh-CN',
    zh: '不等式与不等式组',
    en: 'Inequalities and Systems of Inequalities',
  },
  {
    id: 'minimum-quadrilateral-area',
    href: '/skills-math-explainer/四边形APQC面积最小值_动态讲解.html',
    cover: '/skills-math-explainer/covers/minimum-quadrilateral-area.webp',
    lang: 'zh-CN',
    zh: '题目：四边形 APQC 的面积最小值',
    en: 'Minimum Area of Quadrilateral APQC',
  },
  {
    id: 'rotating-triangle-minimum-distance',
    href: '/skills-math-explainer/等边三角形旋转-DF最小值-动态讲解.html',
    cover: '/skills-math-explainer/covers/rotating-triangle-minimum-distance.webp',
    lang: 'zh-CN',
    zh: '题目：等边三角形中的旋转动点',
    en: 'Minimum Distance in a Rotating Equilateral Triangle',
    featuredDemo: true,
  },
];
