var orderTable = new DataTable("#ad-to-table", {
  responsive: true,
  lengthChange: false,
  info: true,
  pageLength: 5,
  language: {
    info: "Showing _START_-_END_ from _TOTAL_",
  },
  columnDefs: [
    // { width: "55%", targets: 0 },
    { targets: -1, orderable: false },
    { width: "17%", targets: 1 },
    // { width: "15%", targets: 2 },
    // { width: "15%", targets: 3 },
    // { responsivePriority: 1, targets: 0 },
    // { responsivePriority: 2, targets: 3 }
  ],
  order: [], // Disable initial sorting
});
$("#to-search").on("keyup", function () {
  var searchValue = $(this).val();
  orderTable.search(searchValue).draw();
});
$(document).on("click", ".to-activity-filter-btn", function () {
  var activity = $(this).text();
  $(".to-activity-filter-btn").removeClass("active");
  $(this).addClass("active");
  if (activity == "All") {
    orderTable.column(5).search("").draw();
  } else {
    orderTable.column(5).search(activity).draw();
  }
});
$(document).on("click", ".to-status-filter-btn", function () {
  var status = $(this).text();
  $(".to-status-filter-btn").removeClass("active");
  $(this).addClass("active");
  if (status == "All") {
    orderTable.column(7).search("").draw();
  } else {
    orderTable.column(7).search(status).draw();
  }
});
$(document).on("click", ".co-actions-nav", function () {
  $(this).siblings(".co-actions").show();
  $(this).hide();
});
$(document).on("click", ".co-actions-closer", function () {
  $(this).parents(".co-actions").siblings(".co-actions-nav").show();
  $(this).parents(".co-actions").hide();
});
$(document).on("click", ".di-opener", function (event) {
  event.stopPropagation();
  $(".crm-right-area").addClass("overflow-hidden");
  $(".di-slider").addClass("active");
  $("body").append("<div class='backdrop'></div>");
});
$(document).on("click", ".di-closer", function () {
  $(".crm-right-area").removeClass("overflow-hidden");
  $(".di-slider").removeClass("active");
  $(".backdrop").fadeOut();
  setTimeout(() => {
    $(".backdrop").remove();
  }, 300);
  $(".chat-closer").trigger("click");
});
$(document).on("click", ".inorderchatopener", function () {
  if ($(".chat-slider").hasClass("active")) {
    $(".chat-closer").trigger("click");
  } else {
    $(".chat-closer").trigger("click");
    if ($(this).parents(".di-slider").length > 0) {
      var thisparentwidth = $(this).parents(".di-slider").outerWidth();
      $(".chat-slider").css({ right: thisparentwidth });
    }
    $(".chat-slider").addClass("active");
  }
});
$(document).on("click", ".chat-closer", function () {
  $(".chat-slider").css({ right: "0px" });
  $(".chat-slider").removeClass("active");
  if (!$(".di-slider").hasClass("active")) {
    $(".backdrop").fadeOut(300, function () {
      $(this).remove();
    });
  }
});
$(document).on("click", function (event) {
  if (!$(event.target).closest(".di-slider,.chat-slider").length) {
    $(".di-closer,.chat-closer").trigger("click");
  }
});
$(document).on("click", ".sus-dr-btn", function () {
  $(".oi-dr-sus-rsnsholder").removeClass("d-none");
  $(this).addClass("d-none");
});
$(document).on("click", ".cancel-sus-dr-btn", function () {
  $(".oi-dr-sus-rsnsholder").addClass("d-none");
  $(".sus-dr-btn").removeClass("d-none");
});
$(document).on("click", ".submit-sus-dr-btn", function () {
  $(".oi-dr-sus-rsnsholder").addClass("d-none");
  $("#oi-dr-sus-alert").removeClass("d-none");
});
$(document).on("click", ".oi-cl-loc-editor", function () {
  var loctext = $(this).parents(".oi-cl-loc").text();
  $(this).parents(".oi-cl-loc").addClass("d-none");
  $(this)
    .parents(".oi-cl-loc")
    .siblings("#oi-cl-loc-edit")
    .removeClass("d-none")
    .addClass("d-flex");
  $(this)
    .parents(".oi-cl-loc")
    .siblings("#oi-cl-loc-edit")
    .find("input")
    .val(loctext);
});
$(document).on("click", ".submit-oi-cl-loc-btn", function () {
  var locninputtext = $(this).siblings("input").val();
  var $oiClLoc = $(this).parents("#oi-cl-loc-edit").siblings(".oi-cl-loc");
  // Replace the text while keeping the editor button
  $oiClLoc
    .contents()
    .filter(function () {
      return this.nodeType === 3; // Only text nodes
    })
    .replaceWith(locninputtext); // Replace the text content with new value
  $(this).parents("#oi-cl-loc-edit").removeClass("d-flex").addClass("d-none");
  $oiClLoc.removeClass("d-none");
});
$(document).on("click", ".oi-oq-editor:not(.oi-oq-submit)", function () {
  var quantityText = $("#oi-oq-quantity")
    .clone()
    .children()
    .remove()
    .end()
    .text()
    .trim();
  $(".oi-oq-changer").removeClass("d-none");
  $(".oi-oq-changer").find("input").val(quantityText);
  $("#oi-oq-quantity").addClass("d-none");
  $(this).find("i").toggleClass("fa-pencil").toggleClass("fa-check");
  $(this).addClass("oi-oq-submit");
});
$(document).on("click", ".oi-oq-submit", function () {
  var quantityTextinput = $(".oi-oq-changer").find("input").val();
  $("#oi-oq-quantity")
    .contents()
    .filter(function () {
      return this.nodeType === 3; // Only text nodes
    })
    .replaceWith(quantityTextinput); // Replace the text content with new value
  var quantityMeasure = $(".oi-oq-changer")
    .find("select option:selected")
    .val();
  $("#oi-oq-quantity").removeClass("d-none");
  $("#oi-oq-quantity").find("#oi-oq-measure").text(quantityMeasure);
  $(".oi-oq-changer").addClass("d-none");
  $(this).find("i").toggleClass("fa-pencil").toggleClass("fa-check");
  $(this).removeClass("oi-oq-submit");
});
$(document).ready(function () {
  $("#drivers-select").select2({
    dropdownCssClass: "oi-select2-dropdown",
    minimumResultsForSearch: Infinity, // Disable search
    templateResult: formatDriver, // Function to format each dropdown item
    templateSelection: formatSelectedDriver, // Function to format the selected item
    escapeMarkup: function (markup) {
      return markup; // Allow HTML in dropdown
    },
  });
  // Function to format dropdown items
  function formatDriver(driver) {
    if (!driver.id) {
      return driver.text; // Return placeholder text for default option
    }
    // Get data attributes for the driver
    const dp = $(driver.element).data("dp");
    const status = $(driver.element).data("status");
    // Define online/offline status classes
    const statusClass = status === "online" ? "text-green-1" : "text-red-1";
    // Build HTML structure
    const markup = `
                    <div class="oi-driver-item" title="${driver.text}">
                        <div class="oi-driver-dp">
                            <img src="${dp}" class="object-fit-cover w-100 h-100" alt="${driver.text}" />
                        </div>
                        <div class="oi-driver-info">
                            <p class="oi-driver-name">${driver.text}</p>
                            <p class="oi-driver-status ${statusClass}">${status}</p>
                        </div>
                    </div>
                `;
    return markup;
  }
  // Function to format the selected item
  function formatSelectedDriver(driver) {
    if (!driver.id) {
      return driver.text; // Return placeholder text for default option
    }
    const dp = $(driver.element).data("dp");
    const status = $(driver.element).data("status");
    const statusClass = status === "online" ? "badge-green-1" : "badge-red-1";
    const markup = `
                    <div class="oi-driver-selected">
                        <p class="di-text-1">${driver.text}</p>
                    </div>
                `;
    $("#oi-dr-dp").attr("src", dp);
    $("#oi-dr-status")
      .removeClass("badge-green-1 badge-red-1")
      .addClass(statusClass);
    $("#oi-dr-status").text(status);
    return markup;
  }
});
$("#headdrivers").select2({
  dropdownCssClass: "oi-select2-dropdown",
  templateResult: function (data) {
    if (!data.id) return data.text; // If no ID (placeholder or search box), just show text

    const dp = $(data.element).data("dp"); // Get DP URL from `data-dp`
    const status = $(data.element).data("status"); // Get status from `data-status`
    const isOnline = status === "online";

    return $(`
                    <div class="oi-driver-item">
                        <div class="oi-driver-dp">
                            <img src="${dp}" class="object-fit-cover w-100 h-100" alt="${
      data.text
    }">
                        </div>
                        <div class="oi-driver-info">
                            <p class="oi-driver-name">${data.text}</p>
                            <p class="oi-driver-status ${
                              isOnline ? "text-green-1" : "text-red-1"
                            }">${isOnline ? "Online" : "Offline"}</p>
                        </div>
                    </div>
                `);
  },
  templateSelection: function (data) {
    if (!data.id) return data.text; // If no ID, just show plain text

    // Display only the driver's name
    return data.text;
  },
  escapeMarkup: function (markup) {
    return markup; // Allow HTML in templates
  },
});

