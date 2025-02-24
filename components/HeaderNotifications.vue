<template>
  <div>
    <a class="header-link-1" @click="drawer = true">
      <img
        src="/images/bell-icon-1.webp"
        width="20"
        height="21"
        alt="🔔"
        class="d-block mw-100 h-auto"
      />
      <span class="header-noti-counter">99</span>
    </a>
    <v-navigation-drawer v-model="drawer" fixed right width="400" app>
      <div class="text-start pa-4">
        <div class="di-header mb-3">
          <p class="di-title-1">Notifications</p>
          <a href="javascript:" @click="drawer = false" title="Close"
            ><i class="fas fa-times"></i
          ></a>
        </div>

        <a href="order-details.php" class="noti-item">
          <div class="noti-item-left">
            <img
              src="/images/folder-icon-1.png"
              alt="ETA"
              width="42"
              height="42"
              class="object-fit-cover w-100 h-100 rounded"
            />
          </div>
          <div class="noti-item-middle">
            <div class="noti-item-middle-header">
              <div class="nimh-left">
                <p class="nimh-text-1">ETA 3 Minutes Delivery in Progress</p>
              </div>
              <div class="nimh-right text-end">
                <p class="nimh-text-2">14/01/2025 - 10:20pm</p>
              </div>
            </div>
            <div class="noti-item-middle-body mt-1">
              <p class="nimh-text-3">
                3 minutes ETA has been sent to client for order #1234567890.
              </p>
            </div>
          </div>
          <div class="noti-item-right">
            <i class="fas fa-chevron-right"></i>
          </div>
        </a>
        <a href="order-details.php" class="noti-item">
          <div class="noti-item-left">
            <img
              src="/images/folder-icon-1.png"
              alt="ETA"
              width="42"
              height="42"
              class="object-fit-cover w-100 h-100 rounded"
            />
          </div>
          <div class="noti-item-middle">
            <div class="noti-item-middle-header">
              <div class="nimh-left">
                <p class="nimh-text-1">ETA 5 Minutes Delivery in Progress</p>
              </div>
              <div class="nimh-right text-end">
                <p class="nimh-text-2">14/01/2025 - 10:20pm</p>
              </div>
            </div>
            <div class="noti-item-middle-body mt-1">
              <p class="nimh-text-3">
                5 minutes ETA has been sent to client for order #1234567890.
              </p>
            </div>
          </div>
          <div class="noti-item-right">
            <i class="fas fa-chevron-right"></i>
          </div>
        </a>
        <a href="order-details.php" class="noti-item">
          <div class="noti-item-left">
            <img
              src="/images/delivered-icon-2.png"
              alt="Order Delivered"
              width="42"
              height="42"
              class="object-fit-cover w-100 h-100 rounded"
            />
          </div>
          <div class="noti-item-middle">
            <div class="noti-item-middle-header">
              <div class="nimh-left">
                <p class="nimh-text-1">Order Delivered</p>
              </div>
              <div class="nimh-right text-end">
                <p class="nimh-text-2">14/01/2025 - 10:20pm</p>
              </div>
            </div>
            <div class="noti-item-middle-body mt-1">
              <p class="nimh-text-3">Good Job! You Just Delivered #[Order ID]</p>
            </div>
          </div>
          <div class="noti-item-right">
            <i class="fas fa-chevron-right"></i>
          </div>
        </a>
        <a href="order-details.php" class="noti-item">
          <div class="noti-item-left">
            <img
              src="/images/order-cancel-icon-1.png"
              alt="Order Cancelled"
              width="42"
              height="42"
              class="object-fit-cover w-100 h-100 rounded"
            />
          </div>
          <div class="noti-item-middle">
            <div class="noti-item-middle-header">
              <div class="nimh-left">
                <p class="nimh-text-1">Order Cancelled by Dispatcher</p>
              </div>
              <div class="nimh-right text-end">
                <p class="nimh-text-2">14/01/2025 - 10:20pm</p>
              </div>
            </div>
            <div class="noti-item-middle-body mt-1">
              <p class="nimh-text-3">
                Order #[Order ID] Order was cancelled by the dispatcher.
              </p>
            </div>
          </div>
          <div class="noti-item-right">
            <i class="fas fa-chevron-right"></i>
          </div>
        </a>
        <a href="order-details.php" class="noti-item">
          <div class="noti-item-left">
            <img
              src="/images/new-order-icon-1.png"
              alt="New Order Assigned"
              width="42"
              height="42"
              class="object-fit-cover w-100 h-100 rounded"
            />
          </div>
          <div class="noti-item-middle">
            <div class="noti-item-middle-header">
              <div class="nimh-left">
                <p class="nimh-text-1">New Order Assigned</p>
              </div>
              <div class="nimh-right text-end">
                <p class="nimh-text-2">14/01/2025 - 10:20pm</p>
              </div>
            </div>
            <div class="noti-item-middle-body mt-1">
              <p class="nimh-text-3">
                Order #[Order ID] assigned by Admin/Dispatcher to a driver.
              </p>
            </div>
          </div>
          <div class="noti-item-right">
            <i class="fas fa-chevron-right"></i>
          </div>
        </a>
        <a href="order-details.php" class="noti-item">
          <div class="noti-item-left">
            <img
              src="/images/dispatcher-icon-1.png"
              alt="Dispatcher Changed Address"
              width="42"
              height="42"
              class="object-fit-cover w-100 h-100 rounded"
            />
          </div>
          <div class="noti-item-middle">
            <div class="noti-item-middle-header">
              <div class="nimh-left">
                <p class="nimh-text-1">Dispatcher Changed Address</p>
              </div>
              <div class="nimh-right text-end">
                <p class="nimh-text-2">14/01/2025 - 10:20pm</p>
              </div>
            </div>
            <div class="noti-item-middle-body mt-1">
              <p class="nimh-text-3">Dispatcher updated an address in the system.</p>
            </div>
          </div>
          <div class="noti-item-right">
            <i class="fas fa-chevron-right"></i>
          </div>
        </a>
        <a href="view-inventory.php" class="noti-item">
          <div class="noti-item-left">
            <img
              src="/images/new-stock-icon-1.png"
              alt="Low Stock Alert"
              width="42"
              height="42"
              class="object-fit-cover w-100 h-100 rounded"
            />
          </div>
          <div class="noti-item-middle">
            <div class="noti-item-middle-header">
              <div class="nimh-left">
                <p class="nimh-text-1">Low Stock Alert</p>
              </div>
              <div class="nimh-right text-end">
                <p class="nimh-text-2">14/01/2025 - 10:20pm</p>
              </div>
            </div>
            <div class="noti-item-middle-body mt-1">
              <p class="nimh-text-3">
                Stock is running low for [Item Name]. Please restock.
              </p>
            </div>
          </div>
          <div class="noti-item-right">
            <i class="fas fa-chevron-right"></i>
          </div>
        </a>
        <a href="view-inventory.php" class="noti-item">
          <div class="noti-item-left">
            <img
              src="/images/high-demand-icon-1.png"
              alt="High Demand Alert"
              width="42"
              height="42"
              class="object-fit-cover w-100 h-100 rounded"
            />
          </div>
          <div class="noti-item-middle">
            <div class="noti-item-middle-header">
              <div class="nimh-left">
                <p class="nimh-text-1">High Demand Alert</p>
              </div>
              <div class="nimh-right text-end">
                <p class="nimh-text-2">14/01/2025 - 10:20pm</p>
              </div>
            </div>
            <div class="noti-item-middle-body mt-1">
              <p class="nimh-text-3">
                [Item Name] is in high demand. Consider adjusting stock levels.
              </p>
            </div>
          </div>
          <div class="noti-item-right">
            <i class="fas fa-chevron-right"></i>
          </div>
        </a>
        <a href="javascript:" class="noti-item">
          <div class="noti-item-left">
            <img
              src="/images/delivery-delay-icon-1.png"
              alt="Delivery Delayed Alert"
              width="42"
              height="42"
              class="object-fit-cover w-100 h-100 rounded"
            />
          </div>
          <div class="noti-item-middle">
            <div class="noti-item-middle-header">
              <div class="nimh-left">
                <p class="nimh-text-1">Delivery Delayed Alert</p>
              </div>
              <div class="nimh-right text-end">
                <p class="nimh-text-2">14/01/2025 - 10:20pm</p>
              </div>
            </div>
            <div class="noti-item-middle-body mt-1">
              <p class="nimh-text-3">
                Order #[Order ID] is delayed beyond expected time.
              </p>
            </div>
          </div>
          <div class="noti-item-right">
            <i class="fas fa-chevron-right"></i>
          </div>
        </a>
        <a href="javascript:" class="noti-item">
          <div class="noti-item-left">
            <img
              src="/images/sm-icon-1.png"
              alt="System Maintenance Notification"
              width="42"
              height="42"
              class="object-fit-cover w-100 h-100 rounded"
            />
          </div>
          <div class="noti-item-middle">
            <div class="noti-item-middle-header">
              <div class="nimh-left">
                <p class="nimh-text-1">System Maintenance Notification</p>
              </div>
              <div class="nimh-right text-end">
                <p class="nimh-text-2">14/01/2025 - 10:20pm</p>
              </div>
            </div>
            <div class="noti-item-middle-body mt-1">
              <p class="nimh-text-3">
                Scheduled maintenance on [Date/Time]. Expect temporary downtime.
              </p>
            </div>
          </div>
          <div class="noti-item-right">
            <i class="fas fa-chevron-right"></i>
          </div>
        </a>
        <a href="driver-details.php" class="noti-item">
          <div class="noti-item-left">
            <img
              src="/images/driver-icon-2.png"
              alt="Driver name is Online/Offline"
              width="42"
              height="42"
              class="object-fit-cover w-100 h-100 rounded"
            />
          </div>
          <div class="noti-item-middle">
            <div class="noti-item-middle-header">
              <div class="nimh-left">
                <p class="nimh-text-1">Driver name is Online/Offline</p>
              </div>
              <div class="nimh-right text-end">
                <p class="nimh-text-2">14/01/2025 - 10:20pm</p>
              </div>
            </div>
            <div class="noti-item-middle-body mt-1">
              <p class="nimh-text-3">[Driver Name] is [online/offline].</p>
            </div>
          </div>
          <div class="noti-item-right">
            <i class="fas fa-chevron-right"></i>
          </div>
        </a>
        <a href="all-orders.php" class="noti-item">
          <div class="noti-item-left">
            <img
              src="/images/new-order-icon-2.png"
              alt="New Order Added"
              width="42"
              height="42"
              class="object-fit-cover w-100 h-100 rounded"
            />
          </div>
          <div class="noti-item-middle">
            <div class="noti-item-middle-header">
              <div class="nimh-left">
                <p class="nimh-text-1">New Order Added</p>
              </div>
              <div class="nimh-right text-end">
                <p class="nimh-text-2">14/01/2025 - 10:20pm</p>
              </div>
            </div>
            <div class="noti-item-middle-body mt-1">
              <p class="nimh-text-3">
                [Dispatcher Name] has added a new order to the system.
              </p>
            </div>
          </div>
          <div class="noti-item-right">
            <i class="fas fa-chevron-right"></i>
          </div>
        </a>
        <a href="pending-orders.php" class="noti-item">
          <div class="noti-item-left">
            <img
              src="/images/driver-rollover-icon-1.png"
              alt="Driver Pending Rollover"
              width="42"
              height="42"
              class="object-fit-cover w-100 h-100 rounded"
            />
          </div>
          <div class="noti-item-middle">
            <div class="noti-item-middle-header">
              <div class="nimh-left">
                <p class="nimh-text-1">Driver Pending Rollover</p>
              </div>
              <div class="nimh-right text-end">
                <p class="nimh-text-2">14/01/2025 - 10:20pm</p>
              </div>
            </div>
            <div class="noti-item-middle-body mt-1">
              <p class="nimh-text-3">Pending rollover status updated for a driver.</p>
            </div>
          </div>
          <div class="noti-item-right">
            <i class="fas fa-chevron-right"></i>
          </div>
        </a>
        <a href="drivers.php" class="noti-item">
          <div class="noti-item-left">
            <img
              src="/images/driver-icon-2.png"
              alt="New Driver Added"
              width="42"
              height="42"
              class="object-fit-cover w-100 h-100 rounded"
            />
          </div>
          <div class="noti-item-middle">
            <div class="noti-item-middle-header">
              <div class="nimh-left">
                <p class="nimh-text-1">New Driver Added</p>
              </div>
              <div class="nimh-right text-end">
                <p class="nimh-text-2">14/01/2025 - 10:20pm</p>
              </div>
            </div>
            <div class="noti-item-middle-body mt-1">
              <p class="nimh-text-3">
                [Dispatcher Name] has added a new driver to the system.
              </p>
            </div>
          </div>
          <div class="noti-item-right">
            <i class="fas fa-chevron-right"></i>
          </div>
        </a>
        <a href="product-summary.php" class="noti-item">
          <div class="noti-item-left">
            <img
              src="/images/new-order-icon-2.png"
              alt="New Inventory Added"
              width="42"
              height="42"
              class="object-fit-cover w-100 h-100 rounded"
            />
          </div>
          <div class="noti-item-middle">
            <div class="noti-item-middle-header">
              <div class="nimh-left">
                <p class="nimh-text-1">New Inventory Added</p>
              </div>
              <div class="nimh-right text-end">
                <p class="nimh-text-2">14/01/2025 - 10:20pm</p>
              </div>
            </div>
            <div class="noti-item-middle-body mt-1">
              <p class="nimh-text-3">
                [Dispatcher Name] has added a new Inventory to the system.
              </p>
            </div>
          </div>
          <div class="noti-item-right">
            <i class="fas fa-chevron-right"></i>
          </div>
        </a>
        <a href="messages.php" class="noti-item">
          <div class="noti-item-left noti-item-dp-holder position-relative">
            <img
              src="/images/dp-2.webp"
              alt="Dispatcher Messaged John Henry"
              width="42"
              height="42"
              class="object-fit-cover w-100 h-100 rounded-circle"
            />
            <img
              src="/images/folder-icon-1.png"
              alt="New Inventory Added"
              width="15"
              height="15"
              class="noti-item-dp-status-icon"
            />
          </div>
          <div class="noti-item-middle">
            <div class="noti-item-middle-header">
              <div class="nimh-left">
                <p class="nimh-text-1">Dispatcher Messaged John Henry</p>
              </div>
              <div class="nimh-right text-end">
                <p class="nimh-text-2">14/01/2025 - 10:20pm</p>
              </div>
            </div>
            <div class="noti-item-middle-body mt-1">
              <p class="nimh-text-3">Dispatcher sent a message to driver John Henry.</p>
            </div>
          </div>
          <div class="noti-item-right">
            <i class="fas fa-chevron-right"></i>
          </div>
        </a>
        <a href="driver-details.php" class="noti-item">
          <div class="noti-item-left">
            <img
              src="/images/master-payroll-icon-1.png"
              alt="Master Payroll Processed for Driver"
              width="42"
              height="42"
              class="object-fit-cover w-100 h-100 rounded"
            />
          </div>
          <div class="noti-item-middle">
            <div class="noti-item-middle-header">
              <div class="nimh-left">
                <p class="nimh-text-1">Master Payroll Processed for Driver</p>
              </div>
              <div class="nimh-right text-end">
                <p class="nimh-text-2">14/01/2025 - 10:20pm</p>
              </div>
            </div>
            <div class="noti-item-middle-body mt-1">
              <p class="nimh-text-3">Master processed payroll for a driver.</p>
            </div>
          </div>
          <div class="noti-item-right">
            <i class="fas fa-chevron-right"></i>
          </div>
        </a>
        <a href="dispatcher-details.php" class="noti-item">
          <div class="noti-item-left">
            <img
              src="/images/suspend-icon-1.png"
              alt="Master Suspended Dispatcher"
              width="42"
              height="42"
              class="object-fit-cover w-100 h-100 rounded"
            />
          </div>
          <div class="noti-item-middle">
            <div class="noti-item-middle-header">
              <div class="nimh-left">
                <p class="nimh-text-1">Master Suspended Dispatcher</p>
              </div>
              <div class="nimh-right text-end">
                <p class="nimh-text-2">14/01/2025 - 10:20pm</p>
              </div>
            </div>
            <div class="noti-item-middle-body mt-1">
              <p class="nimh-text-3">Dispatcher account has been suspended by Master.</p>
            </div>
          </div>
          <div class="noti-item-right">
            <i class="fas fa-chevron-right"></i>
          </div>
        </a>
        <a href="driver-details.php" class="noti-item">
          <div class="noti-item-left">
            <img
              src="/images/password-icon-1.png"
              alt="New Password Generated by Dispatcher"
              width="42"
              height="42"
              class="object-fit-cover w-100 h-100 rounded"
            />
          </div>
          <div class="noti-item-middle">
            <div class="noti-item-middle-header">
              <div class="nimh-left">
                <p class="nimh-text-1">New Password Generated by Dispatcher</p>
              </div>
              <div class="nimh-right text-end">
                <p class="nimh-text-2">14/01/2025 - 10:20pm</p>
              </div>
            </div>
            <div class="noti-item-middle-body mt-1">
              <p class="nimh-text-3">Dispatcher reset the password for a driver.</p>
            </div>
          </div>
          <div class="noti-item-right">
            <i class="fas fa-chevron-right"></i>
          </div>
        </a>
        <a href="order-details.php" class="noti-item">
          <div class="noti-item-left">
            <img
              src="/images/client-complaint-icon-1.png"
              alt="Client Complaints/Feedback"
              width="42"
              height="42"
              class="object-fit-cover w-100 h-100 rounded"
            />
          </div>
          <div class="noti-item-middle">
            <div class="noti-item-middle-header">
              <div class="nimh-left">
                <p class="nimh-text-1">Client Complaints/Feedback</p>
              </div>
              <div class="nimh-right text-end">
                <p class="nimh-text-2">14/01/2025 - 10:20pm</p>
              </div>
            </div>
            <div class="noti-item-middle-body mt-1">
              <p class="nimh-text-3">Client feedback received for Order #[Order ID].</p>
            </div>
          </div>
          <div class="noti-item-right">
            <i class="fas fa-chevron-right"></i>
          </div>
        </a>
      </div>
    </v-navigation-drawer>
  </div>
</template>

<script>
export default {
  data() {
    return {
      drawer: false,
    };
  },
};
</script>
