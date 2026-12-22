// Neon Auth's browser client, built into vendor/auth.js (npm run build in this folder).
// The site loads it only on demand (sync.js), so pages that never sign in don't pay for it.
import { createAuthClient } from "@neondatabase/auth";

window.SheetAuth = { createAuthClient };
