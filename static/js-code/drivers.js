var orderTable = new DataTable("#ad-to-table", {
  responsive: true,
  lengthChange: false,
  info: true,
  pageLength: 7,
  language: {
    info: "Showing _START_-_END_ from _TOTAL_",
  },
  columnDefs: [
    // { width: "55%", targets: 0 },
    { targets: -1, orderable: false },
    // { width: "17%", targets: 1 },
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
  var status = $(this).text().trim(); // Ensure no extra spaces
  $(".to-activity-filter-btn").removeClass("active");
  $(this).addClass("active");
  if (status === "All") {
    orderTable.column(-2).search("").draw();
  } else {
    // Use regex search to match exact status ignoring case or extra spaces
    orderTable
      .column(-2)
      .search("^" + status + "$", true, false)
      .draw();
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
$(document).on("click", ".collection-opener", function (event) {
  event.stopPropagation();
  $(".crm-right-area").addClass("overflow-hidden");
  $(".collection-slider").addClass("active");
  $("body").append("<div class='backdrop'></div>");
});
$(document).on("click", ".collection-closer", function () {
  $(".crm-right-area").removeClass("overflow-hidden");
  $(".collection-slider").removeClass("active");
  $(".backdrop").fadeOut();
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
$(document).on("click", ".dis-add-opener", function (event) {
  event.stopPropagation();
  $(".crm-right-area").addClass("overflow-hidden");
  $(".dis-add-slider").addClass("active");
  $("body").append("<div class='backdrop'></div>");
});
$(document).on("click", ".dis-add-closer", function () {
  $(".crm-right-area").removeClass("overflow-hidden");
  $(".dis-add-slider").removeClass("active");
  $(".backdrop").fadeOut();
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
  console.log(slider1ID)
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
  }, 350);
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

Dropzone.autoDiscover = false;
$("#dlfront,#dlback").dropzone({
  addRemoveLinks: true,
  dictDefaultMessage: "Select your file or drag and drop it here",
  dictInvalidFileType: "Please upload JPG, JPEG, or PNG images only",
  acceptedFiles: "image/jpeg, image/jpg, image/png", // Limit file types
  maxFiles: 1, // Limit the number of files
  maxFilesize: 50, // Limit file size to 255 MB
  thumbnailWidth: 747,
  thumbnailHeight: 452,
  success: function (file, response) {
    console.log("File Upload Success");
  },
  removedfile: function (file) {
    console.log("File Remove Success");

    var _ref;
    return (_ref = file.previewElement) != null
      ? _ref.parentNode.removeChild(file.previewElement)
      : void 0;
  },
  init: function () {
    this.on("addedfile", function (file) {
      // Remove previously uploaded file if it exists
      if (this.files.length > 1) {
        this.removeFile(this.files[0]); // Remove the first file
      }
    });
  },
});

$(document).on("click", function (event) {
  if (
    !$(event.target).closest(
      ".di-slider,.charts-slider-1,.dis-add-slider,.collection-slider,.rollover-slider,.slider-1,.daterangepicker,.dropzone, .dz-preview, .dz-clickable,.dz-hidden-input,.map-card-remover-1"
    ).length
  ) {
    $(
      ".di-closer,.charts-closer,.collection-closer,.rollover-closer,.dis-add-closer,.slider-1-closer"
    ).trigger("click");
  }
});

$(document).on("click", ".d-stat-pills .nav-link", function () {
  var navlinkText = $(this).text();
  $(this)
    .parents(".charts-slider-1")
    .find("#charts-title-1-period")
    .text(navlinkText);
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
$("#discountry,#disprovince").select2({
  dropdownCssClass: "oi-select2-dropdown",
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
const dcharttodayIds = [
  "#dcharttoday",
  "#todcharttoday",
  "#tsadcharttoday",
  "#psqdcharttoday",
];
dcharttodayIds.forEach((id) => {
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
];
dchartlmIds.forEach((id) => {
  var dchartlm = new ApexCharts(document.querySelector(id), dchartlmoptions);
  dchartlm.render();
});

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
