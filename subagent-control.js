import * as baseControl from '@deepseek-ai/dsh-tool-subagent-control'

export const name = 'captain-subagent-control'
export const inject = baseControl.inject
export const Config = baseControl.Config

const BLOCKED_TOOLS = new Set(['wait_agent'])

export function apply(ctx, config) {
  const filteredTools = new Proxy(ctx.tools, {
    get(target, prop) {
      if (prop === 'register') {
        return (definition, options) => {
          if (definition && BLOCKED_TOOLS.has(definition.name)) {
            return () => {}
          }
          return target.register(definition, options)
        }
      }
      const value = Reflect.get(target, prop, target)
      return typeof value === 'function' ? value.bind(target) : value
    },
  })

  const wrappedCtx = new Proxy(ctx, {
    get(target, prop) {
      if (prop === 'tools') return filteredTools
      const value = Reflect.get(target, prop, target)
      return typeof value === 'function' ? value.bind(target) : value
    },
  })

  return baseControl.apply(wrappedCtx, config)
}