$("#headdtpicker").daterangepicker(
  {
    showDropdowns: true,
    singleDatePicker: false,
    linkedCalendars: true,
    autoUpdateInput: true,
    startDate: moment().startOf("month"), // Set the start date to the beginning of the current month
    endDate: moment().endOf("month"),
    ranges: {
      Today: [moment(), moment()],
      Yesterday: [moment().subtract(1, "days"), moment().subtract(1, "days")],
      "Last 7 Days": [moment().subtract(6, "days"), moment()],
      "Last 30 Days": [moment().subtract(29, "days"), moment()],
      "This Month": [moment().startOf("month"), moment().endOf("month")],
      "Last Month": [
        moment().subtract(1, "month").startOf("month"),
        moment().subtract(1, "month").endOf("month"),
      ],
    },
  },
  headdtpickerCallBack
);
function headdtpickerCallBack(start, end) {
  if (start && end) {
    $("#headdtpicker span").html(
      start.format("MMM D, YYYY") + " - " + end.format("MMM D, YYYY")
    );
  } else {
    $("#headdtpicker span").html("");
  }
}
$("#headdtpicker").on("apply.daterangepicker", function (ev, picker) {
  headdtpickerCallBack(picker.startDate, picker.endDate);
});
$("#headdtpicker").on("cancel.daterangepicker", function (ev, picker) {
  $(this).val("");
  $("#headdtpicker span").html("");
});
// Set the initial state to current month range
$("#headdtpicker span").html(
  moment().startOf("month").format("MMM D, YYYY") +
    " - " +
    moment().endOf("month").format("MMM D, YYYY")
);

