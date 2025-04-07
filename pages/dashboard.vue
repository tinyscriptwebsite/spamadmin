<template>
  <div class="row">
    <div class="col-3 mb-4">
      <div class="card rounded-4 p-3">
        <div class="card-header-1 row">
          <div class="card-header-img-holder col-3">
            <img
              src="/images/chart-icon-green.webp"
              width="41"
              height="40"
              alt="chart"
              class="d-block mw-100 h-auto"
            />
          </div>
          <div class="card-header-cntnt-holder col-9 text-end">
            <p class="card-header-text-1">This month's Revenue</p>
            <p class="card-header-text-2 text-green-1">+22%</p>
          </div>
        </div>
        <div class="card-body-1 row mt-3">
          <div class="col-8">
            <p class="title-1">$7,825</p>
          </div>
          <div class="col-4">
            <div id="dashchart1"></div>
          </div>
        </div>
      </div>
    </div>
    <div class="col-3 mb-4">
      <div class="card rounded-4 p-3">
        <div class="card-header-1 row">
          <div class="card-header-img-holder col-3">
            <img
              src="/images/chart-icon-red.webp"
              width="41"
              height="40"
              alt="chart"
              class="d-block mw-100 h-auto"
            />
          </div>
          <div class="card-header-cntnt-holder col-9 text-end">
            <p class="card-header-text-1">This month's Expenses</p>
            <p class="card-header-text-2 text-red-1">-25%</p>
          </div>
        </div>
        <div class="card-body-1 row mt-3">
          <div class="col-8">
            <p class="title-1">$1,908</p>
          </div>
          <div class="col-4">
            <div id="dashchart2"></div>
          </div>
        </div>
      </div>
    </div>
    <div class="col-3 mb-4">
      <div class="card rounded-4 p-3">
        <div class="card-header-1 row">
          <div class="card-header-img-holder col-3">
            <img
              src="/images/chart-icon-blue.webp"
              width="41"
              height="40"
              alt="chart"
              class="d-block mw-100 h-auto"
            />
          </div>
          <div class="card-header-cntnt-holder col-9 text-end">
            <p class="card-header-text-1">This month's Orders</p>
            <p class="card-header-text-2 text-blue-1">+49%</p>
          </div>
        </div>
        <div class="card-body-1 row mt-3">
          <div class="col-8">
            <p class="title-1">940</p>
          </div>
          <div class="col-4">
            <div id="dashchart3"></div>
          </div>
        </div>
      </div>
    </div>
    <div class="col-3 mb-4">
      <div class="card rounded-4 p-3">
        <div class="card-header-1 row">
          <div class="card-header-img-holder col-3">
            <img
              src="/images/chart-icon-orange.webp"
              width="41"
              height="40"
              alt="chart"
              class="d-block mw-100 h-auto"
            />
          </div>
          <div class="card-header-cntnt-holder col-9 text-end">
            <p class="card-header-text-1">This month's Collections</p>
            <p class="card-header-text-2 text-orange-1">+1.9%</p>
          </div>
        </div>
        <div class="card-body-1 row mt-3">
          <div class="col-8">
            <p class="title-1">$20.1K</p>
          </div>
          <div class="col-4">
            <div id="dashchart4"></div>
          </div>
        </div>
      </div>
    </div>
    <div class="col-12 mb-4">
      <div class="card rounded-4 overflow-hidden home-map-card">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
          width="600"
          height="450"
          style="border: 0"
          allowfullscreen=""
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          class="w-100 h-100"
        ></iframe>
      </div>
    </div>
    <div class="col-12 mb-4">
      <div class="card rounded-4">
        <div class="row">
          <div class="col-4">
            <div class="card rounded-4 shadow-none border-0 p-3">
              <div class="card-header-2 row">
                <div class="card-header-img-holder-2 col">
                  <img
                    src="/images/icon-1.webp"
                    width="48"
                    height="47"
                    alt="✅"
                    class="d-block mw-100 h-auto"
                  />
                </div>
                <div class="card-header-cntnt-holder-2 col ps-0">
                  <p class="card-header-text-1">In Stock Products</p>
                  <p class="card-header-text-3">200 kg</p>
                </div>
              </div>
            </div>
          </div>
          <div class="col-4">
            <div class="card rounded-4 shadow-none border-0 p-3">
              <div class="card-header-2 row">
                <div class="card-header-img-holder-2 col">
                  <img
                    src="/images/icon-2.webp"
                    width="47"
                    height="47"
                    alt="❗"
                    class="d-block mw-100 h-auto"
                  />
                </div>
                <div class="card-header-cntnt-holder-2 col ps-0">
                  <p class="card-header-text-1">Low Stock Products</p>
                  <p class="card-header-text-3">12.3 kg</p>
                </div>
              </div>
            </div>
          </div>
          <div class="col-4">
            <div class="card rounded-4 shadow-none border-0 p-3">
              <div class="card-header-2 row">
                <div class="card-header-img-holder-2 col">
                  <img
                    src="/images/icon-3.webp"
                    width="48"
                    height="47"
                    alt="❓"
                    class="d-block mw-100 h-auto"
                  />
                </div>
                <div class="card-header-cntnt-holder-2 col ps-0">
                  <p class="card-header-text-1">Out of Stock</p>
                  <p class="card-header-text-3">155 kg</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col-6 mb-4">
      <div class="card rounded-4 p-3 h-100">
        <div class="cc-header-1">
          <div class="cc-header-1-col-1">
            <p class="cc-header-title-1">Top 5 Selling Products</p>
          </div>
          <div class="cc-header-1-col-2">
            <div class="row">
              <div class="col-6">
                <select name="" id="" class="cc-dropdown-1">
                  <option value="1" selected>This Week</option>
                  <option value="2">This Month</option>
                  <option value="3">This Year</option>
                </select>
              </div>
              <div class="col-6">
                <select name="" id="" class="cc-dropdown-1">
                  <option value="1" selected>Categories</option>
                  <option value="2">Categories</option>
                  <option value="3">Categories</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <div class="cc-body-1 mt-4">
          <div class="progress-guage-1 mb-2">
            <div class="progress-guage-dp-holder">
              <img src="/images/dp-1.webp" alt="P" width="40" height="40" />
            </div>
            <div class="progress-guage-cntnt-holder">
              <div class="pgc-header">
                <div class="pgc-header-col-1">
                  <p>Product Name 1</p>
                </div>
                <div class="pgc-header-col-2">
                  <p>1,509 <span class="pgs-progress-per">+12%</span></p>
                </div>
              </div>
              <div
                class="progress rounded-4 mt-1"
                role="progressbar"
                aria-label="Product Name 1"
                aria-valuenow="25"
                aria-valuemin="0"
                aria-valuemax="100"
                style="height: 8px"
              >
                <div class="progress-bar rounded-4" style="width: 25%"></div>
              </div>
            </div>
          </div>
          <div class="progress-guage-1 mb-2">
            <div class="progress-guage-dp-holder">
              <p>P</p>
            </div>
            <div class="progress-guage-cntnt-holder">
              <div class="pgc-header">
                <div class="pgc-header-col-1">
                  <p>Product Name 2</p>
                </div>
                <div class="pgc-header-col-2">
                  <p>1,509 <span class="pgs-progress-per">+12%</span></p>
                </div>
              </div>
              <div
                class="progress rounded-4 mt-1"
                role="progressbar"
                aria-label="Product Name 2"
                aria-valuenow="25"
                aria-valuemin="0"
                aria-valuemax="100"
                style="height: 8px"
              >
                <div class="progress-bar rounded-4" style="width: 25%"></div>
              </div>
            </div>
          </div>
          <div class="progress-guage-1 mb-2">
            <div class="progress-guage-dp-holder">
              <img src="/images/dp-1.webp" alt="P" width="40" height="40" />
            </div>
            <div class="progress-guage-cntnt-holder">
              <div class="pgc-header">
                <div class="pgc-header-col-1">
                  <p>Product Name 3</p>
                </div>
                <div class="pgc-header-col-2">
                  <p>1,509 <span class="pgs-progress-per">+12%</span></p>
                </div>
              </div>
              <div
                class="progress rounded-4 mt-1"
                role="progressbar"
                aria-label="Product Name 3"
                aria-valuenow="25"
                aria-valuemin="0"
                aria-valuemax="100"
                style="height: 8px"
              >
                <div class="progress-bar rounded-4" style="width: 25%"></div>
              </div>
            </div>
          </div>
          <div class="progress-guage-1 mb-2">
            <div class="progress-guage-dp-holder">
              <p>P</p>
            </div>
            <div class="progress-guage-cntnt-holder">
              <div class="pgc-header">
                <div class="pgc-header-col-1">
                  <p>Product Name 4</p>
                </div>
                <div class="pgc-header-col-2">
                  <p>1,509 <span class="pgs-progress-per">+12%</span></p>
                </div>
              </div>
              <div
                class="progress rounded-4 mt-1"
                role="progressbar"
                aria-label="Product Name 4"
                aria-valuenow="25"
                aria-valuemin="0"
                aria-valuemax="100"
                style="height: 8px"
              >
                <div class="progress-bar rounded-4" style="width: 25%"></div>
              </div>
            </div>
          </div>
          <div class="progress-guage-1">
            <div class="progress-guage-dp-holder">
              <p>P</p>
            </div>
            <div class="progress-guage-cntnt-holder">
              <div class="pgc-header">
                <div class="pgc-header-col-1">
                  <p>Product Name 5</p>
                </div>
                <div class="pgc-header-col-2">
                  <p>1,509 <span class="pgs-progress-per">+12%</span></p>
                </div>
              </div>
              <div
                class="progress rounded-4 mt-1"
                role="progressbar"
                aria-label="Product Name 5"
                aria-valuenow="25"
                aria-valuemin="0"
                aria-valuemax="100"
                style="height: 8px"
              >
                <div class="progress-bar rounded-4" style="width: 25%"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col-6 mb-4">
      <div class="card rounded-4 p-3 h-100">
        <div class="cc-header-1">
          <div class="cc-header-1-col-1">
            <p class="cc-header-title-1">Top 5 Drivers</p>
          </div>
          <div class="cc-header-1-col-2">
            <div class="row">
              <div class="col-6">
                <select name="" id="" class="cc-dropdown-1">
                  <option value="1" selected>This Week</option>
                  <option value="2">This Month</option>
                  <option value="3">This Year</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <div class="cc-body-1 mt-4">
          <div class="progress-guage-1 mb-2">
            <div class="progress-guage-dp-holder">
              <img src="/images/dp-1.webp" alt="P" width="40" height="40" />
            </div>
            <div class="progress-guage-cntnt-holder">
              <div class="pgc-header">
                <div class="pgc-header-col-1">
                  <p>Driver Name 1</p>
                </div>
                <div class="pgc-header-col-2">
                  <p>1,509 <span class="pgs-progress-per">+12%</span></p>
                </div>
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
                <div class="progress-bar rounded-4" style="width: 25%"></div>
              </div>
            </div>
          </div>
          <div class="progress-guage-1 mb-2">
            <div class="progress-guage-dp-holder">
              <p>P</p>
            </div>
            <div class="progress-guage-cntnt-holder">
              <div class="pgc-header">
                <div class="pgc-header-col-1">
                  <p>Driver Name 2</p>
                </div>
                <div class="pgc-header-col-2">
                  <p>1,509 <span class="pgs-progress-per">+12%</span></p>
                </div>
              </div>
              <div
                class="progress rounded-4 mt-1"
                role="progressbar"
                aria-label="Driver Name 2"
                aria-valuenow="25"
                aria-valuemin="0"
                aria-valuemax="100"
                style="height: 8px"
              >
                <div class="progress-bar rounded-4" style="width: 25%"></div>
              </div>
            </div>
          </div>
          <div class="progress-guage-1 mb-2">
            <div class="progress-guage-dp-holder">
              <img src="/images/dp-1.webp" alt="P" width="40" height="40" />
            </div>
            <div class="progress-guage-cntnt-holder">
              <div class="pgc-header">
                <div class="pgc-header-col-1">
                  <p>Driver Name 3</p>
                </div>
                <div class="pgc-header-col-2">
                  <p>1,509 <span class="pgs-progress-per">+12%</span></p>
                </div>
              </div>
              <div
                class="progress rounded-4 mt-1"
                role="progressbar"
                aria-label="Driver Name 3"
                aria-valuenow="25"
                aria-valuemin="0"
                aria-valuemax="100"
                style="height: 8px"
              >
                <div class="progress-bar rounded-4" style="width: 25%"></div>
              </div>
            </div>
          </div>
          <div class="progress-guage-1 mb-2">
            <div class="progress-guage-dp-holder">
              <p>P</p>
            </div>
            <div class="progress-guage-cntnt-holder">
              <div class="pgc-header">
                <div class="pgc-header-col-1">
                  <p>Driver Name 4</p>
                </div>
                <div class="pgc-header-col-2">
                  <p>1,509 <span class="pgs-progress-per">+12%</span></p>
                </div>
              </div>
              <div
                class="progress rounded-4 mt-1"
                role="progressbar"
                aria-label="Driver Name 4"
                aria-valuenow="25"
                aria-valuemin="0"
                aria-valuemax="100"
                style="height: 8px"
              >
                <div class="progress-bar rounded-4" style="width: 25%"></div>
              </div>
            </div>
          </div>
          <div class="progress-guage-1">
            <div class="progress-guage-dp-holder">
              <p>P</p>
            </div>
            <div class="progress-guage-cntnt-holder">
              <div class="pgc-header">
                <div class="pgc-header-col-1">
                  <p>Driver Name 5</p>
                </div>
                <div class="pgc-header-col-2">
                  <p>1,509 <span class="pgs-progress-per">+12%</span></p>
                </div>
              </div>
              <div
                class="progress rounded-4 mt-1"
                role="progressbar"
                aria-label="Driver Name 5"
                aria-valuenow="25"
                aria-valuemin="0"
                aria-valuemax="100"
                style="height: 8px"
              >
                <div class="progress-bar rounded-4" style="width: 25%"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col-6 mb-4">
      <div class="card rounded-4 p-3 h-100">
        <div class="cc-header-1">
          <div class="cc-header-1-col-1">
            <p class="cc-header-title-1">Statistic</p>
          </div>
          <div class="cc-header-1-col-2">
            <div class="row">
              <div class="col-6">
                <select name="" id="" class="cc-dropdown-1">
                  <option value="1" selected>7 Days</option>
                  <option value="2">15 Days</option>
                  <option value="3">30 Days</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <div class="cc-body-1 mt-4">
          <div id="dashchartstat1"></div>
        </div>
      </div>
    </div>
    <div class="col-6 mb-4">
      <div class="card rounded-4 p-3 h-100">
        <div class="cc-header-1">
          <div class="cc-header-1-col-1">
            <p class="cc-header-title-1">Earnings By Categories</p>
          </div>
        </div>
        <div class="cc-body-1 mt-4">
          <div id="dashchartstat2"></div>
        </div>
      </div>
    </div>
    <div class="col-12">
      <p class="cc-header-title-1 mb-3">Orders Overview</p>
      <div class="row">
        <div class="col-3 mb-4">
          <div class="card rounded-4 p-3">
            <div class="card-header-2 row align-items-center">
              <div class="card-header-img-holder-3 col">
                <img
                  src="/images/icon-4.webp"
                  width="39"
                  height="44"
                  alt="icon"
                  class="d-block mw-100 h-auto"
                />
              </div>
              <div class="card-header-cntnt-holder-2 col ps-0">
                <p class="card-header-text-1">Total Order Received</p>
                <p class="card-header-text-4">12.2K</p>
              </div>
            </div>
          </div>
        </div>
        <div class="col-3 mb-4">
          <div class="card rounded-4 p-3">
            <div class="card-header-2 row align-items-center">
              <div class="card-header-img-holder-3 col">
                <img
                  src="/images/icon-5.webp"
                  width="37"
                  height="35"
                  alt="icon"
                  class="d-block mw-100 h-auto"
                />
              </div>
              <div class="card-header-cntnt-holder-2 col ps-0">
                <p class="card-header-text-1">Order Delivery Processing</p>
                <p class="card-header-text-4">6.1K</p>
              </div>
            </div>
          </div>
        </div>
        <div class="col-3 mb-4">
          <div class="card rounded-4 p-3">
            <div class="card-header-2 row align-items-center">
              <div class="card-header-img-holder-3 col">
                <img
                  src="/images/icon-6.webp"
                  width="39"
                  height="38"
                  alt="icon"
                  class="d-block mw-100 h-auto"
                />
              </div>
              <div class="card-header-cntnt-holder-2 col ps-0">
                <p class="card-header-text-1">Order Delivery Completed</p>
                <p class="card-header-text-4">6K</p>
              </div>
            </div>
          </div>
        </div>
        <div class="col-3 mb-4">
          <div class="card rounded-4 p-3">
            <div class="card-header-2 row align-items-center">
              <div class="card-header-img-holder-3 col">
                <img
                  src="/images/icon-7.webp"
                  width="32"
                  height="32"
                  alt="icon"
                  class="d-block mw-100 h-auto"
                />
              </div>
              <div class="card-header-cntnt-holder-2 col ps-0">
                <p class="card-header-text-1">Total Order Cancelled</p>
                <p class="card-header-text-4">2k</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- <div class="col-12">
      <div class="card rounded-4 p-3 h-100">
        <div class="cc-header-1">
          <div class="cc-header-1-col-3">
            <p class="cc-header-title-1">Recent Orders</p>
          </div>
          <div class="cc-header-1-col-4">
            <a href="javascript:" class="order-table-filter-btn active">All</a>
            <a href="javascript:" class="order-table-filter-btn">In-progress</a>
            <a href="javascript:" class="order-table-filter-btn">Out for Delivery</a>
            <a href="javascript:" class="order-table-filter-btn">Delivered</a>
            <a href="javascript:" class="order-table-filter-btn">Cancelled</a>
          </div>
        </div>
        <div class="cc-body-1">
          <table id="pagestable" class="display nowrap orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Product</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Driver</th>
                <th>ETA/Delivery Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><p class="order-id-text-1">302012</p></td>
                <td>
                  <div class="order-prod-item">
                    <div class="order-prod-dp-holder">
                      <img
                        src="/images/dp-1.webp"
                        width="44"
                        height="44"
                        alt="302012"
                        class="object-fit-cover w-100 h-100"
                      />
                    </div>
                    <div class="order-prod-cntnt-holder">
                      <p class="order-prod-title-1">White</p>
                      <p class="order-prod-text-1">+3 Products</p>
                    </div>
                  </div>
                </td>
                <td>John Bushmill</td>
                <td>$121.00</td>
                <td>Driver 1</td>
                <td>45 mins</td>
                <td><span class="badge badge-orange-1">In-progress</span></td>
                <td>
                  <div class="list-actions">
                    <a href="javascript:" class="list-action-1" title="Edit"
                      ><i class="fas fa-pencil"></i
                    ></a>
                    <a href="javascript:" class="list-action-1" title="View"
                      ><i class="fas fa-eye"></i
                    ></a>
                  </div>
                </td>
              </tr>
              <tr>
                <td><p class="order-id-text-1">302002</p></td>
                <td>
                  <div class="order-prod-item">
                    <div class="order-prod-dp-holder">
                      <img
                        src="/images/dp-1.webp"
                        width="44"
                        height="44"
                        alt="302002"
                        class="object-fit-cover w-100 h-100"
                      />
                    </div>
                    <div class="order-prod-cntnt-holder">
                      <p class="order-prod-title-1">White</p>
                      <p class="order-prod-text-1">+3 Products</p>
                    </div>
                  </div>
                </td>
                <td>M Karim</td>
                <td>$125.00</td>
                <td>Driver 2</td>
                <td>10 mins</td>
                <td><span class="badge badge-blue-1">Out for Delivery</span></td>
                <td>
                  <div class="list-actions">
                    <a href="javascript:" class="list-action-1" title="Edit"
                      ><i class="fas fa-pencil"></i
                    ></a>
                    <a href="javascript:" class="list-action-1" title="View"
                      ><i class="fas fa-eye"></i
                    ></a>
                  </div>
                </td>
              </tr>
              <tr>
                <td><p class="order-id-text-1">301900</p></td>
                <td>
                  <div class="order-prod-item">
                    <div class="order-prod-dp-holder">
                      <img
                        src="/images/dp-1.webp"
                        width="44"
                        height="44"
                        alt="301900"
                        class="object-fit-cover w-100 h-100"
                      />
                    </div>
                    <div class="order-prod-cntnt-holder">
                      <p class="order-prod-title-1">White</p>
                      <p class="order-prod-text-1">+3 Products</p>
                    </div>
                  </div>
                </td>
                <td>Laura Prichet</td>
                <td>$607.00</td>
                <td>Leo</td>
                <td>21 Oct 2022 at 2:42pm</td>
                <td><span class="badge badge-green-1">Delivered</span></td>
                <td>
                  <div class="list-actions">
                    <a href="javascript:" class="list-action-1" title="Edit"
                      ><i class="fas fa-pencil"></i
                    ></a>
                    <a href="javascript:" class="list-action-1" title="View"
                      ><i class="fas fa-eye"></i
                    ></a>
                  </div>
                </td>
              </tr>
              <tr>
                <td><p class="order-id-text-1">301881</p></td>
                <td>
                  <div class="order-prod-item">
                    <div class="order-prod-dp-holder">
                      <img
                        src="/images/dp-1.webp"
                        width="44"
                        height="44"
                        alt="301881"
                        class="object-fit-cover w-100 h-100"
                      />
                    </div>
                    <div class="order-prod-cntnt-holder">
                      <p class="order-prod-title-1">White</p>
                      <p class="order-prod-text-1">+3 Products</p>
                    </div>
                  </div>
                </td>
                <td>Tracy Williams</td>
                <td>$234.00</td>
                <td>Sumit</td>
                <td>No ETA</td>
                <td><span class="badge badge-red-1">Cancelled</span></td>
                <td>
                  <div class="list-actions">
                    <a href="javascript:" class="list-action-1" title="Edit"
                      ><i class="fas fa-pencil"></i
                    ></a>
                    <a href="javascript:" class="list-action-1" title="View"
                      ><i class="fas fa-eye"></i
                    ></a>
                  </div>
                </td>
              </tr>
              <tr>
                <td><p class="order-id-text-1">302012</p></td>
                <td>
                  <div class="order-prod-item">
                    <div class="order-prod-dp-holder">
                      <img
                        src="/images/dp-1.webp"
                        width="44"
                        height="44"
                        alt="302012"
                        class="object-fit-cover w-100 h-100"
                      />
                    </div>
                    <div class="order-prod-cntnt-holder">
                      <p class="order-prod-title-1">White</p>
                      <p class="order-prod-text-1">+3 Products</p>
                    </div>
                  </div>
                </td>
                <td>John Bushmill</td>
                <td>$121.00</td>
                <td>Driver 1</td>
                <td>45 mins</td>
                <td><span class="badge badge-orange-1">In-progress</span></td>
                <td>
                  <div class="list-actions">
                    <a href="javascript:" class="list-action-1" title="Edit"
                      ><i class="fas fa-pencil"></i
                    ></a>
                    <a href="javascript:" class="list-action-1" title="View"
                      ><i class="fas fa-eye"></i
                    ></a>
                  </div>
                </td>
              </tr>
              <tr>
                <td><p class="order-id-text-1">302002</p></td>
                <td>
                  <div class="order-prod-item">
                    <div class="order-prod-dp-holder">
                      <img
                        src="/images/dp-1.webp"
                        width="44"
                        height="44"
                        alt="302002"
                        class="object-fit-cover w-100 h-100"
                      />
                    </div>
                    <div class="order-prod-cntnt-holder">
                      <p class="order-prod-title-1">White</p>
                      <p class="order-prod-text-1">+3 Products</p>
                    </div>
                  </div>
                </td>
                <td>M Karim</td>
                <td>$125.00</td>
                <td>Driver 2</td>
                <td>10 mins</td>
                <td><span class="badge badge-blue-1">Out for Delivery</span></td>
                <td>
                  <div class="list-actions">
                    <a href="javascript:" class="list-action-1" title="Edit"
                      ><i class="fas fa-pencil"></i
                    ></a>
                    <a href="javascript:" class="list-action-1" title="View"
                      ><i class="fas fa-eye"></i
                    ></a>
                  </div>
                </td>
              </tr>
              <tr>
                <td><p class="order-id-text-1">301900</p></td>
                <td>
                  <div class="order-prod-item">
                    <div class="order-prod-dp-holder">
                      <img
                        src="/images/dp-1.webp"
                        width="44"
                        height="44"
                        alt="301900"
                        class="object-fit-cover w-100 h-100"
                      />
                    </div>
                    <div class="order-prod-cntnt-holder">
                      <p class="order-prod-title-1">White</p>
                      <p class="order-prod-text-1">+3 Products</p>
                    </div>
                  </div>
                </td>
                <td>Laura Prichet</td>
                <td>$607.00</td>
                <td>Leo</td>
                <td>21 Oct 2022 at 2:42pm</td>
                <td><span class="badge badge-green-1">Delivered</span></td>
                <td>
                  <div class="list-actions">
                    <a href="javascript:" class="list-action-1" title="Edit"
                      ><i class="fas fa-pencil"></i
                    ></a>
                    <a href="javascript:" class="list-action-1" title="View"
                      ><i class="fas fa-eye"></i
                    ></a>
                  </div>
                </td>
              </tr>
              <tr>
                <td><p class="order-id-text-1">301881</p></td>
                <td>
                  <div class="order-prod-item">
                    <div class="order-prod-dp-holder">
                      <img
                        src="/images/dp-1.webp"
                        width="44"
                        height="44"
                        alt="301881"
                        class="object-fit-cover w-100 h-100"
                      />
                    </div>
                    <div class="order-prod-cntnt-holder">
                      <p class="order-prod-title-1">White</p>
                      <p class="order-prod-text-1">+3 Products</p>
                    </div>
                  </div>
                </td>
                <td>Tracy Williams</td>
                <td>$234.00</td>
                <td>Sumit</td>
                <td>No ETA</td>
                <td><span class="badge badge-red-1">Cancelled</span></td>
                <td>
                  <div class="list-actions">
                    <a href="javascript:" class="list-action-1" title="Edit"
                      ><i class="fas fa-pencil"></i
                    ></a>
                    <a href="javascript:" class="list-action-1" title="View"
                      ><i class="fas fa-eye"></i
                    ></a>
                  </div>
                </td>
              </tr>
              <tr>
                <td><p class="order-id-text-1">302012</p></td>
                <td>
                  <div class="order-prod-item">
                    <div class="order-prod-dp-holder">
                      <img
                        src="/images/dp-1.webp"
                        width="44"
                        height="44"
                        alt="302012"
                        class="object-fit-cover w-100 h-100"
                      />
                    </div>
                    <div class="order-prod-cntnt-holder">
                      <p class="order-prod-title-1">White</p>
                      <p class="order-prod-text-1">+3 Products</p>
                    </div>
                  </div>
                </td>
                <td>John Bushmill</td>
                <td>$121.00</td>
                <td>Driver 1</td>
                <td>45 mins</td>
                <td><span class="badge badge-orange-1">In-progress</span></td>
                <td>
                  <div class="list-actions">
                    <a href="javascript:" class="list-action-1" title="Edit"
                      ><i class="fas fa-pencil"></i
                    ></a>
                    <a href="javascript:" class="list-action-1" title="View"
                      ><i class="fas fa-eye"></i
                    ></a>
                  </div>
                </td>
              </tr>
              <tr>
                <td><p class="order-id-text-1">302002</p></td>
                <td>
                  <div class="order-prod-item">
                    <div class="order-prod-dp-holder">
                      <img
                        src="/images/dp-1.webp"
                        width="44"
                        height="44"
                        alt="302002"
                        class="object-fit-cover w-100 h-100"
                      />
                    </div>
                    <div class="order-prod-cntnt-holder">
                      <p class="order-prod-title-1">White</p>
                      <p class="order-prod-text-1">+3 Products</p>
                    </div>
                  </div>
                </td>
                <td>M Karim</td>
                <td>$125.00</td>
                <td>Driver 2</td>
                <td>10 mins</td>
                <td><span class="badge badge-blue-1">Out for Delivery</span></td>
                <td>
                  <div class="list-actions">
                    <a href="javascript:" class="list-action-1" title="Edit"
                      ><i class="fas fa-pencil"></i
                    ></a>
                    <a href="javascript:" class="list-action-1" title="View"
                      ><i class="fas fa-eye"></i
                    ></a>
                  </div>
                </td>
              </tr>
              <tr>
                <td><p class="order-id-text-1">301900</p></td>
                <td>
                  <div class="order-prod-item">
                    <div class="order-prod-dp-holder">
                      <img
                        src="/images/dp-1.webp"
                        width="44"
                        height="44"
                        alt="301900"
                        class="object-fit-cover w-100 h-100"
                      />
                    </div>
                    <div class="order-prod-cntnt-holder">
                      <p class="order-prod-title-1">White</p>
                      <p class="order-prod-text-1">+3 Products</p>
                    </div>
                  </div>
                </td>
                <td>Laura Prichet</td>
                <td>$607.00</td>
                <td>Leo</td>
                <td>21 Oct 2022 at 2:42pm</td>
                <td><span class="badge badge-green-1">Delivered</span></td>
                <td>
                  <div class="list-actions">
                    <a href="javascript:" class="list-action-1" title="Edit"
                      ><i class="fas fa-pencil"></i
                    ></a>
                    <a href="javascript:" class="list-action-1" title="View"
                      ><i class="fas fa-eye"></i
                    ></a>
                  </div>
                </td>
              </tr>
              <tr>
                <td><p class="order-id-text-1">301881</p></td>
                <td>
                  <div class="order-prod-item">
                    <div class="order-prod-dp-holder">
                      <img
                        src="/images/dp-1.webp"
                        width="44"
                        height="44"
                        alt="301881"
                        class="object-fit-cover w-100 h-100"
                      />
                    </div>
                    <div class="order-prod-cntnt-holder">
                      <p class="order-prod-title-1">White</p>
                      <p class="order-prod-text-1">+3 Products</p>
                    </div>
                  </div>
                </td>
                <td>Tracy Williams</td>
                <td>$234.00</td>
                <td>Sumit</td>
                <td>No ETA</td>
                <td><span class="badge badge-red-1">Cancelled</span></td>
                <td>
                  <div class="list-actions">
                    <a href="javascript:" class="list-action-1" title="Edit"
                      ><i class="fas fa-pencil"></i
                    ></a>
                    <a href="javascript:" class="list-action-1" title="View"
                      ><i class="fas fa-eye"></i
                    ></a>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div> -->
    <div class="col-12">
      <!-- <?php include 'includes/copyright.php' ?> -->
    </div>
  </div>
  
</template>

<script>
export default {
  layout: "dashboard",
  beforeCreate() {
    this.$store.commit("page/updateTitle", "Dashboard");
  },
};
</script>
