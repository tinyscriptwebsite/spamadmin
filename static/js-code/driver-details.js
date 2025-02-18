$(document).on("click", ".co-actions-nav", function () {
  $(this).siblings(".co-actions").show();
  $(this).hide();
});
$(document).on("click", ".co-actions-closer", function () {
  $(this).parents(".co-actions").siblings(".co-actions-nav").show();
  $(this).parents(".co-actions").hide();
});
$(document).on("click", ".dis-edit-opener", function (event) {
  event.stopPropagation();
  if ($(this).parents("[class*='slider']").length > 0) {
    $(this)
      .parents("[class*='slider']")
      .find("[class*='closer']")
      .trigger("click");
  }
  setTimeout(() => {
    $(".crm-right-area").addClass("overflow-hidden");
    $(".dis-edit-slider").addClass("active");
    $("body").append("<div class='backdrop'></div>");
  }, 150);
});
$(document).on("click", ".dis-edit-closer", function () {
  $(".crm-right-area").removeClass("overflow-hidden");
  $(".dis-edit-slider").removeClass("active");
  $(".backdrop").fadeOut();
});
$(document).on("click", ".de-h-co-actions-nav", function () {
  $(this).parent().siblings(".de-h-co-actions-holder").show();
  $(this).hide();
});
$(document).on("click", ".de-h-co-actions-closer", function () {
  $(this)
    .parents(".de-h-co-actions-holder")
    .siblings()
    .find(".de-h-co-actions-nav")
    .show();
  $(this).parents(".de-h-co-actions-holder").hide();
});
$(document).on("click", ".di-opener", function (event) {
  event.stopPropagation();
  $(".crm-right-area").addClass("overflow-hidden");
  $(".di-slider").addClass("active");
  $("body").append("<div class='backdrop'></div>");
});
$(document).on("click", ".di-opener2", function (event) {
  event.stopPropagation();
  $(".crm-right-area").addClass("overflow-hidden");
  $(".di-slider2").addClass("active");
  $("body").append("<div class='backdrop'></div>");
});
$(document).on("click", ".di-closer", function () {
  $(".crm-right-area").removeClass("overflow-hidden");
  $(".di-slider").removeClass("active");
  $(".backdrop").fadeOut();
  setTimeout(() => {
    $(".backdrop").remove();
  }, 350);
  $(".chat-closer").trigger("click");
});
$(document).on("click", ".di-closer2", function () {
  $(".crm-right-area").removeClass("overflow-hidden");
  $(".di-slider2").removeClass("active");
  $(".backdrop").fadeOut();
  setTimeout(() => {
    $(".backdrop").remove();
  }, 350);
  $(".chat-closer").trigger("click");
});
$(document).on("click", ".ao-analytics-opener", function (event) {
  event.stopPropagation();
  var aochartsID = $(this).attr("data-id");
  $(".crm-right-area").addClass("overflow-hidden");
  $(aochartsID).addClass("active");
  $("body").append("<div class='backdrop'></div>");
});
$(document).on("click", ".charts-closer", function () {
  $(".crm-right-area").removeClass("overflow-hidden");
  $(".charts-slider-1").removeClass("active");
  $(".backdrop").fadeOut();
  setTimeout(() => {
    $(".backdrop").remove();
  }, 350);
});
$(document).on("click", ".slider-1-opener", function (event) {
  event.stopPropagation();
  var slider1ID = $(this).attr("data-id");
  $(".crm-right-area").addClass("overflow-hidden");
  $(slider1ID).addClass("active");
  $("body").append("<div class='backdrop'></div>");
});
$(document).on("click", ".slider-1-closer", function () {
  $(".crm-right-area").removeClass("overflow-hidden");
  $(".slider-1").removeClass("active");
  $(".backdrop").fadeOut();
  setTimeout(() => {
    $(".backdrop").remove();
  }, 100);
});
$(document).on("click", ".rollover-opener", function (event) {
  event.stopPropagation();
  $(".crm-right-area").addClass("overflow-hidden");
  $(".rollover-slider").addClass("active");
  $("body").append("<div class='backdrop'></div>");
});
$(document).on("click", ".rollover-closer", function () {
  $(".crm-right-area").removeClass("overflow-hidden");
  $(".rollover-slider").removeClass("active");
  $(".backdrop").fadeOut();
});
$(document).on("click", ".inorderchatopener", function () {
  if ($(".chat-slider").hasClass("active")) {
    $(".chat-closer").trigger("click");
  } else {
    $(".chat-closer").trigger("click");
    var thisparentwidth = $(this)
      .parents(".di-slider,.di-slider2")
      .outerWidth();
    $(".chat-slider").css({ right: thisparentwidth });
    $(".chat-slider").addClass("active");
  }
});
$(document).on("click", ".chat-closer", function () {
  $(".chat-slider").css({ right: "0px" });
  $(".chat-slider").removeClass("active");
});
$(document).on("click", function (event) {
  if (
    !$(event.target).closest(
      ".di-slider,.di-slider2,.chat-slider,.select2-dropdown,.dis-edit-slider,.charts-slider-1,.rollover-slider,.slider-1"
    ).length
  ) {
    $(
      ".di-closer,.di-closer2,.chat-closer,.dis-edit-closer,.charts-closer,.rollover-closer,.slider-1-closer"
    ).trigger("click");
  }
});
$(document).on("click", ".sus-dr-btn", function () {
  $(this).parent().siblings(".oi-dr-sus-rsnsholder").removeClass("d-none");
  $(this).addClass("d-none");
});
$(document).on("click", ".cancel-sus-dr-btn", function () {
  $(this).parents(".oi-dr-sus-rsnsholder").addClass("d-none");
  $(this)
    .parents(".oi-dr-sus-rsnsholder")
    .siblings()
    .find(".sus-dr-btn")
    .removeClass("d-none");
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
  var quantityText = $(this)
    .siblings(".oi-oq-quantity")
    .clone()
    .children()
    .remove()
    .end()
    .text()
    .trim();
  $(this).siblings(".oi-oq-changer").removeClass("d-none");
  $(this).siblings(".oi-oq-changer").find("input").val(quantityText);
  $(this).siblings(".oi-oq-quantity").addClass("d-none");
  $(this).find("i").toggleClass("fa-pencil").toggleClass("fa-check");
  $(this).addClass("oi-oq-submit");
});
$(document).on("click", ".oi-oq-submit", function () {
  var quantityTextinput = $(this)
    .siblings(".oi-oq-changer")
    .find("input")
    .val();
  $(this)
    .siblings(".oi-oq-quantity")
    .contents()
    .filter(function () {
      return this.nodeType === 3; // Only text nodes
    })
    .replaceWith(quantityTextinput); // Replace the text content with new value
  var quantityMeasure = $(this)
    .siblings(".oi-oq-changer")
    .find("select option:selected")
    .val();
  $(this).siblings(".oi-oq-quantity").removeClass("d-none");
  $(this)
    .siblings(".oi-oq-quantity")
    .find(".oi-oq-measure")
    .text(quantityMeasure);
  $(this).siblings(".oi-oq-changer").addClass("d-none");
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

//dob1
$("#dob1").daterangepicker({
  singleDatePicker: true,
  showDropdowns: true,
});

$("#dob1").on("show.daterangepicker", function () {
  $(".daterangepicker").on("click", function (event) {
    event.stopPropagation(); // Stop propagation to body click handler
  });
});
$("#discountry,#disprovince").select2({
  dropdownCssClass: "oi-select2-dropdown",
});
//ddperformance1
var ddperformance1options = {
  series: [
    {
      name: "Deliveries",
      data: [
        121, 85, 136, 50, 102, 61, 21, 44, 32, 109, 115, 9, 73, 99, 25, 33, 96,
        14, 118, 58, 5, 11, 42, 86, 77, 135, 89, 67, 3, 123,
      ],
    },
    {
      name: "Receivable",
      data: [
        111, 137, 52, 31, 122, 94, 127, 72, 83, 86, 59, 116, 33, 63, 136, 60,
        95, 123, 65, 77, 91, 56, 115, 90, 36, 110, 109, 39, 45, 44,
      ],
    },
    {
      name: "Unpaid Collection",
      data: [
        88, 73, 45, 93, 72, 117, 95, 54, 60, 91, 100, 46, 58, 83, 74, 63, 101,
        84, 68, 116, 119, 48, 110, 81, 67, 90, 53, 89, 41, 61,
      ],
    },
    {
      name: "Received Collection",
      data: [
        121, 85, 136, 50, 102, 61, 21, 44, 32, 109, 115, 9, 73, 99, 25, 33, 96,
        14, 118, 58, 5, 11, 42, 86, 77, 135, 89, 67, 3, 123,
      ],
    },
    {
      name: "Average Deliveries/Day",
      data: [
        111, 137, 52, 31, 122, 94, 127, 72, 83, 86, 59, 116, 33, 63, 136, 60,
        95, 123, 65, 77, 91, 56, 115, 90, 36, 110, 109, 39, 45, 44,
      ],
    },
    {
      name: "Product Sold",
      data: [
        88, 73, 45, 93, 72, 117, 95, 54, 60, 91, 100, 46, 58, 83, 74, 63, 101,
        84, 68, 116, 119, 48, 110, 81, 67, 90, 53, 89, 41, 61,
      ],
    },
  ],
  colors: ["#00B159", "#0066FF", "#FF9800", "#00FFB7", "#00D0FF", "#F44336"],
  chart: {
    type: "bar",
    height: 450,
    stacked: true,
    toolbar: {
      show: false,
    },
  },
  plotOptions: {
    bar: {
      horizontal: false,
      dataLabels: {
        position: "none", // Remove any bar labels
      },
    },
  },
  dataLabels: {
    enabled: false, // Completely remove data labels
  },
  yaxis: {
    labels: {
      show: true,
    },
    min: 0,
    stepSize: 100,
  },
  xaxis: {
    categories: [
      01, 02, 03, 04, 05, 06, 07, 08, 09, 10, 11, 12, 13, 14, 15, 16, 17, 18,
      19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
    ],
  },
  legend: {
    position: "top", // Top position
    horizontalAlign: "center", // Align to the right
    markers: {
      shape: "circle", // Circular legend markers
    },
    itemMargin: {
      horizontal: 5,
    },
    fontFamily: "Montserrat, serif",
    fontSize: "15px", // Custom font size
    fontWeight: 500, // Custom font weight
    labels: {
      colors: "#3F4753", // Custom font color
    },
    formatter: function (seriesName, opts) {
      // Append custom text to each series name
      let customValues = [
        "(2,345)",
        "($25,000)",
        "($1,400)",
        "($3,400)",
        "(8)",
        "(400 kg)",
      ]; // Define your custom values
      return `${seriesName} ${customValues[opts.seriesIndex]}`;
    },
  },
  fill: {
    opacity: 1,
  },
};
var ddperformance1 = new ApexCharts(
  document.querySelector("#ddperformance1"),
  ddperformance1options
);
ddperformance1.render();

//dcharttoday
var dcharttodayoptions = {
  chart: {
    type: "bar",
    width: "100%",
    height: 260, // Increased height to allow space for legend
    toolbar: {
      show: false, // Disable the toolbar
    },
  },
  fill: {
    opacity: 1,
  },
  series: [
    {
      data: [1100, 800],
    },
  ],
  labels: ["Today", "Yesterday"],
  colors: ["#0066FF", "#FF9800"],
  plotOptions: {
    bar: {
      columnWidth: "45%",
      distributed: true,
      dataLabels: {
        position: "top", // Position the labels on top of the bars
      },
      borderRadius: 4, // Add rounded corners to the top of the bars
      borderRadiusApplication: "end", // Apply the radius only to the top edges
    },
  },
  dataLabels: {
    enabled: true,
    offsetY: -20, // Move the labels above the bars
    style: {
      fontSize: "12px",
      fontWeight: "700",
      colors: ["#0066FF", "#FF9800"], // Customize label color
    },
  },
  markers: {
    size: 6,
  },
  yaxis: {
    labels: {
      show: true,
    },
    min: 0,
    max: 1200,
  },
  xaxis: {
    categories: ["Today", "Yesterday"],
    labels: {
      show: true,
    },
  },
  grid: {
    show: true,
    borderColor: "#C2C6CE",
    strokeDashArray: 2,
  },
  legend: {
    show: false,
  },
  tooltip: {
    y: {
      title: {
        formatter: (seriesName) => "Delivered:",
      },
    },
  },
};
const ddcharttodayIds = [
  "#dcharttoday",
  "#todcharttoday",
  "#tsadcharttoday",
  "#psqdcharttoday",
  "#apdcharttoday",
  "#psdcharttoday",
];
ddcharttodayIds.forEach((id) => {
  var dcharttoday = new ApexCharts(
    document.querySelector(id),
    dcharttodayoptions
  );
  dcharttoday.render();
});

//dcharttm
var dcharttmoptions = {
  chart: {
    type: "bar",
    width: "100%",
    height: 260, // Increased height to allow space for legend
    toolbar: {
      show: false, // Disable the toolbar
    },
  },
  fill: {
    opacity: 1,
  },
  series: [
    {
      data: [1100, 800],
    },
  ],
  labels: ["This Month", "Last Month"],
  colors: ["#0066FF", "#FF9800"],
  plotOptions: {
    bar: {
      columnWidth: "45%",
      distributed: true,
      dataLabels: {
        position: "top", // Position the labels on top of the bars
      },
      borderRadius: 4, // Add rounded corners to the top of the bars
      borderRadiusApplication: "end", // Apply the radius only to the top edges
    },
  },
  dataLabels: {
    enabled: true,
    offsetY: -20, // Move the labels above the bars
    style: {
      fontSize: "12px",
      fontWeight: "700",
      colors: ["#0066FF", "#FF9800"], // Customize label color
    },
  },
  markers: {
    size: 6,
  },
  yaxis: {
    labels: {
      show: true,
    },
    min: 0,
    max: 1200,
  },
  xaxis: {
    categories: ["This Month", "Last Month"],
    labels: {
      show: true,
    },
  },
  grid: {
    show: true,
    borderColor: "#C2C6CE",
    strokeDashArray: 2,
  },
  legend: {
    show: false,
  },
  tooltip: {
    y: {
      title: {
        formatter: (seriesName) => "Delivered:",
      },
    },
  },
};
const dcharttmIds = [
  "#dcharttm",
  "#todcharttm",
  "#tsadcharttm",
  "#psqdcharttm",
  "#apdcharttm",
  "#psdcharttm",
];
dcharttmIds.forEach((id) => {
  var dcharttm = new ApexCharts(document.querySelector(id), dcharttmoptions);
  dcharttm.render();
});

//dchartlm
var dchartlmoptions = {
  chart: {
    type: "bar",
    width: "100%",
    height: 260, // Increased height to allow space for legend
    toolbar: {
      show: false, // Disable the toolbar
    },
  },
  fill: {
    opacity: 1,
  },
  series: [
    {
      data: [1100, 800],
    },
  ],
  labels: ["Last Month", "November 2024"],
  colors: ["#0066FF", "#FF9800"],
  plotOptions: {
    bar: {
      columnWidth: "45%",
      distributed: true,
      dataLabels: {
        position: "top", // Position the labels on top of the bars
      },
      borderRadius: 4, // Add rounded corners to the top of the bars
      borderRadiusApplication: "end", // Apply the radius only to the top edges
    },
  },
  dataLabels: {
    enabled: true,
    offsetY: -20, // Move the labels above the bars
    style: {
      fontSize: "12px",
      fontWeight: "700",
      colors: ["#0066FF", "#FF9800"], // Customize label color
    },
  },
  markers: {
    size: 6,
  },
  yaxis: {
    labels: {
      show: true,
    },
    min: 0,
    max: 1200,
  },
  xaxis: {
    categories: ["Last Month", "November 2024"],
    labels: {
      show: true,
    },
  },
  grid: {
    show: true,
    borderColor: "#C2C6CE",
    strokeDashArray: 2,
  },
  legend: {
    show: false,
  },
  tooltip: {
    y: {
      title: {
        formatter: (seriesName) => "Delivered:",
      },
    },
  },
};
const dchartlmIds = [
  "#dchartlm",
  "#todchartlm",
  "#tsadchartlm",
  "#psqdchartlm",
  "#apdchartlm",
  "#psdchartlm",
];
dchartlmIds.forEach((id) => {
  var dchartlm = new ApexCharts(document.querySelector(id), dchartlmoptions);
  dchartlm.render();
});
function inmapchat(el) {
  event.stopPropagation();
  if ($(".chat-slider").hasClass("active")) {
    $(".chat-closer").trigger("click");
  } else {
    $(".chat-closer").trigger("click");
    $(".chat-slider").addClass("active");
  }
  $("body").append("<div class='backdrop'></div>");
}
/*========================================================================================
                                        * POSTAL CODE ON MAP *
        ========================================================================================*/

function initCardMap(cardElement) {
  const mapElement = cardElement.querySelector("#map");
  const inputElement = cardElement.querySelector(".postal-input");
  let map = new google.maps.Map(mapElement, {
    zoom: 17,
    center: { lat: 43.6532, lng: -79.3832 }, // Default center (Canada example)
  });
  let polygon = null;

  inputElement.addEventListener("input", function () {
    const postalCode = inputElement.value.trim();
    if (postalCode.length < 3) return;

    const geocoder = new google.maps.Geocoder();
    geocoder.geocode({ address: postalCode }, (results, status) => {
      if (status === "OK" && results.length > 0) {
        const result = results[0];
        map.setCenter(result.geometry.location);

        if (polygon) {
          polygon.setMap(null);
        }

        // Handle boundary coordinates for accurate highlight
        if (result.geometry.bounds) {
          const ne = result.geometry.bounds.getNorthEast();
          const sw = result.geometry.bounds.getSouthWest();

          // Request exact geometry boundaries for more accuracy
          const coords = [
            { lat: ne.lat(), lng: ne.lng() },
            { lat: ne.lat(), lng: sw.lng() },
            { lat: sw.lat(), lng: sw.lng() },
            { lat: sw.lat(), lng: ne.lng() },
          ];

          polygon = new google.maps.Polygon({
            paths: coords,
            strokeColor: "#FF0000",
            strokeOpacity: 0.8,
            strokeWeight: 2,
            fillColor: "#FF0000",
            fillOpacity: 0.2,
          });
          polygon.setMap(map);
        }
      }
    });
  });
}

document
  .querySelectorAll(".card-container")
  .forEach((card) => initCardMap(card));

document
  .querySelector(".postal-area-adder-1")
  .addEventListener("click", function () {
    const newCard = document.createElement("div");
    newCard.classList.add("card-container");
    newCard.innerHTML = `
                <div class="card rounded-4 p-3 shadow-none border mt-3">
                    <div class="form-group mb-3">
                        <label class="fw-medium opacity-50 mb-1">Area Code</label>
                        <input type="text" class="form-control shadow-none postal-input" placeholder="Enter Postal code" />
                    </div>
                    <div id="map" class="map-container"></div>
                    <button class="remove-btn-1 map-card-remover-1"><i class="fas fa-times"></i></button>
                </div>
            `;
    document.querySelector("#cards-container").appendChild(newCard);
    initCardMap(newCard);

    newCard
      .querySelector(".map-card-remover-1")
      .addEventListener("click", function () {
        newCard.remove();
      });
  });