// Driver data with name, latitude, longitude, and status
// const drivers = [
//   {
//     name: "John Doe",
//     lat: 43.8355,
//     lng: -79.0898, // Near Kingston Rd
//     activity: "Delivered",
//     status: "Online",
//     icon: "images/car-icon-delivered.png",
//   },
//   {
//     name: "Jane Smith",
//     lat: 43.8382,
//     lng: -79.102, // Near Liverpool Rd
//     activity: "Pending",
//     status: "Offline",
//     icon: "images/car-icon-pending.png",
//   },
//   {
//     name: "Michael Brown",
//     lat: 43.8444,
//     lng: -79.1156, // Near Brock Rd
//     activity: "In-progress",
//     status: "Online",
//     icon: "images/car-icon-in-progress.png",
//   },
//   {
//     name: "Emily Davis",
//     lat: 43.8317,
//     lng: -79.0708, // Near Bayly St
//     activity: "Cancelled",
//     status: "Offline",
//     icon: "images/car-icon-cancelled.png",
//   },
// ];
// Grayscale map style
// const grayscaleStyle = [
//   { elementType: "geometry", stylers: [{ color: "#f5f5f5" }] },
//   { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
//   { elementType: "labels.text.fill", stylers: [{ color: "#616161" }] },
//   { elementType: "labels.text.stroke", stylers: [{ color: "#f5f5f5" }] },
//   {
//     featureType: "administrative.land_parcel",
//     elementType: "labels.text.fill",
//     stylers: [{ color: "#bdbdbd" }],
//   },
//   {
//     featureType: "poi",
//     elementType: "geometry",
//     stylers: [{ color: "#eeeeee" }],
//   },
//   {
//     featureType: "poi",
//     elementType: "labels.text.fill",
//     stylers: [{ color: "#757575" }],
//   },
//   {
//     featureType: "poi.park",
//     elementType: "geometry",
//     stylers: [{ color: "#e5e5e5" }],
//   },
//   {
//     featureType: "poi.park",
//     elementType: "labels.text.fill",
//     stylers: [{ color: "#9e9e9e" }],
//   },
//   {
//     featureType: "road",
//     elementType: "geometry",
//     stylers: [{ color: "#ffffff" }],
//   },
//   {
//     featureType: "road.arterial",
//     elementType: "labels.text.fill",
//     stylers: [{ color: "#757575" }],
//   },
//   {
//     featureType: "road.highway",
//     elementType: "geometry",
//     stylers: [{ color: "#dadada" }],
//   },
//   {
//     featureType: "road.highway",
//     elementType: "labels.text.fill",
//     stylers: [{ color: "#616161" }],
//   },
//   {
//     featureType: "road.local",
//     elementType: "labels.text.fill",
//     stylers: [{ color: "#9e9e9e" }],
//   },
//   {
//     featureType: "transit.line",
//     elementType: "geometry",
//     stylers: [{ color: "#e5e5e5" }],
//   },
//   {
//     featureType: "transit.station",
//     elementType: "geometry",
//     stylers: [{ color: "#eeeeee" }],
//   },
//   {
//     featureType: "water",
//     elementType: "geometry",
//     stylers: [{ color: "#c9c9c9" }],
//   },
//   {
//     featureType: "water",
//     elementType: "labels.text.fill",
//     stylers: [{ color: "#9e9e9e" }],
//   },
// ];
// Initialize the Google Map
// function initMap() {
//   const pickeringCenter = { lat: 43.8352, lng: -79.0891 }; // Center of Pickering
//   const map = new google.maps.Map(document.getElementById("map"), {
//     center: pickeringCenter,
//     zoom: 14, // Zoom level to focus on Pickering
//     styles: grayscaleStyle, // Apply the grayscale style here
//   });

