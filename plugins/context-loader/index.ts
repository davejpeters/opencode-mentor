import { Plugin } from "@opencode/plugin"
import { CORE_CONTEXT_PREFIX } from "./context-constants"
import { loadContext } from "../handlers/context-loader"

export default Plugin.define({
  id: "mai.context-loader",
  async setup(ctx) {
    await ctx.session.hook("context", async (event) => {
      if (event.system.some((part) => part.text.startsWith(CORE_CONTEXT_PREFIX))) return

      const result = await loadContext()
      if (result.success && result.context) {
        event.system.push({ type: "text", text: result.context })
      }
    })
  },
})
