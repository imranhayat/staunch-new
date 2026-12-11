import type { SiteAsset } from './types';

export const TOOL_LOGOS = {
  amazonSagemaker: { height: 157.3, src: '/logos/tools/amazon-sagemaker.svg', width: 157.3 },
  azureAi: { height: 139.5, src: '/logos/tools/azure-ai.svg', width: 177.3 },
  figma: { height: 151.4, src: '/logos/tools/figma.svg', width: 102.7 },
  googleAi: { height: 152.8, src: '/logos/tools/google-ai.svg', width: 134 },
  hotjar: { height: 362, src: '/logos/tools/hotjar.svg', width: 323.4 },
  huggingFace: { height: 114.5, src: '/logos/tools/hugging-face.svg', width: 123.1 },
  ibmWatson: { height: 137.9, src: '/logos/tools/ibm-watson.svg', width: 137.9 },
  keras: { height: 148.3, src: '/logos/tools/keras.svg', width: 148.3 },
  miro: { height: 206, src: '/logos/tools/miro.svg', width: 206 },
  mixpanel: { height: 235.1, src: '/logos/tools/mixpanel.svg', width: 246.1 },
  openaiGpt: { height: 165.6, src: '/logos/tools/openai-gpt.svg', width: 163.6 },
  pytorch: { height: 134.9, src: '/logos/tools/pytorch.svg', width: 112.7 },
  scikitLearn: { height: 100.4, src: '/logos/tools/scikit-learn.svg', width: 181.7 },
  sketch: { height: 221, src: '/logos/tools/sketch.svg', width: 246.5 },
  tensorflow: { height: 148.6, src: '/logos/tools/tensorflow.svg', width: 133 },
  xd: { height: 226, src: '/logos/tools/xd.svg', width: 231.8 },
  zeplin: { height: 202.9, src: '/logos/tools/zeplin.svg', width: 251.9 },
} as const satisfies Record<string, SiteAsset>;