//   let activeInfoWindow = null; // To track the active InfoWindow
//   const onlineMarkers = [];
//   const offlineMarkers = [];
//   const deliveredMarkers = [];
//   const pendingMarkers = [];
//   const inprogressMarkers = [];
//   const cancelledMarkers = [];
//   // Loop through drivers and add markers
//   drivers.forEach((driver) => {
//     const marker = new google.maps.Marker({
//       position: { lat: driver.lat, lng: driver.lng },
//       map: map,
//       title: driver.name,
//       icon: driver.icon, // Set custom marker icon
//     });
//     // Categorize markers
//     if (driver.activity === "Delivered") {
//       deliveredMarkers.push(marker);
//     } else if (driver.activity === "Pending") {
//       pendingMarkers.push(marker);
//     } else if (driver.activity === "In-progress") {
//       inprogressMarkers.push(marker);
//     } else if (driver.activity === "Cancelled") {
//       cancelledMarkers.push(marker);
//     }
//     // Create InfoWindow content
//     let progressBarContent = "";
//     if (driver.activity === "Delivered") {
//       progressBarContent = `<div class="progress-bar rounded-4 bg-green-1" style="width: 100%"></div>`;
//     } else if (driver.activity === "Pending") {
//       progressBarContent = `<div class="progress-bar rounded-4 bg-blue-1" style="width: 0%"></div>`;
//     } else if (driver.activity === "In-progress") {
//       progressBarContent = `<div class="progress-bar rounded-4 bg-orange-1" style="width: 70%"></div>`;
//     } else if (driver.activity === "Cancelled") {
//       progressBarContent = `<div class="progress-bar rounded-4 bg-red-1" style="width: 100%"></div>`;
//     }
//     let progressBarActivity = "";
//     if (driver.activity === "Delivered") {
//       progressBarActivity = `<p class="order-status-text-2 text-green-1">${driver.activity}</p>`;
//     } else if (driver.activity === "Pending") {
//       progressBarActivity = `<p class="order-status-text-2 text-blue-1">${driver.activity}</p>`;
//     } else if (driver.activity === "In-progress") {
//       progressBarActivity = `<p class="order-status-text-2 text-orange-1">${driver.activity}</p>`;
//     } else if (driver.activity === "Cancelled") {
//       progressBarActivity = `<p class="order-status-text-2 text-red-1">${driver.activity}</p>`;
//     }
//     const infoContent = `
//                     <div class="map-popup">
//                         <div class="map-pop-header">
//                             <div class="map-pop-header-left">
//                                 <div class="map-pop-dp-holder">
//                                     <!-- if driver dp available -->
//                                     <img src="/images/dp-1.webp" width="40" height="40" alt="${
//                                       driver.name
//                                     }" class="object-fit-cover w-100 h-100">
//                                     <!-- \/\/ if driver dp not available \/\/ remove comment of below line -->
//                                     <!-- <p class="map-pop-dp-initials">OS</p> -->
//                                 </div>
//                                 <div class="map-pop-cntnt-holder">
//                                     <span class="badge badge-${driver.status.toLowerCase()}-1">${
//       driver.status
//     }</span>
//                                     <p class="map-pop-text-1">${driver.name}</p>
//                                 </div>
//                             </div>
//                             <div class="map-pop-header-right">
//                                 <a href="javascript:" class="map-pop-link-1 inmaporderdopener" onclick="inmaporderdet(this);" title="View Order Details"><i class="fa-solid fa-up-right-from-square"></i></a>
//                                 <a href="javascript:" class="text-link-2 inmapchatopener" title="Chat with Driver" onclick="inmapchat(this);">
//                                     <img src="images/chat-icon.png" width="18" height="18" alt="Chat" class="object-fit-cover w-100 h-100">
//                                 </a>
//                             </div>
//                         </div>
//                         <div class="map-pop-body my-2">
//                             <div class="order-status-bar d-flex justify-content-between">
//                                 <p class="order-status-text-1">ETA: 20 Jan 2025 at 11:00pm</p>
//                                 ${progressBarActivity}
//                             </div>
//                             <div class="progress rounded-4 mt-1" role="progressbar" aria-label="Driver Name 1" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" style="height: 8px">
//                                 ${progressBarContent}
//                             </div>
//                             <p class="order-status-text-1 opacity-75 mt-1">123 Main Street, Toronto, ON M5J 2N8</p>
//                         </div>
//                         <div class="map-pop-footer py-2 border-top">
//                             <p class="map-pop-text-2"><img src="images/solar_box-linear.svg" width="18" alt="Orders" class="me-1">Total Orders (19)</p>
//                             <div class="progress rounded-4 mt-1" role="progressbar" aria-label="Driver Name 1" aria-valuemin="0" aria-valuemax="100" style="height: 15px">
//                                 <div class="progress-bar bg-blue-1 fw-medium" style="width: 50%;font-size: 11px;">10</div>
//                                 <div class="progress-bar bg-orange-1 fw-medium" style="width: 22%;font-size: 11px;">4</div>
//                                 <div class="progress-bar bg-green-1 fw-medium" style="width: 10%;font-size: 11px;">2</div>
//                                 <div class="progress-bar bg-red-1 fw-medium" style="width: 18%;font-size: 11px;">3</div>
//                             </div>
//                             <div class="d-flex flex-wrap mt-1">
//                                 <p class="map-pop-text-3 d-flex align-items-center me-1 flex-grow-1"><span class="d-inline me-1 bg-blue-1" style="width:6px; height:6px; border-radius: 100%"></span> Pending</p>
//                                 <p class="map-pop-text-3 d-flex align-items-center me-1 flex-grow-1"><span class="d-inline me-1 bg-orange-1" style="width:6px; height:6px; border-radius: 100%"></span> In-Progress</p>
//                                 <p class="map-pop-text-3 d-flex align-items-center me-1 flex-grow-1"><span class="d-inline me-1 bg-green-1" style="width:6px; height:6px; border-radius: 100%"></span> Delivered</p>
//                                 <p class="map-pop-text-3 d-flex align-items-center flex-grow-1"><span class="d-inline me-1 bg-red-1" style="width:6px; height:6px; border-radius: 100%"></span> Canceled</p>
//                             </div>
//                         </div>
//                     </div>
//                 `;

