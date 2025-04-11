<template>
  <div class="row">
    <div class="col-9 mb-4">
      <h1 class="title-1">👋 Hi User Name</h1>
    </div>
    <div class="col-3 mb-4">
      <div class="form-group">
        <datepicker-component @update="afterUpdateDate" />
      </div>
    </div>
    <div class="col-3 mb-4">
      <a
        href="javascript:"
        class="card rounded-4 overflow-hidden text-decoration-none slider-1-opener"
        data-id="#tmr-chart"
      >
        <div class="card-body-1 row">
          <div class="col-8 py-2 px-4">
            <p class="card-header-text-1">This month's Revenue</p>
            <p class="title-1">$7,825</p>
          </div>
          <div class="col-4 py-2 px-4 text-end">
            <p class="card-header-text-2 text-green-1">+22%</p>
          </div>
          <div class="col-12">
            <div class="custom-chart-holder1">
              <div id="dashchart1"></div>
            </div>
          </div>
        </div>
      </a>
    </div>
    <div class="col-3 mb-4">
      <a
        href="javascript:"
        class="card rounded-4 overflow-hidden text-decoration-none slider-1-opener"
        data-id="#te-chart"
      >
        <div class="card-body-1 row">
          <div class="col-8 py-2 px-4">
            <p class="card-header-text-1">Total Expenses</p>
            <p class="title-1">$1,908</p>
          </div>
          <div class="col-4 py-2 px-4 text-end">
            <p class="card-header-text-2 text-green-1">+22%</p>
          </div>
          <div class="col-12">
            <div class="custom-chart-holder1">
              <div id="dashchart2"></div>
            </div>
          </div>
        </div>
      </a>
    </div>
    <div class="col-3 mb-4">
      <a
        href="javascript:"
        class="card rounded-4 overflow-hidden text-decoration-none slider-1-opener"
        data-id="#rc-chart"
      >
        <div class="card-body-1 row">
          <div class="col-8 py-2 px-4">
            <p class="card-header-text-1">Received Collections</p>
            <p class="title-1">$94k</p>
          </div>
          <div class="col-4 py-2 px-4 text-end">
            <p class="card-header-text-2 text-green-1">+22%</p>
          </div>
          <div class="col-12">
            <div class="custom-chart-holder1">
              <div id="dashchart3"></div>
            </div>
          </div>
        </div>
      </a>
    </div>
    <div class="col-3 mb-4">
      <a
        href="javascript:"
        class="card rounded-4 overflow-hidden text-decoration-none slider-1-opener"
        data-id="#uc-chart"
      >
        <div class="card-body-1 row">
          <div class="col-8 py-2 px-4">
            <p class="card-header-text-1">Unpaid Collections</p>
            <p class="title-1">$20.1K</p>
          </div>
          <div class="col-4 py-2 px-4 text-end">
            <p class="card-header-text-2 text-red-1">-22%</p>
          </div>
          <div class="col-12">
            <div class="custom-chart-holder1">
              <div id="dashchart4"></div>
            </div>
          </div>
        </div>
      </a>
    </div>
    <div class="col-3 mb-4">
      <a
        href="javascript:"
        class="card rounded-4 overflow-hidden text-decoration-none slider-1-opener"
        data-id="#to-chart"
      >
        <div class="card-body-1 row">
          <div class="col-8 py-2 px-4">
            <p class="card-header-text-1">Total Orders</p>
            <p class="title-1">1,908</p>
          </div>
          <div class="col-4 py-2 px-4 text-end">
            <p class="card-header-text-2 text-green-1">+22%</p>
          </div>
          <div class="col-12">
            <div class="custom-chart-holder1">
              <div id="dashchart5"></div>
            </div>
          </div>
        </div>
      </a>
    </div>
    <div class="col-3 mb-4">
      <a
        href="javascript:"
        class="card rounded-4 overflow-hidden text-decoration-none slider-1-opener"
        data-id="#td-chart"
      >
        <div class="card-body-1 row">
          <div class="col-8 py-2 px-4">
            <p class="card-header-text-1">Total Deliveries</p>
            <p class="title-1">1,908</p>
          </div>
          <div class="col-4 py-2 px-4 text-end">
            <p class="card-header-text-2 text-green-1">+22%</p>
          </div>
          <div class="col-12">
            <div class="custom-chart-holder1">
              <div id="dashchart6"></div>
            </div>
          </div>
        </div>
      </a>
    </div>
    <div class="col-3 mb-4">
      <a
        href="javascript:"
        class="card rounded-4 overflow-hidden text-decoration-none slider-1-opener"
        data-id="#ti-chart"
      >
        <div class="card-body-1 row">
          <div class="col-8 py-2 px-4">
            <p class="card-header-text-1">Total inventory</p>
            <p class="title-1">4,578 kg</p>
          </div>
          <div class="col-4 py-2 px-4 text-end">
            <p class="card-header-text-2 text-green-1">+22%</p>
          </div>
          <div class="col-12">
            <div class="custom-chart-holder1">
              <div id="dashchart7"></div>
            </div>
          </div>
        </div>
      </a>
    </div>
    <div class="col-3 mb-4">
      <a
        href="javascript:"
        class="card rounded-4 overflow-hidden text-decoration-none slider-1-opener"
        data-id="#tc-chart"
      >
        <div class="card-body-1 row">
          <div class="col-8 py-2 px-4">
            <p class="card-header-text-1">Total Clients</p>
            <p class="title-1">908</p>
          </div>
          <div class="col-4 py-2 px-4 text-end">
            <p class="card-header-text-2 text-red-1">-22%</p>
          </div>
          <div class="col-12">
            <div class="custom-chart-holder1">
              <div id="dashchart8"></div>
            </div>
          </div>
        </div>
      </a>
    </div>
    <div class="col-6 mb-4">
      <div class="card rounded-4 p-3">
        <div class="card-header-1 row align-items-center">
          <div class="col-8">
            <p class="title-2">Inventory Health</p>
          </div>
          <div class="col-4">
            <a
              href="product-summary.php"
              class="btn-blue-bordered-1 border-0 rounded-pill py-2 px-3 d-table ms-auto me-0"
              >View All</a
            >
          </div>
        </div>
        <div class="card-body-1 row row-cols-md-5 mt-3">
          <div class="col flex-grow-1 text-center">
            <p
              class="card-header-text-1 fw-medium text-center text-dark opacity-75"
            >
              Stock Value
            </p>
            <p class="co-title-2 text-center">$124,578</p>
          </div>
          <div class="col flex-grow-1 text-center">
            <p
              class="card-header-text-1 fw-medium text-center text-dark opacity-75"
            >
              Added Stock
            </p>
            <p class="co-title-2 text-center">578 kg</p>
          </div>
          <div class="col flex-grow-1 text-center">
            <p
              class="card-header-text-1 fw-medium text-center text-dark opacity-75"
            >
              Low Stock
            </p>
            <p class="co-title-2 text-center">78 kg</p>
          </div>
          <div class="col flex-grow-1 text-center">
            <p
              class="card-header-text-1 fw-medium text-center text-dark opacity-75"
            >
              Out of Stock
            </p>
            <p class="co-title-2 text-center">21:30 Hrs</p>
          </div>
          <div class="col flex-grow-1 text-center">
            <p
              class="card-header-text-1 fw-medium text-center text-dark opacity-75"
            >
              Sold Quantity
            </p>
            <p class="co-title-2 text-center">458 kg</p>
          </div>
        </div>
      </div>
    </div>
    <div class="col-6 mb-4">
      <div class="card rounded-4 p-3">
        <div class="card-header-1 row align-items-center">
          <div class="col-8">
            <p class="title-2">Order Health</p>
          </div>
          <div class="col-4">
            <a
              href="all-orders.php"
              class="btn-blue-bordered-1 border-0 rounded-pill py-2 px-3 d-table ms-auto me-0"
              >View All</a
            >
          </div>
        </div>
        <div class="card-body-1 row row-cols-md-5 mt-3">
          <div class="col flex-grow-1 text-center">
            <p
              class="card-header-text-1 fw-medium text-center text-dark opacity-75"
            >
              Amount
            </p>
            <p class="co-title-2 text-center">$4,578</p>
          </div>
          <div class="col flex-grow-1 text-center">
            <p
              class="card-header-text-1 fw-medium text-center text-dark opacity-75"
            >
              Delivered
            </p>
            <p class="co-title-2 text-center">432</p>
          </div>
          <div class="col flex-grow-1 text-center">
            <p
              class="card-header-text-1 fw-medium text-center text-dark opacity-75"
            >
              Pending
            </p>
            <p class="co-title-2 text-center">324</p>
          </div>
          <div class="col flex-grow-1 text-center">
            <p
              class="card-header-text-1 fw-medium text-center text-dark opacity-75"
            >
              Cancelled
            </p>
            <p class="co-title-2 text-center">45</p>
          </div>
          <div class="col flex-grow-1 text-center">
            <p
              class="card-header-text-1 fw-medium text-center text-dark opacity-75"
            >
              Rollover
            </p>
            <p class="co-title-2 text-center">42</p>
          </div>
        </div>
      </div>
    </div>
    <div class="col-12 mb-4">
      <div class="card rounded-4 p-3">
        <div class="card-header-1">
          <p class="title-2">Average Orders</p>
        </div>
        <div class="card-body-1 mt-3">
          <div id="avorderschart1" class="mt-3"></div>
        </div>
      </div>
    </div>
    <div class="col-8 mb-4">
      <div class="card rounded-4 p-3">
        <div class="card-header-1 row align-items-center">
          <div class="col-8">
            <p class="title-2">Driver Status</p>
          </div>
          <div class="col-4">
            <a
              href="drivers.php"
              class="btn-blue-bordered-1 border-0 rounded-pill py-2 px-3 d-table ms-auto me-0"
              >View All</a
            >
          </div>
        </div>
        <div class="card-body-1 mt-3">
          <div id="driverschart1" class="mt-3"></div>
        </div>
      </div>
    </div>
    <div class="col-4 mb-4">
      <div class="card rounded-4 p-3 h-100">
        <div class="card-header-1 row align-items-center">
          <div class="col-8">
            <p class="title-2">Deliveries</p>
          </div>
          <div class="col-4">
            <a
              href="all-deliveries.php"
              class="btn-blue-bordered-1 border-0 rounded-pill py-2 px-3 d-table ms-auto me-0"
              >View All</a
            >
          </div>
        </div>
        <div class="cc-body-1 mt-4">
          <div id="dashchartstat2"></div>
        </div>
      </div>
    </div>
    <div class="col-6 mb-4">
      <div class="card rounded-4 p-3 h-100">
        <div class="card-header-1 row align-items-center">
          <div class="col-8">
            <p class="title-2">GEO Performance</p>
          </div>
          <div class="col-4">
            <a
              href="delivered.php"
              class="btn-blue-bordered-1 border-0 rounded-pill py-2 px-3 d-table ms-auto me-0"
              >View All</a
            >
          </div>
        </div>
        <div class="cc-body-1 mt-3">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
            width="600"
            height="305"
            style="border: 0"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            class="w-100 d-block"
          ></iframe>
        </div>
      </div>
    </div>
    <div class="col-6 mb-4">
      <div class="card rounded-4 p-3 h-100">
        <div class="card-header-1 row align-items-center">
          <div class="col-8">
            <p class="title-2">Most Selling Area</p>
          </div>
          <div class="col-4">
            <a
              href="delivered.php"
              class="btn-blue-bordered-1 border-0 rounded-pill py-2 px-3 d-table ms-auto me-0"
              >View All</a
            >
          </div>
        </div>
        <div class="cc-body-1 mt-3 msa-table-holder">
          <table id="msatable" class="display nowrap orders-table">
            <thead>
              <tr>
                <th>Area Code</th>
                <th>Driver</th>
                <th>Total Sales</th>
                <th>Collection</th>
                <th>Unpaid Collection</th>
                <th>Orders</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><p class="fw-medium">M2N 3X0</p></td>
                <td>
                  <a
                    href="driver-details.php"
                    class="order-id-text-1 text-decoration-none"
                    >John Henry</a
                  >
                </td>
                <td>201 kg</td>
                <td>$821.00</td>
                <td class="text-orange-1">$21.00</td>
                <td>43</td>
              </tr>
              <tr>
                <td><p class="fw-medium">M2N 2X1</p></td>
                <td>
                  <a
                    href="driver-details.php"
                    class="order-id-text-1 text-decoration-none"
                    >Noah John</a
                  >
                </td>
                <td>132 kg</td>
                <td>$590.00</td>
                <td class="text-orange-1">$90.00</td>
                <td>34</td>
              </tr>
              <tr>
                <td><p class="fw-medium">M2N 2X3</p></td>
                <td>
                  <a
                    href="driver-details.php"
                    class="order-id-text-1 text-decoration-none"
                    >Walliam Jackson</a
                  >
                </td>
                <td>92 kg</td>
                <td>$425.00</td>
                <td class="text-orange-1">$12.00</td>
                <td>32</td>
              </tr>
              <tr>
                <td><p class="fw-medium">M2N 3X4</p></td>
                <td>
                  <a
                    href="driver-details.php"
                    class="order-id-text-1 text-decoration-none"
                    >Jackson</a
                  >
                </td>
                <td>93 kg</td>
                <td>$348.00</td>
                <td class="text-orange-1">$48.00</td>
                <td>30</td>
              </tr>
              <tr>
                <td><p class="fw-medium">M2N 3X1</p></td>
                <td>
                  <a
                    href="driver-details.php"
                    class="order-id-text-1 text-decoration-none"
                    >Noah John</a
                  >
                </td>
                <td>86 kg</td>
                <td>$307.00</td>
                <td class="text-orange-1">$67.00</td>
                <td>26</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <div class="col-4 mb-4">
      <div class="card rounded-4 p-3 h-100">
        <div class="card-header-1 row align-items-center">
          <div class="col-8">
            <p class="title-2">Top Selling Products</p>
          </div>
          <div class="col-4">
            <a
              href="sold-stock-products.php"
              class="btn-blue-bordered-1 border-0 rounded-pill py-2 px-3 d-table ms-auto me-0"
              >View All</a
            >
          </div>
        </div>
        <div class="cc-body-1 mt-3 msa-table-holder">
          <a href="view-inventory.php" class="tsp-item">
            <div class="tsp-item-dp-holder">
              <img
                src="/images/solar_box-linear.svg"
                class="mw-100 h-auto"
                width="20"
                height="20"
                alt="box"
              />
            </div>
            <div class="tsp-item-cntnt-holder-1">
              <p class="text-3 tsp-item-title-1">Product F</p>
              <p class="tsp-item-title-2">#30021 &nbsp;431 kg</p>
            </div>
            <div class="tsp-item-cntnt-holder-2 text-end">
              <p class="text-3 text-end">$4,321</p>
            </div>
          </a>
          <a href="view-inventory.php" class="tsp-item">
            <div class="tsp-item-dp-holder">
              <img
                src="/images/solar_box-linear.svg"
                class="mw-100 h-auto"
                width="20"
                height="20"
                alt="box"
              />
            </div>
            <div class="tsp-item-cntnt-holder-1">
              <p class="text-3 tsp-item-title-1">Product G</p>
              <p class="tsp-item-title-2">#30021 &nbsp;431 kg</p>
            </div>
            <div class="tsp-item-cntnt-holder-2 text-end">
              <p class="text-3 text-end">$4,321</p>
            </div>
          </a>
          <a href="view-inventory.php" class="tsp-item">
            <div class="tsp-item-dp-holder">
              <img
                src="/images/solar_box-linear.svg"
                class="mw-100 h-auto"
                width="20"
                height="20"
                alt="box"
              />
            </div>
            <div class="tsp-item-cntnt-holder-1">
              <p class="text-3 tsp-item-title-1">Product K</p>
              <p class="tsp-item-title-2">#30021 &nbsp;431 kg</p>
            </div>
            <div class="tsp-item-cntnt-holder-2 text-end">
              <p class="text-3 text-end">$4,321</p>
            </div>
          </a>
          <a href="view-inventory.php" class="tsp-item">
            <div class="tsp-item-dp-holder">
              <img
                src="/images/solar_box-linear.svg"
                class="mw-100 h-auto"
                width="20"
                height="20"
                alt="box"
              />
            </div>
            <div class="tsp-item-cntnt-holder-1">
              <p class="text-3 tsp-item-title-1">Product H</p>
              <p class="tsp-item-title-2">#30021 &nbsp;431 kg</p>
            </div>
            <div class="tsp-item-cntnt-holder-2 text-end">
              <p class="text-3 text-end">$4,321</p>
            </div>
          </a>
          <a href="view-inventory.php" class="tsp-item">
            <div class="tsp-item-dp-holder">
              <img
                src="/images/solar_box-linear.svg"
                class="mw-100 h-auto"
                width="20"
                height="20"
                alt="box"
              />
            </div>
            <div class="tsp-item-cntnt-holder-1">
              <p class="text-3 tsp-item-title-1">Product G</p>
              <p class="tsp-item-title-2">#30021 &nbsp;431 kg</p>
            </div>
            <div class="tsp-item-cntnt-holder-2 text-end">
              <p class="text-3 text-end">$4,321</p>
            </div>
          </a>
        </div>
      </div>
    </div>
    <div class="col-4 mb-4">
      <div class="card rounded-4 p-3 h-100">
        <div class="card-header-1 row align-items-center">
          <div class="col-8">
            <p class="title-2">Driver Performance</p>
          </div>
          <div class="col-4">
            <a
              href="drivers.php"
              class="btn-blue-bordered-1 border-0 rounded-pill py-2 px-3 d-table ms-auto me-0"
              >View All</a
            >
          </div>
        </div>
        <div class="cc-body-1 mt-3 msa-table-holder">
          <a href="driver-details.php" class="drper-item">
            <div class="drper-item-dp-holder">
              <img
                src="/images/dp-1.webp"
                class="object-fit-cover w-100 h-100"
                width="40"
                height="40"
                alt="Mike Wilson"
              />
            </div>
            <div class="drper-item-cntnt-holder-1">
              <p class="text-3 drper-item-title-1">Mike Wilson</p>
              <p class="drper-item-title-2">8.5 hrs online</p>
            </div>
            <div class="drper-item-cntnt-holder-2 text-end">
              <p class="text-3 text-end">120 deliveries</p>
              <p class="drper-item-title-2">$1,234 collected</p>
            </div>
          </a>
          <a href="driver-details.php" class="drper-item">
            <div class="drper-item-dp-holder">
              <img
                src="/images/dp-2.webp"
                class="object-fit-cover w-100 h-100"
                width="40"
                height="40"
                alt="John Henry"
              />
            </div>
            <div class="drper-item-cntnt-holder-1">
              <p class="text-3 drper-item-title-1">John Henry</p>
              <p class="drper-item-title-2">2.6 hrs online</p>
            </div>
            <div class="drper-item-cntnt-holder-2 text-end">
              <p class="text-3 text-end">130 deliveries</p>
              <p class="drper-item-title-2">$1,201 collected</p>
            </div>
          </a>
          <a href="driver-details.php" class="drper-item">
            <div class="drper-item-dp-holder">
              <img
                src="/images/dp-3.webp"
                class="object-fit-cover w-100 h-100"
                width="40"
                height="40"
                alt="Noah John"
              />
            </div>
            <div class="drper-item-cntnt-holder-1">
              <p class="text-3 drper-item-title-1">Noah John</p>
              <p class="drper-item-title-2">1.4 hrs online</p>
            </div>
            <div class="drper-item-cntnt-holder-2 text-end">
              <p class="text-3 text-end">104 deliveries</p>
              <p class="drper-item-title-2">$1,056 collected</p>
            </div>
          </a>
          <a href="driver-details.php" class="drper-item">
            <div class="drper-item-dp-holder">
              <img
                src="/images/dp-4.webp"
                class="object-fit-cover w-100 h-100"
                width="40"
                height="40"
                alt="Walliam Jackson"
              />
            </div>
            <div class="drper-item-cntnt-holder-1">
              <p class="text-3 drper-item-title-1">Walliam Jackson</p>
              <p class="drper-item-title-2">3 hrs online</p>
            </div>
            <div class="drper-item-cntnt-holder-2 text-end">
              <p class="text-3 text-end">98 deliveries</p>
              <p class="drper-item-title-2">$1,654 collected</p>
            </div>
          </a>
          <a href="driver-details.php" class="drper-item">
            <div class="drper-item-dp-holder">
              <img
                src="/images/user-placeholder.webp"
                class="object-fit-cover w-100 h-100"
                width="40"
                height="40"
                alt="Jackson"
              />
            </div>
            <div class="drper-item-cntnt-holder-1">
              <p class="text-3 drper-item-title-1">Jackson</p>
              <p class="drper-item-title-2">1.5 hrs online</p>
            </div>
            <div class="drper-item-cntnt-holder-2 text-end">
              <p class="text-3 text-end">115 deliveries</p>
              <p class="drper-item-title-2">$2,546 collected</p>
            </div>
          </a>
        </div>
      </div>
    </div>
    <div class="col-4 mb-4">
      <div class="card rounded-4 p-3 h-100">
        <div class="card-header-1 row align-items-center">
          <div class="col-8">
            <p class="title-2">New Clients</p>
          </div>
          <div class="col-4">
            <a
              href="all-clients.php"
              class="btn-blue-bordered-1 border-0 rounded-pill py-2 px-3 d-table ms-auto me-0"
              >View All</a
            >
          </div>
        </div>
        <div class="cc-body-1 mt-3 msa-table-holder">
          <a href="client-details.php" class="newcli-item">
            <div class="newcli-item-dp-holder">
              <img
                src="/images/user-placeholder.webp"
                class="object-fit-cover w-100 h-100"
                width="40"
                height="40"
                alt="John Smith"
              />
            </div>
            <div class="newcli-item-cntnt-holder-1">
              <p class="text-3 newcli-item-title-1">John Smith</p>
              <p class="newcli-item-title-2">2 days ago</p>
            </div>
            <div class="newcli-item-cntnt-holder-2 text-end">
              <p class="text-3 text-end">
                <i class="fas fa-chevron-right"></i>
              </p>
            </div>
          </a>
          <a href="client-details.php" class="newcli-item">
            <div class="newcli-item-dp-holder">
              <img
                src="/images/dp-4.webp"
                class="object-fit-cover w-100 h-100"
                width="40"
                height="40"
                alt="Paul Corbett"
              />
            </div>
            <div class="newcli-item-cntnt-holder-1">
              <p class="text-3 newcli-item-title-1">Paul Corbett</p>
              <p class="newcli-item-title-2">2 days ago</p>
            </div>
            <div class="newcli-item-cntnt-holder-2 text-end">
              <p class="text-3 text-end">
                <i class="fas fa-chevron-right"></i>
              </p>
            </div>
          </a>
          <a href="client-details.php" class="newcli-item">
            <div class="newcli-item-dp-holder">
              <img
                src="/images/dp-1.webp"
                class="object-fit-cover w-100 h-100"
                width="40"
                height="40"
                alt="James Doe"
              />
            </div>
            <div class="newcli-item-cntnt-holder-1">
              <p class="text-3 newcli-item-title-1">James Doe</p>
              <p class="newcli-item-title-2">2 days ago</p>
            </div>
            <div class="newcli-item-cntnt-holder-2 text-end">
              <p class="text-3 text-end">
                <i class="fas fa-chevron-right"></i>
              </p>
            </div>
          </a>
          <a href="client-details.php" class="newcli-item">
            <div class="newcli-item-dp-holder">
              <img
                src="/images/dp-3.webp"
                class="object-fit-cover w-100 h-100"
                width="40"
                height="40"
                alt="Julius Nava"
              />
            </div>
            <div class="newcli-item-cntnt-holder-1">
              <p class="text-3 newcli-item-title-1">Julius Nava</p>
              <p class="newcli-item-title-2">2 days ago</p>
            </div>
            <div class="newcli-item-cntnt-holder-2 text-end">
              <p class="text-3 text-end">
                <i class="fas fa-chevron-right"></i>
              </p>
            </div>
          </a>
          <a href="client-details.php" class="newcli-item">
            <div class="newcli-item-dp-holder">
              <img
                src="/images/dp-4.webp"
                class="object-fit-cover w-100 h-100"
                width="40"
                height="40"
                alt="William Boncatto"
              />
            </div>
            <div class="newcli-item-cntnt-holder-1">
              <p class="text-3 newcli-item-title-1">William Boncatto</p>
              <p class="newcli-item-title-2">2 days ago</p>
            </div>
            <div class="newcli-item-cntnt-holder-2 text-end">
              <p class="text-3 text-end">
                <i class="fas fa-chevron-right"></i>
              </p>
            </div>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  layout: 'dashboard',
  
  beforeCreate() {
    this.$store.commit('page/updateTitle', 'Dashboard');
  },
  data() {
    return {
      dashchart1options: {
        series: [{ name: 'Total Revenue', data: [350, 415, 269, 300, 289, 300, 431] }],
        chart: { type: 'area', height: 150, animations: { enabled: false }, zoom: { enabled: false }, toolbar: { show: false }, padding: { top: 0, right: 0, bottom: 0, left: 0 } },
        grid: { padding: { top: 0, right: -10, bottom: -10, left: -10 }, show: false },
        dataLabels: { enabled: false },
        stroke: { curve: 'straight', width: 1 },
        colors: ['#9266F7'],
        fill: { type: 'gradient', gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.5, gradientToColors: ['#9266F7'], inverseColors: false, opacityFrom: 1, opacityTo: 1, stops: [0, 100], colorStops: [{ offset: 0, color: '#C5ACFF', opacity: 1 }, { offset: 100, color: '#D4C1FF', opacity: 1 }] } },
        tooltip: { y: { formatter: val => '$' + val } },
        labels: ['1 Feb 2025', '2 Feb 2025', '3 Feb 2025', '4 Feb 2025', '5 Feb 2025', '6 Feb 2025', '7 Feb 2025'],
        xaxis: { labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
        yaxis: { min: 0, max: 450, labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
        title: { text: undefined },
        subtitle: { text: undefined },
        legend: { show: false }
      },
      dashchart2options: {
        series: [{ name: 'Total Expenses', data: [350, 415, 269, 300, 289, 300, 431] }],
        chart: { type: 'area', height: 150, animations: { enabled: false }, zoom: { enabled: false }, toolbar: { show: false }, padding: { top: 0, right: 0, bottom: 0, left: 0 } },
        grid: { padding: { top: 0, right: -10, bottom: -10, left: -10 }, show: false },
        dataLabels: { enabled: false },
        stroke: { curve: 'straight', width: 1 },
        colors: ['#1EBBAA'],
        fill: { type: 'gradient', gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.5, gradientToColors: ['#1EBBAA'], inverseColors: false, opacityFrom: 1, opacityTo: 1, stops: [0, 100], colorStops: [{ offset: 0, color: '#7CE8DC', opacity: 1 }, { offset: 100, color: '#ADFCF3', opacity: 1 }] } },
        tooltip: { y: { formatter: val => '$' + val } },
        labels: ['1 Feb 2025', '2 Feb 2025', '3 Feb 2025', '4 Feb 2025', '5 Feb 2025', '6 Feb 2025', '7 Feb 2025'],
        xaxis: { labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
        yaxis: { min: 0, max: 450, labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
        title: { text: undefined },
        subtitle: { text: undefined },
        legend: { show: false }
      },
      dashchart3options: {
        series: [{ name: 'Received Collections', data: [350, 415, 269, 300, 289, 300, 431] }],
        chart: { type: 'area', height: 150, animations: { enabled: false }, zoom: { enabled: false }, toolbar: { show: false }, padding: { top: 0, right: 0, bottom: 0, left: 0 } },
        grid: { padding: { top: 0, right: -10, bottom: -10, left: -10 }, show: false },
        dataLabels: { enabled: false },
        stroke: { curve: 'straight', width: 1 },
        colors: ['#36B4EC'],
        fill: { type: 'gradient', gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.5, gradientToColors: ['#36B4EC'], inverseColors: false, opacityFrom: 1, opacityTo: 1, stops: [0, 100], colorStops: [{ offset: 0, color: '#7BD6FE', opacity: 1 }, { offset: 100, color: '#ACE5FF', opacity: 1 }] } },
        tooltip: { y: { formatter: val => '$' + val } },
        labels: ['1 Feb 2025', '2 Feb 2025', '3 Feb 2025', '4 Feb 2025', '5 Feb 2025', '6 Feb 2025', '7 Feb 2025'],
        xaxis: { labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
        yaxis: { min: 0, max: 450, labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
        title: { text: undefined },
        subtitle: { text: undefined },
        legend: { show: false }
      },
      dashchart4options: {
        series: [{ name: 'Unpaid Collections', data: [350, 415, 269, 300, 289, 300, 431] }],
        chart: { type: 'area', height: 150, animations: { enabled: false }, zoom: { enabled: false }, toolbar: { show: false }, padding: { top: 0, right: 0, bottom: 0, left: 0 } },
        grid: { padding: { top: 0, right: -10, bottom: -10, left: -10 }, show: false },
        dataLabels: { enabled: false },
        stroke: { curve: 'straight', width: 1 },
        colors: ['#FBD53F'],
        fill: { type: 'gradient', gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.5, gradientToColors: ['#FBD53F'], inverseColors: false, opacityFrom: 1, opacityTo: 1, stops: [0, 100], colorStops: [{ offset: 0, color: '#FFE88B', opacity: 1 }, { offset: 100, color: '#FFF0B6', opacity: 1 }] } },
        tooltip: { y: { formatter: val => '$' + val } },
        labels: ['1 Feb 2025', '2 Feb 2025', '3 Feb 2025', '4 Feb 2025', '5 Feb 2025', '6 Feb 2025', '7 Feb 2025'],
        xaxis: { labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
        yaxis: { min: 0, max: 450, labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
        title: { text: undefined },
        subtitle: { text: undefined },
        legend: { show: false }
      },
      dashchart5options: {
        series: [{ name: 'Total Orders', data: [350, 415, 269, 300, 289, 300, 431] }],
        chart: { type: 'area', height: 150, animations: { enabled: false }, zoom: { enabled: false }, toolbar: { show: false }, padding: { top: 0, right: 0, bottom: 0, left: 0 } },
        grid: { padding: { top: 0, right: -10, bottom: -10, left: -10 }, show: false },
        dataLabels: { enabled: false },
        stroke: { curve: 'straight', width: 1 },
        colors: ['#0066FF'],
        fill: { type: 'gradient', gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.5, gradientToColors: ['#0066FF'], inverseColors: false, opacityFrom: 1, opacityTo: 1, stops: [0, 100], colorStops: [{ offset: 0, color: '#5297FF', opacity: 1 }, { offset: 100, color: '#AFCFFF', opacity: 1 }] } },
        tooltip: { y: { formatter: val => val } }, // No $ prefix for orders
        labels: ['1 Feb 2025', '2 Feb 2025', '3 Feb 2025', '4 Feb 2025', '5 Feb 2025', '6 Feb 2025', '7 Feb 2025'],
        xaxis: { labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
        yaxis: { min: 0, max: 450, labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
        title: { text: undefined },
        subtitle: { text: undefined },
        legend: { show: false }
      },
      dashchart6options: {
        series: [{ name: 'Total Deliveries', data: [350, 415, 269, 300, 289, 300, 431] }],
        chart: { type: 'area', height: 150, animations: { enabled: false }, zoom: { enabled: false }, toolbar: { show: false }, padding: { top: 0, right: 0, bottom: 0, left: 0 } },
        grid: { padding: { top: 0, right: -10, bottom: -10, left: -10 }, show: false },
        dataLabels: { enabled: false },
        stroke: { curve: 'straight', width: 1 },
        colors: ['#4CAF50'],
        fill: { type: 'gradient', gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.5, gradientToColors: ['#4CAF50'], inverseColors: false, opacityFrom: 1, opacityTo: 1, stops: [0, 100], colorStops: [{ offset: 0, color: '#61BB64', opacity: 1 }, { offset: 100, color: '#8EEC91', opacity: 1 }] } },
        tooltip: { y: { formatter: val => val } }, // No $ prefix for deliveries
        labels: ['1 Feb 2025', '2 Feb 2025', '3 Feb 2025', '4 Feb 2025', '5 Feb 2025', '6 Feb 2025', '7 Feb 2025'],
        xaxis: { labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
        yaxis: { min: 0, max: 450, labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
        title: { text: undefined },
        subtitle: { text: undefined },
        legend: { show: false }
      },
      dashchart7options: {
        series: [{ name: 'Total Inventory', data: [350, 415, 269, 300, 289, 300, 431] }],
        chart: { type: 'area', height: 150, animations: { enabled: false }, zoom: { enabled: false }, toolbar: { show: false }, padding: { top: 0, right: 0, bottom: 0, left: 0 } },
        grid: { padding: { top: 0, right: -10, bottom: -10, left: -10 }, show: false },
        dataLabels: { enabled: false },
        stroke: { curve: 'straight', width: 1 },
        colors: ['#841F65'],
        fill: { type: 'gradient', gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.5, gradientToColors: ['#841F65'], inverseColors: false, opacityFrom: 1, opacityTo: 1, stops: [0, 100], colorStops: [{ offset: 0, color: '#A04D87', opacity: 1 }, { offset: 100, color: '#BC8FAE', opacity: 1 }] } },
        tooltip: { y: { formatter: val => val + ' kg' } },
        labels: ['1 Feb 2025', '2 Feb 2025', '3 Feb 2025', '4 Feb 2025', '5 Feb 2025', '6 Feb 2025', '7 Feb 2025'],
        xaxis: { labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
        yaxis: { min: 0, max: 450, labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
        title: { text: undefined },
        subtitle: { text: undefined },
        legend: { show: false }
      },
      dashchart8options: {
        series: [{ name: 'Total Clients', data: [350, 415, 269, 300, 289, 300, 431] }],
        chart: { type: 'area', height: 150, animations: { enabled: false }, zoom: { enabled: false }, toolbar: { show: false }, padding: { top: 0, right: 0, bottom: 0, left: 0 } },
        grid: { padding: { top: 0, right: -10, bottom: -10, left: -10 }, show: false },
        dataLabels: { enabled: false },
        stroke: { curve: 'straight', width: 1 },
        colors: ['#F41482'],
        fill: { type: 'gradient', gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.5, gradientToColors: ['#F41482'], inverseColors: false, opacityFrom: 1, opacityTo: 1, stops: [0, 100], colorStops: [{ offset: 0, color: '#FF58AA', opacity: 1 }, { offset: 100, color: '#FF7ABB', opacity: 1 }] } },
        tooltip: { y: { formatter: val => val } }, // No $ prefix for clients
        labels: ['1 Feb 2025', '2 Feb 2025', '3 Feb 2025', '4 Feb 2025', '5 Feb 2025', '6 Feb 2025', '7 Feb 2025'],
        xaxis: { labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
        yaxis: { min: 0, max: 450, labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
        title: { text: undefined },
        subtitle: { text: undefined },
        legend: { show: false }
      },
      avorderschart1options: {
        series: [
          {
            name: 'Spending',
            data: [121, 85, 136, 50, 102, 61, 21, 44, 32, 109, 115, 9, 73, 99, 25, 33, 96, 14, 118, 58, 5, 11, 42, 86, 77, 135, 89, 67, 3, 123]
          },
          {
            name: 'Quantity',
            data: [111, 137, 52, 31, 122, 94, 127, 72, 83, 86, 59, 116, 33, 63, 136, 60, 95, 123, 65, 77, 91, 56, 115, 90, 36, 110, 109, 39, 45, 44]
          },
          {
            name: 'Collection',
            data: [88, 73, 45, 93, 72, 117, 95, 54, 60, 91, 100, 46, 58, 83, 74, 63, 101, 84, 68, 116, 119, 48, 110, 81, 67, 90, 53, 89, 41, 61]
          }
        ],
        colors: ['#00B159', '#0066FF', '#FF9800'],
        chart: {
          type: 'bar',
          height: 450,
          stacked: true,
          animations: { enabled: false },
          toolbar: { show: false }
        },
        plotOptions: {
          bar: {
            horizontal: false,
            dataLabels: { position: 'none' }
          }
        },
        dataLabels: { enabled: false },
        yaxis: {
          labels: { show: true },
          min: 0,
          max: 340,
          stepSize: 68
        },
        xaxis: {
          categories: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
          title: {
            text: 'Days',
            style: {
              fontSize: '13px',
              fontWeight: '600',
              fontFamily: 'Montserrat, serif',
              color: '#000000'
            }
          }
        },
        legend: {
          position: 'top',
          horizontalAlign: 'right',
          markers: { shape: 'circle' },
          itemMargin: { horizontal: 15 },
          fontFamily: 'Montserrat, serif',
          fontSize: '15px',
          fontWeight: 500,
          labels: { colors: '#3F4753' },
          formatter: function(seriesName, opts) {
            let customValues = ['($2,345)', '(43 kg)', '($3,234)']
            return `${seriesName} ${customValues[opts.seriesIndex]}`
          }
        },
        fill: { opacity: 1 }
      },


      driverschart1options: {
        series: [
          { name: 'Online', data: [23, 37, 14, 28, 32, 11, 19] },
          { name: 'Offline', data: [15, 38, 27, 22, 31, 11, 19] }
        ],
        chart: {
          type: 'bar',
          height: 450,
          animations: { enabled: false },
          zoom: { enabled: false },
          toolbar: { show: false }
        },
        colors: ['#00B159', '#F44336'],
        plotOptions: {
          bar: {
            horizontal: false,
            columnWidth: '35%',
            borderRadius: 0,
            borderRadiusApplication: 'end'
          }
        },
        dataLabels: { enabled: false },
        stroke: { show: true, width: 5, colors: ['transparent'] },
        xaxis: { categories: ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
        fill: { opacity: 1 },
        legend: {
          position: 'top',
          horizontalAlign: 'right',
          markers: { shape: 'circle' },
          itemMargin: { horizontal: 15 },
          fontFamily: 'Montserrat, serif',
          fontSize: '15px',
          fontWeight: 500,
          labels: { colors: '#3F4753' },
          formatter: function(seriesName, opts) {
            let customValues = ['(32)', '(23)']
            return `${seriesName} ${customValues[opts.seriesIndex]}`
          }
        }
      },
      dashchartstat2options: {
        series: [30, 15, 17, 18, 20],
        chart: { height: 450, type: 'pie' },
        labels: ['Delivered', 'In-progress', 'Roll-over', 'Pending', 'Cancelled'],
        colors: ['#00B159', '#FF9800', '#8C9018', '#0066FF', '#F44336'],
        fill: { opacity: 1 },
        stroke: { width: 1, colors: undefined },
        yaxis: { show: false },
        legend: { show: false },
        dataLabels: {
          enabled: true,
          formatter: function(val, opts) {
            const label = opts.w.globals.labels[opts.seriesIndex]
            return `${val.toFixed(0)}%\n${label}`
          },
          style: {
            fontSize: '14px',
            fontWeight: 'bold',
            colors: ['#ffffff'],
            textAlign: 'center'
          },
          dropShadow: { enabled: true, top: 1, left: 1, blur: 1, opacity: 0.5 }
        },
        plotOptions: {
          pie: {
            dataLabels: { offset: -20, minAngleToShowLabel: 10 }
          }
        }
      }
     
    }
  },
  mounted() {
    if (process.client) { // Ensure this runs only on the client side
      const ApexCharts = require('apexcharts')

      // Render all charts
      const dashchart1 = new ApexCharts(document.querySelector('#dashchart1'), this.dashchart1options)
      dashchart1.render()

      const dashchart2 = new ApexCharts(document.querySelector('#dashchart2'), this.dashchart2options)
      dashchart2.render()

      const dashchart3 = new ApexCharts(document.querySelector('#dashchart3'), this.dashchart3options)
      dashchart3.render()

      const dashchart4 = new ApexCharts(document.querySelector('#dashchart4'), this.dashchart4options)
      dashchart4.render()

      const dashchart5 = new ApexCharts(document.querySelector('#dashchart5'), this.dashchart5options)
      dashchart5.render()

      const dashchart6 = new ApexCharts(document.querySelector('#dashchart6'), this.dashchart6options)
      dashchart6.render()

      const dashchart7 = new ApexCharts(document.querySelector('#dashchart7'), this.dashchart7options)
      dashchart7.render()

      const dashchart8 = new ApexCharts(document.querySelector('#dashchart8'), this.dashchart8options)
      dashchart8.render()

      const avorderschart1 = new ApexCharts(document.querySelector('#avorderschart1'), this.avorderschart1options)
      avorderschart1.render()

      // Render Drivers Status Chart
      const driverschart1 = new ApexCharts(document.querySelector('#driverschart1'), this.driverschart1options)
      driverschart1.render()

      // Render Deliveries Chart
      const dashchartstat2 = new ApexCharts(document.querySelector('#dashchartstat2'), this.dashchartstat2options)
      dashchartstat2.render()
    }
  }
};
</script>
