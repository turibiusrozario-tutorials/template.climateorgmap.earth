// "Sign in with Google" on the map (src/auth.ts, apps-script/SignIn.gs).
//
// Template: set `googleClientId` in map.config.ts (an OAuth client ID from Google Cloud, with your map's address as an
// authorized JavaScript origin; it is public, not a secret). The sheet script reads the same value from your site's
// region.json, so there is nothing else to copy. Until it's set, the Google button stays hidden and people sign in
// with an emailed link instead. Setup: apps-script/SETUP.md → "Sign in with Google".
import { REGION } from "./region.config";

export const GOOGLE_CLIENT_ID = REGION.googleClientId;