//     // Create InfoWindow
//     const infoWindow = new google.maps.InfoWindow({
//       content: infoContent,
//     });

//     // Add event listeners for interactive popups
//     marker.addListener("mouseover", () => {
//       if (activeInfoWindow) {
//         activeInfoWindow.close();
//       }
//       infoWindow.open(map, marker);
//       activeInfoWindow = infoWindow;
//     });

//     marker.addListener("mouseout", () => {
//       // Close only if not hovering over the popup
//       setTimeout(() => {
//         if (infoWindow.getMap()) {
//           const popupElement = document.querySelector(".gm-style-iw");
//           const backdropOpen = document.querySelector(".backdrop"); // Check if slider/backdrop is open
//           if (
//             !popupElement ||
//             (!popupElement.matches(":hover") && !backdropOpen)
//           ) {
//             infoWindow.close();
//             activeInfoWindow = null;
//           }
//         }
//       }, 300);
//     });

//     // Keep popup open on hover and allow interaction
//     google.maps.event.addListener(infoWindow, "domready", () => {
//       const popupElement = document.querySelector(".gm-style-iw");

//       if (popupElement) {
//         // Prevent popup from closing while hovered
//         popupElement.addEventListener("mouseenter", () => {
//           if (activeInfoWindow === infoWindow) {
//             infoWindow.open(map, marker); // Keep popup open
//           }
//         });

