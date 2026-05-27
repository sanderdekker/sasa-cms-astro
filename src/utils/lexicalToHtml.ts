import type { LexicalNode, LexicalContent } from '../types/payload.ts'

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function applyTextFormat(text: string, format: number): string {
  let result = escapeHtml(text)
  // Bitmask volgorde: binnenste tags eerst
  if (format & 16) result = `<code>${result}</code>`
  if (format & 64) result = `<sup>${result}</sup>`
  if (format & 32) result = `<sub>${result}</sub>`
  if (format & 8) result = `<u>${result}</u>`
  if (format & 4) result = `<s>${result}</s>`
  if (format & 2) result = `<em>${result}</em>`
  if (format & 1) result = `<strong>${result}</strong>`
  return result
}

function renderNode(node: LexicalNode, cmsBaseUrl = ''): string {
  switch (node.type) {
    case 'text': {
      if (!node.text) return ''
      return applyTextFormat(node.text, node.format ?? 0)
    }

    case 'linebreak': {
      return '<br>'
    }

    case 'horizontalrule': {
      return '<hr>'
    }

    case 'paragraph': {
      const inner = node.children?.map((c) => renderNode(c, cmsBaseUrl)).join('') ?? ''
      // lege paragrafen tonen als witruimte
      return inner.trim() ? `<p>${inner}</p>` : '<p>&nbsp;</p>'
    }

    case 'heading': {
      const tag = node.tag ?? 'h2'
      const inner = node.children?.map((c) => renderNode(c, cmsBaseUrl)).join('') ?? ''
      return `<${tag}>${inner}</${tag}>`
    }

    case 'quote': {
      const inner = node.children?.map((c) => renderNode(c, cmsBaseUrl)).join('') ?? ''
      return `<blockquote>${inner}</blockquote>`
    }

    case 'list': {
      const tag = node.listType === 'number' ? 'ol' : 'ul'
      const inner = node.children?.map((c) => renderNode(c, cmsBaseUrl)).join('') ?? ''
      return `<${tag}>${inner}</${tag}>`
    }

    case 'listitem': {
      const inner = node.children?.map((c) => renderNode(c, cmsBaseUrl)).join('') ?? ''
      return `<li>${inner}</li>`
    }

    case 'link':
    case 'autolink': {
      const url = node.fields?.url ?? node.url ?? '#'
      const newTab = node.fields?.newTab ?? false
      const inner = node.children?.map((c) => renderNode(c, cmsBaseUrl)).join('') ?? ''
      const targetAttr = newTab ? ' target="_blank" rel="noopener noreferrer"' : ''
      return `<a href="${escapeHtml(url)}"${targetAttr}>${inner}</a>`
    }

    case 'upload': {
      // Afbeelding ingebed in rich text
      const src = node.fields as { url?: string; alt?: string; width?: number; height?: number } | undefined
      const url = src?.url ?? ''
      const fullUrl = url.startsWith('http') ? url : `${cmsBaseUrl}${url}`
      const alt = escapeHtml(src?.alt ?? '')
      const width = src?.width ? ` width="${src.width}"` : ''
      const height = src?.height ? ` height="${src.height}"` : ''
      return `<img src="${escapeHtml(fullUrl)}" alt="${alt}"${width}${height} loading="lazy">`
    }

    case 'root': {
      return node.children?.map((c) => renderNode(c, cmsBaseUrl)).join('') ?? ''
    }

    default: {
      // Onbekend knooptype: probeer kinderen te renderen
      if (node.children) {
        return node.children.map((c) => renderNode(c, cmsBaseUrl)).join('')
      }
      return ''
    }
  }
}

/**
 * Zet Payload CMS Lexical JSON om naar een HTML-string.
 * @param content - Het LexicalContent object uit Payload
 * @param cmsBaseUrl - Basis-URL van het CMS voor relatieve afbeeldings-URLs
 */
export function lexicalToHtml(content: LexicalContent | null | undefined, cmsBaseUrl = ''): string {
  if (!content?.root) return ''
  return renderNode(content.root, cmsBaseUrl)
}
