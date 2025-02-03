<template>
    <div class="row">                
                <div class="col-3 mb-4">
                    <div class="form-group position-relative search-input-group">
                        <input type="text" class="form-control shadow-none search-input" placeholder="Search...">
                        <img src="/images/Icon-search.svg" width="15" height="16" alt="🔍" class="search-input-icon"/>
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
                            <option value="2" data-dp="/images/dp-2.webp" data-status="offline">Driver 2</option>
                            <option value="1" data-dp="/images/dp-1.webp" data-status="online">Driver 1</option>
                            <option value="3" data-dp="/images/dp-3.webp" data-status="online">Driver 3</option>
                            <option value="4" data-dp="/images/dp-4.webp" data-status="online">Driver 4</option>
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
                <!-- <?php /* <div class="col-4 mb-4">
                    <div class="card rounded-4 p-3">
                        <div class="card-header-1 row">
                            <div class="card-header-img-holder col-2">
                                <img alt="chart" class="d-block mw-100 h-auto" src="/images/in-progress-deliveries-icon-1.webp" width="60" height="60">
                            </div>
                            <div class="card-header-cntnt-holder col-10 ps-0">
                                <p class="card-header-text-1 text-orange-1">Delivery In-progress Today</p>
                                <div class="row align-items-center mt-1">
                                    <div class="col-6">
                                        <p class="title-1">503</p>
                                    </div>
                                    <div class="col-6 text-end">
                                        <p class="card-header-text-2 text-green-1">+22%</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-4 mb-4">
                    <div class="card rounded-4 p-3">
                        <div class="card-header-1 row">
                            <div class="card-header-img-holder col-2">
                                <img alt="chart" class="d-block mw-100 h-auto" src="/images/in-progress-deliveries-icon-1.webp" width="60" height="60">
                            </div>
                            <div class="card-header-cntnt-holder col-10 ps-0">
                                <p class="card-header-text-1 text-orange-1">Delivery In-progress This Month</p>
                                <div class="row align-items-center mt-1">
                                    <div class="col-6">
                                        <p class="title-1">9,825</p>
                                    </div>
                                    <div class="col-6 text-end">
                                        <p class="card-header-text-2 text-green-1">+22%</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-4 mb-4">
                    <div class="card rounded-4 p-3">
                        <div class="card-header-1 row">
                            <div class="card-header-img-holder col-2">
                                <img alt="chart" class="d-block mw-100 h-auto" src="/images/in-progress-deliveries-icon-1.webp" width="60" height="60">
                            </div>
                            <div class="card-header-cntnt-holder col-10 ps-0">
                                <p class="card-header-text-1 text-orange-1">Delivery In-progress Last Month</p>
                                <div class="row align-items-center mt-1">
                                    <div class="col-6">
                                        <p class="title-1">7,825</p>
                                    </div>
                                    <div class="col-6 text-end">
                                        <p class="card-header-text-2 text-red-1">-12%</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div> */ ?> -->
                <div class="col-12 mb-4">
                    <div class="card rounded-4 overflow-hidden">
                        <div class="map-holder-1 position-relative">
                            <div id="map" class="dmap-1 w-100"></div>
                            <div class="map-holder-1-info-holder-1 rounded-top-4 rounded-bottom-0 p-2">
                                <div class="row gx-2">
                                    <div class="col-4">
                                        <div class="card rounded-3 px-3 py-2 charts-slider-1-opener" onclick="$('#d-stat-today-tab').trigger('click');">
                                            <div class="card-header-1 row align-items-center">
                                                <div class="card-header-img-holder col-8 d-inline-flex align-items-center">
                                                    <p class="fw-semibold text-orange-1 d-flex align-items-center"><img alt="chart" class="d-block mw-100 h-auto me-2" src="/images/in-progress-deliveries-icon-1.webp" width="30" height="30"> Today</p>
                                                </div>
                                                <div class="card-header-cntnt-holder col-4 text-end">
                                                    <p class="title-1">503 <span class="card-header-text-2 text-green-1 ms-1">+22%</span></p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-4">
                                        <div class="card rounded-3 px-3 py-2 charts-slider-1-opener" onclick="$('#d-stat-tm-tab').trigger('click');">
                                            <div class="card-header-1 row align-items-center">
                                                <div class="card-header-img-holder col-8 d-inline-flex align-items-center">
                                                    <p class="fw-semibold text-orange-1 d-flex align-items-center"><img alt="chart" class="d-block mw-100 h-auto me-2" src="/images/in-progress-deliveries-icon-1.webp" width="30" height="30"> This Month</p>
                                                </div>
                                                <div class="card-header-cntnt-holder col-4 text-end">
                                                    <p class="title-1">9,825 <span class="card-header-text-2 text-green-1 ms-1">+22%</span></p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-4">
                                        <div class="card rounded-3 px-3 py-2 charts-slider-1-opener" onclick="$('#d-stat-lm-tab').trigger('click');">
                                            <div class="card-header-1 row align-items-center">
                                                <div class="card-header-img-holder col-8 d-inline-flex align-items-center">
                                                    <p class="fw-semibold text-orange-1 d-flex align-items-center"><img alt="chart" class="d-block mw-100 h-auto me-2" src="/images/in-progress-deliveries-icon-1.webp" width="30" height="30"> Last Month</p>
                                                </div>
                                                <div class="card-header-cntnt-holder col-4 text-end">
                                                    <p class="title-1">7,825 <span class="card-header-text-2 text-red-1 ms-1">-12%</span></p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="map-holder-1-info-holder-2">
                                <div class="map-holder-1-info-holder-2-item mb-1 dr-on-map-toggle-1 active" data-toggle="Online">
                                    <div class="map-holder-1-info-holder-2-item-dp-holder">
                                        <img src="/images/online-icon-1.webp" width="40" height="40" alt="online" class="d-block mw-100 h-auto me-3">
                                    </div>
                                    <div class="map-holder-1-info-holder-2-item-cntn-holder">
                                        <p class="fw-semibold">Online Drivers <strong class="fw-extrabold">925</strong></p>
                                    </div>
                                </div>
                                <div class="map-holder-1-info-holder-2-item mb-1 dr-on-map-toggle-1 active" data-toggle="Offline">
                                    <div class="map-holder-1-info-holder-2-item-dp-holder">
                                        <img src="/images/offline-icon-1.webp" width="40" height="40" alt="offline" class="d-block mw-100 h-auto me-3">
                                    </div>
                                    <div class="map-holder-1-info-holder-2-item-cntn-holder">
                                        <p class="fw-semibold">Offline Drivers <strong class="fw-extrabold">67</strong></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-12">
                    <div class="card rounded-4 p-3 h-100">
                        <div class="cc-body-1 ad-to-table-holder pd-to-table-holder">
                            <table id="ad-to-table" class="display nowrap orders-table ad-to-table">
                                <thead>
                                    <tr>
                                        <th>Driver</th>
                                        <th>Device</th>
                                        <th>Address</th>
                                        <th>Quantity</th>
                                        <th>Price</th>
                                        <th>Status</th>
                                        <th>Date</th>
                                        <th>Time</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><p class="order-id-text-1">John Henry</p></td>
                                        <td>Samsung Galaxy 10</td>
                                        <td>
                                            <a href="javascript:" class="text-black fw-semibold text-decoration-underline mb-1 d-table">#302012</a>
                                            <a href="javascript:" class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75">Client name</a>
                                            123 Main Street, Toronto, ON M5J 2N8, Canada
                                        </td>
                                        <td>320 gm</td>
                                        <td>
                                            <p>$121.00</p>
                                            <p class="text-orange-1">$21.00</p>
                                        </td>
                                        <td><span class="badge badge-green-1">Online</span></td>
                                        <td>15 Jan 2025 Today</td>
                                        <td>Approximate 11:30 pm</td>
                                        <td>
                                            <div class="list-actions">
                                                <a href="javascript:" class="di-opener list-action-1" title="View"><i class="fas fa-eye"></i></a>
                                                <a href="javascript:" data-bs-toggle="modal" data-bs-target="#orderdeletemodal" class="list-action-1 text-red-1" title="Delete"><i class="fas fa-trash-alt"></i></a>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><p class="order-id-text-1">Noah John</p></td>
                                        <td>Google Pixels</td>
                                        <td>
                                            <a href="javascript:" class="text-black fw-semibold text-decoration-underline mb-1 d-table">#302012</a>
                                            <a href="javascript:" class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75">Client name</a>
                                            123 Main Street, Toronto, ON M5J 2N8, Canada
                                        </td>
                                        <td>120 gm</td>
                                        <td>
                                            <p>$590.00</p>
                                            <p class="text-orange-1">$90.00</p>
                                        </td>
                                        <td><span class="badge badge-red-1">Offline</span></td>
                                        <td>14 Jan 2025 Yesterday</td>
                                        <td>Approximate 2:34 pm</td>
                                        <td>
                                            <div class="list-actions">
                                                <a href="javascript:" class="di-opener list-action-1" title="View"><i class="fas fa-eye"></i></a>
                                                <a href="javascript:" data-bs-toggle="modal" data-bs-target="#orderdeletemodal" class="list-action-1 text-red-1" title="Delete"><i class="fas fa-trash-alt"></i></a>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><p class="order-id-text-1">Walliam Jackson</p></td>
                                        <td>Samsung Galaxy S22+</td>
                                        <td>
                                            <a href="javascript:" class="text-black fw-semibold text-decoration-underline mb-1 d-table">#302012</a>
                                            <a href="javascript:" class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75">Client name</a>
                                            123 Main Street, Toronto, ON M5J 2N8, Canada
                                        </td>
                                        <td>325 gm</td>
                                        <td>
                                            <p>$125.00</p>
                                            <p class="text-orange-1">$25.00</p>
                                        </td>
                                        <td><span class="badge badge-green-1">Online</span></td>
                                        <td>12 Jan 2025</td>
                                        <td>Delivered At 3:00 pm</td>
                                        <td>
                                            <div class="list-actions">
                                                <a href="javascript:" class="di-opener list-action-1" title="View"><i class="fas fa-eye"></i></a>
                                                <a href="javascript:" data-bs-toggle="modal" data-bs-target="#orderdeletemodal" class="list-action-1 text-red-1" title="Delete"><i class="fas fa-trash-alt"></i></a>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><p class="order-id-text-1">Jackson</p></td>
                                        <td>Motorola Moto G 5G</td>
                                        <td>
                                            <a href="javascript:" class="text-black fw-semibold text-decoration-underline mb-1 d-table">#302012</a>
                                            <a href="javascript:" class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75">Client name</a>
                                            123 Main Street, Toronto, ON M5J 2N8, Canada
                                        </td>
                                        <td>453 gm</td>
                                        <td>
                                            <p>$348.00</p>
                                            <p class="text-orange-1">$48.00</p>
                                        </td>
                                        <td><span class="badge badge-green-1">Online</span></td>
                                        <td>4 Jan 2025</td>
                                        <td>Delivered At 11:00 am</td>
                                        <td>
                                            <div class="list-actions">
                                                <a href="javascript:" class="di-opener list-action-1" title="View"><i class="fas fa-eye"></i></a>
                                                <a href="javascript:" data-bs-toggle="modal" data-bs-target="#orderdeletemodal" class="list-action-1 text-red-1" title="Delete"><i class="fas fa-trash-alt"></i></a>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><p class="order-id-text-1">Noah John</p></td>
                                        <td>Sony Xperia 1 VI</td>
                                        <td>
                                            <a href="javascript:" class="text-black fw-semibold text-decoration-underline mb-1 d-table">#302012</a>
                                            <a href="javascript:" class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75">Client name</a>
                                            123 Main Street, Toronto, ON M5J 2N8, Canada
                                        </td>
                                        <td>678 gm</td>
                                        <td>
                                            <p>$607.00</p>
                                            <p class="text-orange-1">$60.00</p>
                                        </td>
                                        <td><span class="badge badge-green-1">Online</span></td>
                                        <td>21 Dec 2024</td>
                                        <td>Cancelled At 9:00 am</td>
                                        <td>
                                            <div class="list-actions">
                                                <a href="javascript:" class="di-opener list-action-1" title="View"><i class="fas fa-eye"></i></a>
                                                <a href="javascript:" data-bs-toggle="modal" data-bs-target="#orderdeletemodal" class="list-action-1 text-red-1" title="Delete"><i class="fas fa-trash-alt"></i></a>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><p class="order-id-text-1">John Henry</p></td>
                                        <td>Samsung Galaxy 10</td>
                                        <td>
                                            <a href="javascript:" class="text-black fw-semibold text-decoration-underline mb-1 d-table">#302012</a>
                                            <a href="javascript:" class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75">Client name</a>
                                            123 Main Street, Toronto, ON M5J 2N8, Canada
                                        </td>
                                        <td>320 gm</td>
                                        <td>
                                            <p>$121.00</p>
                                            <p class="text-orange-1">$21.00</p>
                                        </td>
                                        <td><span class="badge badge-green-1">Online</span></td>
                                        <td>15 Jan 2025 Today</td>
                                        <td>Approximate 11:30 pm</td>
                                        <td>
                                            <div class="list-actions">
                                                <a href="javascript:" class="di-opener list-action-1" title="View"><i class="fas fa-eye"></i></a>
                                                <a href="javascript:" data-bs-toggle="modal" data-bs-target="#orderdeletemodal" class="list-action-1 text-red-1" title="Delete"><i class="fas fa-trash-alt"></i></a>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><p class="order-id-text-1">Noah John</p></td>
                                        <td>Google Pixels</td>
                                        <td>
                                            <a href="javascript:" class="text-black fw-semibold text-decoration-underline mb-1 d-table">#302012</a>
                                            <a href="javascript:" class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75">Client name</a>
                                            123 Main Street, Toronto, ON M5J 2N8, Canada
                                        </td>
                                        <td>120 gm</td>
                                        <td>
                                            <p>$590.00</p>
                                            <p class="text-orange-1">$90.00</p>
                                        </td>
                                        <td><span class="badge badge-red-1">Offline</span></td>
                                        <td>14 Jan 2025 Yesterday</td>
                                        <td>Approximate 2:34 pm</td>
                                        <td>
                                            <div class="list-actions">
                                                <a href="javascript:" class="di-opener list-action-1" title="View"><i class="fas fa-eye"></i></a>
                                                <a href="javascript:" data-bs-toggle="modal" data-bs-target="#orderdeletemodal" class="list-action-1 text-red-1" title="Delete"><i class="fas fa-trash-alt"></i></a>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><p class="order-id-text-1">Walliam Jackson</p></td>
                                        <td>Samsung Galaxy S22+</td>
                                        <td>
                                            <a href="javascript:" class="text-black fw-semibold text-decoration-underline mb-1 d-table">#302012</a>
                                            <a href="javascript:" class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75">Client name</a>
                                            123 Main Street, Toronto, ON M5J 2N8, Canada
                                        </td>
                                        <td>325 gm</td>
                                        <td>
                                            <p>$125.00</p>
                                            <p class="text-orange-1">$25.00</p>
                                        </td>
                                        <td><span class="badge badge-green-1">Online</span></td>
                                        <td>12 Jan 2025</td>
                                        <td>Delivered At 3:00 pm</td>
                                        <td>
                                            <div class="list-actions">
                                                <a href="javascript:" class="di-opener list-action-1" title="View"><i class="fas fa-eye"></i></a>
                                                <a href="javascript:" data-bs-toggle="modal" data-bs-target="#orderdeletemodal" class="list-action-1 text-red-1" title="Delete"><i class="fas fa-trash-alt"></i></a>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><p class="order-id-text-1">Jackson</p></td>
                                        <td>Motorola Moto G 5G</td>
                                        <td>
                                            <a href="javascript:" class="text-black fw-semibold text-decoration-underline mb-1 d-table">#302012</a>
                                            <a href="javascript:" class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75">Client name</a>
                                            123 Main Street, Toronto, ON M5J 2N8, Canada
                                        </td>
                                        <td>453 gm</td>
                                        <td>
                                            <p>$121.00</p>
                                            <p class="text-orange-1">$21.00</p>
                                        </td>
                                        <td><span class="badge badge-green-1">Online</span></td>
                                        <td>4 Jan 2025</td>
                                        <td>Delivered At 11:00 am</td>
                                        <td>
                                            <div class="list-actions">
                                                <a href="javascript:" class="di-opener list-action-1" title="View"><i class="fas fa-eye"></i></a>
                                                <a href="javascript:" data-bs-toggle="modal" data-bs-target="#orderdeletemodal" class="list-action-1 text-red-1" title="Delete"><i class="fas fa-trash-alt"></i></a>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><p class="order-id-text-1">Noah John</p></td>
                                        <td>Sony Xperia 1 VI</td>
                                        <td>
                                            <a href="javascript:" class="text-black fw-semibold text-decoration-underline mb-1 d-table">#302012</a>
                                            <a href="javascript:" class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75">Client name</a>
                                            123 Main Street, Toronto, ON M5J 2N8, Canada
                                        </td>
                                        <td>678 gm</td>
                                        <td>
                                            <p>$121.00</p>
                                            <p class="text-orange-1">$21.00</p>
                                        </td>
                                        <td><span class="badge badge-green-1">Online</span></td>
                                        <td>21 Dec 2024</td>
                                        <td>Cancelled At 9:00 am</td>
                                        <td>
                                            <div class="list-actions">
                                                <a href="javascript:" class="di-opener list-action-1" title="View"><i class="fas fa-eye"></i></a>
                                                <a href="javascript:" data-bs-toggle="modal" data-bs-target="#orderdeletemodal" class="list-action-1 text-red-1" title="Delete"><i class="fas fa-trash-alt"></i></a>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><p class="order-id-text-1">John Henry</p></td>
                                        <td>Samsung Galaxy 10</td>
                                        <td>
                                            <a href="javascript:" class="text-black fw-semibold text-decoration-underline mb-1 d-table">#302012</a>
                                            <a href="javascript:" class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75">Client name</a>
                                            123 Main Street, Toronto, ON M5J 2N8, Canada
                                        </td>
                                        <td>320 gm</td>
                                        <td>
                                            <p>$121.00</p>
                                            <p class="text-orange-1">$21.00</p>
                                        </td>
                                        <td><span class="badge badge-green-1">Online</span></td>
                                        <td>15 Jan 2025 Today</td>
                                        <td>Approximate 11:30 pm</td>
                                        <td>
                                            <div class="list-actions">
                                                <a href="javascript:" class="di-opener list-action-1" title="View"><i class="fas fa-eye"></i></a>
                                                <a href="javascript:" data-bs-toggle="modal" data-bs-target="#orderdeletemodal" class="list-action-1 text-red-1" title="Delete"><i class="fas fa-trash-alt"></i></a>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><p class="order-id-text-1">Noah John</p></td>
                                        <td>Google Pixels</td>
                                        <td>
                                            <a href="javascript:" class="text-black fw-semibold text-decoration-underline mb-1 d-table">#302012</a>
                                            <a href="javascript:" class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75">Client name</a>
                                            123 Main Street, Toronto, ON M5J 2N8, Canada
                                        </td>
                                        <td>120 gm</td>
                                        <td>
                                            <p>$121.00</p>
                                            <p class="text-orange-1">$21.00</p>
                                        </td>
                                        <td><span class="badge badge-red-1">Offline</span></td>
                                        <td>14 Jan 2025 Yesterday</td>
                                        <td>Approximate 2:34 pm</td>
                                        <td>
                                            <div class="list-actions">
                                                <a href="javascript:" class="di-opener list-action-1" title="View"><i class="fas fa-eye"></i></a>
                                                <a href="javascript:" data-bs-toggle="modal" data-bs-target="#orderdeletemodal" class="list-action-1 text-red-1" title="Delete"><i class="fas fa-trash-alt"></i></a>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><p class="order-id-text-1">Walliam Jackson</p></td>
                                        <td>Samsung Galaxy S22+</td>
                                        <td>
                                            <a href="javascript:" class="text-black fw-semibold text-decoration-underline mb-1 d-table">#302012</a>
                                            <a href="javascript:" class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75">Client name</a>
                                            123 Main Street, Toronto, ON M5J 2N8, Canada
                                        </td>
                                        <td>325 gm</td>
                                        <td>
                                            <p>$125.00</p>
                                            <p class="text-orange-1">$25.00</p>
                                        </td>
                                        <td><span class="badge badge-green-1">Online</span></td>
                                        <td>12 Jan 2025</td>
                                        <td>Delivered At 3:00 pm</td>
                                        <td>
                                            <div class="list-actions">
                                                <a href="javascript:" class="di-opener list-action-1" title="View"><i class="fas fa-eye"></i></a>
                                                <a href="javascript:" data-bs-toggle="modal" data-bs-target="#orderdeletemodal" class="list-action-1 text-red-1" title="Delete"><i class="fas fa-trash-alt"></i></a>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><p class="order-id-text-1">Jackson</p></td>
                                        <td>Motorola Moto G 5G</td>
                                        <td>
                                            <a href="javascript:" class="text-black fw-semibold text-decoration-underline mb-1 d-table">#302012</a>
                                            <a href="javascript:" class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75">Client name</a>
                                            123 Main Street, Toronto, ON M5J 2N8, Canada
                                        </td>
                                        <td>453 gm</td>
                                        <td>$348.00</td>
                                        <td><span class="badge badge-green-1">Online</span></td>
                                        <td>4 Jan 2025</td>
                                        <td>Delivered At 11:00 am</td>
                                        <td>
                                            <div class="list-actions">
                                                <a href="javascript:" class="di-opener list-action-1" title="View"><i class="fas fa-eye"></i></a>
                                                <a href="javascript:" data-bs-toggle="modal" data-bs-target="#orderdeletemodal" class="list-action-1 text-red-1" title="Delete"><i class="fas fa-trash-alt"></i></a>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><p class="order-id-text-1">Noah John</p></td>
                                        <td>Sony Xperia 1 VI</td>
                                        <td>
                                            <a href="javascript:" class="text-black fw-semibold text-decoration-underline mb-1 d-table">#302012</a>
                                            <a href="javascript:" class="text-black fw-medium text-decoration-underline mb-1 d-table opacity-75">Client name</a>
                                            123 Main Street, Toronto, ON M5J 2N8, Canada
                                        </td>
                                        <td>678 gm</td>
                                        <td>
                                            <p>$121.00</p>
                                            <p class="text-orange-1">$21.00</p>
                                        </td>
                                        <td><span class="badge badge-green-1">Online</span></td>
                                        <td>21 Dec 2024</td>
                                        <td>Cancelled At 9:00 am</td>
                                        <td>
                                            <div class="list-actions">
                                                <a href="javascript:" class="di-opener list-action-1" title="View"><i class="fas fa-eye"></i></a>
                                                <a href="javascript:" data-bs-toggle="modal" data-bs-target="#orderdeletemodal" class="list-action-1 text-red-1" title="Delete"><i class="fas fa-trash-alt"></i></a>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                
            </div>
</template>

<script>
export default {
  layout: 'dashboard',
  beforeCreate() {
    this.$store.commit('page/updateTitle', 'Monitoring / Delivery in Progress');
  },
};
</script>

<style></style>