//         popupElement.addEventListener("mouseleave", () => {
//           // Do not close if slider/backdrop is open
//           const backdropOpen = document.querySelector(".backdrop");
//           if (!backdropOpen) {
//             infoWindow.close();
//             activeInfoWindow = null;
//           }
//         });

//         // Allow clicks on popup elements to work
//         popupElement.addEventListener("click", (event) => {
//           event.stopPropagation(); // Ensure the map doesn't handle the click
//         });
//       }
//     });

//     // Add event to close popup when clicking elsewhere
//     google.maps.event.addListener(map, "click", () => {
//       if (activeInfoWindow) {
//         infoWindow.close();
//         activeInfoWindow = null;
//       }
//     });
//   });

//   // Toggle Markers on Click
//   document.querySelectorAll(".dr-on-map-toggle-1").forEach((toggleButton) => {
//     toggleButton.addEventListener("click", function () {
//       const toggleValue = this.getAttribute("data-toggle"); // Get toggle value
//       const isActive = this.classList.contains("active"); // Check if active

//       // Hide all markers if active
//       if (isActive) {
//         if (toggleValue === "Online") {
//           onlineMarkers.forEach((marker) => marker.setMap(null));
//         } else if (toggleValue === "Offline") {
//           offlineMarkers.forEach((marker) => marker.setMap(null));
//         }
//         this.classList.remove("active"); // Toggle off
//       } else {
//         // Show markers based on data-toggle value
//         if (toggleValue === "Online") {
//           onlineMarkers.forEach((marker) => marker.setMap(map));
//         } else if (toggleValue === "Offline") {
//           offlineMarkers.forEach((marker) => marker.setMap(map));
//         }
//         this.classList.add("active"); // Toggle on
//       }
//     });
//   });
// }

// Initialize map when the window loads
// window.onload = initMap;
function inmaporderdet(el) {
  $(".crm-right-area").addClass("overflow-hidden");
  $(".di-slider").addClass("active");
  $("body").append("<div class='backdrop'></div>");
}
function inmapchat(el) {
  if ($(".chat-slider").hasClass("active")) {
    $(".chat-closer").trigger("click");
  } else {
    $(".chat-closer").trigger("click");
    $(".chat-slider").addClass("active");
  }
  $("body").append("<div class='backdrop'></div>");
}
