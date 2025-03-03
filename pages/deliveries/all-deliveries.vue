<template>
  <div>
    <div class="row">
      <div class="col-3 mb-4">
        <div class="form-group position-relative search-input-group">
          <input
            type="text"
            class="form-control shadow-none search-input"
            placeholder="Search..."
          />
          <img
            src="/images/Icon-search.svg"
            width="15"
            height="16"
            alt="🔍"
            class="search-input-icon"
          />
        </div>
      </div>
      <div class="col-3 mb-4">
        <div class="form-group h-100">
          <select class="form-select shadow-none h-100" name="" id="">
            <option selected>Toronto</option>
            <option value="">Mississauga</option>
            <option value="">Oshawa</option>
            <option value="">Brampton</option>
          </select>
        </div>
      </div>
      <div class="col-3 mb-4">
        <div class="form-group h-100">
          <select id="headdrivers" class="head-dr-dropdown form-select w-100">
            <option value="2" data-dp="/images/dp-2.webp" data-status="offline">
              Driver 2
            </option>
            <option value="1" data-dp="/images/dp-1.webp" data-status="online">
              Driver 1
            </option>
            <option value="3" data-dp="/images/dp-3.webp" data-status="online">
              Driver 3
            </option>
            <option value="4" data-dp="/images/dp-4.webp" data-status="online">
              Driver 4
            </option>
          </select>
        </div>
      </div>
      <div class="col-3 mb-4">
        <div class="form-group h-100">
          <div id="headdtpicker" class="head-dtp-dropdown bg-white form-select h-100">
            <i class="fa fa-calendar-alt"></i>&nbsp;
            <span></span>
          </div>
        </div>
      </div>
      <all-deliveries-map />
      <div class="col-12">
        <div class="card rounded-4 p-3 h-100">
          <div class="cc-header-1 row align-items-center">
            <div class="cc-header-1-col col-3">
              <p class="cc-header-title-1">Recent Orders</p>
            </div>
            <!-- <div class="cc-header-1-col col-4">
              <div class="to-filters-1 to-activity-filters w-100">
                <a class="to-filter-1-btn to-activity-filter-btn active">All</a>
                <a class="to-filter-1-btn to-activity-filter-btn">PENDING</a>
                <a class="to-filter-1-btn to-activity-filter-btn">IN_PROGRESS</a>
                <a class="to-filter-1-btn to-activity-filter-btn">DELIVERED</a>
                <a class="to-filter-1-btn to-activity-filter-btn">CANCELED</a>
                <a class="to-filter-1-btn to-activity-filter-btn">QUEUE</a>
              </div>
            </div>
            <div class="cc-header-1-col col-2">
              <div class="to-filters-1 to-status-filters w-100">
                <a class="to-filter-1-btn to-status-filter-btn active">All</a>
                <a class="to-filter-1-btn to-status-filter-btn">Online</a>
                <a class="to-filter-1-btn to-status-filter-btn">Offline</a>
              </div>
            </div> -->
            <div class="cc-header-1-col col-2">
              <select
                name=""
                id="ordersactivityfilter"
                class="head-dr-dropdown form-select w-100"
              >
                <option value="">All Order Status</option>
                <option value="">Order In-progress</option>
                <option value="">In-progress Collection</option>
                <option value="">In-progress Delay</option>
                <option value="">In-progress Roll-over</option>
                <option value="">Pending Order</option>
                <option value="">Pending Collection</option>
                <option value="">Pending Delay</option>
                <option value="">Pending Roll-over</option>
                <option value="">Delivered On-time</option>
                <option value="">Delivered Delayed</option>
                <option value="">Delivered Roll-over</option>
                <option value="">Cancelled by Driver</option>
                <option value="">Cancelled by Dispatcher</option>
                <option value="">Cancelled by Client</option>
              </select>
            </div>
            <div class="cc-header-1-col col-4">
              <div class="to-filters-1 to-status-filters w-100">
                <a href="javascript:" class="to-filter-1-btn to-status-filter-btn active"
                  >All</a
                >
                <a href="javascript:" class="to-filter-1-btn to-status-filter-btn"
                  >Online</a
                >
                <a href="javascript:" class="to-filter-1-btn to-status-filter-btn"
                  >Offline</a
                >
                <a href="javascript:" class="to-filter-1-btn to-status-filter-btn"
                  >Suspended</a
                >
              </div>
            </div>
            <div class="cc-header-1-col col-3">
              <div class="form-group position-relative search-input-group h-100">
                <input
                  type="text"
                  class="form-control shadow-none search-input h-100"
                  placeholder="Search..."
                  id="to-search"
                />
                <img
                  src="/images/Icon-search.svg"
                  width="15"
                  height="16"
                  alt="🔍"
                  class="search-input-icon"
                />
              </div>
            </div>
          </div>
          <div class="cc-body-1 ad-to-table-holder">
            <table id="ad-to-table" class="display nowrap orders-table ad-to-table">
              <thead>
                <tr>
                  <th>Driver</th>
                  <th>Device</th>
                  <th>Address</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Activity</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody v-if="loading">
                <tr>
                  <td colspan="10">
                    <v-progress-linear indeterminate height="10" rounded color="blue" />
                  </td>
                </tr>
              </tbody>
              <tbody v-else-if="!loading && list.length > 0">
                <tr v-for="item in list" :key="item._id">
                  <!-- <p class="order-id-text-1">{{ item?.diver?.fullName }}</p> -->
                  <td>{{ item?.driver?.fullName }}</td>
                  <td>{{ item?.driver?.fullName }}</td>
                  <td>
                    <a
                      href="javascript:"
                      class="text-black fw-semibold text-decoration-underline mb-1 d-table"
                      >#302012</a
                    >
                    <a
                      href="javascript:"
                      class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75"
                      >{{ item?.client?.fullName }}</a
                    >
                    {{ item?.client?.address }}
                  </td>
                  <td>{{ item.orderQuantity }} gm</td>
                  <td>
                    <p>
                      ${{
                        Number(Number(item.orderAmount || 0).toFixed(2)).toLocaleString("en")
                      }}
                    </p>
                    <p class="text-orange-1">$21.00</p>
                  </td>
                  <td>
                    <span class="badge badge-orange-1">{{ item.status }}</span>
                  </td>
                  <td>
                    <span v-if="item.driver.isLive" class="badge badge-green-1">{{
                      item?.driver?.isLive ? "Online" : "Offline"
                    }}</span>
                    <span v-else class="badge badge-red-1">{{
                      item?.driver?.isLive ? "Online" : "Offline"
                    }}</span>
                  </td>
                  <td>{{ new Date(item.createdAt).toLocaleString("en") }}</td>
                  <td>{{ item.deliveryDate || "-" }}</td>
                  <td>
                    <div class="list-actions">
                      <a class="di-opener list-action-1" title="View"
                        ><i class="fas fa-eye"></i
                      ></a>
                      <a
                        href="javascript:"
                        data-bs-toggle="modal"
                        data-bs-target="#orderdeletemodal"
                        class="list-action-1 text-red-1"
                        title="Delete"
                        @click="deleteItem = item._id"
                        ><i class="fas fa-trash-alt"></i
                      ></a>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
    <!-- delivery info side bar -->
    <!-- <div class="di-slider">
      <div class="di-header mb-3">
        <a class="di-title-1">#302012</a>
        <a class="di-closer" title="Close"><i class="fas fa-times"></i></a>
      </div>
      <div class="di-card-1 mb-3">
        <div class="di-card-1-left d-inline-flex flex-wrap align-items-center">
          <div class="di-dr-dp-holder">
            <img
              src="/images/dp-1.webp"
              alt="Driver Name"
              width="40"
              height="40"
              class="d-block object-fit-cover w-100 h-100"
              id="oi-dr-dp"
            />
          </div>

          <div class="di-dr-cntnt-holder">
            <select id="drivers-select" class="oi-di-dropdown w-auto">
              <option value="2" data-dp="/images/dp-2.webp" data-status="offline">
                Driver 2
              </option>
              <option value="1" data-dp="/images/dp-1.webp" data-status="online">
                Driver 1
              </option>
              <option value="3" data-dp="/images/dp-3.webp" data-status="online">
                Driver 3
              </option>
              <option value="4" data-dp="/images/dp-4.webp" data-status="online">
                Driver 4
              </option>
            </select>
            <div class="di-cr-cntnt-holder-2 d-flex align-items-center">
              <span class="badge badge-green-1" id="oi-dr-status">Online</span>
              <a class="text-link-1 ms-3 pt-0">
                <svg
                  width="14"
                  height="10"
                  viewBox="0 0 14 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="me-1"
                >
                  <path
                    d="M5.66602 4.99935C5.66602 5.35297 5.80649 5.69211 6.05654 5.94216C6.30659 6.19221 6.64573 6.33268 6.99935 6.33268C7.35297 6.33268 7.69211 6.19221 7.94216 5.94216C8.19221 5.69211 8.33268 5.35297 8.33268 4.99935C8.33268 4.64573 8.19221 4.30659 7.94216 4.05654C7.69211 3.80649 7.35297 3.66602 6.99935 3.66602C6.64573 3.66602 6.30659 3.80649 6.05654 4.05654C5.80649 4.30659 5.66602 4.64573 5.66602 4.99935Z"
                    stroke="black"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M13 5C11.4 7.66667 9.4 9 7 9C4.6 9 2.6 7.66667 1 5C2.6 2.33333 4.6 1 7 1C9.4 1 11.4 2.33333 13 5Z"
                    stroke="black"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  /></svg
                >View Profile
              </a>
            </div>
          </div>
        </div>
        <div
          class="di-card-1-right d-inline-flex flex-wrap align-items-center justify-content-end"
        >
          <a
            href="javascript:"
            class="text-link-2 inorderchatopener"
            title="Chat with Driver"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 19 19"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.8306 8.00022C6.8306 7.80131 6.90961 7.61054 7.05027 7.46989C7.19092 7.32924 7.38168 7.25022 7.5806 7.25022H12.0806C12.2795 7.25022 12.4703 7.32924 12.6109 7.46989C12.7516 7.61054 12.8306 7.80131 12.8306 8.00022C12.8306 8.19913 12.7516 8.3899 12.6109 8.53055C12.4703 8.6712 12.2795 8.75022 12.0806 8.75022H7.5806C7.38168 8.75022 7.19092 8.6712 7.05027 8.53055C6.90961 8.3899 6.8306 8.19913 6.8306 8.00022ZM7.5806 10.2502C7.38168 10.2502 7.19092 10.3292 7.05027 10.4699C6.90961 10.6105 6.8306 10.8013 6.8306 11.0002C6.8306 11.1991 6.90961 11.3899 7.05027 11.5305C7.19092 11.6712 7.38168 11.7502 7.5806 11.7502H10.5806C10.7795 11.7502 10.9703 11.6712 11.1109 11.5305C11.2516 11.3899 11.3306 11.1991 11.3306 11.0002C11.3306 10.8013 11.2516 10.6105 11.1109 10.4699C10.9703 10.3292 10.7795 10.2502 10.5806 10.2502H7.5806ZM0.830596 9.50022C0.830979 7.51879 1.48523 5.59286 2.69187 4.02121C3.8985 2.44956 5.59007 1.32002 7.50416 0.807839C9.41824 0.295652 11.4479 0.429442 13.2782 1.18845C15.1084 1.94746 16.6371 3.28926 17.627 5.00571C18.6169 6.72216 19.0127 8.7173 18.7529 10.6816C18.4932 12.646 17.5925 14.4697 16.1906 15.8699C14.7886 17.2701 12.9638 18.1685 10.9991 18.4258C9.03445 18.683 7.0398 18.2848 5.3246 17.2927L1.8176 18.4627C1.68803 18.506 1.54911 18.513 1.41583 18.4831C1.28255 18.4532 1.15997 18.3875 1.06131 18.293C0.962664 18.1985 0.89169 18.0789 0.856053 17.947C0.820415 17.8151 0.821467 17.676 0.859096 17.5447L1.9271 13.8082C1.20713 12.4865 0.830127 11.0053 0.830596 9.50022ZM9.8306 2.00022C8.50637 2.00013 7.20573 2.35066 6.06088 3.01618C4.91603 3.68169 3.9678 4.63845 3.31257 5.78922C2.65734 6.93998 2.31848 8.24371 2.33043 9.56789C2.34238 10.8921 2.70471 12.1895 3.3806 13.3282C3.4326 13.4162 3.46607 13.5139 3.47897 13.6152C3.49187 13.7166 3.48391 13.8195 3.4556 13.9177L2.6921 16.5877L5.1791 15.7597C5.28472 15.7245 5.39686 15.7132 5.50739 15.7267C5.61792 15.7402 5.72405 15.7781 5.8181 15.8377C6.801 16.4598 7.91512 16.8447 9.07239 16.962C10.2297 17.0793 11.3984 16.9258 12.4861 16.5137C13.5738 16.1016 14.5508 15.4421 15.3398 14.5874C16.1288 13.7327 16.7082 12.7062 17.0321 11.589C17.3561 10.4718 17.4157 9.29457 17.2064 8.15037C16.997 7.00616 16.5244 5.92633 15.8259 4.99623C15.1273 4.06614 14.222 3.31127 13.1815 2.79129C12.141 2.27132 10.9938 2.00049 9.8306 2.00022Z"
                fill="black"
              />
            </svg>
          </a>
          <button class="btn-red-1 ms-2 sus-dr-btn">
            <svg
              width="17"
              height="17"
              viewBox="0 0 17 17"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              class="me-1"
            >
              <path
                d="M8.22324 0.539354C7.24526 0.696232 6.30065 1.29704 5.72988 2.12816C5.45284 2.53203 5.2192 3.12617 5.13575 3.64353C4.98889 4.55142 5.21586 5.57613 5.72988 6.32714C6.31066 7.17161 7.24859 7.76574 8.25662 7.91594C9.07104 8.04278 9.82206 7.91261 10.5664 7.52542C12.3154 6.61086 13.0531 4.44461 12.2153 2.67222C11.8214 1.84111 11.2807 1.28703 10.4763 0.889826C9.74862 0.529341 9.01096 0.415855 8.22324 0.539354Z"
                fill="white"
              />
              <path
                d="M12.0952 7.98331C10.1326 8.23364 8.62055 9.70228 8.33683 11.6349C8.14658 12.9466 8.59718 14.3118 9.53178 15.2297C9.94567 15.6369 10.2127 15.8305 10.6533 16.0542C12.3022 16.8853 14.3182 16.5415 15.6066 15.213C16.2608 14.5388 16.6514 13.7577 16.7815 12.8665C16.9818 11.5047 16.5479 10.203 15.5699 9.22831C14.9524 8.61082 14.3015 8.25033 13.4637 8.06008C13.1867 7.99666 12.3589 7.94993 12.0952 7.98331ZM11.2508 10.233C11.3008 10.253 11.6179 10.5434 11.9517 10.8772L12.5625 11.4847L13.1867 10.8605C13.8609 10.1896 13.9077 10.1629 14.188 10.2163C14.3516 10.2464 14.5519 10.4466 14.5819 10.6102C14.6353 10.8906 14.6086 10.9373 13.9377 11.6115L13.3135 12.2357L13.921 12.8465C14.2515 13.1803 14.5418 13.4874 14.5619 13.5274C14.5819 13.5675 14.5986 13.671 14.5986 13.7611C14.5986 14.0615 14.3883 14.2718 14.0879 14.2718C13.9978 14.2718 13.8943 14.2551 13.8543 14.235C13.8142 14.215 13.5071 13.9246 13.1733 13.5942L12.5625 12.9867L11.9383 13.6109C11.2641 14.2818 11.2174 14.3085 10.937 14.2551C10.7734 14.225 10.5732 14.0248 10.5431 13.8612C10.4897 13.5808 10.5164 13.5341 11.1873 12.8599L11.8082 12.2357L11.1873 11.6082C10.6633 11.0808 10.5632 10.964 10.5431 10.8572C10.463 10.4266 10.8502 10.0861 11.2508 10.233Z"
                fill="white"
              />
              <path
                d="M3.13487 8.52236C2.50736 8.60914 1.83312 8.99633 1.41923 9.50701C1.21896 9.75067 0.978638 10.2246 0.891855 10.5351C0.801733 10.8655 0.811747 11.8301 0.911882 12.3008C1.02203 12.8181 1.16222 13.222 1.37918 13.6526C2.17024 15.2147 3.7023 16.2795 5.43797 16.4764C5.60486 16.4931 6.53945 16.5098 7.55749 16.5098L9.3766 16.5064L9.27647 16.4363C9.03948 16.2694 8.3619 15.5451 8.16163 15.2414C7.08018 13.6192 6.92998 11.6532 7.75776 9.91756C7.92799 9.56376 8.3085 8.99299 8.54548 8.73598C8.64562 8.62917 8.72573 8.53237 8.72573 8.51902C8.72573 8.49565 3.29843 8.49899 3.13487 8.52236Z"
                fill="white"
              /></svg
            >Suspend Driver
          </button>
        </div>
        <div class="oi-dr-sus-rsnsholder w-100 my-2 d-none">
          <input
            type="text"
            class="oi-dr-sus-input form-control mb-2"
            placeholder="Please enter reason to suspend"
          />
          <div class="row gx-2">
            <div class="col-md-6">
              <button class="btn-green-1 w-100 submit-sus-dr-btn">
                <i class="fas fa-check me-1"></i> Submit
              </button>
            </div>
            <div class="col-md-6">
              <button class="btn-red-1 w-100 cancel-sus-dr-btn">
                <i class="fas fa-times me-1"></i> Cancel
              </button>
            </div>
          </div>
        </div>
        <div
          role="alert"
          class="alert alert-danger w-100 p-2 my-2 bg-red-2 border-0 d-none"
          id="oi-dr-sus-alert"
        >
          <p class="text-red-1 fw-medium" style="font-size: 13px">
            This driver is currently suspended due to policy violation.
          </p>
        </div>
        <p class="oi-dr-device">
          <i class="fas fa-mobile-alt me-1 text-black"></i> Samsung Galaxy 10
        </p>
      </div>
      <div class="di-card-2 mb-3">
        <div class="di-card-2-header d-flex flex-wrap w-100 mb-1">
          <div class="di-card-2-header-left">
            <a
              href="javascript:"
              class="di-text-1 text-decoration-none border-bottom border-black d-table"
              ><svg
                width="14"
                height="10"
                viewBox="0 0 14 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                class="me-1"
              >
                <path
                  d="M5.66602 4.99935C5.66602 5.35297 5.80649 5.69211 6.05654 5.94216C6.30659 6.19221 6.64573 6.33268 6.99935 6.33268C7.35297 6.33268 7.69211 6.19221 7.94216 5.94216C8.19221 5.69211 8.33268 5.35297 8.33268 4.99935C8.33268 4.64573 8.19221 4.30659 7.94216 4.05654C7.69211 3.80649 7.35297 3.66602 6.99935 3.66602C6.64573 3.66602 6.30659 3.80649 6.05654 4.05654C5.80649 4.30659 5.66602 4.64573 5.66602 4.99935Z"
                  stroke="black"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M13 5C11.4 7.66667 9.4 9 7 9C4.6 9 2.6 7.66667 1 5C2.6 2.33333 4.6 1 7 1C9.4 1 11.4 2.33333 13 5Z"
                  stroke="black"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              Client Name</a
            >
          </div>
          <div class="di-card-2-header-right text-end">
            <a class="di-text-2 text-decoration-none"
              ><i class="fas fa-phone me-1"></i> +1 654-3233-455</a
            >
          </div>
        </div>
        <p class="di-text-2 mt-1 d-flex align-items-start w-100 oi-cl-loc">
          1725 Pure Springs Blvd., Pickering, ON L1X 0C4, Canada<a
            href="javascript:"
            class="ms-auto me-0 d-inline oi-cl-loc-editor"
            ><i class="fas fa-pencil"></i
          ></a>
        </p>
        <div class="d-none w-100" id="oi-cl-loc-edit">
          <input
            type="text"
            class="form-control shadow-none border-dark"
            value=""
            style="font-size: 14px"
          />
          <button class="btn-green-1 submit-oi-cl-loc-btn d-inline ms-2">
            <i class="fas fa-check"></i>
          </button>
        </div>
        <div class="di-quick-stats mt-2 row gx-2">
          <div class="col-3">
            <div class="di-quick-stat-col position-relative">
              <p class="di-qs-title-1">Order Quantity</p>
              <p class="di-qs-text-1" id="oi-oq-quantity">
                2.36<span id="oi-oq-measure">gm</span>
              </p>
              <div class="oi-oq-changer d-none">
                <div class="input-group">
                  <input
                    type="text"
                    class="form-control shadow-none px-1"
                    aria-label="Quantity"
                  />
                  <select
                    class="form-select shadow-none py-1 ps-1 pe-2 oi-oq-measure-dropdown"
                    aria-label="Measure"
                  >
                    <option value="gm" selected>gm</option>
                    <option value="kg">kg</option>
                  </select>
                </div>
              </div>
              <a class="oi-oq-editor"><i class="fas fa-pencil"></i></a>
            </div>
          </div>
          <div class="col-3">
            <div class="di-quick-stat-col">
              <p class="di-qs-title-1">Order Amount</p>
              <p class="di-qs-text-1">$1325.26</p>
            </div>
          </div>
          <div class="col-3">
            <div class="di-quick-stat-col">
              <p class="di-qs-title-1">Received Amount</p>
              <p class="di-qs-text-1">Pending</p>
            </div>
          </div>
          <div class="col-3">
            <div class="di-quick-stat-col">
              <p class="di-qs-title-1">Collection Amount</p>
              <p class="di-qs-text-1">Pending</p>
            </div>
          </div>
        </div>
      </div>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
        width="600"
        height="265"
        style="border: 0"
        allowfullscreen=""
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        class="w-100 rounded-2 mb-3"
      ></iframe>
      <div class="di-card-2 mb-3 p-3">
        <div class="timeline-holder-1 w-100">
          <div class="timeline-item-1">
            <div class="timeline-item-1-thumb">
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="40" height="40" rx="20" fill="#FF9800" />
                <path
                  d="M27.9904 15L19.3302 10L10.6699 15V25L19.3302 30M27.9904 15L19.3302 20.625M27.9904 15V20M19.3302 30V20.625M19.3302 30L21.2046 28.9178M19.3302 20.625L11.2052 15.625M23.0802 17.5L14.9552 12.5M24.3302 26.25L25.5802 27.5L29.3302 23.75"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
            <div class="timeline-item-1-cntnt">
              <p class="timeline-text-1">Delivery In-progress</p>
              <p class="timeline-text-2">12/14/2024, 06:53 PM</p>
            </div>
          </div>
          <div class="timeline-item-1 align-items-center">
            <div class="timeline-item-1-thumb">
              <span class="timeline-item-1-ETA-dot"></span>
            </div>
            <div class="timeline-item-1-cntnt">
              <p class="timeline-text-1">ETA 8 Min</p>
            </div>
          </div>
          <div class="timeline-item-1 align-items-center">
            <div class="timeline-item-1-thumb">
              <span class="timeline-item-1-ETA-dot"></span>
            </div>
            <div class="timeline-item-1-cntnt">
              <p class="timeline-text-1">ETA 5 Min</p>
            </div>
          </div>
          <div class="timeline-item-1">
            <div class="timeline-item-1-thumb">
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="40" height="40" rx="20" fill="#14A92F" />
                <path
                  d="M30 20C30 25.5228 25.5228 30 20 30C14.4772 30 10 25.5228 10 20C10 14.4772 14.4772 10 20 10C21.5689 10 23.0535 10.3613 24.375 11.0053M28.125 13.75L19.375 22.5L16.875 20"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
            <div class="timeline-item-1-cntnt">
              <p class="timeline-text-1">Delivered</p>
              <p class="timeline-text-2">12/14/2024, 08:12 PM</p>
            </div>
          </div>
          <div class="timeline-item-1">
            <div class="timeline-item-1-thumb">
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="40" height="40" rx="20" fill="#F30E00" />
                <path
                  d="M28.5022 15L19.8419 10L11.1816 15V25L19.8419 30M28.5022 15L19.8419 20.625M28.5022 15V20M19.8419 30V20.625M19.8419 30L21.7163 28.9178M19.8419 20.625L11.7169 15.625M23.5919 17.5L15.4669 12.5M24.8408 23.522L26.8299 25.511M26.8299 25.511L28.8183 27.4995M26.8299 25.511L28.8186 23.5223M26.8299 25.511L24.8411 27.4998"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
            <div class="timeline-item-1-cntnt">
              <p class="timeline-text-1">Cancelled</p>
              <p class="timeline-text-2">12/14/2024, 09:51 PM</p>
            </div>
          </div>
        </div>
        <button class="btn-red-1 w-100 mt-3 co-actions-nav">Cancel Order</button>
        <div class="co-actions position-relative bg-light rounded-3 p-2 w-100 mt-3">
          <div class="cd-by-selections mb-2">
            <div class="md-checkbox md-checkbox-green position-relative">
              <input id="co-by-1" type="radio" value="1" name="radio-group" />
              <label for="co-by-1">By Dispatcher</label>
            </div>
            <div class="md-checkbox md-checkbox-green position-relative">
              <input id="co-by-2" type="radio" value="2" name="radio-group" />
              <label for="co-by-2">By Driver</label>
            </div>
            <div class="md-checkbox md-checkbox-green position-relative">
              <input id="co-by-3" type="radio" value="3" name="radio-group" selected />
              <label for="co-by-3">By Master</label>
            </div>
          </div>
          <textarea
            name=""
            id=""
            class="form-control"
            placeholder="Please describe reason to cancel order"
            rows="5"
          ></textarea>
          <div class="row gx-2 mt-3">
            <div class="col-md-6">
              <button class="btn-green-1 w-100">
                <i class="fas fa-check me-1"></i> Submit
              </button>
            </div>
            <div class="col-md-6">
              <button class="btn-red-1 w-100 co-actions-closer">
                <i class="fas fa-times me-1"></i> Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
      <div class="di-card-2 mb-3 p-3">
        <div class="pd-item-1">
          <a class="pd-item-opener" title="Click for More Info">
            <div class="pd-item-icon-holder">
              <img
                src="/images/delivery-Bagde-1.svg"
                width="36"
                height="36"
                alt="Delivery Truck Icon"
              />
            </div>
            <div class="pd-item-cntnt-holder">
              <p class="pd-title-1">Delivery Pending</p>
              <p class="pd-text-1">123 Main Street, Toronto, ON M5J 2N8, Canada</p>
              <p class="pd-text-2">ETA: 12/12/2022, 05:15</p>
            </div>
          </a>
          <a
            href="javascript:"
            class="pd-item-chat-opener inorderchatopener"
            title="Chat With Driver"
          >
            <img src="/images/chat-icon.svg" width="18" height="18" alt="Chat Icon" />
          </a>
        </div>
        <div class="pd-item-1">
          <a class="pd-item-opener" title="Click for More Info">
            <div class="pd-item-icon-holder">
              <img
                src="/images/delivery-Bagde-1.svg"
                width="36"
                height="36"
                alt="Delivery Truck Icon"
              />
            </div>
            <div class="pd-item-cntnt-holder">
              <p class="pd-title-1">Delivery Pending</p>
              <p class="pd-text-1">123 Main Street, Toronto, ON M5J 2N8, Canada</p>
              <p class="pd-text-2">ETA: 12/12/2022, 05:15</p>
            </div>
          </a>
          <a
            href="javascript:"
            class="pd-item-chat-opener inorderchatopener"
            title="Chat With Driver"
          >
            <img src="/images/chat-icon.svg" width="18" height="18" alt="Chat Icon" />
          </a>
        </div>
        <div class="pd-item-1">
          <a class="pd-item-opener" title="Click for More Info">
            <div class="pd-item-icon-holder">
              <img
                src="/images/delivery-Bagde-1.svg"
                width="36"
                height="36"
                alt="Delivery Truck Icon"
              />
            </div>
            <div class="pd-item-cntnt-holder">
              <p class="pd-title-1">Delivery Pending</p>
              <p class="pd-text-1">123 Main Street, Toronto, ON M5J 2N8, Canada</p>
              <p class="pd-text-2">ETA: 12/12/2022, 05:15</p>
            </div>
          </a>
          <a
            href="javascript:"
            class="pd-item-chat-opener inorderchatopener"
            title="Chat With Driver"
          >
            <img src="/images/chat-icon.svg" width="18" height="18" alt="Chat Icon" />
          </a>
        </div>
        <div class="pd-item-1">
          <a class="pd-item-opener" title="Click for More Info">
            <div class="pd-item-icon-holder">
              <img
                src="/images/delivery-Bagde-1.svg"
                width="36"
                height="36"
                alt="Delivery Truck Icon"
              />
            </div>
            <div class="pd-item-cntnt-holder">
              <p class="pd-title-1">Delivery Pending</p>
              <p class="pd-text-1">123 Main Street, Toronto, ON M5J 2N8, Canada</p>
              <p class="pd-text-2">ETA: 12/12/2022, 05:15</p>
            </div>
          </a>
          <a
            href="javascript:"
            class="pd-item-chat-opener inorderchatopener"
            title="Chat With Driver"
          >
            <img src="/images/chat-icon.svg" width="18" height="18" alt="Chat Icon" />
          </a>
        </div>
        <div class="pd-item-1">
          <a class="pd-item-opener" title="Click for More Info">
            <div class="pd-item-icon-holder">
              <img
                src="/images/delivery-Bagde-1.svg"
                width="36"
                height="36"
                alt="Delivery Truck Icon"
              />
            </div>
            <div class="pd-item-cntnt-holder">
              <p class="pd-title-1">Delivery Pending</p>
              <p class="pd-text-1">123 Main Street, Toronto, ON M5J 2N8, Canada</p>
              <p class="pd-text-2">ETA: 12/12/2022, 05:15</p>
            </div>
          </a>
          <a
            href="javascript:"
            class="pd-item-chat-opener inorderchatopener"
            title="Chat With Driver"
          >
            <img src="/images/chat-icon.svg" width="18" height="18" alt="Chat Icon" />
          </a>
        </div>
      </div>
    </div>
    <div class="chat-slider">
      <div class="chat-slider-header">
        <div class="chat-p-holder">
          <div class="chat-p-dp-holder">
            <img src="/images/dp-1.webp" alt="Driver Name" width="40" height="40" />
          </div>
          <div class="chat-p-cntnt-holder">
            <p class="chat-p-text-1">Driver Name</p>
            <p class="chat-p-text-2">Online</p>
          </div>
        </div>
        <a class="chat-closer" title="Close"><i class="fas fa-long-arrow-right"></i></a>
      </div>
      <div class="chat-slider-body">
        <div class="chat-order-infos pb-3 mb-3 border-bottom">
          <div class="order-status-bar d-flex justify-content-between">
            <p class="order-status-text-1">ETA: 20 Jan 2025 at 11:00pm</p>
            <p class="order-status-text-2 text-orange-1">In-progress</p>
          </div>
          <div
            class="progress rounded-4 mt-1"
            role="progressbar"
            aria-label="Driver Name 1"
            aria-valuenow="25"
            aria-valuemin="0"
            aria-valuemax="100"
            style="height: 8px"
          >
            <div class="progress-bar rounded-4 bg-orange-1" style="width: 70%"></div>
          </div>
          <p class="order-status-text-1 opacity-50 mt-1">
            123 Main Street, Toronto, ON M5J 2N8
          </p>
          <div class="di-quick-stats row g-2 mt-1">
            <div class="col-6">
              <div class="di-quick-stat-col bg-white">
                <p class="di-qs-title-1">Order Quantity</p>
                <p class="di-qs-text-1">2.36gm</p>
              </div>
            </div>
            <div class="col-6">
              <div class="di-quick-stat-col bg-white">
                <p class="di-qs-title-1">Order Amount</p>
                <p class="di-qs-text-1">$1325.26</p>
              </div>
            </div>
            <div class="col-6">
              <div class="di-quick-stat-col bg-white">
                <p class="di-qs-title-1">Received Amount</p>
                <p class="di-qs-text-1">Pending</p>
              </div>
            </div>
            <div class="col-6">
              <div class="di-quick-stat-col bg-white">
                <p class="di-qs-title-1">Collection Amount</p>
                <p class="di-qs-text-1">Pending</p>
              </div>
            </div>
          </div>
        </div>
        <div class="chat-conv-item chat-conv-item-sent">
          <p>Hi, can you confirm if my order is in progress?</p>
          <p class="chat-conv-datetime">10:21 PM</p>
        </div>
        <div class="chat-conv-item">
          <p>
            Hello! Your package is on its way and will reach you soon. Estimated delivery
            time: 30 minutes.
          </p>
          <p class="chat-conv-datetime">10:22 PM</p>
        </div>
        <div class="chat-conv-item chat-conv-item-sent">
          <p>Thank you for the update. Looking forward to receiving my package.</p>
          <p class="chat-conv-datetime">09:46 AM</p>
        </div>
      </div>
      <div class="chat-slider-footer">
        <div class="chat-slider-footer-inner">
          <a class="chat-emoji-opener"><i class="fas fa-face-laugh"></i></a>
          <textarea name="" id="" class="chat-input textareaautoresize"></textarea>
          <a class="chat-attachment-opener"><i class="fas fa-paperclip"></i></a>
        </div>
        <a class="chat-send-btn">
          <svg
            width="21"
            height="18"
            viewBox="0 0 21 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20 9L1 17L4.563 9L1 1L20 9ZM20 9H4.5"
              stroke="#FFFFFF"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </a>
      </div>
    </div> -->

    <!-- <div
      class="modal fade"
      id="orderdeletemodal"
      tabindex="-1"
      role="dialog"
      aria-labelledby="modalTitleId"
      aria-hidden="true"
    >
      <div
        class="modal-dialog modal-dialog-scrollable modal-dialog-centered modal-sm"
        role="document"
      >
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title fw-semibold d-table mx-auto" id="modalTitleId">
              Delete Order
            </h5>
          </div>
          <div class="modal-body text-center">
            <i class="fas fa-exclamation-triangle fa-2x mb-2 text-danger"></i>
            <p class="fw-medium">Are you sure,<br />you want to delete this order?</p>
            <div class="row mt-3 gx-2">
              <div class="col-6">
                <button
                  type="button"
                  class="btn btn-secondary m-0 w-100 text-center"
                  data-bs-dismiss="modal"
                >
                  No
                </button>
              </div>
              <div class="col-6">
                <button
                  type="button"
                  class="btn btn-danger m-0 w-100 text-center"
                  data-bs-dismiss="modal"
                  @click="deleteDelivery()"
                >
                  Yes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div> -->
  </div>
