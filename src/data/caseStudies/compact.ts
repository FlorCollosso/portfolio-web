import type { CaseMediaCategory, CaseMediaItem, Localized } from '../../types/caseStudy'

// Ayudas compartidas por los casos compactos (O'Cha, FPfix, Magic Bloom).

export const l = (es: string, en: string): Localized => ({ es, en })

export type Piece = Omit<CaseMediaItem, 'category' | 'order'>

/** Numera las piezas dentro de su categoría, en el orden en que se escriben */
export const byCategory = (category: CaseMediaCategory, items: Piece[]): CaseMediaItem[] =>
  items.map((item, i) => ({ ...item, category, order: i + 1 }))
