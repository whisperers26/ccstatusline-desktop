type Drawn = {
  type?: string
  props?: Record<string, unknown>
  children?: readonly unknown[]
  part?: { plugin?: string }
}

const isDrawn = (value: unknown): value is Drawn =>
  typeof value === 'object' && value !== null

const textOf = (node: unknown): string =>
  typeof node === 'string'
    ? node
    : isDrawn(node)
      ? (node.children ?? []).map(textOf).join('')
      : ''

/** A row's spans: each leaf `Text` with its props, a `Link` adding `href`. */
const spansOf = (node: unknown, href?: unknown): Record<string, unknown>[] => {
  if (!isDrawn(node)) {
    return []
  }

  const children = node.children ?? []

  if (node.type === 'Link') {
    return children.flatMap(child => spansOf(child, node.props?.href))
  }

  return children.every(child => typeof child === 'string')
    ? [{ text: textOf(node), ...node.props, ...(href !== undefined && { href }) }]
    : children.flatMap(child => spansOf(child, href))
}

const childrenOf = (node: unknown): readonly unknown[] =>
  isDrawn(node) ? (node.children ?? []) : []

/**
 * The mod's own tree in a drawn band. Claude Code 2.1.341 stacks what every
 * hook drew into one tree, each part named by its plugin; an older one answers
 * the mod's tree alone.
 *
 * @param tree the band as `ui.drawn()` answers it
 * @returns the part the mod drew, or the tree itself where it has no parts
 */
export const modsPartOf = (tree: unknown): unknown =>
  (isDrawn(tree) ? tree.children : undefined)?.find(
    child => isDrawn(child) && child.part?.plugin === 'ccstatusline-desktop',
  ) ?? tree

/**
 * A drawn band read back as rows of spans, non-breaking spaces as plain ones:
 * what the mod drew, in a shape a test compares at a glance.
 *
 * @param tree the band as `ui.drawn()` answers it
 * @returns one array per row, each span its text and `Text` props
 */
export const rowsOf = (tree: unknown): Record<string, unknown>[][] =>
  childrenOf(modsPartOf(tree)).map(row =>
    spansOf(row).map(span => ({
      ...span,
      text: String(span.text).replaceAll(' ', ' '),
    })),
  )
