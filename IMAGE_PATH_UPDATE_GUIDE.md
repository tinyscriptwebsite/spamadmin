# Image Path Update Guide for Vue 3/Nuxt 3

## Problem
In Vue 2/Nuxt 2, you could use `src="/images/logo.webp"` directly. In Vue 3/Nuxt 3 with Vite, this causes import resolution errors.

## Solution
Use the `$imagePath()` helper function that's now available globally.

## ✅ What's Been Done

1. **Created Image Helper Plugin** (`plugins/image-helper.client.js`)
   - Provides `$imagePath()` function globally
   - Prevents Vite from trying to resolve image paths as imports

2. **Updated Key Files:**
   - ✅ `pages/index.vue` - Already uses computed property
   - ✅ `pages/forgot-password.vue` - Updated
   - ✅ `components/Sidebar.vue` - Updated (2 images)

## 📝 How to Update Remaining Files

### Option 1: Find/Replace in Your IDE (Recommended)

**Find:**
```
src="/images/
```

**Replace with:**
```
:src="$imagePath('/images/
```

**Then manually fix the closing:**
- Change `")` to `')"` where needed

### Option 2: Manual Update Pattern

**Before:**
```vue
<img src="/images/logo.webp" alt="Logo" />
```

**After:**
```vue
<img :src="$imagePath('/images/logo.webp')" alt="Logo" />
```

### Option 3: Use the Script (Requires glob package)

1. Install glob: `npm install --save-dev glob`
2. Run: `node update-image-paths.js`

## 📋 Files That Need Updating

Based on the search, these files contain image paths:

### Pages (24 files):
- pages/orders/details/_id.vue
- pages/staffs/dispatchers/details/_id.vue
- pages/staffs/dispatchers/index.vue
- pages/staffs/drivers/details/_id.vue
- pages/staffs/drivers/index.vue
- pages/staffs/drivers/edit/_id.vue
- pages/inventories/product-summary.vue
- pages/clients/all-clients.vue
- pages/orders/pending-orders.vue
- pages/orders/in-progress-orders.vue
- pages/orders/delivered-orders.vue
- pages/orders/cancelled-orders.vue
- pages/inventories/out-stock-products.vue
- pages/inventories/low-stock-products.vue
- pages/inventories/in-stock-products.vue
- pages/clients/details/_id.vue
- pages/deliveries/pending-deliveries.vue
- pages/orders/collection.vue
- pages/orders/rescheduling-requests.vue
- pages/expenses.vue
- pages/inventories/inventory.vue
- pages/deliveries/online-drivers.vue
- pages/deliveries/offline-drivers.vue
- pages/deliveries/delivered.vue
- pages/deliveries/delivery-in-progress.vue
- pages/deliveries/cancelled.vue

### Components (31 files):
- components/ClientDetail.vue
- components/OrdersList.vue
- components/EditOrder.vue
- components/Suspension.vue
- components/DispatcherOrders.vue
- components/DriverSuggest.vue
- components/AllDeliveriesMap.vue
- components/OrderInformation.vue
- components/TopSellingProducts.vue
- components/ClientReport.vue
- components/ChatWithPerson.vue
- components/Complaint.vue
- components/HeaderNotifications.vue
- components/CreateComplaint.vue
- components/DriverPerformance.vue
- components/AllComplaints.vue
- components/Orders.vue
- components/ToggleOfflineMarkers.vue
- components/ToggleOnlineMarkers.vue
- components/ExternalChat.vue
- components/NewClients.vue
- components/CHeader.vue
- components/UploadAvatar.vue
- components/DriverLicense.vue
- components/DispatcherDrivers.vue
- components/BlockedHistory.vue

## ⚠️ Important Notes

1. **v-img components**: Vuetify's `v-img` also needs updating:
   ```vue
   <!-- Before -->
   <v-img src="/images/user-placeholder.webp" />
   
   <!-- After -->
   <v-img :src="$imagePath('/images/user-placeholder.webp')" />
   ```

2. **Dynamic paths**: If you have dynamic image paths, use computed properties:
   ```vue
   <script>
   export default {
     computed: {
       imageSrc() {
         return this.$imagePath(`/images/${this.imageName}`);
       }
     }
   }
   </script>
   ```

3. **Template strings in attributes**: Make sure to use proper quotes:
   ```vue
   <!-- Correct -->
   :src="$imagePath('/images/logo.webp')"
   
   <!-- Wrong -->
   :src="$imagePath(\"/images/logo.webp\")"
   ```

## ✅ Testing

After updating, test that:
- All images load correctly
- No console errors about image imports
- Images work in both dev and production builds

## 🚀 Quick Fix Command

If you have `sed` available (Linux/Mac):
```bash
find . -name "*.vue" -type f -exec sed -i 's|src="/images/|:src="$imagePath('\''/images/|g' {} \;
```

Or use VS Code's Find/Replace with regex enabled:
- Find: `src="(/images/[^"]+)"`
- Replace: `:src="$imagePath('$1')"`

