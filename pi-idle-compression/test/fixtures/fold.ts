import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function foldFixture(pi: ExtensionAPI): void {
  pi.registerCommand("fold", {
    description: "Record dispatch of the fold command",
    handler: async (args, ctx) => {
      ctx.ui.notify(`Fold dispatched: ${args}`, "info");
    },
  });
}
