// Types die overeenkomen met de Payload CMS collecties in sasa-cms

export interface MediaObject {
  url: string
  width?: number
  height?: number
  alt?: string
  filename?: string
}

export interface PostCard {
  id: string
  title: string
  slug: string
  excerpt?: string | null
  heroImage?: MediaObject | null
  publishDate?: string | null
  readTime?: string | null
  category?: string | null
  categorySlug?: string | null
  tags?: { tag: string }[] | null
  status: 'draft' | 'scheduled' | 'published'
}

// Lexical JSON formaat (output van Payload's richText velden)
export interface LexicalNode {
  type: string
  version?: number
  children?: LexicalNode[]
  // text node
  text?: string
  format?: number // bitmask: 1=bold 2=italic 4=strike 8=underline 16=code
  mode?: string
  detail?: number
  style?: string
  // heading
  tag?: string
  // list
  listType?: 'bullet' | 'number' | 'check'
  start?: number
  // listitem
  value?: number
  checked?: boolean
  // link
  url?: string
  fields?: {
    url?: string
    newTab?: boolean
    linkType?: string
  }
  // direction
  direction?: string | null
  indent?: number
}

export interface LexicalContent {
  root: LexicalNode
}

// Blok types (PageBlocks)
export interface HeroBlock {
  blockType: 'hero'
  heading: string
  subheading?: string | null
  image?: MediaObject | null
  ctaLabel?: string | null
  ctaHref?: string | null
}

export interface TextSectionBlock {
  blockType: 'textSection'
  heading?: string | null
  content: LexicalContent
}

export interface ImageBlock {
  blockType: 'image'
  image: MediaObject
  caption?: string | null
  fullWidth?: boolean
}

export interface FAQItem {
  question: string
  answer: string
}

export interface FAQBlock {
  blockType: 'faq'
  heading?: string
  items: FAQItem[]
}

export type PageBlock = HeroBlock | TextSectionBlock | ImageBlock | FAQBlock
