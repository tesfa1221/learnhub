/**
 * Polyfills for optional native WebSocket performance modules.
 * ws (used by @libsql) tries to require these but works fine without them.
 * Vercel serverless doesn't have native .node addons, so we stub them.
 */
'use strict';
// No-op — ws checks for these and falls back to pure JS automatically.
module.exports = {};
