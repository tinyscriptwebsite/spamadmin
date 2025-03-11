<template>
  <div class="messages-container">
    <div class="messages-left-section">
      <div class="mls-header">
        <div class="input-group">
          <div class="input-group-text"><i class="fas fa-search"></i></div>
          <input
            type="text"
            class="form-control shadow-none ps-0"
            placeholder="Search chat..."
          />
        </div>
      </div>
      <div class="mls-body">
        <a href="javascript:" class="mls-item online">
          <div class="mls-item-dp-holder">
            <img
              src="images/dp-1.webp"
              width="48"
              height="48"
              alt="Alice Smith"
              class="object-fit-cover w-100 h-100 rounded-circle overflow-hidden"
            />
          </div>
          <div class="mls-item-cntnt-holder">
            <div class="mls-item-cntnt-header">
              <div class="mlsich-left">
                <p class="mls-username">Alice Smith</p>
              </div>
              <div class="mlsich-right">
                <p class="mls-datetime">10:30 am</p>
              </div>
            </div>
            <div class="mls-item-cntnt-footer mt-2">
              <div class="mlsicf-left">
                <p class="mls-text-1">
                  I Just Delivered #12456541427 to the buyer at Dummy Road,
                  Pickering
                </p>
              </div>
              <div class="mlsicf-right">
                <svg
                  width="20"
                  height="13"
                  viewBox="0 0 20 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="d-table ms-auto"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M14.6371 0.697923C15.0628 1.04974 15.1228 1.68006 14.7709 2.10579L6.7309 11.835L6.72848 11.8379C6.5456 12.0575 6.31608 12.2336 6.05661 12.3533C5.79713 12.4731 5.51423 12.5335 5.22848 12.5302C4.93805 12.5266 4.65131 12.4572 4.39152 12.3273C4.21436 12.2388 4 11.9995 3.72937 11.7825L0.210694 8.54425C-0.128376 8.10831 -0.0498421 7.48003 0.386105 7.14096C0.822053 6.80189 1.45033 6.88043 1.7894 7.31637L5.25297 10.4838L13.2292 0.831763C13.581 0.406034 14.2114 0.346113 14.6371 0.697923Z"
                    fill="#0066FF"
                  />
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M19.6371 0.697923C20.0628 1.04974 20.1228 1.68006 19.7709 2.10579L11.7309 11.835L11.7285 11.8379C11.5456 12.0575 11.3161 12.2336 11.0566 12.3533C10.7971 12.4731 10.5142 12.5335 10.2285 12.5302C9.93805 12.5266 9.65131 12.4572 9.39152 12.3273C9.21436 12.2388 9 11.9995 8.72937 11.7825L5.21069 8.54425C4.87162 8.10831 4.95016 7.48003 5.3861 7.14096C5.82205 6.80189 6.45033 6.88043 6.7894 7.31637L10.253 10.4838L18.2292 0.831763C18.581 0.406034 19.2114 0.346113 19.6371 0.697923Z"
                    fill="#0066FF"
                  />
                </svg>
              </div>
            </div>
          </div>
        </a>
        <a href="javascript:" class="mls-item online active">
          <div class="mls-item-dp-holder">
            <img
              src="images/dp-2.webp"
              width="48"
              height="48"
              alt="Sarah Wilson"
              class="object-fit-cover w-100 h-100 rounded-circle overflow-hidden"
            />
          </div>
          <div class="mls-item-cntnt-holder">
            <div class="mls-item-cntnt-header">
              <div class="mlsich-left">
                <p class="mls-username">Sarah Wilson</p>
              </div>
              <div class="mlsich-right">
                <p class="mls-datetime">Yesterday</p>
              </div>
            </div>
            <div class="mls-item-cntnt-footer mt-2">
              <div class="mlsicf-left">
                <p class="mls-text-1">
                  Let me know when you reach at block 225
                </p>
              </div>
              <div class="mlsicf-right">
                <svg
                  width="20"
                  height="13"
                  viewBox="0 0 20 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="d-table ms-auto"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M14.6371 0.697923C15.0628 1.04974 15.1228 1.68006 14.7709 2.10579L6.7309 11.835L6.72848 11.8379C6.5456 12.0575 6.31608 12.2336 6.05661 12.3533C5.79713 12.4731 5.51423 12.5335 5.22848 12.5302C4.93805 12.5266 4.65131 12.4572 4.39152 12.3273C4.21436 12.2388 4 11.9995 3.72937 11.7825L0.210694 8.54425C-0.128376 8.10831 -0.0498421 7.48003 0.386105 7.14096C0.822053 6.80189 1.45033 6.88043 1.7894 7.31637L5.25297 10.4838L13.2292 0.831763C13.581 0.406034 14.2114 0.346113 14.6371 0.697923Z"
                    fill="#575757"
                  />
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M19.6371 0.697923C20.0628 1.04974 20.1228 1.68006 19.7709 2.10579L11.7309 11.835L11.7285 11.8379C11.5456 12.0575 11.3161 12.2336 11.0566 12.3533C10.7971 12.4731 10.5142 12.5335 10.2285 12.5302C9.93805 12.5266 9.65131 12.4572 9.39152 12.3273C9.21436 12.2388 9 11.9995 8.72937 11.7825L5.21069 8.54425C4.87162 8.10831 4.95016 7.48003 5.3861 7.14096C5.82205 6.80189 6.45033 6.88043 6.7894 7.31637L10.253 10.4838L18.2292 0.831763C18.581 0.406034 19.2114 0.346113 19.6371 0.697923Z"
                    fill="#575757"
                  />
                </svg>
              </div>
            </div>
          </div>
        </a>
        <a href="javascript:" class="mls-item offline">
          <div class="mls-item-dp-holder">
            <img
              src="images/dp-3.webp"
              width="48"
              height="48"
              alt="Bob Johnson"
              class="object-fit-cover w-100 h-100 rounded-circle overflow-hidden"
            />
          </div>
          <div class="mls-item-cntnt-holder">
            <div class="mls-item-cntnt-header">
              <div class="mlsich-left">
                <p class="mls-username">Bob Johnson</p>
              </div>
              <div class="mlsich-right">
                <p class="mls-datetime">31/12/2024</p>
              </div>
            </div>
            <div class="mls-item-cntnt-footer mt-2">
              <div class="mlsicf-left">
                <p class="mls-text-1">
                  Let me know when you reach at block 225
                </p>
              </div>
              <div class="mlsicf-right">
                <svg
                  width="15"
                  height="13"
                  viewBox="0 0 15 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="ms-1"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M14.6371 0.697923C15.0628 1.04974 15.1228 1.68006 14.7709 2.10579L6.7309 11.835L6.72848 11.8379C6.5456 12.0575 6.31608 12.2336 6.05661 12.3533C5.79713 12.4731 5.51423 12.5335 5.22848 12.5302C4.93805 12.5266 4.65131 12.4572 4.39152 12.3273C4.21436 12.2388 4 11.9995 3.72937 11.7825L0.210694 8.54425C-0.128376 8.10831 -0.0498421 7.48003 0.386105 7.14096C0.822053 6.80189 1.45033 6.88043 1.7894 7.31637L5.25297 10.4838L13.2292 0.831763C13.581 0.406034 14.2114 0.346113 14.6371 0.697923Z"
                    fill="#575757"
                  />
                </svg>
              </div>
            </div>
          </div>
        </a>
        <a href="javascript:" class="mls-item online">
          <div class="mls-item-dp-holder">
            <img
              src="images/dp-1.webp"
              width="48"
              height="48"
              alt="Alice Smith"
              class="object-fit-cover w-100 h-100 rounded-circle overflow-hidden"
            />
          </div>
          <div class="mls-item-cntnt-holder">
            <div class="mls-item-cntnt-header">
              <div class="mlsich-left">
                <p class="mls-username">Alice Smith</p>
              </div>
              <div class="mlsich-right">
                <p class="mls-datetime">10:30 am</p>
              </div>
            </div>
            <div class="mls-item-cntnt-footer mt-2">
              <div class="mlsicf-left">
                <p class="mls-text-1">
                  I Just Delivered #12456541427 to the buyer at Dummy Road,
                  Pickering
                </p>
              </div>
              <div class="mlsicf-right">
                <svg
                  width="20"
                  height="13"
                  viewBox="0 0 20 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="d-table ms-auto"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M14.6371 0.697923C15.0628 1.04974 15.1228 1.68006 14.7709 2.10579L6.7309 11.835L6.72848 11.8379C6.5456 12.0575 6.31608 12.2336 6.05661 12.3533C5.79713 12.4731 5.51423 12.5335 5.22848 12.5302C4.93805 12.5266 4.65131 12.4572 4.39152 12.3273C4.21436 12.2388 4 11.9995 3.72937 11.7825L0.210694 8.54425C-0.128376 8.10831 -0.0498421 7.48003 0.386105 7.14096C0.822053 6.80189 1.45033 6.88043 1.7894 7.31637L5.25297 10.4838L13.2292 0.831763C13.581 0.406034 14.2114 0.346113 14.6371 0.697923Z"
                    fill="#0066FF"
                  />
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M19.6371 0.697923C20.0628 1.04974 20.1228 1.68006 19.7709 2.10579L11.7309 11.835L11.7285 11.8379C11.5456 12.0575 11.3161 12.2336 11.0566 12.3533C10.7971 12.4731 10.5142 12.5335 10.2285 12.5302C9.93805 12.5266 9.65131 12.4572 9.39152 12.3273C9.21436 12.2388 9 11.9995 8.72937 11.7825L5.21069 8.54425C4.87162 8.10831 4.95016 7.48003 5.3861 7.14096C5.82205 6.80189 6.45033 6.88043 6.7894 7.31637L10.253 10.4838L18.2292 0.831763C18.581 0.406034 19.2114 0.346113 19.6371 0.697923Z"
                    fill="#0066FF"
                  />
                </svg>
              </div>
            </div>
          </div>
        </a>
        <a href="javascript:" class="mls-item online">
          <div class="mls-item-dp-holder">
            <img
              src="images/dp-2.webp"
              width="48"
              height="48"
              alt="Sarah Wilson"
              class="object-fit-cover w-100 h-100 rounded-circle overflow-hidden"
            />
          </div>
          <div class="mls-item-cntnt-holder">
            <div class="mls-item-cntnt-header">
              <div class="mlsich-left">
                <p class="mls-username">Sarah Wilson</p>
              </div>
              <div class="mlsich-right">
                <p class="mls-datetime">Yesterday</p>
              </div>
            </div>
            <div class="mls-item-cntnt-footer mt-2">
              <div class="mlsicf-left">
                <p class="mls-text-1">
                  Let me know when you reach at block 225
                </p>
              </div>
              <div class="mlsicf-right">
                <svg
                  width="20"
                  height="13"
                  viewBox="0 0 20 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="d-table ms-auto"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M14.6371 0.697923C15.0628 1.04974 15.1228 1.68006 14.7709 2.10579L6.7309 11.835L6.72848 11.8379C6.5456 12.0575 6.31608 12.2336 6.05661 12.3533C5.79713 12.4731 5.51423 12.5335 5.22848 12.5302C4.93805 12.5266 4.65131 12.4572 4.39152 12.3273C4.21436 12.2388 4 11.9995 3.72937 11.7825L0.210694 8.54425C-0.128376 8.10831 -0.0498421 7.48003 0.386105 7.14096C0.822053 6.80189 1.45033 6.88043 1.7894 7.31637L5.25297 10.4838L13.2292 0.831763C13.581 0.406034 14.2114 0.346113 14.6371 0.697923Z"
                    fill="#575757"
                  />
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M19.6371 0.697923C20.0628 1.04974 20.1228 1.68006 19.7709 2.10579L11.7309 11.835L11.7285 11.8379C11.5456 12.0575 11.3161 12.2336 11.0566 12.3533C10.7971 12.4731 10.5142 12.5335 10.2285 12.5302C9.93805 12.5266 9.65131 12.4572 9.39152 12.3273C9.21436 12.2388 9 11.9995 8.72937 11.7825L5.21069 8.54425C4.87162 8.10831 4.95016 7.48003 5.3861 7.14096C5.82205 6.80189 6.45033 6.88043 6.7894 7.31637L10.253 10.4838L18.2292 0.831763C18.581 0.406034 19.2114 0.346113 19.6371 0.697923Z"
                    fill="#575757"
                  />
                </svg>
              </div>
            </div>
          </div>
        </a>
        <a href="javascript:" class="mls-item offline">
          <div class="mls-item-dp-holder">
            <img
              src="images/dp-3.webp"
              width="48"
              height="48"
              alt="Bob Johnson"
              class="object-fit-cover w-100 h-100 rounded-circle overflow-hidden"
            />
          </div>
          <div class="mls-item-cntnt-holder">
            <div class="mls-item-cntnt-header">
              <div class="mlsich-left">
                <p class="mls-username">Bob Johnson</p>
              </div>
              <div class="mlsich-right">
                <p class="mls-datetime">31/12/2024</p>
              </div>
            </div>
            <div class="mls-item-cntnt-footer mt-2">
              <div class="mlsicf-left">
                <p class="mls-text-1">
                  Let me know when you reach at block 225
                </p>
              </div>
              <div class="mlsicf-right">
                <svg
                  width="15"
                  height="13"
                  viewBox="0 0 15 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="ms-1"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M14.6371 0.697923C15.0628 1.04974 15.1228 1.68006 14.7709 2.10579L6.7309 11.835L6.72848 11.8379C6.5456 12.0575 6.31608 12.2336 6.05661 12.3533C5.79713 12.4731 5.51423 12.5335 5.22848 12.5302C4.93805 12.5266 4.65131 12.4572 4.39152 12.3273C4.21436 12.2388 4 11.9995 3.72937 11.7825L0.210694 8.54425C-0.128376 8.10831 -0.0498421 7.48003 0.386105 7.14096C0.822053 6.80189 1.45033 6.88043 1.7894 7.31637L5.25297 10.4838L13.2292 0.831763C13.581 0.406034 14.2114 0.346113 14.6371 0.697923Z"
                    fill="#575757"
                  />
                </svg>
              </div>
            </div>
          </div>
        </a>
        <a href="javascript:" class="mls-item offline">
          <div class="mls-item-dp-holder">
            <img
              src="images/dp-3.webp"
              width="48"
              height="48"
              alt="Bob Johnson"
              class="object-fit-cover w-100 h-100 rounded-circle overflow-hidden"
            />
          </div>
          <div class="mls-item-cntnt-holder">
            <div class="mls-item-cntnt-header">
              <div class="mlsich-left">
                <p class="mls-username">Bob Johnson</p>
              </div>
              <div class="mlsich-right">
                <p class="mls-datetime">31/12/2024</p>
              </div>
            </div>
            <div class="mls-item-cntnt-footer mt-2">
              <div class="mlsicf-left">
                <p class="mls-text-1">
                  Let me know when you reach at block 225
                </p>
              </div>
              <div class="mlsicf-right">
                <svg
                  width="15"
                  height="13"
                  viewBox="0 0 15 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="ms-1"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M14.6371 0.697923C15.0628 1.04974 15.1228 1.68006 14.7709 2.10579L6.7309 11.835L6.72848 11.8379C6.5456 12.0575 6.31608 12.2336 6.05661 12.3533C5.79713 12.4731 5.51423 12.5335 5.22848 12.5302C4.93805 12.5266 4.65131 12.4572 4.39152 12.3273C4.21436 12.2388 4 11.9995 3.72937 11.7825L0.210694 8.54425C-0.128376 8.10831 -0.0498421 7.48003 0.386105 7.14096C0.822053 6.80189 1.45033 6.88043 1.7894 7.31637L5.25297 10.4838L13.2292 0.831763C13.581 0.406034 14.2114 0.346113 14.6371 0.697923Z"
                    fill="#575757"
                  />
                </svg>
              </div>
            </div>
          </div>
        </a>
        <a href="javascript:" class="mls-item online">
          <div class="mls-item-dp-holder">
            <img
              src="images/dp-1.webp"
              width="48"
              height="48"
              alt="Alice Smith"
              class="object-fit-cover w-100 h-100 rounded-circle overflow-hidden"
            />
          </div>
          <div class="mls-item-cntnt-holder">
            <div class="mls-item-cntnt-header">
              <div class="mlsich-left">
                <p class="mls-username">Alice Smith</p>
              </div>
              <div class="mlsich-right">
                <p class="mls-datetime">10:30 am</p>
              </div>
            </div>
            <div class="mls-item-cntnt-footer mt-2">
              <div class="mlsicf-left">
                <p class="mls-text-1">
                  I Just Delivered #12456541427 to the buyer at Dummy Road,
                  Pickering
                </p>
              </div>
              <div class="mlsicf-right">
                <svg
                  width="20"
                  height="13"
                  viewBox="0 0 20 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="d-table ms-auto"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M14.6371 0.697923C15.0628 1.04974 15.1228 1.68006 14.7709 2.10579L6.7309 11.835L6.72848 11.8379C6.5456 12.0575 6.31608 12.2336 6.05661 12.3533C5.79713 12.4731 5.51423 12.5335 5.22848 12.5302C4.93805 12.5266 4.65131 12.4572 4.39152 12.3273C4.21436 12.2388 4 11.9995 3.72937 11.7825L0.210694 8.54425C-0.128376 8.10831 -0.0498421 7.48003 0.386105 7.14096C0.822053 6.80189 1.45033 6.88043 1.7894 7.31637L5.25297 10.4838L13.2292 0.831763C13.581 0.406034 14.2114 0.346113 14.6371 0.697923Z"
                    fill="#0066FF"
                  />
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M19.6371 0.697923C20.0628 1.04974 20.1228 1.68006 19.7709 2.10579L11.7309 11.835L11.7285 11.8379C11.5456 12.0575 11.3161 12.2336 11.0566 12.3533C10.7971 12.4731 10.5142 12.5335 10.2285 12.5302C9.93805 12.5266 9.65131 12.4572 9.39152 12.3273C9.21436 12.2388 9 11.9995 8.72937 11.7825L5.21069 8.54425C4.87162 8.10831 4.95016 7.48003 5.3861 7.14096C5.82205 6.80189 6.45033 6.88043 6.7894 7.31637L10.253 10.4838L18.2292 0.831763C18.581 0.406034 19.2114 0.346113 19.6371 0.697923Z"
                    fill="#0066FF"
                  />
                </svg>
              </div>
            </div>
          </div>
        </a>
        <a href="javascript:" class="mls-item online">
          <div class="mls-item-dp-holder">
            <img
              src="images/dp-2.webp"
              width="48"
              height="48"
              alt="Sarah Wilson"
              class="object-fit-cover w-100 h-100 rounded-circle overflow-hidden"
            />
          </div>
          <div class="mls-item-cntnt-holder">
            <div class="mls-item-cntnt-header">
              <div class="mlsich-left">
                <p class="mls-username">Sarah Wilson</p>
              </div>
              <div class="mlsich-right">
                <p class="mls-datetime">Yesterday</p>
              </div>
            </div>
            <div class="mls-item-cntnt-footer mt-2">
              <div class="mlsicf-left">
                <p class="mls-text-1">
                  Let me know when you reach at block 225
                </p>
              </div>
              <div class="mlsicf-right">
                <svg
                  width="20"
                  height="13"
                  viewBox="0 0 20 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="d-table ms-auto"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M14.6371 0.697923C15.0628 1.04974 15.1228 1.68006 14.7709 2.10579L6.7309 11.835L6.72848 11.8379C6.5456 12.0575 6.31608 12.2336 6.05661 12.3533C5.79713 12.4731 5.51423 12.5335 5.22848 12.5302C4.93805 12.5266 4.65131 12.4572 4.39152 12.3273C4.21436 12.2388 4 11.9995 3.72937 11.7825L0.210694 8.54425C-0.128376 8.10831 -0.0498421 7.48003 0.386105 7.14096C0.822053 6.80189 1.45033 6.88043 1.7894 7.31637L5.25297 10.4838L13.2292 0.831763C13.581 0.406034 14.2114 0.346113 14.6371 0.697923Z"
                    fill="#575757"
                  />
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M19.6371 0.697923C20.0628 1.04974 20.1228 1.68006 19.7709 2.10579L11.7309 11.835L11.7285 11.8379C11.5456 12.0575 11.3161 12.2336 11.0566 12.3533C10.7971 12.4731 10.5142 12.5335 10.2285 12.5302C9.93805 12.5266 9.65131 12.4572 9.39152 12.3273C9.21436 12.2388 9 11.9995 8.72937 11.7825L5.21069 8.54425C4.87162 8.10831 4.95016 7.48003 5.3861 7.14096C5.82205 6.80189 6.45033 6.88043 6.7894 7.31637L10.253 10.4838L18.2292 0.831763C18.581 0.406034 19.2114 0.346113 19.6371 0.697923Z"
                    fill="#575757"
                  />
                </svg>
              </div>
            </div>
          </div>
        </a>
        <a href="javascript:" class="mls-item offline">
          <div class="mls-item-dp-holder">
            <img
              src="images/dp-3.webp"
              width="48"
              height="48"
              alt="Bob Johnson"
              class="object-fit-cover w-100 h-100 rounded-circle overflow-hidden"
            />
          </div>
          <div class="mls-item-cntnt-holder">
            <div class="mls-item-cntnt-header">
              <div class="mlsich-left">
                <p class="mls-username">Bob Johnson</p>
              </div>
              <div class="mlsich-right">
                <p class="mls-datetime">31/12/2024</p>
              </div>
            </div>
            <div class="mls-item-cntnt-footer mt-2">
              <div class="mlsicf-left">
                <p class="mls-text-1">
                  Let me know when you reach at block 225
                </p>
              </div>
              <div class="mlsicf-right">
                <svg
                  width="15"
                  height="13"
                  viewBox="0 0 15 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="ms-1"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M14.6371 0.697923C15.0628 1.04974 15.1228 1.68006 14.7709 2.10579L6.7309 11.835L6.72848 11.8379C6.5456 12.0575 6.31608 12.2336 6.05661 12.3533C5.79713 12.4731 5.51423 12.5335 5.22848 12.5302C4.93805 12.5266 4.65131 12.4572 4.39152 12.3273C4.21436 12.2388 4 11.9995 3.72937 11.7825L0.210694 8.54425C-0.128376 8.10831 -0.0498421 7.48003 0.386105 7.14096C0.822053 6.80189 1.45033 6.88043 1.7894 7.31637L5.25297 10.4838L13.2292 0.831763C13.581 0.406034 14.2114 0.346113 14.6371 0.697923Z"
                    fill="#575757"
                  />
                </svg>
              </div>
            </div>
          </div>
        </a>
        <a href="javascript:" class="mls-item offline">
          <div class="mls-item-dp-holder">
            <img
              src="images/dp-3.webp"
              width="48"
              height="48"
              alt="Bob Johnson"
              class="object-fit-cover w-100 h-100 rounded-circle overflow-hidden"
            />
          </div>
          <div class="mls-item-cntnt-holder">
            <div class="mls-item-cntnt-header">
              <div class="mlsich-left">
                <p class="mls-username">Bob Johnson</p>
              </div>
              <div class="mlsich-right">
                <p class="mls-datetime">31/12/2024</p>
              </div>
            </div>
            <div class="mls-item-cntnt-footer mt-2">
              <div class="mlsicf-left">
                <p class="mls-text-1">
                  Let me know when you reach at block 225
                </p>
              </div>
              <div class="mlsicf-right">
                <svg
                  width="15"
                  height="13"
                  viewBox="0 0 15 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="ms-1"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M14.6371 0.697923C15.0628 1.04974 15.1228 1.68006 14.7709 2.10579L6.7309 11.835L6.72848 11.8379C6.5456 12.0575 6.31608 12.2336 6.05661 12.3533C5.79713 12.4731 5.51423 12.5335 5.22848 12.5302C4.93805 12.5266 4.65131 12.4572 4.39152 12.3273C4.21436 12.2388 4 11.9995 3.72937 11.7825L0.210694 8.54425C-0.128376 8.10831 -0.0498421 7.48003 0.386105 7.14096C0.822053 6.80189 1.45033 6.88043 1.7894 7.31637L5.25297 10.4838L13.2292 0.831763C13.581 0.406034 14.2114 0.346113 14.6371 0.697923Z"
                    fill="#575757"
                  />
                </svg>
              </div>
            </div>
          </div>
        </a>
        <a href="javascript:" class="mls-item online">
          <div class="mls-item-dp-holder">
            <img
              src="images/dp-1.webp"
              width="48"
              height="48"
              alt="Alice Smith"
              class="object-fit-cover w-100 h-100 rounded-circle overflow-hidden"
            />
          </div>
          <div class="mls-item-cntnt-holder">
            <div class="mls-item-cntnt-header">
              <div class="mlsich-left">
                <p class="mls-username">Alice Smith</p>
              </div>
              <div class="mlsich-right">
                <p class="mls-datetime">10:30 am</p>
              </div>
            </div>
            <div class="mls-item-cntnt-footer mt-2">
              <div class="mlsicf-left">
                <p class="mls-text-1">
                  I Just Delivered #12456541427 to the buyer at Dummy Road,
                  Pickering
                </p>
              </div>
              <div class="mlsicf-right">
                <svg
                  width="20"
                  height="13"
                  viewBox="0 0 20 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="d-table ms-auto"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M14.6371 0.697923C15.0628 1.04974 15.1228 1.68006 14.7709 2.10579L6.7309 11.835L6.72848 11.8379C6.5456 12.0575 6.31608 12.2336 6.05661 12.3533C5.79713 12.4731 5.51423 12.5335 5.22848 12.5302C4.93805 12.5266 4.65131 12.4572 4.39152 12.3273C4.21436 12.2388 4 11.9995 3.72937 11.7825L0.210694 8.54425C-0.128376 8.10831 -0.0498421 7.48003 0.386105 7.14096C0.822053 6.80189 1.45033 6.88043 1.7894 7.31637L5.25297 10.4838L13.2292 0.831763C13.581 0.406034 14.2114 0.346113 14.6371 0.697923Z"
                    fill="#0066FF"
                  />
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M19.6371 0.697923C20.0628 1.04974 20.1228 1.68006 19.7709 2.10579L11.7309 11.835L11.7285 11.8379C11.5456 12.0575 11.3161 12.2336 11.0566 12.3533C10.7971 12.4731 10.5142 12.5335 10.2285 12.5302C9.93805 12.5266 9.65131 12.4572 9.39152 12.3273C9.21436 12.2388 9 11.9995 8.72937 11.7825L5.21069 8.54425C4.87162 8.10831 4.95016 7.48003 5.3861 7.14096C5.82205 6.80189 6.45033 6.88043 6.7894 7.31637L10.253 10.4838L18.2292 0.831763C18.581 0.406034 19.2114 0.346113 19.6371 0.697923Z"
                    fill="#0066FF"
                  />
                </svg>
              </div>
            </div>
          </div>
        </a>
        <a href="javascript:" class="mls-item online">
          <div class="mls-item-dp-holder">
            <img
              src="images/dp-2.webp"
              width="48"
              height="48"
              alt="Sarah Wilson"
              class="object-fit-cover w-100 h-100 rounded-circle overflow-hidden"
            />
          </div>
          <div class="mls-item-cntnt-holder">
            <div class="mls-item-cntnt-header">
              <div class="mlsich-left">
                <p class="mls-username">Sarah Wilson</p>
              </div>
              <div class="mlsich-right">
                <p class="mls-datetime">Yesterday</p>
              </div>
            </div>
            <div class="mls-item-cntnt-footer mt-2">
              <div class="mlsicf-left">
                <p class="mls-text-1">
                  Let me know when you reach at block 225
                </p>
              </div>
              <div class="mlsicf-right">
                <svg
                  width="20"
                  height="13"
                  viewBox="0 0 20 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="d-table ms-auto"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M14.6371 0.697923C15.0628 1.04974 15.1228 1.68006 14.7709 2.10579L6.7309 11.835L6.72848 11.8379C6.5456 12.0575 6.31608 12.2336 6.05661 12.3533C5.79713 12.4731 5.51423 12.5335 5.22848 12.5302C4.93805 12.5266 4.65131 12.4572 4.39152 12.3273C4.21436 12.2388 4 11.9995 3.72937 11.7825L0.210694 8.54425C-0.128376 8.10831 -0.0498421 7.48003 0.386105 7.14096C0.822053 6.80189 1.45033 6.88043 1.7894 7.31637L5.25297 10.4838L13.2292 0.831763C13.581 0.406034 14.2114 0.346113 14.6371 0.697923Z"
                    fill="#575757"
                  />
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M19.6371 0.697923C20.0628 1.04974 20.1228 1.68006 19.7709 2.10579L11.7309 11.835L11.7285 11.8379C11.5456 12.0575 11.3161 12.2336 11.0566 12.3533C10.7971 12.4731 10.5142 12.5335 10.2285 12.5302C9.93805 12.5266 9.65131 12.4572 9.39152 12.3273C9.21436 12.2388 9 11.9995 8.72937 11.7825L5.21069 8.54425C4.87162 8.10831 4.95016 7.48003 5.3861 7.14096C5.82205 6.80189 6.45033 6.88043 6.7894 7.31637L10.253 10.4838L18.2292 0.831763C18.581 0.406034 19.2114 0.346113 19.6371 0.697923Z"
                    fill="#575757"
                  />
                </svg>
              </div>
            </div>
          </div>
        </a>
        <a href="javascript:" class="mls-item offline">
          <div class="mls-item-dp-holder">
            <img
              src="images/dp-3.webp"
              width="48"
              height="48"
              alt="Bob Johnson"
              class="object-fit-cover w-100 h-100 rounded-circle overflow-hidden"
            />
          </div>
          <div class="mls-item-cntnt-holder">
            <div class="mls-item-cntnt-header">
              <div class="mlsich-left">
                <p class="mls-username">Bob Johnson</p>
              </div>
              <div class="mlsich-right">
                <p class="mls-datetime">31/12/2024</p>
              </div>
            </div>
            <div class="mls-item-cntnt-footer mt-2">
              <div class="mlsicf-left">
                <p class="mls-text-1">
                  Let me know when you reach at block 225
                </p>
              </div>
              <div class="mlsicf-right">
                <svg
                  width="15"
                  height="13"
                  viewBox="0 0 15 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="ms-1"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M14.6371 0.697923C15.0628 1.04974 15.1228 1.68006 14.7709 2.10579L6.7309 11.835L6.72848 11.8379C6.5456 12.0575 6.31608 12.2336 6.05661 12.3533C5.79713 12.4731 5.51423 12.5335 5.22848 12.5302C4.93805 12.5266 4.65131 12.4572 4.39152 12.3273C4.21436 12.2388 4 11.9995 3.72937 11.7825L0.210694 8.54425C-0.128376 8.10831 -0.0498421 7.48003 0.386105 7.14096C0.822053 6.80189 1.45033 6.88043 1.7894 7.31637L5.25297 10.4838L13.2292 0.831763C13.581 0.406034 14.2114 0.346113 14.6371 0.697923Z"
                    fill="#575757"
                  />
                </svg>
              </div>
            </div>
          </div>
        </a>
      </div>
    </div>
    <div class="messages-right-section">
      <div class="messages-chat-popup-header">
        <div class="mcph-left">
          <div class="mcph-dp-holder">
            <img
              src="images/dp-1.webp"
              alt="Sarah Wilson"
              width="40"
              height="40"
              class="object-fit-cover w-100 h-100"
            />
          </div>
          <div class="mcph-userinfo-holder">
            <p class="mcph-username">Sarah Wilson</p>
            <p class="mcph-userstatus">Online</p>
          </div>
        </div>
        <div class="mcph-right">
          <p class="mcph-right-text-1">
            <a href="javascript:" class="di-opener">#302012</a>
            <span class="text-orange-1 ms-1">In-progress</span>
          </p>
          <p class="mcph-right-text-1 opacity-75">ETA: 2 Hours 43 Minutes</p>
        </div>
      </div>
      <div class="messages-chat-popup-body">
        <span class="badge text-bg-light fw-semibold mx-auto my-2 d-table"
          >31 Jan, 2024</span
        >
        <div class="chat-conv-item chat-conv-item-sent">
          <p>Hi, can you confirm if my order is in progress?</p>
          <p class="chat-conv-datetime">
            10:21 PM
            <svg
              width="20"
              height="13"
              viewBox="0 0 20 13"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              class="ms-1"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M14.6371 0.697923C15.0628 1.04974 15.1228 1.68006 14.7709 2.10579L6.7309 11.835L6.72848 11.8379C6.5456 12.0575 6.31608 12.2336 6.05661 12.3533C5.79713 12.4731 5.51423 12.5335 5.22848 12.5302C4.93805 12.5266 4.65131 12.4572 4.39152 12.3273C4.21436 12.2388 4 11.9995 3.72937 11.7825L0.210694 8.54425C-0.128376 8.10831 -0.0498421 7.48003 0.386105 7.14096C0.822053 6.80189 1.45033 6.88043 1.7894 7.31637L5.25297 10.4838L13.2292 0.831763C13.581 0.406034 14.2114 0.346113 14.6371 0.697923Z"
                fill="#0066FF"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M19.6371 0.697923C20.0628 1.04974 20.1228 1.68006 19.7709 2.10579L11.7309 11.835L11.7285 11.8379C11.5456 12.0575 11.3161 12.2336 11.0566 12.3533C10.7971 12.4731 10.5142 12.5335 10.2285 12.5302C9.93805 12.5266 9.65131 12.4572 9.39152 12.3273C9.21436 12.2388 9 11.9995 8.72937 11.7825L5.21069 8.54425C4.87162 8.10831 4.95016 7.48003 5.3861 7.14096C5.82205 6.80189 6.45033 6.88043 6.7894 7.31637L10.253 10.4838L18.2292 0.831763C18.581 0.406034 19.2114 0.346113 19.6371 0.697923Z"
                fill="#0066FF"
              />
            </svg>
          </p>
        </div>
        <div class="chat-conv-item">
          <p>
            Hello! Your package is on its way and will reach you soon. Estimated
            delivery time: 30 minutes.
          </p>
          <p class="chat-conv-datetime">10:22 PM</p>
        </div>
        <span class="badge text-bg-light fw-semibold mx-auto my-2 d-table"
          >Today</span
        >
        <div class="chat-conv-item chat-conv-item-sent">
          <p>
            Thank you for the update. Looking forward to receiving my package.
          </p>
          <p class="chat-conv-datetime">
            10:21 PM
            <svg
              width="20"
              height="13"
              viewBox="0 0 20 13"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              class="ms-1"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M14.6371 0.697923C15.0628 1.04974 15.1228 1.68006 14.7709 2.10579L6.7309 11.835L6.72848 11.8379C6.5456 12.0575 6.31608 12.2336 6.05661 12.3533C5.79713 12.4731 5.51423 12.5335 5.22848 12.5302C4.93805 12.5266 4.65131 12.4572 4.39152 12.3273C4.21436 12.2388 4 11.9995 3.72937 11.7825L0.210694 8.54425C-0.128376 8.10831 -0.0498421 7.48003 0.386105 7.14096C0.822053 6.80189 1.45033 6.88043 1.7894 7.31637L5.25297 10.4838L13.2292 0.831763C13.581 0.406034 14.2114 0.346113 14.6371 0.697923Z"
                fill="#575757"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M19.6371 0.697923C20.0628 1.04974 20.1228 1.68006 19.7709 2.10579L11.7309 11.835L11.7285 11.8379C11.5456 12.0575 11.3161 12.2336 11.0566 12.3533C10.7971 12.4731 10.5142 12.5335 10.2285 12.5302C9.93805 12.5266 9.65131 12.4572 9.39152 12.3273C9.21436 12.2388 9 11.9995 8.72937 11.7825L5.21069 8.54425C4.87162 8.10831 4.95016 7.48003 5.3861 7.14096C5.82205 6.80189 6.45033 6.88043 6.7894 7.31637L10.253 10.4838L18.2292 0.831763C18.581 0.406034 19.2114 0.346113 19.6371 0.697923Z"
                fill="#575757"
              />
            </svg>
          </p>
        </div>
        <div class="chat-conv-item chat-conv-item-sent">
          <p>
            Thank you for the update. Looking forward to receiving my package.
          </p>
          <p class="chat-conv-datetime">
            10:21 PM
            <svg
              width="15"
              height="13"
              viewBox="0 0 15 13"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              class="ms-1"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M14.6371 0.697923C15.0628 1.04974 15.1228 1.68006 14.7709 2.10579L6.7309 11.835L6.72848 11.8379C6.5456 12.0575 6.31608 12.2336 6.05661 12.3533C5.79713 12.4731 5.51423 12.5335 5.22848 12.5302C4.93805 12.5266 4.65131 12.4572 4.39152 12.3273C4.21436 12.2388 4 11.9995 3.72937 11.7825L0.210694 8.54425C-0.128376 8.10831 -0.0498421 7.48003 0.386105 7.14096C0.822053 6.80189 1.45033 6.88043 1.7894 7.31637L5.25297 10.4838L13.2292 0.831763C13.581 0.406034 14.2114 0.346113 14.6371 0.697923Z"
                fill="#575757"
              />
            </svg>
          </p>
        </div>
        <div class="chat-conv-item chat-conv-item-sent">
          <p>
            Thank you for the update. Looking forward to receiving my package.
          </p>
          <p class="chat-conv-datetime">
            10:21 PM
            <svg
              width="15"
              height="13"
              viewBox="0 0 15 13"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              class="ms-1"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M14.6371 0.697923C15.0628 1.04974 15.1228 1.68006 14.7709 2.10579L6.7309 11.835L6.72848 11.8379C6.5456 12.0575 6.31608 12.2336 6.05661 12.3533C5.79713 12.4731 5.51423 12.5335 5.22848 12.5302C4.93805 12.5266 4.65131 12.4572 4.39152 12.3273C4.21436 12.2388 4 11.9995 3.72937 11.7825L0.210694 8.54425C-0.128376 8.10831 -0.0498421 7.48003 0.386105 7.14096C0.822053 6.80189 1.45033 6.88043 1.7894 7.31637L5.25297 10.4838L13.2292 0.831763C13.581 0.406034 14.2114 0.346113 14.6371 0.697923Z"
                fill="#575757"
              />
            </svg>
          </p>
        </div>
        <div class="chat-conv-item chat-conv-item-sent">
          <p>
            Thank you for the update. Looking forward to receiving my package.
          </p>
          <p class="chat-conv-datetime">
            10:21 PM
            <svg
              width="15"
              height="13"
              viewBox="0 0 15 13"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              class="ms-1"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M14.6371 0.697923C15.0628 1.04974 15.1228 1.68006 14.7709 2.10579L6.7309 11.835L6.72848 11.8379C6.5456 12.0575 6.31608 12.2336 6.05661 12.3533C5.79713 12.4731 5.51423 12.5335 5.22848 12.5302C4.93805 12.5266 4.65131 12.4572 4.39152 12.3273C4.21436 12.2388 4 11.9995 3.72937 11.7825L0.210694 8.54425C-0.128376 8.10831 -0.0498421 7.48003 0.386105 7.14096C0.822053 6.80189 1.45033 6.88043 1.7894 7.31637L5.25297 10.4838L13.2292 0.831763C13.581 0.406034 14.2114 0.346113 14.6371 0.697923Z"
                fill="#575757"
              />
            </svg>
          </p>
        </div>
      </div>
      <div class="messages-chat-popup-footer">
        <a href="javascript:" class="mcpf-btn-1">
          <i class="fas fa-face-laugh"></i>
        </a>
        <a href="javascript:" class="mcpf-btn-1">
          <i class="fas fa-paperclip"></i>
        </a>
        <textarea
          name=""
          id=""
          class="mcpf-chat-input textareaautoresize3"
          placeholder="Type a message"
        ></textarea>
        <a href="javascript:" class="mcpf-btn-1">
          <svg
            width="21"
            height="18"
            viewBox="0 0 21 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20 9L1 17L4.563 9L1 1L20 9ZM20 9H4.5"
              stroke="#0066FF"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            ></path>
          </svg>
        </a>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  layout: 'dashboard',
  beforeCreate() {
    this.$store.commit('page/updateTitle', 'Messages');
  },
  head() {
    return {
      title: 'Messages',
      script: [
        {
          src: 'http://localhost:4555/js/dataTables.js',
          type: 'text/javascript',
          defer: true,
        },
        {
          src: 'http://localhost:4555/js/dataTables.responsive.js',
          type: 'text/javascript',
          defer: true,
        },
        {
          src: 'http://localhost:4555/js/responsive.dataTables.js',
          type: 'text/javascript',
          defer: true,
        },
        {
          src: 'http://localhost:4555/js/moment.min.js',
          type: 'text/javascript',
          defer: true,
        },
        {
          src: 'http://localhost:4555/js/daterangepicker.js',
          type: 'text/javascript',
          defer: true,
        },
        {
          src: 'http://localhost:4555/js-code/all-order.js',
          type: 'text/javascript',
          defer: true,
        },
      ],
    };
  },
  data() {
    return {
      loading: false,
      list: [],
      page: 1,
      limit: 500,
    };
  },
  created() {
    this.getData();
  },
  methods: {
    getData() {
      this.list = [];
      this.renderTable += 1;
      this.loading = true;
      this.$axios({
        url: `/api/v1/order?page=${this.page}&limit=${this.limit}&status=PENDING`,
        method: 'get',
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
