/**
 * Filter invisible nodes and strip Figma-internal metadata.
 */

// Node types that are internal/non-visual
const IGNORED_TYPES = new Set(['SLICE']);

// Properties to strip from nodes
const STRIP_KEYS = new Set([
  'pluginData',
  'sharedPluginData',
  'exportSettings',
  'componentPropertyDefinitions',
  'componentPropertyReferences',
  'documentationLinks',
]);

/* eslint-disable @typescript-eslint/no-explicit-any */
export interface FigmaNode {
  type?: string;
  visible?: boolean;
  opacity?: number;
  children?: FigmaNode[];
  [key: string]: any;
}

/**
 * Returns true if the node should be included in output.
 */
export function isVisible(node: FigmaNode): boolean {
  if (node.visible === false) return false;
  if (node.opacity === 0) return false;
  if (node.type && IGNORED_TYPES.has(node.type)) return false;
  return true;
}

/**
 * Remove Figma-internal metadata keys from a node (shallow).
 */
export function stripMetadata(node: Record<string, any>): Record<string, any> {
  const result: Record<string, any> = {};
  for (const [key, value] of Object.entries(node)) {
    if (!STRIP_KEYS.has(key)) {
      result[key] = value;
    }
  }
  return result;
}
