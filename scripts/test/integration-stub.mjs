/**
 * Placeholder until this template grows a real-DB integration suite.
 * Cursor commands `/test-integration` and `/test-smoke` call these scripts.
 * See CLAUDE.md for how to add tiger-manager-pro style integration tests.
 */
const isSmoke = process.argv.includes("--smoke");
const label = isSmoke ? "smoke" : "integration";

console.log(`No ${label} tests yet.`);
console.log("Add __tests__/integration when you need a real Postgres suite.");
process.exit(0);