</template>
<script>
import DatepickerComponent from "~/components/DatepickerComponent.vue";
export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Monitoring / All Deliveries");
  },
  head() {
    return {
      title: "All Deliveries",
      script: [
        // {
        //   src:
        //     "https://maps.googleapis.com/maps/api/js?key=AIzaSyBexXVXQ0Y0FKNo8bxql4epvWZ20e4onWQ",
        //   type: "text/javascript",
        //   defer: true,
        // },
        {
          src: "http://localhost:4555/js/dataTables.js",
          type: "text/javascript",
          defer: true,
        },
        {
          src: "http://localhost:4555/js/dataTables.responsive.js",
          type: "text/javascript",
          defer: true,
        },
        {
          src: "http://localhost:4555/js/responsive.dataTables.js",
          type: "text/javascript",
          defer: true,
        },
        {
          src: "http://localhost:4555/js/moment.min.js",
          type: "text/javascript",
          defer: true,
        },
        {
          src: "http://localhost:4555/js/daterangepicker.js",
          type: "text/javascript",
          defer: true,
        },
        {
          src: "http://localhost:4555/js-code/all-deliveries.js",
          type: "text/javascript",
          defer: true,
        },
        // {
        //   src: "http://localhost:4555/js/custom.js",
        //   type: "text/javascript",
        //   defer: true,
        // },
      ],
    };
  },
  components: {
    DatepickerComponent,
  },
  data() {
    return {
      loading: false,
      page: 1,
      limit: 10,
      search: "",
      list: [],
    };
  },
  created() {
    this.getData();
  },
  methods: {
    deleteDelivery() {
      if (this.deleteItem) {
        this.loadingDeleteModal = true;
        this.$axios({
          url: `/api/v1/order/${this.deleteItem}`,
          method: "delete",
        })
          .then((response) => {
            this.loadingDeleteModal = false;
            if (response.data.status) {
              this.$root.Notification.info("Deleted successfully");
              this.getData();
            } else if (response.data.message)
              this.$root.Notification.error(response.data.message);
          })
          .catch((e) => {
            this.loading = false;
            if (e?.response?.data?.message)
              this.$root.Notification.error(e.response.data.message);
          });
      }
    },
    getData() {
      this.list = [];
      this.loading = true;
      this.$axios({
        url: `/api/v1/order?page=${this.page}&limit=${this.limit}&deleted=false`,
        method: "get",
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.list = response.data.data;
          } else if (response.data.message)
            this.$root.Notification.error(response.data.message);
        })
        .catch((e) => {
          this.loading = false;
          if (e?.response?.data?.message)
            this.$root.Notification.error(e.response.data.message);
        });
    },
  },
};
</script>

<style></style>
