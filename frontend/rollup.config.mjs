import resolve from "@rollup/plugin-node-resolve";
import typescript from "@rollup/plugin-typescript";
import terser from "@rollup/plugin-terser";
import json from "@rollup/plugin-json";

const production = !process.env.ROLLUP_WATCH;

export default {
  input: "src/switch-manager-panel.ts",
  output: {
    file: "../custom_components/switch_manager/assets/switch_manager_panel.js",
    format: "es",
    inlineDynamicImports: true,
    sourcemap: !production,
  },
  plugins: [
    // No outDir: the plugin would then work out where each file lands from the
    // common root of the sources, which the translations file pulls up out of
    // src/, and look for output it never emitted there. Nothing is written to
    // disk either way — rollup takes the output from the plugin.
    typescript({ noEmit: false }),
    // The panel compiles in the integration's own translations/en.json
    json(),
    resolve(),
    production && terser({ format: { comments: false } }),
  ],
};
