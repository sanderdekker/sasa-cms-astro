# @sasa/cms-astro

Gedeelde Astro-componenten voor het weergeven van Payload CMS content op SASA-sites.

## Installatie

```bash
npm install @sasa/cms-astro
```

Of lokaal (tijdens ontwikkeling):

```bash
npm install ../sasa-cms-astro
```

## Componenten

### `<RichText>`

Zet Lexical JSON (uit Payload's richText velden) om naar HTML.

```astro
---
import { RichText } from '@sasa/cms-astro'
---
<RichText content={post.body} cmsBaseUrl="https://cms.ka-architecten.nl" />
```

| Prop | Type | Verplicht | Beschrijving |
|------|------|-----------|-------------|
| `content` | `LexicalContent` | ja | De JSON uit Payload |
| `cmsBaseUrl` | `string` | nee | Basis-URL voor relatieve afbeeldingen |
| `class` | `string` | nee | Extra CSS klassen op de wrapper |

---

### `<PostCard>`

Toont een blogpost als kaartje.

```astro
---
import { PostCard } from '@sasa/cms-astro'
---
<PostCard post={post} href={`/nieuws/${post.slug}`} cmsBaseUrl="https://cms.ka-architecten.nl" />
```

---

### `<PageBlocks>`

Rendert een array van pagina-blokken (Hero, TextSection, Image, FAQ).

```astro
---
import { PageBlocks } from '@sasa/cms-astro'
---
<PageBlocks blocks={page.blocks} cmsBaseUrl="https://cms.ka-architecten.nl" />
```

## Ondersteunde blok-types

| blockType | Component |
|-----------|-----------|
| `hero` | HeroBlock |
| `textSection` | TextSectionBlock |
| `image` | ImageBlock |
| `faq` | FAQBlock |

## Lokale ontwikkeling

```bash
cd sasa-cms-astro
# geen build stap nodig — Astro importeert .astro bestanden direct
```
