import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        globals: true,
        environment: "node",
        include: ["tests/**/*.{spec,test}.{ts,js}"],
        coverage: {
            provider: "v8",
            reporter: ["html", "json", "text"],
            exclude: ["node_modules/", "dist/"]
        },
        watch: false,
        
    },
});
