// Componenten
export { default as RichText } from './components/RichText.astro'
export { default as PostCard } from './components/PostCard.astro'
export { default as PageBlocks } from './components/PageBlocks.astro'

// Blok-subcomponenten (voor als je ze apart wilt gebruiken)
export { default as HeroBlock } from './components/blocks/HeroBlock.astro'
export { default as TextSectionBlock } from './components/blocks/TextSectionBlock.astro'
export { default as ImageBlock } from './components/blocks/ImageBlock.astro'
export { default as FAQBlock } from './components/blocks/FAQBlock.astro'

// Types
export type {
  LexicalContent,
  LexicalNode,
  MediaObject,
  PostCard as PostCardType,
  PageBlock,
  HeroBlock as HeroBlockType,
  TextSectionBlock as TextSectionBlockType,
  ImageBlock as ImageBlockType,
  FAQBlock as FAQBlockType,
  FAQItem,
} from './types/payload.ts'

// Utilities
export { lexicalToHtml } from './utils/lexicalToHtml.ts'
