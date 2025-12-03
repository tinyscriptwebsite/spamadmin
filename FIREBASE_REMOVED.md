# Firebase Removal Summary

## ✅ Removed

### 1. Package Dependencies
- ❌ `@nuxtjs/firebase` - Removed from package.json
- ❌ `firebase` - Removed from package.json

### 2. Nuxt Configuration
- ❌ Removed `@nuxtjs/firebase` from modules
- ❌ Removed entire `firebase` configuration block from nuxt.config.js

### 3. Files Deleted
- ❌ `static/firebase-messaging-sw.js` - Firebase service worker file

## ⚠️ Remaining References (Review Needed)

The following files still have Firebase-related code that you may want to review:

### 1. `components/EnablePushNotification.vue`
- Has `updateFirebase(token)` method that calls API endpoint `/api/v1/authentication/firebase`
- This component uses Capacitor for push notifications (not Firebase directly)
- **Action:** If you're not using Firebase for push notifications, you may want to:
  - Remove or update the `updateFirebase` method
  - Update the API endpoint if your backend still expects Firebase tokens

### 2. `components/AddExpenses.vue`
- Contains string `'FIREBASE'` (line 50)
- **Action:** Review if this is a category or constant that needs to be updated

## 📝 Next Steps

1. **Run npm install** to remove Firebase packages:
   ```bash
   npm install
   ```

2. **Review the components** mentioned above to see if they need updates

3. **Check your backend API** - If you have endpoints that expect Firebase tokens, you may need to update them

## ✅ Socket Issue Fixed

Also fixed the socket plugin error by removing the problematic `$listenSocket` and `$emitSocket` global properties. These are now only available via:
- `useNuxtApp().listenSocket()`
- `useNuxtApp().emitSocket()`
- Or via `this.$socket` for direct socket access

