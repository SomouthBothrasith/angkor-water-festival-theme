/** A theme's id, or "off". */
export type Choice = string

declare module 'claude-code' {
  interface PluginState {
    'angkor-themes': { active: Choice }
  }
}
