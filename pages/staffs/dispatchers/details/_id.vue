<template>
  <div>
    <v-progress-circular v-if="loading" indeterminate />
    <div class="row gx-3 align-items-center">
      <div class="col-5 mb-2 d-inline-flex align-items-center">
        <a
          href="dispatchers.php"
          class="text-decoration-none me-3 text-dark opacity-75 title-1"
          ><i class="fas fa-long-arrow-left"></i
        ></a>
        <div class="od-driver-card">
          <div class="od-driver-card-dp-holder">
            <img
              src="/images/dp-3.webp"
              alt="Driver Name"
              width="54"
              height="54"
              class="object-fit-cover w-100 h-100"
            />
          </div>
          <div class="od-driver-card-cntnt-holder">
            <p class="od-driver-card-name">John Henry</p>
            <p class="od-driver-card-status-1">
              Added by you on March 22, 2024
            </p>
          </div>
        </div>
      </div>
      <div class="col-7 mb-2 text-end">
        <a
          href="javascript:"
          class="btn-blue-1 me-1 d-inline-block"
          data-bs-toggle="modal"
          data-bs-target="#paysalarymodal"
          ><i class="fas fa-coins me-1"></i> Pay Salary</a
        >
        <a
          href="javascript:"
          class="btn-red-1 d-inline-block"
          data-bs-toggle="modal"
          data-bs-target="#suspenddispatchermodal"
          ><img
            src="/images/suspend-driver-icon.svg"
            alt="order"
            width="16"
            height="18"
            class="mw-100 h-auto me-1"
          />
          Suspend Dispatcher</a
        >
      </div>
    </div>
    <div class="card rounded-4 px-3 pt-3 mb-3">
      <p class="cc-header-title-1">Information</p>
      <a href="javascript:" class="od-edit-btn-1 text-blue-1 dis-edit-opener"
        ><i class="fas fa-pencil"></i
      ></a>
      <div class="row mt-3">
        <div class="col-md-6 mb-3">
          <p class="fw-medium opacity-75 mb-1">Phone Number</p>
          <p class="text-2">+1 7685674653</p>
        </div>
        <div class="col-md-6 mb-3">
          <p class="fw-medium opacity-75 mb-1">Email Address</p>
          <p class="text-2">John456@gmail.com</p>
        </div>
        <div class="col-md-6 mb-3">
          <p class="fw-medium opacity-75 mb-1">Position</p>
          <p class="text-2">Dispatcher</p>
        </div>
        <div class="col-md-6 mb-3">
          <p class="fw-medium opacity-75 mb-1">Gender</p>
          <p class="text-2">Female</p>
        </div>
        <div class="col-md-6 mb-3">
          <p class="fw-medium opacity-75 mb-1">Date of Birth</p>
          <p class="text-2">14 March 1998</p>
        </div>
        <div class="col-md-6 mb-3">
          <p class="fw-medium opacity-75 mb-1">Age</p>
          <p class="text-2">26 Years</p>
        </div>
        <div class="col-md-6 mb-3">
          <p class="fw-medium opacity-75 mb-1">Joining Date</p>
          <p class="text-2">12 Mar 2022</p>
        </div>
        <div class="col-md-6 mb-3">
          <p class="fw-medium opacity-75 mb-1">Salary/month</p>
          <p class="text-2">$ 1200</p>
        </div>
        <div class="col-md-6 mb-3">
          <p class="fw-medium opacity-75 mb-1">Working Days</p>
          <p class="text-2">Monday - Friday</p>
        </div>
        <div class="col-md-6 mb-3">
          <p class="fw-medium opacity-75 mb-1">Working Time</p>
          <p class="text-2">09:00 to 18:00</p>
        </div>
        <div class="col-md-6 mb-3">
          <p class="fw-medium opacity-75 mb-1">Address</p>
          <p class="text-2">1833 Bel Meadow Drive, Bentley, Toronto 92335</p>
        </div>
        <div class="col-md-6 mb-3">
          <p class="fw-medium opacity-75 mb-1">Roll-Over</p>
          <p class="text-2">12</p>
        </div>
      </div>
    </div>
    <div class="card bg-transparent shadow-none border-0">
      <div class="disd-tabs-btns-holder bg-white mb-3">
        <ul class="nav nav-pills">
          <li class="nav-item" role="presentation">
            <button
              class="nav-link active"
              id="disd-tab-1"
              data-bs-toggle="pill"
              data-bs-target="#disd-tab-item-1"
              type="button"
              role="tab"
              aria-controls="disd-tab-item-1"
              aria-selected="true"
            >
              <svg
                width="25"
                height="24"
                viewBox="0 0 25 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                class="me-1"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M8.22048 4.75C8.22048 4.5315 10.4785 3 12.7205 3C14.9625 3 17.2205 4.5315 17.2205 4.75C17.2205 5.53 17.1375 5.992 17.0675 6.2435C17.021 6.4085 16.8665 6.5 16.695 6.5H8.74598C8.57448 6.5 8.41998 6.4085 8.37348 6.2435C8.30348 5.992 8.22048 5.53 8.22048 4.75ZM11.9705 4.5C11.8379 4.5 11.7107 4.55268 11.6169 4.64645C11.5232 4.74021 11.4705 4.86739 11.4705 5C11.4705 5.13261 11.5232 5.25979 11.6169 5.35355C11.7107 5.44732 11.8379 5.5 11.9705 5.5H13.4705C13.6031 5.5 13.7303 5.44732 13.824 5.35355C13.9178 5.25979 13.9705 5.13261 13.9705 5C13.9705 4.86739 13.9178 4.74021 13.824 4.64645C13.7303 4.55268 13.6031 4.5 13.4705 4.5H11.9705ZM8.73948 9.609C7.07448 9.094 7.49448 8.174 8.12948 7.5H17.4505C17.9585 8.149 18.231 9.0245 16.6955 9.5485C16.7121 9.69683 16.7205 9.84733 16.7205 10C16.7203 10.5416 16.61 11.0776 16.3965 11.5753C16.183 12.0731 15.8706 12.5223 15.4783 12.8958C15.0859 13.2692 14.6219 13.559 14.1142 13.7478C13.6065 13.9365 13.0657 14.0201 12.5247 13.9936C11.9838 13.9671 11.4538 13.831 10.967 13.5936C10.4802 13.3561 10.0466 13.0223 9.69269 12.6123C9.33875 12.2023 9.07175 11.7247 8.9079 11.2085C8.74405 10.6922 8.68675 10.1481 8.73948 9.609ZM12.5845 10C13.9055 10 14.9295 9.93 15.7145 9.808C15.7185 9.87133 15.7205 9.93533 15.7205 10C15.7201 10.4004 15.6396 10.7966 15.4837 11.1654C15.3279 11.5342 15.0997 11.868 14.8128 12.1473C14.5259 12.4265 14.186 12.6455 13.8131 12.7913C13.4402 12.9371 13.0419 13.0068 12.6417 12.9963C12.2415 12.9858 11.8474 12.8953 11.4827 12.7301C11.118 12.5649 10.79 12.3284 10.5182 12.0345C10.2463 11.7405 10.036 11.3952 9.8997 11.0187C9.76339 10.6423 9.70381 10.2423 9.72448 9.8425C10.456 9.9435 11.3935 10 12.5845 10ZM16.929 17.3C16.4768 16.5943 15.8543 16.0138 15.1188 15.6119C14.3834 15.2099 13.5586 14.9995 12.7205 15C11.882 14.9994 11.0569 15.2098 10.3211 15.6119C9.58538 16.0141 8.9627 16.5949 8.51048 17.301C8.34227 17.0428 8.08461 16.8558 7.78698 16.776L6.82098 16.5175C6.5008 16.4317 6.15963 16.4765 5.87252 16.6422C5.58541 16.8079 5.37586 17.0808 5.28998 17.401L4.90198 18.85C4.85948 19.0086 4.84864 19.174 4.87007 19.3367C4.8915 19.4995 4.94478 19.6564 5.02687 19.7986C5.10896 19.9408 5.21824 20.0654 5.34849 20.1653C5.47874 20.2652 5.6274 20.3385 5.78598 20.381L6.75148 20.64C6.9139 20.6835 7.08344 20.6938 7.24994 20.6703C7.41644 20.6467 7.57648 20.5898 7.72048 20.503C7.72088 20.6356 7.77394 20.7626 7.86798 20.8561C7.96203 20.9496 8.08937 21.0019 8.22198 21.0015C8.35459 21.0011 8.4816 20.948 8.57509 20.854C8.66858 20.7599 8.72088 20.6326 8.72048 20.5V20C8.72048 19.8093 8.73348 19.6222 8.75948 19.4385L11.3615 20.136C11.4823 20.3945 11.6743 20.6132 11.915 20.7665C12.1557 20.9197 12.4351 21.0011 12.7205 21.0011C13.0058 21.0011 13.2853 20.9197 13.526 20.7665C13.7667 20.6132 13.9587 20.3945 14.0795 20.136L16.6815 19.4385C16.7071 19.6222 16.7201 19.8093 16.7205 20V20.5C16.7198 20.6326 16.7719 20.76 16.8652 20.8543C16.9585 20.9485 17.0854 21.0018 17.218 21.0025C17.3506 21.0032 17.478 20.9511 17.5723 20.8578C17.6665 20.7645 17.7198 20.6376 17.7205 20.505C18.0005 20.673 18.3465 20.7315 18.687 20.64L19.653 20.3815C19.8116 20.339 19.9602 20.2657 20.0905 20.1658C20.2207 20.0659 20.33 19.9413 20.4121 19.7991C20.4942 19.6569 20.5475 19.5 20.5689 19.3372C20.5903 19.1745 20.5795 19.0091 20.537 18.8505L20.1485 17.4015C20.0626 17.0813 19.853 16.8084 19.5659 16.6427C19.2788 16.477 18.9377 16.4322 18.6175 16.518L17.6515 16.7765C17.3545 16.8561 17.0973 17.0428 16.929 17.3ZM9.02198 18.473C9.29223 17.8199 9.73049 17.25 10.2923 16.8211C10.854 16.3922 11.5193 16.1196 12.2205 16.031V18.0855C11.9963 18.1647 11.7941 18.2961 11.6307 18.4689C11.4672 18.6416 11.3472 18.8507 11.2805 19.079L9.02198 18.473ZM16.419 18.473C16.1487 17.8199 15.7105 17.25 15.1487 16.8211C14.5869 16.3922 13.9217 16.1196 13.2205 16.031V18.0855C13.6725 18.2455 14.0255 18.6155 14.1605 19.079L16.419 18.473ZM12.7205 20C12.8531 20 12.9803 19.9473 13.074 19.8536C13.1678 19.7598 13.2205 19.6326 13.2205 19.5C13.2205 19.3674 13.1678 19.2402 13.074 19.1464C12.9803 19.0527 12.8531 19 12.7205 19C12.5879 19 12.4607 19.0527 12.3669 19.1464C12.2732 19.2402 12.2205 19.3674 12.2205 19.5C12.2205 19.6326 12.2732 19.7598 12.3669 19.8536C12.4607 19.9473 12.5879 20 12.7205 20Z"
                  fill="black"
                /></svg>Managing Drivers
            </button>
          </li>
          <li class="nav-item" role="presentation">
            <button
              class="nav-link"
              id="disd-tab-2"
              data-bs-toggle="pill"
              data-bs-target="#disd-tab-item-2"
              type="button"
              role="tab"
              aria-controls="disd-tab-item-2"
              aria-selected="false"
            >
              <svg
                width="25"
                height="24"
                viewBox="0 0 25 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                class="me-1"
              >
                <path
                  d="M12.999 11.5C12.336 11.5 11.7001 11.2366 11.2313 10.7678C10.7624 10.2989 10.499 9.66304 10.499 9C10.499 8.33696 10.7624 7.70107 11.2313 7.23223C11.7001 6.76339 12.336 6.5 12.999 6.5C13.6621 6.5 14.2979 6.76339 14.7668 7.23223C15.2356 7.70107 15.499 8.33696 15.499 9C15.499 9.3283 15.4344 9.65339 15.3087 9.95671C15.1831 10.26 14.9989 10.5356 14.7668 10.7678C14.5346 10.9999 14.259 11.1841 13.9557 11.3097C13.6524 11.4353 13.3273 11.5 12.999 11.5ZM12.999 2C11.1425 2 9.36203 2.7375 8.04928 4.05025C6.73652 5.36301 5.99902 7.14348 5.99902 9C5.99902 14.25 12.999 22 12.999 22C12.999 22 19.999 14.25 19.999 9C19.999 7.14348 19.2615 5.36301 17.9488 4.05025C16.636 2.7375 14.8555 2 12.999 2Z"
                  fill="#1E1E1E"
                /></svg>Managing Area Code
            </button>
          </li>
          <li class="nav-item" role="presentation">
            <button
              class="nav-link"
              id="disd-tab-3"
              data-bs-toggle="pill"
              data-bs-target="#disd-tab-item-3"
              type="button"
              role="tab"
              aria-controls="disd-tab-item-3"
              aria-selected="false"
            >
              <svg
                width="25"
                height="24"
                viewBox="0 0 25 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                class="me-1"
              >
                <path
                  d="M12.7207 21C10.4207 21 8.4167 20.2377 6.7087 18.713C5.0007 17.1883 4.02137 15.284 3.7707 13H5.8207C6.05404 14.7333 6.82504 16.1667 8.1337 17.3C9.44237 18.4333 10.9714 19 12.7207 19C14.6707 19 16.325 18.321 17.6837 16.963C19.0424 15.605 19.7214 13.9507 19.7207 12C19.72 10.0493 19.041 8.39533 17.6837 7.038C16.3264 5.68067 14.672 5.00133 12.7207 5C11.5707 5 10.4957 5.26667 9.4957 5.8C8.4957 6.33333 7.65404 7.06667 6.9707 8H9.7207V10H3.7207V4H5.7207V6.35C6.5707 5.28333 7.60837 4.45833 8.8337 3.875C10.059 3.29167 11.3547 3 12.7207 3C13.9707 3 15.1417 3.23767 16.2337 3.713C17.3257 4.18833 18.2757 4.82967 19.0837 5.637C19.8917 6.44433 20.5334 7.39433 21.0087 8.487C21.484 9.57967 21.7214 10.7507 21.7207 12C21.72 13.2493 21.4827 14.4203 21.0087 15.513C20.5347 16.6057 19.893 17.5557 19.0837 18.363C18.2744 19.1703 17.3244 19.812 16.2337 20.288C15.143 20.764 13.972 21.0013 12.7207 21ZM15.5207 16.2L11.7207 12.4V7H13.7207V11.6L16.9207 14.8L15.5207 16.2Z"
                  fill="#1E1E1E"
                /></svg>Order History
            </button>
          </li>
          <li class="nav-item" role="presentation">
            <button
              class="nav-link"
              id="disd-tab-4"
              data-bs-toggle="pill"
              data-bs-target="#disd-tab-item-4"
              type="button"
              role="tab"
              aria-controls="disd-tab-item-4"
              aria-selected="false"
            >
              <svg
                width="25"
                height="24"
                viewBox="0 0 25 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                class="me-1"
              >
                <path
                  d="M18.7207 3C19.5164 3 20.2794 3.31607 20.842 3.87868C21.4046 4.44129 21.7207 5.20435 21.7207 6V8.143C21.7207 8.477 21.7207 8.644 21.6437 8.766C21.6038 8.82944 21.5501 8.88309 21.4867 8.923C21.3647 9 21.1977 9 20.8637 9H15.7207M18.7207 3C17.9251 3 17.162 3.31607 16.5994 3.87868C16.0368 4.44129 15.7207 5.20435 15.7207 6V9M18.7207 3H7.7207C5.8347 3 4.8927 3 4.3067 3.586C3.7207 4.172 3.7207 5.114 3.7207 7V21L6.7207 20L9.7207 21L12.7207 20L15.7207 21V9"
                  stroke="#1E1E1E"
                  stroke-width="2"
                />
                <path
                  d="M7.7207 7H11.7207M8.7207 11H7.7207M7.7207 15H10.7207"
                  stroke="#1E1E1E"
                  stroke-width="2"
                  stroke-linecap="round"
                /></svg>Log Activity
            </button>
          </li>
          <li class="nav-item" role="presentation">
            <button
              class="nav-link"
              id="disd-tab-5"
              data-bs-toggle="pill"
              data-bs-target="#disd-tab-item-5"
              type="button"
              role="tab"
              aria-controls="disd-tab-item-5"
              aria-selected="false"
            >
              <svg
                width="25"
                height="24"
                viewBox="0 0 25 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                class="me-1"
              >
                <path
                  d="M2.7207 4.5H9.4777C9.87181 4.49995 10.2621 4.57756 10.6262 4.72838C10.9903 4.8792 11.3211 5.10029 11.5997 5.379L14.7207 8.5M5.7207 13.5H2.7207M9.2207 7.5L11.2207 9.5C11.352 9.63132 11.4562 9.78722 11.5273 9.9588C11.5983 10.1304 11.6349 10.3143 11.6349 10.5C11.6349 10.6857 11.5983 10.8696 11.5273 11.0412C11.4562 11.2128 11.352 11.3687 11.2207 11.5C11.0894 11.6313 10.9335 11.7355 10.7619 11.8066C10.5903 11.8776 10.4064 11.9142 10.2207 11.9142C10.035 11.9142 9.85109 11.8776 9.67951 11.8066C9.50793 11.7355 9.35203 11.6313 9.2207 11.5L7.7207 10C6.8607 10.86 5.4977 10.957 4.5237 10.227L4.2207 10"
                  stroke="#1E1E1E"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M5.7207 11V15.5C5.7207 17.386 5.7207 18.328 6.3067 18.914C6.8927 19.5 7.8347 19.5 9.7207 19.5H18.7207C20.6067 19.5 21.5487 19.5 22.1347 18.914C22.7207 18.328 22.7207 17.386 22.7207 15.5V12.5C22.7207 10.614 22.7207 9.672 22.1347 9.086C21.5487 8.5 20.6067 8.5 18.7207 8.5H10.2207"
                  stroke="#1E1E1E"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M15.9707 14C15.9707 14.4641 15.7863 14.9092 15.4581 15.2374C15.13 15.5656 14.6848 15.75 14.2207 15.75C13.7566 15.75 13.3115 15.5656 12.9833 15.2374C12.6551 14.9092 12.4707 14.4641 12.4707 14C12.4707 13.5359 12.6551 13.0908 12.9833 12.7626C13.3115 12.4344 13.7566 12.25 14.2207 12.25C14.6848 12.25 15.13 12.4344 15.4581 12.7626C15.7863 13.0908 15.9707 13.5359 15.9707 14Z"
                  stroke="#1E1E1E"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                /></svg>Payroll History
            </button>
          </li>
          <li class="nav-item" role="presentation">
            <button
              class="nav-link"
              id="disd-tab-6"
              data-bs-toggle="pill"
              data-bs-target="#disd-tab-item-6"
              type="button"
              role="tab"
              aria-controls="disd-tab-item-6"
              aria-selected="false"
            >
              <svg
                width="25"
                height="24"
                viewBox="0 0 25 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                class="me-1"
              >
                <path
                  d="M21.7207 7.5L17.7207 9.5M17.7207 9.5L17.2207 9.75L12.7207 12M17.7207 9.5V13M17.7207 9.5L8.2207 4.5M12.7207 12L3.7207 7.5M12.7207 12V21.5M16.2987 3.382L18.2987 4.432C20.4497 5.561 21.5257 6.125 22.1237 7.14C22.7207 8.154 22.7207 9.417 22.7207 11.942V12.059C22.7207 14.583 22.7207 15.846 22.1237 16.86C21.5257 17.875 20.4497 18.44 18.2987 19.569L16.2987 20.618C14.5427 21.539 13.6647 22 12.7207 22C11.7767 22 10.8987 21.54 9.1427 20.618L7.1427 19.568C4.9917 18.439 3.9157 17.875 3.3177 16.86C2.7207 15.846 2.7207 14.583 2.7207 12.06V11.943C2.7207 9.418 2.7207 8.155 3.3177 7.141C3.9157 6.126 4.9917 5.561 7.1427 4.433L9.1427 3.383C10.8987 2.461 11.7767 2 12.7207 2C13.6647 2 14.5427 2.46 16.2987 3.382Z"
                  stroke="#1E1E1E"
                  stroke-width="1.5"
                  stroke-linecap="round"
                /></svg>Inventory Activity
            </button>
          </li>
        </ul>
      </div>
      <div class="disd-tabs-holder">
        <div class="tab-content">
          <div
            class="tab-pane fade show active p-3 rounded-3 card"
            id="disd-tab-item-1"
            role="tabpanel"
            aria-labelledby="disd-tab-1"
            tabindex="0"
          >
            <p class="cc-header-title-1 mb-3">Drivers</p>
            <div class="drivers-list-item-1 align-items-center mb-2">
              <div class="drivers-list-item-dp-holder mt-0">
                <img
                  src="/images/dp-1.webp"
                  alt="Driver Name"
                  width="40"
                  height="40"
                  class="object-fit-cover w-100 h-100"
                />
              </div>
              <div class="drivers-list-item-cntn-holder">
                <p class="drivers-list-dr-name">Driver Name</p>
                <p class="text-1 fw-medium text-green-1">Online</p>
              </div>
            </div>
            <div class="drivers-list-item-1 align-items-center mb-2">
              <div class="drivers-list-item-dp-holder mt-0">
                <img
                  src="/images/dp-2.webp"
                  alt="Driver Name"
                  width="40"
                  height="40"
                  class="object-fit-cover w-100 h-100"
                />
              </div>
              <div class="drivers-list-item-cntn-holder">
                <p class="drivers-list-dr-name">Driver Name 2</p>
                <p class="text-1 fw-medium text-green-1">Online</p>
              </div>
            </div>
            <div class="drivers-list-item-1 align-items-center mb-2">
              <div class="drivers-list-item-dp-holder mt-0">
                <img
                  src="/images/dp-3.webp"
                  alt="Driver Name"
                  width="40"
                  height="40"
                  class="object-fit-cover w-100 h-100"
                />
              </div>
              <div class="drivers-list-item-cntn-holder">
                <p class="drivers-list-dr-name">Driver Name 3</p>
                <p class="text-1 fw-medium text-red-1">Offline</p>
              </div>
            </div>
            <div class="drivers-list-item-1 align-items-center mb-2">
              <div class="drivers-list-item-dp-holder mt-0">
                <img
                  src="/images/dp-4.webp"
                  alt="Driver Name"
                  width="40"
                  height="40"
                  class="object-fit-cover w-100 h-100"
                />
              </div>
              <div class="drivers-list-item-cntn-holder">
                <p class="drivers-list-dr-name">Driver Name 4</p>
                <p class="text-1 fw-medium text-green-1">Online</p>
              </div>
            </div>
            <div class="drivers-list-item-1 align-items-center mb-2">
              <div class="drivers-list-item-dp-holder mt-0">
                <img
                  src="/images/dp-1.webp"
                  alt="Driver Name"
                  width="40"
                  height="40"
                  class="object-fit-cover w-100 h-100"
                />
              </div>
              <div class="drivers-list-item-cntn-holder">
                <p class="drivers-list-dr-name">Driver Name</p>
                <p class="text-1 fw-medium text-green-1">Online</p>
              </div>
            </div>
            <div class="drivers-list-item-1 align-items-center mb-2">
              <div class="drivers-list-item-dp-holder mt-0">
                <img
                  src="/images/dp-2.webp"
                  alt="Driver Name"
                  width="40"
                  height="40"
                  class="object-fit-cover w-100 h-100"
                />
              </div>
              <div class="drivers-list-item-cntn-holder">
                <p class="drivers-list-dr-name">Driver Name 2</p>
                <p class="text-1 fw-medium text-green-1">Online</p>
              </div>
            </div>
            <div class="drivers-list-item-1 align-items-center mb-2">
              <div class="drivers-list-item-dp-holder mt-0">
                <img
                  src="/images/dp-3.webp"
                  alt="Driver Name"
                  width="40"
                  height="40"
                  class="object-fit-cover w-100 h-100"
                />
              </div>
              <div class="drivers-list-item-cntn-holder">
                <p class="drivers-list-dr-name">Driver Name 3</p>
                <p class="text-1 fw-medium text-red-1">Offline</p>
              </div>
            </div>
            <div class="drivers-list-item-1 align-items-center mb-2">
              <div class="drivers-list-item-dp-holder mt-0">
                <img
                  src="/images/dp-4.webp"
                  alt="Driver Name"
                  width="40"
                  height="40"
                  class="object-fit-cover w-100 h-100"
                />
              </div>
              <div class="drivers-list-item-cntn-holder">
                <p class="drivers-list-dr-name">Driver Name 4</p>
                <p class="text-1 fw-medium text-green-1">Online</p>
              </div>
            </div>
          </div>
          <div
            class="tab-pane fade p-3 rounded-3 card"
            id="disd-tab-item-2"
            role="tabpanel"
            aria-labelledby="disd-tab-2"
            tabindex="0"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
              width="600"
              height="520"
              style="border: 0"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              class="w-100 rounded-2"
            ></iframe>
            <p class="fw-medium opacity-75 mb-2 mt-3">Area Codes</p>
            <div class="d-flex flex-wrap mt-1">
              <span class="badge me-2 spam-badge-1">M2N 3X1</span>
              <span class="badge me-2 spam-badge-1">M2N 3X3</span>
              <span class="badge me-2 spam-badge-1">M2N 3X5</span>
              <span class="badge me-2 spam-badge-1">M2N 3X1</span>
              <span class="badge me-2 spam-badge-1">M2N 3X3</span>
              <span class="badge me-2 spam-badge-1">M2N 3X5</span>
              <span class="badge me-2 spam-badge-1">M2N 3X1</span>
              <span class="badge me-2 spam-badge-1">M2N 3X3</span>
              <span class="badge me-2 spam-badge-1">M2N 3X5</span>
            </div>
          </div>
          <div
            class="tab-pane fade"
            id="disd-tab-item-3"
            role="tabpanel"
            aria-labelledby="disd-tab-3"
            tabindex="0"
          >
            <div class="row mb-3">
              <div class="col-md-9">
                <div
                  class="form-group position-relative search-input-group h-100"
                >
                  <input
                    type="text"
                    class="form-control shadow-none search-input h-100"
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
              <div class="col-md-3">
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
            </div>
            <div class="card rounded-4 p-3 mb-3">
              <div class="row">
                <div class="col-md-5">
                  <p class="cc-header-title-1">
                    <img
                      src="/images/truck-icon-1.webp"
                      width="36"
                      height="36"
                      alt="Truck"
                      class="mw-100 h-auto me-1"
                    />
                    123 Main Street, Toronto, ON M5J 2N8
                  </p>
                </div>
                <div class="col-md-7 text-end">
                  <a
                    href="javascript:"
                    class="me-1 d-inline-block p-2"
                    title="Chat with Driver"
                    onclick="chatopen(event, this);"
                    ><img
                      src="/images/chat-icon.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-orange-1 me-1 d-inline-block p-2 slider-1-opener"
                    data-id="#complaintslider"
                    title="Complaints"
                    ><img
                      src="/images/complaint-icon-3.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-blue-1 d-inline-block me-1"
                    data-bs-toggle="modal"
                    data-bs-target="#assignforcollectionmodal"
                    >Assign for Collection</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#complaintmodal"
                    class="btn-orange-1 d-inline-block me-1"
                    >Complaint</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#ordercancelmodal"
                    class="btn-red-1 d-inline-block me-1"
                    >Cancel Order</a
                  >
                  <a
                    href="javascript:"
                    class="btn-blue-bordered-1 d-inline-block co-slider-opener"
                    >Edit Order</a
                  >
                </div>
              </div>
              <div class="cc-body-1 ad-to-table-holder">
                <table class="display nowrap orders-table cuotable">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Driver</th>
                      <th>Product</th>
                      <th>Order Amount</th>
                      <th>Order Quantity</th>
                      <th>Order Created</th>
                      <th>ETA</th>
                      <th>Order Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <a
                          href="javascript:"
                          class="order-id-text-1 di-opener text-decoration-none"
                          >302011</a
                        >
                      </td>
                      <td>
                        <a
                          href="driver-details.php"
                          class="text-decoration-none order-id-text-1 d-block"
                          >Driver Name</a
                        >
                        <a
                          href="javascript:"
                          class="badge badge-red-2 text-decoration-none mt-1 od-analytics-opener"
                          data-id="#blocked-list"
                          ><i class="fas fa-ban me-1"></i> Blocked</a
                        >
                      </td>
                      <td>Product F</td>
                      <td>$121.00</td>
                      <td>30gm</td>
                      <td>15 Jan 2025<br />10:30 pm</td>
                      <td>Approximate Arrival<br />11:30 pm, Today</td>
                      <td>
                        <span class="text-orange-1 fw-semibold"
                          >Order In-progress</span
                        >
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="od-del-details">
                <div class="od-del-details-right flex-grow-1 p-0 mw-100">
                  <div class="row g-2 mt-0">
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Sold Quantity
                        </p>
                        <p class="card-header-text-2">2.36g</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Received Amount
                        </p>
                        <p class="card-header-text-2">$1325.26</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Unpaid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Paid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                  </div>
                  <div class="de-h-timeline mt-2">
                    <div class="de-h-timeline-item">
                      <img
                        src="/images/delivery-icon-1.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Delivery Started</p>
                      <p class="timeline-text-2">12/14/2024, 06:53 PM</p>
                    </div>
                    <div class="de-h-timeline-item">
                      <div class="de-h-timeline-item-1-thumb d-table mx-auto">
                        <span class="timeline-item-1-ETA-dot"></span>
                      </div>
                      <p class="timeline-text-1">ETA 8 Min</p>
                    </div>
                    <div class="de-h-timeline-item">
                      <div class="de-h-timeline-item-1-thumb d-table mx-auto">
                        <span class="timeline-item-1-ETA-dot"></span>
                      </div>
                      <p class="timeline-text-1">ETA 5 Min</p>
                    </div>
                    <div class="de-h-timeline-item text-end">
                      <img
                        src="/images/delivery-icon-orange.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Approximate Arrival</p>
                      <p class="timeline-text-2">12/14/2024, 08:12 PM</p>
                    </div>
                  </div>
                  <a
                    href="javascript:"
                    class="text-link-2 text-blue-1 border-blue-1 map-toggler-1 mt-2 d-table"
                    >Hide Map</a
                  >
                </div>
              </div>
              <div class="od-del-map-holder mt-3">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
                  width="600"
                  height="520"
                  style="border: 0"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  class="w-100 rounded-2"
                ></iframe>
              </div>
            </div>
            <div class="card rounded-4 p-3 mb-3">
              <div class="row">
                <div class="col-md-5">
                  <p class="cc-header-title-1">
                    <img
                      src="/images/truck-icon-2.webp"
                      width="36"
                      height="36"
                      alt="Truck"
                      class="mw-100 h-auto me-1"
                    />
                    123 Main Street, Toronto, ON M5J 2N8
                  </p>
                </div>
                <div class="col-md-7 text-end">
                  <a
                    href="javascript:"
                    class="me-1 d-inline-block p-2"
                    title="Chat with Driver"
                    onclick="chatopen(event, this);"
                    ><img
                      src="/images/chat-icon.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-orange-1 me-1 d-inline-block p-2 slider-1-opener"
                    data-id="#complaintslider"
                    title="Complaints"
                    ><img
                      src="/images/complaint-icon-3.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-blue-1 d-inline-block me-1"
                    data-bs-toggle="modal"
                    data-bs-target="#assignforcollectionmodal"
                    >Assign for Collection</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#complaintmodal"
                    class="btn-orange-1 d-inline-block me-1"
                    >Complaint</a
                  >
                  <button class="btn-blue-1">
                    <i class="fas fa-rotate-right me-1"></i> Reorder
                  </button>
                </div>
              </div>
              <div class="cc-body-1 ad-to-table-holder">
                <table class="display nowrap orders-table cuotable">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Driver</th>
                      <th>Product</th>
                      <th>Order Amount</th>
                      <th>Order Quantity</th>
                      <th>Order Created</th>
                      <th>Delivered At</th>
                      <th>Order Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <a
                          href="javascript:"
                          class="order-id-text-1 di-opener text-decoration-none"
                          >302011</a
                        >
                      </td>
                      <td>
                        <a
                          href="driver-details.php"
                          class="text-decoration-none order-id-text-1 d-block"
                          >Driver Name</a
                        >
                      </td>
                      <td>Product F</td>
                      <td>$121.00</td>
                      <td>30gm</td>
                      <td>15 Jan 2025<br />10:30 pm</td>
                      <td>11:30 pm, Today</td>
                      <td>
                        <span class="text-green-1 fw-semibold"
                          >Delivered On-time</span
                        >
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="od-del-details">
                <div class="od-del-details-right flex-grow-1 p-0 mw-100">
                  <div class="row g-2 mt-0">
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Sold Quantity
                        </p>
                        <p class="card-header-text-2">2.36g</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Received Amount
                        </p>
                        <p class="card-header-text-2">$1325.26</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Unpaid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Paid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                  </div>
                  <div class="de-h-timeline mt-2">
                    <div class="de-h-timeline-item">
                      <img
                        src="/images/delivery-icon-1-green.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Delivery Started</p>
                      <p class="timeline-text-2">12/14/2024, 06:53 PM</p>
                    </div>
                    <div class="de-h-timeline-item text-end">
                      <img
                        src="/images/delivery-icon-green.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Delivered</p>
                      <p class="timeline-text-2">12/14/2024, 08:12 PM</p>
                    </div>
                  </div>
                  <a
                    href="javascript:"
                    class="text-link-2 text-blue-1 border-blue-1 map-toggler-1 mt-2 d-table"
                    >Show Map</a
                  >
                </div>
              </div>
              <div class="od-del-map-holder mt-3 d-none">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
                  width="600"
                  height="520"
                  style="border: 0"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  class="w-100 rounded-2"
                ></iframe>
              </div>
            </div>
            <div class="card rounded-4 p-3 mb-3">
              <div class="row">
                <div class="col-md-5">
                  <p class="cc-header-title-1">
                    <img
                      src="/images/truck-icon-1.webp"
                      width="36"
                      height="36"
                      alt="Truck"
                      class="mw-100 h-auto me-1"
                    />
                    123 Main Street, Toronto, ON M5J 2N8
                  </p>
                </div>
                <div class="col-md-7 text-end">
                  <a
                    href="javascript:"
                    class="me-1 d-inline-block p-2"
                    title="Chat with Driver"
                    onclick="chatopen(event, this);"
                    ><img
                      src="/images/chat-icon.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-orange-1 me-1 d-inline-block p-2 slider-1-opener"
                    data-id="#complaintslider"
                    title="Complaints"
                    ><img
                      src="/images/complaint-icon-3.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-blue-1 d-inline-block me-1"
                    data-bs-toggle="modal"
                    data-bs-target="#assignforcollectionmodal"
                    >Assign for Collection</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#complaintmodal"
                    class="btn-orange-1 d-inline-block me-1"
                    >Complaint</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#ordercancelmodal"
                    class="btn-red-1 d-inline-block me-1"
                    >Cancel Order</a
                  >
                  <a
                    href="javascript:"
                    class="btn-blue-bordered-1 d-inline-block co-slider-opener"
                    >Edit Order</a
                  >
                </div>
              </div>
              <div class="cc-body-1 ad-to-table-holder">
                <table class="display nowrap orders-table cuotable">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Driver</th>
                      <th>Product</th>
                      <th>Order Amount</th>
                      <th>Order Quantity</th>
                      <th>Order Created</th>
                      <th>ETA</th>
                      <th>Order Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <a
                          href="javascript:"
                          class="order-id-text-1 di-opener text-decoration-none"
                          >302011</a
                        >
                      </td>
                      <td>
                        <a
                          href="driver-details.php"
                          class="text-decoration-none order-id-text-1 d-block"
                          >Driver Name</a
                        >
                      </td>
                      <td>Product F</td>
                      <td>$121.00</td>
                      <td>30gm</td>
                      <td>15 Jan 2025<br />10:30 pm</td>
                      <td>Approximate Arrival<br />11:30 pm, Today</td>
                      <td>
                        <span class="text-orange-1 fw-semibold"
                          >In-progress Collection</span
                        >
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="od-del-details">
                <div class="od-del-details-right flex-grow-1 p-0 mw-100">
                  <div class="row g-2 mt-0">
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Sold Quantity
                        </p>
                        <p class="card-header-text-2">2.36g</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Received Amount
                        </p>
                        <p class="card-header-text-2">$1325.26</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Unpaid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Paid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                  </div>
                  <div class="de-h-timeline mt-2">
                    <div class="de-h-timeline-item">
                      <img
                        src="/images/delivery-icon-1.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Delivery Started</p>
                      <p class="timeline-text-2">12/14/2024, 06:53 PM</p>
                    </div>
                    <div class="de-h-timeline-item">
                      <div class="de-h-timeline-item-1-thumb d-table mx-auto">
                        <span class="timeline-item-1-ETA-dot"></span>
                      </div>
                      <p class="timeline-text-1">ETA 8 Min</p>
                    </div>
                    <div class="de-h-timeline-item">
                      <div class="de-h-timeline-item-1-thumb d-table mx-auto">
                        <span class="timeline-item-1-ETA-dot"></span>
                      </div>
                      <p class="timeline-text-1">ETA 5 Min</p>
                    </div>
                    <div class="de-h-timeline-item text-end">
                      <img
                        src="/images/delivery-icon-orange.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Approximate Arrival</p>
                      <p class="timeline-text-2">12/14/2024, 08:12 PM</p>
                    </div>
                  </div>
                  <a
                    href="javascript:"
                    class="text-link-2 text-blue-1 border-blue-1 map-toggler-1 mt-2 d-table"
                    >Show Map</a
                  >
                </div>
              </div>
              <div class="od-del-map-holder mt-3 d-none">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
                  width="600"
                  height="520"
                  style="border: 0"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  class="w-100 rounded-2"
                ></iframe>
              </div>
            </div>
            <div class="card rounded-4 p-3 mb-3">
              <div class="row">
                <div class="col-md-5">
                  <p class="cc-header-title-1">
                    <img
                      src="/images/truck-icon-1.webp"
                      width="36"
                      height="36"
                      alt="Truck"
                      class="mw-100 h-auto me-1"
                    />
                    123 Main Street, Toronto, ON M5J 2N8
                  </p>
                </div>
                <div class="col-md-7 text-end">
                  <a
                    href="javascript:"
                    class="me-1 d-inline-block p-2"
                    title="Chat with Driver"
                    onclick="chatopen(event, this);"
                    ><img
                      src="/images/chat-icon.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-orange-1 me-1 d-inline-block p-2 slider-1-opener"
                    data-id="#complaintslider"
                    title="Complaints"
                    ><img
                      src="/images/complaint-icon-3.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-blue-1 d-inline-block me-1"
                    data-bs-toggle="modal"
                    data-bs-target="#assignforcollectionmodal"
                    >Assign for Collection</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#complaintmodal"
                    class="btn-orange-1 d-inline-block me-1"
                    >Complaint</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#ordercancelmodal"
                    class="btn-red-1 d-inline-block me-1"
                    >Cancel Order</a
                  >
                  <a
                    href="javascript:"
                    class="btn-blue-bordered-1 d-inline-block co-slider-opener"
                    >Edit Order</a
                  >
                </div>
              </div>
              <div class="cc-body-1 ad-to-table-holder">
                <table class="display nowrap orders-table cuotable">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Driver</th>
                      <th>Product</th>
                      <th>Order Amount</th>
                      <th>Order Quantity</th>
                      <th>Order Created</th>
                      <th>ETA</th>
                      <th>Order Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <a
                          href="javascript:"
                          class="order-id-text-1 di-opener text-decoration-none"
                          >302011</a
                        >
                      </td>
                      <td>
                        <a
                          href="driver-details.php"
                          class="text-decoration-none order-id-text-1 d-block"
                          >Driver Name</a
                        >
                      </td>
                      <td>Product F</td>
                      <td>$121.00</td>
                      <td>30gm</td>
                      <td>15 Jan 2025<br />10:30 pm</td>
                      <td>Approximate Arrival<br />11:30 pm, Today</td>
                      <td>
                        <span class="text-orange-1 fw-semibold"
                          >In-progress Delay</span
                        >
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="od-del-details">
                <div class="od-del-details-right flex-grow-1 p-0 mw-100">
                  <div class="row g-2 mt-0">
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Sold Quantity
                        </p>
                        <p class="card-header-text-2">2.36g</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Received Amount
                        </p>
                        <p class="card-header-text-2">$1325.26</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Unpaid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Paid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                  </div>
                  <div class="de-h-timeline mt-2">
                    <div class="de-h-timeline-item">
                      <img
                        src="/images/delivery-icon-1.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Delivery Started</p>
                      <p class="timeline-text-2">12/14/2024, 06:53 PM</p>
                    </div>
                    <div class="de-h-timeline-item">
                      <div class="de-h-timeline-item-1-thumb d-table mx-auto">
                        <span class="timeline-item-1-ETA-dot"></span>
                      </div>
                      <p class="timeline-text-1">ETA 8 Min</p>
                    </div>
                    <div class="de-h-timeline-item">
                      <div class="de-h-timeline-item-1-thumb d-table mx-auto">
                        <span class="timeline-item-1-ETA-dot"></span>
                      </div>
                      <p class="timeline-text-1">ETA 5 Min</p>
                    </div>
                    <div class="de-h-timeline-item text-end">
                      <img
                        src="/images/delivery-icon-orange.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Approximate Arrival</p>
                      <p class="timeline-text-2">12/14/2024, 08:12 PM</p>
                    </div>
                  </div>
                  <a
                    href="javascript:"
                    class="text-link-2 text-blue-1 border-blue-1 map-toggler-1 mt-2 d-table"
                    >Show Map</a
                  >
                </div>
              </div>
              <div class="od-del-map-holder mt-3 d-none">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
                  width="600"
                  height="520"
                  style="border: 0"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  class="w-100 rounded-2"
                ></iframe>
              </div>
            </div>
            <div class="card rounded-4 p-3 mb-3">
              <div class="row">
                <div class="col-md-5">
                  <p class="cc-header-title-1">
                    <img
                      src="/images/truck-icon-1.webp"
                      width="36"
                      height="36"
                      alt="Truck"
                      class="mw-100 h-auto me-1"
                    />
                    123 Main Street, Toronto, ON M5J 2N8
                  </p>
                </div>
                <div class="col-md-7 text-end">
                  <a
                    href="javascript:"
                    class="me-1 d-inline-block p-2"
                    title="Chat with Driver"
                    onclick="chatopen(event, this);"
                    ><img
                      src="/images/chat-icon.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-orange-1 me-1 d-inline-block p-2 slider-1-opener"
                    data-id="#complaintslider"
                    title="Complaints"
                    ><img
                      src="/images/complaint-icon-3.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-blue-1 d-inline-block me-1"
                    data-bs-toggle="modal"
                    data-bs-target="#assignforcollectionmodal"
                    >Assign for Collection</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#complaintmodal"
                    class="btn-orange-1 d-inline-block me-1"
                    >Complaint</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#ordercancelmodal"
                    class="btn-red-1 d-inline-block me-1"
                    >Cancel Order</a
                  >
                  <a
                    href="javascript:"
                    class="btn-blue-bordered-1 d-inline-block co-slider-opener"
                    >Edit Order</a
                  >
                </div>
              </div>
              <div class="cc-body-1 ad-to-table-holder">
                <table class="display nowrap orders-table cuotable">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Driver</th>
                      <th>Product</th>
                      <th>Order Amount</th>
                      <th>Order Quantity</th>
                      <th>Order Created</th>
                      <th>ETA</th>
                      <th>Order Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <a
                          href="javascript:"
                          class="order-id-text-1 di-opener text-decoration-none"
                          >302011</a
                        >
                      </td>
                      <td>
                        <a
                          href="driver-details.php"
                          class="text-decoration-none order-id-text-1 d-block"
                          >Driver Name</a
                        >
                      </td>
                      <td>Product F</td>
                      <td>$121.00</td>
                      <td>30gm</td>
                      <td>15 Jan 2025<br />10:30 pm</td>
                      <td>Approximate Arrival<br />11:30 pm, Today</td>
                      <td>
                        <span class="text-orange-1 fw-semibold"
                          >In-progress Roll-over</span
                        >
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="od-del-details">
                <div class="od-del-details-right flex-grow-1 p-0 mw-100">
                  <div class="row g-2 mt-0">
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Sold Quantity
                        </p>
                        <p class="card-header-text-2">2.36g</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Received Amount
                        </p>
                        <p class="card-header-text-2">$1325.26</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Unpaid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Paid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                  </div>
                  <div class="de-h-timeline mt-2">
                    <div class="de-h-timeline-item">
                      <img
                        src="/images/delivery-icon-1.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Delivery Started</p>
                      <p class="timeline-text-2">12/14/2024, 06:53 PM</p>
                    </div>
                    <div class="de-h-timeline-item">
                      <div class="de-h-timeline-item-1-thumb d-table mx-auto">
                        <span class="timeline-item-1-ETA-dot"></span>
                      </div>
                      <p class="timeline-text-1">ETA 8 Min</p>
                    </div>
                    <div class="de-h-timeline-item">
                      <div class="de-h-timeline-item-1-thumb d-table mx-auto">
                        <span class="timeline-item-1-ETA-dot"></span>
                      </div>
                      <p class="timeline-text-1">ETA 5 Min</p>
                    </div>
                    <div class="de-h-timeline-item text-end">
                      <img
                        src="/images/delivery-icon-orange.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Approximate Arrival</p>
                      <p class="timeline-text-2">12/14/2024, 08:12 PM</p>
                    </div>
                  </div>
                  <a
                    href="javascript:"
                    class="text-link-2 text-blue-1 border-blue-1 map-toggler-1 mt-2 d-table"
                    >Show Map</a
                  >
                </div>
              </div>
              <div class="od-del-map-holder mt-3 d-none">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
                  width="600"
                  height="520"
                  style="border: 0"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  class="w-100 rounded-2"
                ></iframe>
              </div>
            </div>
            <div class="card rounded-4 p-3 mb-3">
              <div class="row">
                <div class="col-md-5">
                  <p class="cc-header-title-1">
                    <img
                      src="/images/delivery-Bagde-1.svg"
                      width="36"
                      height="36"
                      alt="Truck"
                      class="mw-100 h-auto me-1"
                    />
                    123 Main Street, Toronto, ON M5J 2N8
                  </p>
                </div>
                <div class="col-md-7 text-end">
                  <a
                    href="javascript:"
                    class="me-1 d-inline-block p-2"
                    title="Chat with Driver"
                    onclick="chatopen(event, this);"
                    ><img
                      src="/images/chat-icon.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-orange-1 me-1 d-inline-block p-2 slider-1-opener"
                    data-id="#complaintslider"
                    title="Complaints"
                    ><img
                      src="/images/complaint-icon-3.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-blue-1 d-inline-block me-1"
                    data-bs-toggle="modal"
                    data-bs-target="#assignforcollectionmodal"
                    >Assign for Collection</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#complaintmodal"
                    class="btn-orange-1 d-inline-block me-1"
                    >Complaint</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#ordercancelmodal"
                    class="btn-red-1 d-inline-block me-1"
                    >Cancel Order</a
                  >
                  <a
                    href="javascript:"
                    class="btn-blue-bordered-1 d-inline-block co-slider-opener"
                    >Edit Order</a
                  >
                </div>
              </div>
              <div class="cc-body-1 ad-to-table-holder">
                <table class="display nowrap orders-table cuotable">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Driver</th>
                      <th>Product</th>
                      <th>Order Amount</th>
                      <th>Order Quantity</th>
                      <th>Order Created</th>
                      <th>ETA</th>
                      <th>Order Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <a
                          href="javascript:"
                          class="order-id-text-1 di-opener text-decoration-none"
                          >302011</a
                        >
                      </td>
                      <td>
                        <a
                          href="driver-details.php"
                          class="text-decoration-none order-id-text-1 d-block"
                          >Driver Name</a
                        >
                      </td>
                      <td>Product F</td>
                      <td>$121.00</td>
                      <td>30gm</td>
                      <td>15 Jan 2025<br />10:30 pm</td>
                      <td>Approximate Arrival<br />11:30 pm, Today</td>
                      <td>
                        <span class="text-blue-1 fw-semibold"
                          >Pending Order</span
                        >
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="od-del-details">
                <div class="od-del-details-right flex-grow-1 p-0 mw-100">
                  <div class="row g-2 mt-0">
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Sold Quantity
                        </p>
                        <p class="card-header-text-2">2.36g</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Received Amount
                        </p>
                        <p class="card-header-text-2">$1325.26</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Unpaid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Paid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                  </div>
                  <div class="de-h-timeline mt-2">
                    <div class="de-h-timeline-item">
                      <img
                        src="/images/delivery-icon-1-blue.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Delivery Started</p>
                      <p class="timeline-text-2">12/14/2024, 06:53 PM</p>
                    </div>
                    <div class="de-h-timeline-item">
                      <div class="de-h-timeline-item-1-thumb d-table mx-auto">
                        <span class="timeline-item-1-ETA-dot bg-gray-1"></span>
                      </div>
                      <p class="timeline-text-1">ETA 8 Min</p>
                    </div>
                    <div class="de-h-timeline-item">
                      <div class="de-h-timeline-item-1-thumb d-table mx-auto">
                        <span class="timeline-item-1-ETA-dot bg-gray-1"></span>
                      </div>
                      <p class="timeline-text-1">ETA 5 Min</p>
                    </div>
                    <div class="de-h-timeline-item text-end">
                      <img
                        src="/images/delivery-icon-gray.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Approximate Arrival</p>
                      <p class="timeline-text-2">12/14/2024, 08:12 PM</p>
                    </div>
                  </div>
                  <a
                    href="javascript:"
                    class="text-link-2 text-blue-1 border-blue-1 map-toggler-1 mt-2 d-table"
                    >Show Map</a
                  >
                </div>
              </div>
              <div class="od-del-map-holder mt-3 d-none">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
                  width="600"
                  height="520"
                  style="border: 0"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  class="w-100 rounded-2"
                ></iframe>
              </div>
            </div>
            <div class="card rounded-4 p-3 mb-3">
              <div class="row">
                <div class="col-md-5">
                  <p class="cc-header-title-1">
                    <img
                      src="/images/delivery-Bagde-1.svg"
                      width="36"
                      height="36"
                      alt="Truck"
                      class="mw-100 h-auto me-1"
                    />
                    123 Main Street, Toronto, ON M5J 2N8
                  </p>
                </div>
                <div class="col-md-7 text-end">
                  <a
                    href="javascript:"
                    class="me-1 d-inline-block p-2"
                    title="Chat with Driver"
                    onclick="chatopen(event, this);"
                    ><img
                      src="/images/chat-icon.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-orange-1 me-1 d-inline-block p-2 slider-1-opener"
                    data-id="#complaintslider"
                    title="Complaints"
                    ><img
                      src="/images/complaint-icon-3.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-blue-1 d-inline-block me-1"
                    data-bs-toggle="modal"
                    data-bs-target="#assignforcollectionmodal"
                    >Assign for Collection</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#complaintmodal"
                    class="btn-orange-1 d-inline-block me-1"
                    >Complaint</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#ordercancelmodal"
                    class="btn-red-1 d-inline-block me-1"
                    >Cancel Order</a
                  >
                  <a
                    href="javascript:"
                    class="btn-blue-bordered-1 d-inline-block co-slider-opener"
                    >Edit Order</a
                  >
                </div>
              </div>
              <div class="cc-body-1 ad-to-table-holder">
                <table class="display nowrap orders-table cuotable">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Driver</th>
                      <th>Product</th>
                      <th>Order Amount</th>
                      <th>Order Quantity</th>
                      <th>Order Created</th>
                      <th>ETA</th>
                      <th>Order Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <a
                          href="javascript:"
                          class="order-id-text-1 di-opener text-decoration-none"
                          >302011</a
                        >
                      </td>
                      <td>
                        <a
                          href="driver-details.php"
                          class="text-decoration-none order-id-text-1 d-block"
                          >Driver Name</a
                        >
                      </td>
                      <td>Product F</td>
                      <td>$121.00</td>
                      <td>30gm</td>
                      <td>15 Jan 2025<br />10:30 pm</td>
                      <td>Approximate Arrival<br />11:30 pm, Today</td>
                      <td>
                        <span class="text-blue-1 fw-semibold"
                          >Pending Delay</span
                        >
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="od-del-details">
                <div class="od-del-details-right flex-grow-1 p-0 mw-100">
                  <div class="row g-2 mt-0">
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Sold Quantity
                        </p>
                        <p class="card-header-text-2">2.36g</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Received Amount
                        </p>
                        <p class="card-header-text-2">$1325.26</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Unpaid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Paid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                  </div>
                  <div class="de-h-timeline mt-2">
                    <div class="de-h-timeline-item">
                      <img
                        src="/images/delivery-icon-1-blue.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Delivery Started</p>
                      <p class="timeline-text-2">12/14/2024, 06:53 PM</p>
                    </div>
                    <div class="de-h-timeline-item">
                      <div class="de-h-timeline-item-1-thumb d-table mx-auto">
                        <span class="timeline-item-1-ETA-dot bg-gray-1"></span>
                      </div>
                      <p class="timeline-text-1">ETA 8 Min</p>
                    </div>
                    <div class="de-h-timeline-item">
                      <div class="de-h-timeline-item-1-thumb d-table mx-auto">
                        <span class="timeline-item-1-ETA-dot bg-gray-1"></span>
                      </div>
                      <p class="timeline-text-1">ETA 5 Min</p>
                    </div>
                    <div class="de-h-timeline-item text-end">
                      <img
                        src="/images/delivery-icon-gray.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Approximate Arrival</p>
                      <p class="timeline-text-2">12/14/2024, 08:12 PM</p>
                    </div>
                  </div>
                  <a
                    href="javascript:"
                    class="text-link-2 text-blue-1 border-blue-1 map-toggler-1 mt-2 d-table"
                    >Show Map</a
                  >
                </div>
              </div>
              <div class="od-del-map-holder mt-3 d-none">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
                  width="600"
                  height="520"
                  style="border: 0"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  class="w-100 rounded-2"
                ></iframe>
              </div>
            </div>
            <div class="card rounded-4 p-3 mb-3">
              <div class="row">
                <div class="col-md-5">
                  <p class="cc-header-title-1">
                    <img
                      src="/images/delivery-Bagde-1.svg"
                      width="36"
                      height="36"
                      alt="Truck"
                      class="mw-100 h-auto me-1"
                    />
                    123 Main Street, Toronto, ON M5J 2N8
                  </p>
                </div>
                <div class="col-md-7 text-end">
                  <a
                    href="javascript:"
                    class="me-1 d-inline-block p-2"
                    title="Chat with Driver"
                    onclick="chatopen(event, this);"
                    ><img
                      src="/images/chat-icon.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-orange-1 me-1 d-inline-block p-2 slider-1-opener"
                    data-id="#complaintslider"
                    title="Complaints"
                    ><img
                      src="/images/complaint-icon-3.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-blue-1 d-inline-block me-1"
                    data-bs-toggle="modal"
                    data-bs-target="#assignforcollectionmodal"
                    >Assign for Collection</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#complaintmodal"
                    class="btn-orange-1 d-inline-block me-1"
                    >Complaint</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#ordercancelmodal"
                    class="btn-red-1 d-inline-block me-1"
                    >Cancel Order</a
                  >
                  <a
                    href="javascript:"
                    class="btn-blue-bordered-1 d-inline-block co-slider-opener"
                    >Edit Order</a
                  >
                </div>
              </div>
              <div class="cc-body-1 ad-to-table-holder">
                <table class="display nowrap orders-table cuotable">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Driver</th>
                      <th>Product</th>
                      <th>Order Amount</th>
                      <th>Order Quantity</th>
                      <th>Order Created</th>
                      <th>ETA</th>
                      <th>Order Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <a
                          href="javascript:"
                          class="order-id-text-1 di-opener text-decoration-none"
                          >302011</a
                        >
                      </td>
                      <td>
                        <a
                          href="driver-details.php"
                          class="text-decoration-none order-id-text-1 d-block"
                          >Driver Name</a
                        >
                      </td>
                      <td>Product F</td>
                      <td>$121.00</td>
                      <td>30gm</td>
                      <td>15 Jan 2025<br />10:30 pm</td>
                      <td>Approximate Arrival<br />11:30 pm, Today</td>
                      <td>
                        <span class="text-blue-1 fw-semibold"
                          >Pending Collection</span
                        >
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="od-del-details">
                <div class="od-del-details-right flex-grow-1 p-0 mw-100">
                  <div class="row g-2 mt-0">
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Sold Quantity
                        </p>
                        <p class="card-header-text-2">2.36g</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Received Amount
                        </p>
                        <p class="card-header-text-2">$1325.26</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Unpaid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Paid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                  </div>
                  <div class="de-h-timeline mt-2">
                    <div class="de-h-timeline-item">
                      <img
                        src="/images/delivery-icon-1-blue.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Delivery Started</p>
                      <p class="timeline-text-2">12/14/2024, 06:53 PM</p>
                    </div>
                    <div class="de-h-timeline-item">
                      <div class="de-h-timeline-item-1-thumb d-table mx-auto">
                        <span class="timeline-item-1-ETA-dot bg-gray-1"></span>
                      </div>
                      <p class="timeline-text-1">ETA 8 Min</p>
                    </div>
                    <div class="de-h-timeline-item">
                      <div class="de-h-timeline-item-1-thumb d-table mx-auto">
                        <span class="timeline-item-1-ETA-dot bg-gray-1"></span>
                      </div>
                      <p class="timeline-text-1">ETA 5 Min</p>
                    </div>
                    <div class="de-h-timeline-item text-end">
                      <img
                        src="/images/delivery-icon-gray.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Approximate Arrival</p>
                      <p class="timeline-text-2">12/14/2024, 08:12 PM</p>
                    </div>
                  </div>
                  <a
                    href="javascript:"
                    class="text-link-2 text-blue-1 border-blue-1 map-toggler-1 mt-2 d-table"
                    >Show Map</a
                  >
                </div>
              </div>
              <div class="od-del-map-holder mt-3 d-none">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
                  width="600"
                  height="520"
                  style="border: 0"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  class="w-100 rounded-2"
                ></iframe>
              </div>
            </div>
            <div class="card rounded-4 p-3 mb-3">
              <div class="row">
                <div class="col-md-5">
                  <p class="cc-header-title-1">
                    <img
                      src="/images/delivery-Bagde-1.svg"
                      width="36"
                      height="36"
                      alt="Truck"
                      class="mw-100 h-auto me-1"
                    />
                    123 Main Street, Toronto, ON M5J 2N8
                  </p>
                </div>
                <div class="col-md-7 text-end">
                  <a
                    href="javascript:"
                    class="me-1 d-inline-block p-2"
                    title="Chat with Driver"
                    onclick="chatopen(event, this);"
                    ><img
                      src="/images/chat-icon.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-orange-1 me-1 d-inline-block p-2 slider-1-opener"
                    data-id="#complaintslider"
                    title="Complaints"
                    ><img
                      src="/images/complaint-icon-3.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-blue-1 d-inline-block me-1"
                    data-bs-toggle="modal"
                    data-bs-target="#assignforcollectionmodal"
                    >Assign for Collection</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#complaintmodal"
                    class="btn-orange-1 d-inline-block me-1"
                    >Complaint</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#ordercancelmodal"
                    class="btn-red-1 d-inline-block me-1"
                    >Cancel Order</a
                  >
                  <a
                    href="javascript:"
                    class="btn-blue-bordered-1 d-inline-block co-slider-opener"
                    >Edit Order</a
                  >
                </div>
              </div>
              <div class="cc-body-1 ad-to-table-holder">
                <table class="display nowrap orders-table cuotable">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Driver</th>
                      <th>Product</th>
                      <th>Order Amount</th>
                      <th>Order Quantity</th>
                      <th>Order Created</th>
                      <th>ETA</th>
                      <th>Order Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <a
                          href="javascript:"
                          class="order-id-text-1 di-opener text-decoration-none"
                          >302011</a
                        >
                      </td>
                      <td>
                        <a
                          href="driver-details.php"
                          class="text-decoration-none order-id-text-1 d-block"
                          >Driver Name</a
                        >
                      </td>
                      <td>Product F</td>
                      <td>$121.00</td>
                      <td>30gm</td>
                      <td>15 Jan 2025<br />10:30 pm</td>
                      <td>Approximate Arrival<br />11:30 pm, Today</td>
                      <td>
                        <span class="text-blue-1 fw-semibold"
                          >Pending Roll-over</span
                        >
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="od-del-details">
                <div class="od-del-details-right flex-grow-1 p-0 mw-100">
                  <div class="row g-2 mt-0">
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Sold Quantity
                        </p>
                        <p class="card-header-text-2">2.36g</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Received Amount
                        </p>
                        <p class="card-header-text-2">$1325.26</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Unpaid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Paid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                  </div>
                  <div class="de-h-timeline mt-2">
                    <div class="de-h-timeline-item">
                      <img
                        src="/images/delivery-icon-1-blue.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Delivery Started</p>
                      <p class="timeline-text-2">12/14/2024, 06:53 PM</p>
                    </div>
                    <div class="de-h-timeline-item">
                      <div class="de-h-timeline-item-1-thumb d-table mx-auto">
                        <span class="timeline-item-1-ETA-dot bg-gray-1"></span>
                      </div>
                      <p class="timeline-text-1">ETA 8 Min</p>
                    </div>
                    <div class="de-h-timeline-item">
                      <div class="de-h-timeline-item-1-thumb d-table mx-auto">
                        <span class="timeline-item-1-ETA-dot bg-gray-1"></span>
                      </div>
                      <p class="timeline-text-1">ETA 5 Min</p>
                    </div>
                    <div class="de-h-timeline-item text-end">
                      <img
                        src="/images/delivery-icon-gray.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Approximate Arrival</p>
                      <p class="timeline-text-2">12/14/2024, 08:12 PM</p>
                    </div>
                  </div>
                  <a
                    href="javascript:"
                    class="text-link-2 text-blue-1 border-blue-1 map-toggler-1 mt-2 d-table"
                    >Show Map</a
                  >
                </div>
              </div>
              <div class="od-del-map-holder mt-3 d-none">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
                  width="600"
                  height="520"
                  style="border: 0"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  class="w-100 rounded-2"
                ></iframe>
              </div>
            </div>
            <div class="card rounded-4 p-3 mb-3">
              <div class="row">
                <div class="col-md-5">
                  <p class="cc-header-title-1">
                    <img
                      src="/images/truck-icon-2.webp"
                      width="36"
                      height="36"
                      alt="Truck"
                      class="mw-100 h-auto me-1"
                    />
                    123 Main Street, Toronto, ON M5J 2N8
                  </p>
                </div>
                <div class="col-md-7 text-end">
                  <a
                    href="javascript:"
                    class="me-1 d-inline-block p-2"
                    title="Chat with Driver"
                    onclick="chatopen(event, this);"
                    ><img
                      src="/images/chat-icon.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-orange-1 me-1 d-inline-block p-2 slider-1-opener"
                    data-id="#complaintslider"
                    title="Complaints"
                    ><img
                      src="/images/complaint-icon-3.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-blue-1 d-inline-block me-1"
                    data-bs-toggle="modal"
                    data-bs-target="#assignforcollectionmodal"
                    >Assign for Collection</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#complaintmodal"
                    class="btn-orange-1 d-inline-block me-1"
                    >Complaint</a
                  >
                  <button class="btn-blue-1">
                    <i class="fas fa-rotate-right me-1"></i> Reorder
                  </button>
                </div>
              </div>
              <div class="cc-body-1 ad-to-table-holder">
                <table class="display nowrap orders-table cuotable">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Driver</th>
                      <th>Product</th>
                      <th>Order Amount</th>
                      <th>Order Quantity</th>
                      <th>Order Created</th>
                      <th>ETA</th>
                      <th>Order Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <a
                          href="javascript:"
                          class="order-id-text-1 di-opener text-decoration-none"
                          >302011</a
                        >
                      </td>
                      <td>
                        <a
                          href="driver-details.php"
                          class="text-decoration-none order-id-text-1 d-block"
                          >Driver Name</a
                        >
                      </td>
                      <td>Product F</td>
                      <td>$121.00</td>
                      <td>30gm</td>
                      <td>15 Jan 2025<br />10:30 pm</td>
                      <td>Approximate Arrival<br />11:30 pm, Today</td>
                      <td>
                        <span class="text-green-1 fw-semibold"
                          >Delivered Delayed</span
                        >
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="od-del-details">
                <div class="od-del-details-right flex-grow-1 p-0 mw-100">
                  <div class="row g-2 mt-0">
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Sold Quantity
                        </p>
                        <p class="card-header-text-2">2.36g</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Received Amount
                        </p>
                        <p class="card-header-text-2">$1325.26</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Unpaid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Paid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                  </div>
                  <div class="de-h-timeline mt-2">
                    <div class="de-h-timeline-item">
                      <img
                        src="/images/delivery-icon-1-green.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Delivery Started</p>
                      <p class="timeline-text-2">12/14/2024, 06:53 PM</p>
                    </div>
                    <div class="de-h-timeline-item text-end">
                      <img
                        src="/images/delivery-icon-green.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Delivered</p>
                      <p class="timeline-text-2">12/14/2024, 08:12 PM</p>
                    </div>
                  </div>
                  <a
                    href="javascript:"
                    class="text-link-2 text-blue-1 border-blue-1 map-toggler-1 mt-2 d-table"
                    >Show Map</a
                  >
                </div>
              </div>
              <div class="od-del-map-holder mt-3 d-none">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
                  width="600"
                  height="520"
                  style="border: 0"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  class="w-100 rounded-2"
                ></iframe>
              </div>
            </div>
            <div class="card rounded-4 p-3 mb-3">
              <div class="row">
                <div class="col-md-5">
                  <p class="cc-header-title-1">
                    <img
                      src="/images/truck-icon-2.webp"
                      width="36"
                      height="36"
                      alt="Truck"
                      class="mw-100 h-auto me-1"
                    />
                    123 Main Street, Toronto, ON M5J 2N8
                  </p>
                </div>
                <div class="col-md-7 text-end">
                  <a
                    href="javascript:"
                    class="me-1 d-inline-block p-2"
                    title="Chat with Driver"
                    onclick="chatopen(event, this);"
                    ><img
                      src="/images/chat-icon.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-orange-1 me-1 d-inline-block p-2 slider-1-opener"
                    data-id="#complaintslider"
                    title="Complaints"
                    ><img
                      src="/images/complaint-icon-3.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-blue-1 d-inline-block me-1"
                    data-bs-toggle="modal"
                    data-bs-target="#assignforcollectionmodal"
                    >Assign for Collection</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#complaintmodal"
                    class="btn-orange-1 d-inline-block me-1"
                    >Complaint</a
                  >
                  <button class="btn-blue-1">
                    <i class="fas fa-rotate-right me-1"></i> Reorder
                  </button>
                </div>
              </div>
              <div class="cc-body-1 ad-to-table-holder">
                <table class="display nowrap orders-table cuotable">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Driver</th>
                      <th>Product</th>
                      <th>Order Amount</th>
                      <th>Order Quantity</th>
                      <th>Order Created</th>
                      <th>ETA</th>
                      <th>Order Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <a
                          href="javascript:"
                          class="order-id-text-1 di-opener text-decoration-none"
                          >302011</a
                        >
                      </td>
                      <td>
                        <a
                          href="driver-details.php"
                          class="text-decoration-none order-id-text-1 d-block"
                          >Driver Name</a
                        >
                      </td>
                      <td>Product F</td>
                      <td>$121.00</td>
                      <td>30gm</td>
                      <td>15 Jan 2025<br />10:30 pm</td>
                      <td>Approximate Arrival<br />11:30 pm, Today</td>
                      <td>
                        <span class="text-green-1 fw-semibold"
                          >Delivered Roll-over</span
                        >
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="od-del-details">
                <div class="od-del-details-right flex-grow-1 p-0 mw-100">
                  <div class="row g-2 mt-0">
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Sold Quantity
                        </p>
                        <p class="card-header-text-2">2.36g</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Received Amount
                        </p>
                        <p class="card-header-text-2">$1325.26</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Unpaid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Paid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                  </div>
                  <div class="de-h-timeline mt-2">
                    <div class="de-h-timeline-item">
                      <img
                        src="/images/delivery-icon-1-green.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Delivery Started</p>
                      <p class="timeline-text-2">12/14/2024, 06:53 PM</p>
                    </div>
                    <div class="de-h-timeline-item text-end">
                      <img
                        src="/images/delivery-icon-green.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Delivered</p>
                      <p class="timeline-text-2">12/14/2024, 08:12 PM</p>
                    </div>
                  </div>
                  <a
                    href="javascript:"
                    class="text-link-2 text-blue-1 border-blue-1 map-toggler-1 mt-2 d-table"
                    >Show Map</a
                  >
                </div>
              </div>
              <div class="od-del-map-holder mt-3 d-none">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
                  width="600"
                  height="520"
                  style="border: 0"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  class="w-100 rounded-2"
                ></iframe>
              </div>
            </div>
            <div class="card rounded-4 p-3 mb-3">
              <div class="row">
                <div class="col-md-5">
                  <p class="cc-header-title-1">
                    <img
                      src="/images/truck-icon-3.webp"
                      width="36"
                      height="36"
                      alt="Truck"
                      class="mw-100 h-auto me-1"
                    />
                    123 Main Street, Toronto, ON M5J 2N8
                  </p>
                </div>
                <div class="col-md-7 text-end">
                  <a
                    href="javascript:"
                    class="me-1 d-inline-block p-2"
                    title="Chat with Driver"
                    onclick="chatopen(event, this);"
                    ><img
                      src="/images/chat-icon.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-orange-1 me-1 d-inline-block p-2 slider-1-opener"
                    data-id="#complaintslider"
                    title="Complaints"
                    ><img
                      src="/images/complaint-icon-3.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-blue-1 d-inline-block me-1"
                    data-bs-toggle="modal"
                    data-bs-target="#assignforcollectionmodal"
                    >Assign for Collection</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#complaintmodal"
                    class="btn-orange-1 d-inline-block me-1"
                    >Complaint</a
                  >
                  <button class="btn-blue-1">
                    <i class="fas fa-rotate-right me-1"></i> Reorder
                  </button>
                </div>
              </div>
              <span
                class="badge badge-red-1 w-100 py-2 my-2 rounded-2 text-start fw-medium"
                >This order has been cancelled because the requested item is out
                of stock.</span
              >
              <div class="cc-body-1 ad-to-table-holder">
                <table class="display nowrap orders-table cuotable">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Driver</th>
                      <th>Product</th>
                      <th>Order Amount</th>
                      <th>Order Quantity</th>
                      <th>Order Created</th>
                      <th>Cancelled At</th>
                      <th>Order Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <a
                          href="javascript:"
                          class="order-id-text-1 di-opener text-decoration-none"
                          >302011</a
                        >
                      </td>
                      <td>
                        <a
                          href="driver-details.php"
                          class="text-decoration-none order-id-text-1 d-block"
                          >Driver Name</a
                        >
                      </td>
                      <td>Product F</td>
                      <td>$121.00</td>
                      <td>30gm</td>
                      <td>15 Jan 2025<br />10:30 pm</td>
                      <td>11:30 pm, 14 Dec 2024</td>
                      <td>
                        <span class="text-red-1 fw-semibold"
                          >Cancelled by Driver</span
                        >
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="od-del-details">
                <div class="od-del-details-right flex-grow-1 p-0 mw-100">
                  <div class="row g-2 mt-0">
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Sold Quantity
                        </p>
                        <p class="card-header-text-2">2.36g</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Received Amount
                        </p>
                        <p class="card-header-text-2">$1325.26</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Unpaid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Paid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                  </div>
                  <div class="de-h-timeline mt-2">
                    <div class="de-h-timeline-item">
                      <img
                        src="/images/delivery-icon-1-red.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Delivery Started</p>
                      <p class="timeline-text-2">12/14/2024, 06:53 PM</p>
                    </div>
                    <div class="de-h-timeline-item text-end">
                      <img
                        src="/images/cancelled-icon-2.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Cancelled by Driver</p>
                      <p class="timeline-text-2">12/14/2024, 08:12 PM</p>
                    </div>
                  </div>
                  <a
                    href="javascript:"
                    class="text-link-2 text-blue-1 border-blue-1 map-toggler-1 mt-2 d-table"
                    >Show Map</a
                  >
                </div>
              </div>
              <div class="od-del-map-holder mt-3 d-none">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
                  width="600"
                  height="520"
                  style="border: 0"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  class="w-100 rounded-2"
                ></iframe>
              </div>
            </div>
            <div class="card rounded-4 p-3 mb-3">
              <div class="row">
                <div class="col-md-5">
                  <p class="cc-header-title-1">
                    <img
                      src="/images/truck-icon-3.webp"
                      width="36"
                      height="36"
                      alt="Truck"
                      class="mw-100 h-auto me-1"
                    />
                    123 Main Street, Toronto, ON M5J 2N8
                  </p>
                </div>
                <div class="col-md-7 text-end">
                  <a
                    href="javascript:"
                    class="me-1 d-inline-block p-2"
                    title="Chat with Driver"
                    onclick="chatopen(event, this);"
                    ><img
                      src="/images/chat-icon.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-orange-1 me-1 d-inline-block p-2 slider-1-opener"
                    data-id="#complaintslider"
                    title="Complaints"
                    ><img
                      src="/images/complaint-icon-3.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-blue-1 d-inline-block me-1"
                    data-bs-toggle="modal"
                    data-bs-target="#assignforcollectionmodal"
                    >Assign for Collection</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#complaintmodal"
                    class="btn-orange-1 d-inline-block me-1"
                    >Complaint</a
                  >
                  <button class="btn-blue-1">
                    <i class="fas fa-rotate-right me-1"></i> Reorder
                  </button>
                </div>
              </div>
              <span
                class="badge badge-red-1 w-100 py-2 my-2 rounded-2 text-start fw-medium"
                >This order has been cancelled because the requested item is out
                of stock.</span
              >
              <div class="cc-body-1 ad-to-table-holder">
                <table class="display nowrap orders-table cuotable">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Driver</th>
                      <th>Product</th>
                      <th>Order Amount</th>
                      <th>Order Quantity</th>
                      <th>Order Created</th>
                      <th>Cancelled At</th>
                      <th>Order Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <a
                          href="javascript:"
                          class="order-id-text-1 di-opener text-decoration-none"
                          >302011</a
                        >
                      </td>
                      <td>
                        <a
                          href="driver-details.php"
                          class="text-decoration-none order-id-text-1 d-block"
                          >Driver Name</a
                        >
                      </td>
                      <td>Product F</td>
                      <td>$121.00</td>
                      <td>30gm</td>
                      <td>15 Jan 2025<br />10:30 pm</td>
                      <td>11:30 pm, 14 Dec 2024</td>
                      <td>
                        <span class="text-red-1 fw-semibold"
                          >Cancelled by Dispatcher</span
                        >
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="od-del-details">
                <div class="od-del-details-right flex-grow-1 p-0 mw-100">
                  <div class="row g-2 mt-0">
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Sold Quantity
                        </p>
                        <p class="card-header-text-2">2.36g</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Received Amount
                        </p>
                        <p class="card-header-text-2">$1325.26</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Unpaid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Paid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                  </div>
                  <div class="de-h-timeline mt-2">
                    <div class="de-h-timeline-item">
                      <img
                        src="/images/delivery-icon-1-red.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Delivery Started</p>
                      <p class="timeline-text-2">12/14/2024, 06:53 PM</p>
                    </div>
                    <div class="de-h-timeline-item text-end">
                      <img
                        src="/images/cancelled-icon-2.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Cancelled by Dispatcher</p>
                      <p class="timeline-text-2">12/14/2024, 08:12 PM</p>
                    </div>
                  </div>
                  <a
                    href="javascript:"
                    class="text-link-2 text-blue-1 border-blue-1 map-toggler-1 mt-2 d-table"
                    >Show Map</a
                  >
                </div>
              </div>
              <div class="od-del-map-holder mt-3 d-none">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
                  width="600"
                  height="520"
                  style="border: 0"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  class="w-100 rounded-2"
                ></iframe>
              </div>
            </div>
            <div class="card rounded-4 p-3 mb-3">
              <div class="row">
                <div class="col-md-5">
                  <p class="cc-header-title-1">
                    <img
                      src="/images/truck-icon-3.webp"
                      width="36"
                      height="36"
                      alt="Truck"
                      class="mw-100 h-auto me-1"
                    />
                    123 Main Street, Toronto, ON M5J 2N8
                  </p>
                </div>
                <div class="col-md-7 text-end">
                  <a
                    href="javascript:"
                    class="me-1 d-inline-block p-2"
                    title="Chat with Driver"
                    onclick="chatopen(event, this);"
                    ><img
                      src="/images/chat-icon.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-orange-1 me-1 d-inline-block p-2 slider-1-opener"
                    data-id="#complaintslider"
                    title="Complaints"
                    ><img
                      src="/images/complaint-icon-3.svg"
                      alt="complaint"
                      width="24"
                      height="24"
                      class="mw-100 h-auto"
                  /></a>
                  <a
                    href="javascript:"
                    class="btn-blue-1 d-inline-block me-1"
                    data-bs-toggle="modal"
                    data-bs-target="#assignforcollectionmodal"
                    >Assign for Collection</a
                  >
                  <a
                    href="javascript:"
                    data-bs-toggle="modal"
                    data-bs-target="#complaintmodal"
                    class="btn-orange-1 d-inline-block me-1"
                    >Complaint</a
                  >
                  <button class="btn-blue-1">
                    <i class="fas fa-rotate-right me-1"></i> Reorder
                  </button>
                </div>
              </div>
              <span
                class="badge badge-red-1 w-100 py-2 my-2 rounded-2 text-start fw-medium"
                >This order has been cancelled because the requested item is out
                of stock.</span
              >
              <div class="cc-body-1 ad-to-table-holder">
                <table class="display nowrap orders-table cuotable">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Driver</th>
                      <th>Product</th>
                      <th>Order Amount</th>
                      <th>Order Quantity</th>
                      <th>Order Created</th>
                      <th>Cancelled At</th>
                      <th>Order Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <a
                          href="javascript:"
                          class="order-id-text-1 di-opener text-decoration-none"
                          >302011</a
                        >
                      </td>
                      <td>
                        <a
                          href="driver-details.php"
                          class="text-decoration-none order-id-text-1 d-block"
                          >Driver Name</a
                        >
                      </td>
                      <td>Product F</td>
                      <td>$121.00</td>
                      <td>30gm</td>
                      <td>15 Jan 2025<br />10:30 pm</td>
                      <td>11:30 pm, 14 Dec 2024</td>
                      <td>
                        <span class="text-red-1 fw-semibold"
                          >Cancelled by Master</span
                        >
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="od-del-details">
                <div class="od-del-details-right flex-grow-1 p-0 mw-100">
                  <div class="row g-2 mt-0">
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Sold Quantity
                        </p>
                        <p class="card-header-text-2">2.36g</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Received Amount
                        </p>
                        <p class="card-header-text-2">$1325.26</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Unpaid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                    <div class="col-3">
                      <div class="card shadow-none border-light-2 py-2 px-3">
                        <p class="card-header-text-1 fw-medium">
                          Paid Collection
                        </p>
                        <p class="card-header-text-2">$1025.35</p>
                      </div>
                    </div>
                  </div>
                  <div class="de-h-timeline mt-2">
                    <div class="de-h-timeline-item">
                      <img
                        src="/images/delivery-icon-1-red.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Delivery Started</p>
                      <p class="timeline-text-2">12/14/2024, 06:53 PM</p>
                    </div>
                    <div class="de-h-timeline-item text-end">
                      <img
                        src="/images/cancelled-icon-2.svg"
                        width="40"
                        height="40"
                        alt="icon"
                        class="mw-100 h-auto mb-1"
                      />
                      <p class="timeline-text-1">Cancelled by Master</p>
                      <p class="timeline-text-2">12/14/2024, 08:12 PM</p>
                    </div>
                  </div>
                  <a
                    href="javascript:"
                    class="text-link-2 text-blue-1 border-blue-1 map-toggler-1 mt-2 d-table"
                    >Show Map</a
                  >
                </div>
              </div>
              <div class="od-del-map-holder mt-3 d-none">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17748.74075899378!2d-79.04629805833538!3d43.85254678304749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4dfecc0aa0f87%3A0x6e93cc9a0ae1208a!2sCanada%20Computers%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1736769448030!5m2!1sen!2sin"
                  width="600"
                  height="520"
                  style="border: 0"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  class="w-100 rounded-2"
                ></iframe>
              </div>
            </div>
          </div>
          <div
            class="tab-pane fade p-3 rounded-3 card"
            id="disd-tab-item-4"
            role="tabpanel"
            aria-labelledby="disd-tab-4"
            tabindex="0"
          >
            <div class="row">
              <div class="col-md-6">
                <div class="badge badge-green-1 d-block rounded-2 p-3">
                  <p class="text-1 fw-semibold text-green-1 mb-2">
                    Online Time
                  </p>
                  <p class="text-2 fw-bold text-green-1">112.5 hrs</p>
                </div>
              </div>
              <div class="col-md-6">
                <div class="badge badge-orange-1 d-block rounded-2 p-3">
                  <p class="text-1 fw-semibold text-orange-1 mb-2">
                    Offline Time
                  </p>
                  <p class="text-2 fw-bold text-orange-1">30 hrs</p>
                </div>
              </div>
            </div>
            <div class="accordion cust-acc-1">
              <div class="accordion-item">
                <button
                  class="accordion-button shadow-none"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#pq-acc-1"
                  aria-expanded="true"
                  aria-controls="pq-acc-1"
                >
                  <div class="col-6">
                    <p class="pq-title-1">12 Dec 2023</p>
                  </div>
                  <div class="col-6 text-end">
                    <p class="pq-text-1 pe-4">5 hrs</p>
                  </div>
                </button>
                <div id="pq-acc-1" class="accordion-collapse collapse show">
                  <div class="accordion-body">
                    <div class="row mb-1">
                      <div class="col-9">
                        <p class="pq-title-2">Online 2:00 pm</p>
                      </div>
                      <div class="col-3 text-end">
                        <p class="pq-text-2 pe-3">2 hrs</p>
                      </div>
                    </div>
                    <div class="row mb-1">
                      <div class="col-9">
                        <p class="pq-title-2">Offline 4:00 pm</p>
                      </div>
                      <div class="col-3 text-end">
                        <p class="pq-text-2 pe-3">.5 hrs</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="accordion-item">
                <button
                  class="accordion-button shadow-none collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#pq-acc-2"
                  aria-expanded="false"
                  aria-controls="pq-acc-2"
                >
                  <div class="col-6">
                    <p class="pq-title-1">11 Dec 2023</p>
                  </div>
                  <div class="col-6 text-end">
                    <p class="pq-text-1 pe-4">6 hrs</p>
                  </div>
                </button>
                <div id="pq-acc-2" class="accordion-collapse collapse">
                  <div class="accordion-body">
                    <div class="row mb-1">
                      <div class="col-9">
                        <p class="pq-title-2">Online 2:00 pm</p>
                      </div>
                      <div class="col-3 text-end">
                        <p class="pq-text-2 pe-3">2 hrs</p>
                      </div>
                    </div>
                    <div class="row mb-1">
                      <div class="col-9">
                        <p class="pq-title-2">Offline 4:00 pm</p>
                      </div>
                      <div class="col-3 text-end">
                        <p class="pq-text-2 pe-3">.5 hrs</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="accordion-item">
                <button
                  class="accordion-button shadow-none collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#pq-acc-3"
                  aria-expanded="false"
                  aria-controls="pq-acc-3"
                >
                  <div class="col-6">
                    <p class="pq-title-1">10 Dec 2023</p>
                  </div>
                  <div class="col-6 text-end">
                    <p class="pq-text-1 pe-4">7 hrs</p>
                  </div>
                </button>
                <div id="pq-acc-3" class="accordion-collapse collapse">
                  <div class="accordion-body">
                    <div class="row mb-1">
                      <div class="col-9">
                        <p class="pq-title-2">Online 2:00 pm</p>
                      </div>
                      <div class="col-3 text-end">
                        <p class="pq-text-2 pe-3">2 hrs</p>
                      </div>
                    </div>
                    <div class="row mb-1">
                      <div class="col-9">
                        <p class="pq-title-2">Offline 4:00 pm</p>
                      </div>
                      <div class="col-3 text-end">
                        <p class="pq-text-2 pe-3">.5 hrs</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="accordion-item">
                <button
                  class="accordion-button shadow-none collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#pq-acc-4"
                  aria-expanded="false"
                  aria-controls="pq-acc-4"
                >
                  <div class="col-6">
                    <p class="pq-title-1">09 Dec 2023</p>
                  </div>
                  <div class="col-6 text-end">
                    <p class="pq-text-1 pe-4">10 hrs</p>
                  </div>
                </button>
                <div id="pq-acc-4" class="accordion-collapse collapse">
                  <div class="accordion-body">
                    <div class="row mb-1">
                      <div class="col-9">
                        <p class="pq-title-2">Online 2:00 pm</p>
                      </div>
                      <div class="col-3 text-end">
                        <p class="pq-text-2 pe-3">2 hrs</p>
                      </div>
                    </div>
                    <div class="row mb-1">
                      <div class="col-9">
                        <p class="pq-title-2">Offline 4:00 pm</p>
                      </div>
                      <div class="col-3 text-end">
                        <p class="pq-text-2 pe-3">.5 hrs</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            class="tab-pane fade p-3 rounded-3 card"
            id="disd-tab-item-5"
            role="tabpanel"
            aria-labelledby="disd-tab-5"
            tabindex="0"
          >
            <div class="row">
              <div class="col-md-10">
                <p class="text-1 fw-medium">
                  50 hrs Payment - Paid by Master - 12 Dec 2023 at 9:30 pm
                </p>
              </div>
              <div class="col-md-2 text-end">
                <p class="text-1 fw-bold">$340</p>
              </div>
            </div>
            <hr />
            <div class="row">
              <div class="col-md-10">
                <p class="text-1 fw-medium">
                  55 hrs Payment - Paid by Master - 12 November 2023 at 9:30 pm
                </p>
              </div>
              <div class="col-md-2 text-end">
                <p class="text-1 fw-bold">$440</p>
              </div>
            </div>
            <hr />
            <div class="row">
              <div class="col-md-10">
                <p class="text-1 fw-medium">
                  45 hrs Payment - Paid by Master - 01 November 2023 at 9:30 pm
                </p>
              </div>
              <div class="col-md-2 text-end">
                <p class="text-1 fw-bold">$240</p>
              </div>
            </div>
            <hr />
            <div class="row">
              <div class="col-md-10">
                <p class="text-1 fw-medium">
                  52 hrs Payment - Paid by Master - 15 October 2023 at 9:30 pm
                </p>
              </div>
              <div class="col-md-2 text-end">
                <p class="text-1 fw-bold">$360</p>
              </div>
            </div>
            <hr />
            <div class="row">
              <div class="col-md-10">
                <p class="text-1 fw-medium">
                  65 hrs Payment - Paid by Master - 11 October 2023 at 9:30 pm
                </p>
              </div>
              <div class="col-md-2 text-end">
                <p class="text-1 fw-bold">$440</p>
              </div>
            </div>
            <hr />
            <div class="row">
              <div class="col-md-10">
                <p class="text-1 fw-medium">
                  23 hrs Payment - Paid by Master - 12 September 2023 at 9:30 pm
                </p>
              </div>
              <div class="col-md-2 text-end">
                <p class="text-1 fw-bold">$140</p>
              </div>
            </div>
            <hr />
            <div class="row">
              <div class="col-md-10">
                <p class="text-1 fw-medium">
                  47 hrs Payment - Paid by Master - 12 August 2023 at 9:30 pm
                </p>
              </div>
              <div class="col-md-2 text-end">
                <p class="text-1 fw-bold">$320</p>
              </div>
            </div>
            <hr />
          </div>
          <div
            class="tab-pane fade p-3 rounded-3 card"
            id="disd-tab-item-6"
            role="tabpanel"
            aria-labelledby="disd-tab-6"
            tabindex="0"
          >
            <div class="row">
              <div class="col-md-10">
                <p class="text-1 fw-medium">
                  Product-F added - 12 Dec 2023 at 9:30 pm
                </p>
              </div>
              <div class="col-md-2 text-end">
                <p class="text-1 fw-bold">10 kg</p>
              </div>
            </div>
            <hr />
            <div class="row">
              <div class="col-md-10">
                <p class="text-1 fw-medium">
                  Product-G added - 11 Dec 2023 at 9:30 pm
                </p>
              </div>
              <div class="col-md-2 text-end">
                <p class="text-1 fw-bold">23 kg</p>
              </div>
            </div>
            <hr />
            <div class="row">
              <div class="col-md-10">
                <p class="text-1 fw-medium">
                  Product-H added - 10 Dec 2023 at 9:30 pm
                </p>
              </div>
              <div class="col-md-2 text-end">
                <p class="text-1 fw-bold">9 kg</p>
              </div>
            </div>
            <hr />
            <div class="row">
              <div class="col-md-10">
                <p class="text-1 fw-medium">
                  Product-K added - 08 Dec 2023 at 9:30 pm
                </p>
              </div>
              <div class="col-md-2 text-end">
                <p class="text-1 fw-bold">11 kg</p>
              </div>
            </div>
            <hr />
            <div class="row">
              <div class="col-md-10">
                <p class="text-1 fw-medium">
                  Product-F added - 04 Dec 2023 at 9:30 pm
                </p>
              </div>
              <div class="col-md-2 text-end">
                <p class="text-1 fw-bold">12 kg</p>
              </div>
            </div>
            <hr />
            <div class="row">
              <div class="col-md-10">
                <p class="text-1 fw-medium">
                  Product-F added - 02 Dec 2023 at 9:30 pm
                </p>
              </div>
              <div class="col-md-2 text-end">
                <p class="text-1 fw-bold">20 kg</p>
              </div>
            </div>
            <hr />
          </div>
        </div>
      </div>
    </div>

    <div class="di-slider">
      <div class="di-header mb-3 justify-content-start">
        <a
          href="all-orders.php"
          title="View All Orders"
          class="di-title-1 line-height-1"
          >#302012</a
        >
        <a
          href="order-details.php"
          title="View Order Details"
          class="map-pop-link-1 ms-2 line-height-1"
          ><i class="fa-solid fa-up-right-from-square"></i
        ></a>
        <a href="javascript:" title="Close" class="di-closer ms-auto me-0"
          ><i class="fas fa-times"></i
        ></a>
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
              <option
                value="2"
                data-dp="/images/dp-2.webp"
                data-status="offline"
              >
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
            <div class="di-cr-cntnt-holder-2 d-flex align-items-center mt-1">
              <span class="badge badge-green-1" id="oi-dr-status">Online</span>
              <a href="driver-details.php" class="text-link-1 ms-3 pt-0">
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
                  /></svg>View Profile
              </a>
            </div>
          </div>
        </div>
        <div
          class="di-card-1-right d-inline-flex flex-wrap align-items-center justify-content-end"
        >
          <a
            href="javascript:"
            class="text-link-2 inorderchatopener border-0"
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
              /></svg>Suspend Driver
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
              href="client-details.php"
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
            <a href="javascript:" class="di-text-2 text-decoration-none"
              ><i class="fas fa-phone me-1"></i> +1 654-3233-455</a
            >
          </div>
        </div>
        <p class="di-text-2 mt-1 d-flex align-items-start w-100 oi-cl-loc">
          1725 Pure Springs Blvd., Pickering, ON L1X 0C4<a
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
              <p class="di-qs-text-1 oi-oq-quantity">
                2.36<span class="oi-oq-measure">gm</span>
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
              <a href="javascript:" class="oi-oq-editor"
                ><i class="fas fa-pencil"></i
              ></a>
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
        <button class="btn-red-1 w-100 mt-3 co-actions-nav">
          Cancel Order
        </button>
        <div
          class="co-actions position-relative bg-light rounded-3 p-2 w-100 mt-3"
        >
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
              <input
                id="co-by-3"
                type="radio"
                value="3"
                name="radio-group"
                checked
              />
              <label for="co-by-3">By Client</label>
            </div>
            <div class="md-checkbox md-checkbox-green position-relative">
              <input id="co-by-4" type="radio" value="3" name="radio-group" />
              <label for="co-by-4">By Master</label>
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
          <a
            href="javascript:"
            class="pd-item-opener"
            title="Click for More Info"
          >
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
              <p class="pd-text-1">123 Main Street, Toronto, ON M5J 2N8</p>
              <p class="pd-text-2">ETA: 12/12/2022, 05:15</p>
            </div>
          </a>
          <a
            href="javascript:"
            class="pd-item-chat-opener inorderchatopener"
            title="Chat With Driver"
          >
            <img
              src="/images/chat-icon.svg"
              width="18"
              height="18"
              alt="Chat Icon"
            />
          </a>
        </div>
        <div class="pd-item-1">
          <a
            href="javascript:"
            class="pd-item-opener"
            title="Click for More Info"
          >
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
              <p class="pd-text-1">123 Main Street, Toronto, ON M5J 2N8</p>
              <p class="pd-text-2">ETA: 12/12/2022, 05:15</p>
            </div>
          </a>
          <a
            href="javascript:"
            class="pd-item-chat-opener inorderchatopener"
            title="Chat With Driver"
          >
            <img
              src="/images/chat-icon.svg"
              width="18"
              height="18"
              alt="Chat Icon"
            />
          </a>
        </div>
        <div class="pd-item-1">
          <a
            href="javascript:"
            class="pd-item-opener"
            title="Click for More Info"
          >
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
              <p class="pd-text-1">123 Main Street, Toronto, ON M5J 2N8</p>
              <p class="pd-text-2">ETA: 12/12/2022, 05:15</p>
            </div>
          </a>
          <a
            href="javascript:"
            class="pd-item-chat-opener inorderchatopener"
            title="Chat With Driver"
          >
            <img
              src="/images/chat-icon.svg"
              width="18"
              height="18"
              alt="Chat Icon"
            />
          </a>
        </div>
        <div class="pd-item-1">
          <a
            href="javascript:"
            class="pd-item-opener"
            title="Click for More Info"
          >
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
              <p class="pd-text-1">123 Main Street, Toronto, ON M5J 2N8</p>
              <p class="pd-text-2">ETA: 12/12/2022, 05:15</p>
            </div>
          </a>
          <a
            href="javascript:"
            class="pd-item-chat-opener inorderchatopener"
            title="Chat With Driver"
          >
            <img
              src="/images/chat-icon.svg"
              width="18"
              height="18"
              alt="Chat Icon"
            />
          </a>
        </div>
        <div class="pd-item-1">
          <a
            href="javascript:"
            class="pd-item-opener"
            title="Click for More Info"
          >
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
              <p class="pd-text-1">123 Main Street, Toronto, ON M5J 2N8</p>
              <p class="pd-text-2">ETA: 12/12/2022, 05:15</p>
            </div>
          </a>
          <a
            href="javascript:"
            class="pd-item-chat-opener inorderchatopener"
            title="Chat With Driver"
          >
            <img
              src="/images/chat-icon.svg"
              width="18"
              height="18"
              alt="Chat Icon"
            />
          </a>
        </div>
      </div>
      <a
        href="add-order.php"
        class="btn-blue-1 text-center d-table mx-auto px-3"
        ><i class="fas fa-plus me-1"></i>Add More</a
      >
    </div>
    <div class="co-slider">
      <div class="co-header mb-3 pb-3 border-bottom">
        <div class="row align-items-center">
          <div class="col-md-6">
            <p class="co-title-1">Edit Order</p>
          </div>
          <div class="col-md-6 text-end">
            <a
              href="javascript:"
              class="co-closer btn-bordered-1 me-2 d-inline-block"
              ><i class="fas fa-times me-1"></i> Close</a
            >
            <a href="javascript:" class="co-closer btn-blue-1 d-inline-block"
              ><i class="fas fa-save me-1"></i> Save</a
            >
          </div>
        </div>
      </div>
      <p class="co-title-2 mb-3">Client Details</p>
      <form action="" class="row g-3">
        <div class="col-md-6">
          <div class="form-group">
            <label class="fw-semibold" for="">Full Name</label>
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="Enter Full Name"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label class="fw-semibold" for="">Phone Number</label>
            <div class="input-group ao-input-group">
              <div class="input-group-text">
                <select name="countryCode" class="cc-dropdown" id="countryCode">
                  <option value="+1">+1</option>
                  <option value="+93">+93</option>
                  <option value="+355">+355</option>
                  <option value="+213">+213</option>
                  <option value="+1684">+1684</option>
                  <option value="+376">+376</option>
                  <option value="+244">+244</option>
                  <option value="+1264">+1264</option>
                  <option value="+672">+672</option>
                  <option value="+1268">+1268</option>
                  <option value="+54">+54</option>
                  <option value="+374">+374</option>
                  <option value="+297">+297</option>
                  <option value="+61">+61</option>
                  <option value="+43">+43</option>
                  <option value="+994">+994</option>
                  <option value="+1242">+1242</option>
                  <option value="+973">+973</option>
                  <option value="+880">+880</option>
                  <option value="+32">+32</option>
                  <option value="+501">+501</option>
                  <option value="+229">+229</option>
                  <option value="+975">+975</option>
                  <option value="+591">+591</option>
                  <option value="+387">+387</option>
                  <option value="+267">+267</option>
                  <option value="+55">+55</option>
                  <option value="+246">+246</option>
                  <option value="+673">+673</option>
                  <option value="+359">+359</option>
                  <option value="+226">+226</option>
                  <option value="+257">+257</option>
                  <option value="+855">+855</option>
                  <option value="+237">+237</option>
                  <option value="+1">+1</option>
                  <option value="+238">+238</option>
                  <option value="+345">+345</option>
                  <option value="+236">+236</option>
                  <option value="+235">+235</option>
                  <option value="+56">+56</option>
                  <option value="+86">+86</option>
                  <option value="+61">+61</option>
                  <option value="+57">+57</option>
                  <option value="+269">+269</option>
                  <option value="+242">+242</option>
                  <option value="+243">+243</option>
                  <option value="+682">+682</option>
                  <option value="+506">+506</option>
                  <option value="+225">+225</option>
                  <option value="+385">+385</option>
                  <option value="+53">+53</option>
                  <option value="+599">+599</option>
                  <option value="+357">+357</option>
                  <option value="+420">+420</option>
                  <option value="+45">+45</option>
                  <option value="+253">+253</option>
                  <option value="+1767">+1767</option>
                  <option value="+1809">+1809</option>
                  <option value="+593">+593</option>
                  <option value="+20">+20</option>
                  <option value="+503">+503</option>
                  <option value="+240">+240</option>
                  <option value="+291">+291</option>
                  <option value="+372">+372</option>
                  <option value="+251">+251</option>
                  <option value="+500">+500</option>
                  <option value="+298">+298</option>
                  <option value="+679">+679</option>
                  <option value="+358">+358</option>
                  <option value="+33">+33</option>
                  <option value="+594">+594</option>
                  <option value="+689">+689</option>
                  <option value="+241">+241</option>
                  <option value="+220">+220</option>
                  <option value="+995">+995</option>
                  <option value="+49">+49</option>
                  <option value="+233">+233</option>
                  <option value="+350">+350</option>
                  <option value="+30">+30</option>
                  <option value="+299">+299</option>
                  <option value="+1473">+1473</option>
                  <option value="+590">+590</option>
                  <option value="+1671">+1671</option>
                  <option value="+502">+502</option>
                  <option value="+44">+44</option>
                  <option value="+224">+224</option>
                  <option value="+245">+245</option>
                  <option value="+592">+592</option>
                  <option value="+509">+509</option>
                  <option value="+504">+504</option>
                  <option value="+852">+852</option>
                  <option value="+36">+36</option>
                  <option value="+354">+354</option>
                  <option value="+91">+91</option>
                  <option value="+62">+62</option>
                  <option value="+98">+98</option>
                  <option value="+964">+964</option>
                  <option value="+353">+353</option>
                  <option value="+972">+972</option>
                  <option value="+39">+39</option>
                  <option value="+1876">+1876</option>
                  <option value="+81">+81</option>
                  <option value="+962">+962</option>
                  <option value="+7">+7</option>
                  <option value="+254">+254</option>
                  <option value="+686">+686</option>
                  <option value="+850">+850</option>
                  <option value="+82">+82</option>
                  <option value="+965">+965</option>
                  <option value="+996">+996</option>
                  <option value="+856">+856</option>
                  <option value="+371">+371</option>
                  <option value="+961">+961</option>
                  <option value="+266">+266</option>
                  <option value="+231">+231</option>
                  <option value="+218">+218</option>
                  <option value="+423">+423</option>
                  <option value="+370">+370</option>
                  <option value="+352">+352</option>
                  <option value="+853">+853</option>
                  <option value="+389">+389</option>
                  <option value="+261">+261</option>
                  <option value="+265">+265</option>
                  <option value="+60">+60</option>
                  <option value="+960">+960</option>
                  <option value="+223">+223</option>
                  <option value="+356">+356</option>
                  <option value="+692">+692</option>
                  <option value="+222">+222</option>
                  <option value="+230">+230</option>
                  <option value="+262">+262</option>
                  <option value="+52">+52</option>
                  <option value="+691">+691</option>
                  <option value="+373">+373</option>
                  <option value="+377">+377</option>
                  <option value="+976">+976</option>
                  <option value="+382">+382</option>
                  <option value="+1664">+1664</option>
                  <option value="+212">+212</option>
                  <option value="+258">+258</option>
                  <option value="+95">+95</option>
                  <option value="+264">+264</option>
                  <option value="+674">+674</option>
                  <option value="+977">+977</option>
                  <option value="+31">+31</option>
                  <option value="+687">+687</option>
                  <option value="+64">+64</option>
                  <option value="+505">+505</option>
                  <option value="+227">+227</option>
                  <option value="+234">+234</option>
                  <option value="+683">+683</option>
                  <option value="+672">+672</option>
                  <option value="+1670">+1670</option>
                  <option value="+47">+47</option>
                  <option value="+968">+968</option>
                  <option value="+92">+92</option>
                  <option value="+680">+680</option>
                  <option value="+970">+970</option>
                  <option value="+507">+507</option>
                  <option value="+675">+675</option>
                  <option value="+595">+595</option>
                  <option value="+51">+51</option>
                  <option value="+63">+63</option>
                  <option value="+48">+48</option>
                  <option value="+351">+351</option>
                  <option value="+974">+974</option>
                  <option value="+40">+40</option>
                  <option value="+250">+250</option>
                  <option value="+262">+262</option>
                  <option value="+590">+590</option>
                  <option value="+290">+290</option>
                  <option value="+1869">+1869</option>
                  <option value="+1758">+1758</option>
                  <option value="+508">+508</option>
                  <option value="+1784">+1784</option>
                  <option value="+685">+685</option>
                  <option value="+378">+378</option>
                  <option value="+239">+239</option>
                  <option value="+966">+966</option>
                  <option value="+221">+221</option>
                  <option value="+381">+381</option>
                  <option value="+248">+248</option>
                  <option value="+232">+232</option>
                  <option value="+65">+65</option>
                  <option value="+1721">+1721</option>
                  <option value="+421">+421</option>
                  <option value="+386">+386</option>
                  <option value="+677">+677</option>
                  <option value="+252">+252</option>
                  <option value="+27">+27</option>
                  <option value="+82">+82</option>
                  <option value="+34">+34</option>
                  <option value="+94">+94</option>
                  <option value="+249">+249</option>
                  <option value="+597">+597</option>
                  <option value="+47">+47</option>
                  <option value="+268">+268</option>
                  <option value="+46">+46</option>
                  <option value="+41">+41</option>
                  <option value="+963">+963</option>
                  <option value="+886">+886</option>
                  <option value="+992">+992</option>
                  <option value="+255">+255</option>
                  <option value="+66">+66</option>
                  <option value="+228">+228</option>
                  <option value="+690">+690</option>
                  <option value="+676">+676</option>
                  <option value="+1868">+1868</option>
                  <option value="+216">+216</option>
                  <option value="+90">+90</option>
                  <option value="+993">+993</option>
                  <option value="+1649">+1649</option>
                  <option value="+688">+688</option>
                  <option value="+256">+256</option>
                  <option value="+380">+380</option>
                  <option value="+971">+971</option>
                  <option value="+44">+44</option>
                  <option value="+1">+1</option>
                  <option value="+598">+598</option>
                  <option value="+998">+998</option>
                  <option value="+678">+678</option>
                  <option value="+379">+379</option>
                  <option value="+58">+58</option>
                  <option value="+84">+84</option>
                  <option value="+681">+681</option>
                  <option value="+212">+212</option>
                  <option value="+967">+967</option>
                  <option value="+260">+260</option>
                  <option value="+263">+263</option>
                </select>
              </div>
              <input
                type="text"
                class="form-control shadow-none"
                placeholder="Enter Phone Number"
              />
            </div>
          </div>
        </div>
        <div class="col-md-12">
          <div class="form-group">
            <label class="fw-semibold" for="">Home Address</label>
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="Enter Home Address"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label class="fw-semibold" for="">City</label>
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="Enter City"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label class="fw-semibold" for="">Postal Code</label>
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="Enter Postal Code"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label class="fw-semibold" for="">Country</label>
            <select
              class="form-control select-control-1 shadow-none cc-dropdown-1"
              name="country"
              id="countries"
            >
              <option value="">Select Country</option>
              <option value="AF">Afghanistan</option>
              <option value="AL">Albania</option>
              <option value="DZ">Algeria</option>
              <option value="AS">American Samoa</option>
              <option value="AD">Andorra</option>
              <option value="AO">Angola</option>
              <option value="AI">Anguilla</option>
              <option value="AQ">Antarctica</option>
              <option value="AG">Antigua and Barbuda</option>
              <option value="AR">Argentina</option>
              <option value="AM">Armenia</option>
              <option value="AW">Aruba</option>
              <option value="AU">Australia</option>
              <option value="AT">Austria</option>
              <option value="AZ">Azerbaijan</option>
              <option value="BS">Bahamas</option>
              <option value="BH">Bahrain</option>
              <option value="BD">Bangladesh</option>
              <option value="BB">Barbados</option>
              <option value="BY">Belarus</option>
              <option value="BE">Belgium</option>
              <option value="BZ">Belize</option>
              <option value="BJ">Benin</option>
              <option value="BM">Bermuda</option>
              <option value="BT">Bhutan</option>
              <option value="BO">Bolivia</option>
              <option value="BA">Bosnia and Herzegovina</option>
              <option value="BW">Botswana</option>
              <option value="BR">Brazil</option>
              <option value="BN">Brunei</option>
              <option value="BG">Bulgaria</option>
              <option value="BF">Burkina Faso</option>
              <option value="BI">Burundi</option>
              <option value="CV">Cabo Verde</option>
              <option value="KH">Cambodia</option>
              <option value="CM">Cameroon</option>
              <option value="CA">Canada</option>
              <option value="KY">Cayman Islands</option>
              <option value="CF">Central African Republic</option>
              <option value="TD">Chad</option>
              <option value="CL">Chile</option>
              <option value="CN">China</option>
              <option value="CO">Colombia</option>
              <option value="KM">Comoros</option>
              <option value="CG">Congo</option>
              <option value="CR">Costa Rica</option>
              <option value="HR">Croatia</option>
              <option value="CU">Cuba</option>
              <option value="CY">Cyprus</option>
              <option value="CZ">Czechia</option>
              <option value="DK">Denmark</option>
              <option value="DJ">Djibouti</option>
              <option value="DM">Dominica</option>
              <option value="DO">Dominican Republic</option>
              <option value="EC">Ecuador</option>
              <option value="EG">Egypt</option>
              <option value="SV">El Salvador</option>
              <option value="GQ">Equatorial Guinea</option>
              <option value="ER">Eritrea</option>
              <option value="EE">Estonia</option>
              <option value="SZ">Eswatini</option>
              <option value="ET">Ethiopia</option>
              <option value="FJ">Fiji</option>
              <option value="FI">Finland</option>
              <option value="FR">France</option>
              <option value="GA">Gabon</option>
              <option value="GM">Gambia</option>
              <option value="GE">Georgia</option>
              <option value="DE">Germany</option>
              <option value="GH">Ghana</option>
              <option value="GR">Greece</option>
              <option value="GD">Grenada</option>
              <option value="GT">Guatemala</option>
              <option value="GN">Guinea</option>
              <option value="GW">Guinea-Bissau</option>
              <option value="GY">Guyana</option>
              <option value="HT">Haiti</option>
              <option value="HN">Honduras</option>
              <option value="HU">Hungary</option>
              <option value="IS">Iceland</option>
              <option value="IN">India</option>
              <option value="ID">Indonesia</option>
              <option value="IR">Iran</option>
              <option value="IQ">Iraq</option>
              <option value="IE">Ireland</option>
              <option value="IL">Israel</option>
              <option value="IT">Italy</option>
              <option value="JM">Jamaica</option>
              <option value="JP">Japan</option>
              <option value="JO">Jordan</option>
              <option value="KZ">Kazakhstan</option>
              <option value="KE">Kenya</option>
              <option value="KI">Kiribati</option>
              <option value="KP">Korea (North)</option>
              <option value="KR">Korea (South)</option>
              <option value="KW">Kuwait</option>
              <option value="KG">Kyrgyzstan</option>
              <option value="LA">Laos</option>
              <option value="LV">Latvia</option>
              <option value="LB">Lebanon</option>
              <option value="LS">Lesotho</option>
              <option value="LR">Liberia</option>
              <option value="LY">Libya</option>
              <option value="LI">Liechtenstein</option>
              <option value="LT">Lithuania</option>
              <option value="LU">Luxembourg</option>
              <option value="MG">Madagascar</option>
              <option value="MW">Malawi</option>
              <option value="MY">Malaysia</option>
              <option value="MV">Maldives</option>
              <option value="ML">Mali</option>
              <option value="MT">Malta</option>
              <option value="MH">Marshall Islands</option>
              <option value="MR">Mauritania</option>
              <option value="MU">Mauritius</option>
              <option value="MX">Mexico</option>
              <option value="FM">Micronesia</option>
              <option value="MD">Moldova</option>
              <option value="MC">Monaco</option>
              <option value="MN">Mongolia</option>
              <option value="ME">Montenegro</option>
              <option value="MA">Morocco</option>
              <option value="MZ">Mozambique</option>
              <option value="MM">Myanmar</option>
              <option value="NA">Namibia</option>
              <option value="NR">Nauru</option>
              <option value="NP">Nepal</option>
              <option value="NL">Netherlands</option>
              <option value="NZ">New Zealand</option>
              <option value="NI">Nicaragua</option>
              <option value="NE">Niger</option>
              <option value="NG">Nigeria</option>
              <option value="MK">North Macedonia</option>
              <option value="NO">Norway</option>
              <option value="OM">Oman</option>
              <option value="PK">Pakistan</option>
              <option value="PW">Palau</option>
              <option value="PS">Palestine</option>
              <option value="PA">Panama</option>
              <option value="PG">Papua New Guinea</option>
              <option value="PY">Paraguay</option>
              <option value="PE">Peru</option>
              <option value="PH">Philippines</option>
              <option value="PL">Poland</option>
              <option value="PT">Portugal</option>
              <option value="QA">Qatar</option>
              <option value="RO">Romania</option>
              <option value="RU">Russia</option>
              <option value="RW">Rwanda</option>
              <option value="WS">Samoa</option>
              <option value="SM">San Marino</option>
              <option value="ST">Sao Tome and Principe</option>
              <option value="SA">Saudi Arabia</option>
              <option value="SN">Senegal</option>
              <option value="RS">Serbia</option>
              <option value="SC">Seychelles</option>
              <option value="SL">Sierra Leone</option>
              <option value="SG">Singapore</option>
              <option value="SK">Slovakia</option>
              <option value="SI">Slovenia</option>
              <option value="SB">Solomon Islands</option>
              <option value="SO">Somalia</option>
              <option value="ZA">South Africa</option>
              <option value="ES">Spain</option>
              <option value="LK">Sri Lanka</option>
              <option value="SD">Sudan</option>
              <option value="SR">Suriname</option>
              <option value="SE">Sweden</option>
              <option value="CH">Switzerland</option>
              <option value="SY">Syria</option>
              <option value="TW">Taiwan</option>
              <option value="TJ">Tajikistan</option>
              <option value="TZ">Tanzania</option>
              <option value="TH">Thailand</option>
              <option value="TL">Timor-Leste</option>
              <option value="TG">Togo</option>
              <option value="TO">Tonga</option>
              <option value="TT">Trinidad and Tobago</option>
              <option value="TN">Tunisia</option>
              <option value="TR">Turkey</option>
              <option value="TM">Turkmenistan</option>
              <option value="TV">Tuvalu</option>
              <option value="UG">Uganda</option>
              <option value="UA">Ukraine</option>
              <option value="AE">United Arab Emirates</option>
              <option value="GB">United Kingdom</option>
              <option value="US">United States</option>
              <option value="UY">Uruguay</option>
              <option value="UZ">Uzbekistan</option>
              <option value="VU">Vanuatu</option>
              <option value="VE">Venezuela</option>
              <option value="VN">Vietnam</option>
              <option value="YE">Yemen</option>
              <option value="ZM">Zambia</option>
              <option value="ZW">Zimbabwe</option>
            </select>
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group">
            <label class="fw-semibold" for="">Province</label>
            <select
              class="form-control select-control-1 shadow-none cc-dropdown-1"
              name="province"
              id="province1"
            >
              <option value="">Select Province</option>
              <option value="AF">Province 1</option>
              <option value="AL">Province 2</option>
              <option value="DZ">Province 3</option>
              <option value="AS">Province 4</option>
              <option value="AD">Province 5</option>
              <option value="AO">Province 6</option>
              <option value="AI">Province 7</option>
            </select>
          </div>
        </div>
      </form>
      <p class="co-title-2 mt-4 mb-2">Packages</p>
      <div class="prod-selectors row g-2 mb-3">
        <div class="col flex-grow-1 prod-selector-col">
          <div class="prod-selector-col-inner">
            <input
              type="checkbox"
              name="prodselector"
              class="prod-selector-input"
              checked
            />
            <label for="" class="prod-selector-label"
              ><i class="fas fa-check me-1"></i> Product F</label
            >
          </div>
        </div>
        <div class="col flex-grow-1 prod-selector-col">
          <div class="prod-selector-col-inner">
            <input
              type="checkbox"
              name="prodselector"
              class="prod-selector-input"
              checked
            />
            <label for="" class="prod-selector-label"
              ><i class="fas fa-check me-1"></i> Product G</label
            >
          </div>
        </div>
        <div class="col flex-grow-1 prod-selector-col">
          <div class="prod-selector-col-inner">
            <input
              type="checkbox"
              name="prodselector"
              class="prod-selector-input"
            />
            <label for="" class="prod-selector-label"
              ><i class="fas fa-check me-1"></i> Product H</label
            >
          </div>
        </div>
        <div class="col flex-grow-1 prod-selector-col">
          <div class="prod-selector-col-inner">
            <input
              type="checkbox"
              name="prodselector"
              class="prod-selector-input"
            />
            <label for="" class="prod-selector-label"
              ><i class="fas fa-check me-1"></i> Product K</label
            >
          </div>
        </div>
      </div>
      <div class="row g-3">
        <div class="col-md-6">
          <label class="ado-package-item" for="checkmark1">
            <input
              type="checkbox"
              name=""
              id="checkmark1"
              class="ado-package-check"
            />
            <div class="ado-package-item-left"></div>
            <div class="ado-package-item-center">
              <p class="ado-package-price">$50</p>
            </div>
            <div class="ado-package-item-right">
              <a
                href="javascript:"
                class="ado-package-btn-1 ado-package-btn-1-decrease"
                ><i class="fas fa-minus"></i
              ></a>
              <div class="input-group ado-package-item-input-group">
                <input
                  type="text"
                  class="form-control shadow-none px-3 ado-package-item-input"
                  aria-label="Quantity"
                  value="0.40"
                />
                <select
                  class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                  aria-label="Measure"
                >
                  <option value="gm" selected="">gm</option>
                  <option value="kg">kg</option>
                </select>
              </div>
              <a
                href="javascript:"
                class="ado-package-btn-1 ado-package-btn-1-increase"
                ><i class="fas fa-plus"></i
              ></a>
            </div>
          </label>
        </div>
        <div class="col-md-6">
          <label class="ado-package-item" for="checkmark2">
            <input
              type="checkbox"
              name=""
              id="checkmark2"
              class="ado-package-check"
            />
            <div class="ado-package-item-left"></div>
            <div class="ado-package-item-center">
              <p class="ado-package-price">$100</p>
            </div>
            <div class="ado-package-item-right">
              <a
                href="javascript:"
                class="ado-package-btn-1 ado-package-btn-1-decrease"
                ><i class="fas fa-minus"></i
              ></a>
              <div class="input-group ado-package-item-input-group">
                <input
                  type="text"
                  class="form-control shadow-none px-3 ado-package-item-input"
                  aria-label="Quantity"
                  value="0.90"
                />
                <select
                  class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                  aria-label="Measure"
                >
                  <option value="gm">gm</option>
                  <option value="kg" selected="">kg</option>
                </select>
              </div>
              <a
                href="javascript:"
                class="ado-package-btn-1 ado-package-btn-1-increase"
                ><i class="fas fa-plus"></i
              ></a>
            </div>
          </label>
        </div>
        <div class="col-md-6">
          <label class="ado-package-item" for="checkmark3">
            <input
              type="checkbox"
              name=""
              id="checkmark3"
              class="ado-package-check"
            />
            <div class="ado-package-item-left"></div>
            <div class="ado-package-item-center">
              <p class="ado-package-price">$300</p>
              <small class="fw-semibold mt-1 d-table"
                >includes 3 x 0.90g + 1 x 0.40g or 8 x 0.40g</small
              >
            </div>
            <div class="ado-package-item-right">
              <a
                href="javascript:"
                class="ado-package-btn-1 ado-package-btn-1-decrease"
                ><i class="fas fa-minus"></i
              ></a>
              <div class="input-group ado-package-item-input-group">
                <input
                  type="text"
                  class="form-control shadow-none px-3 ado-package-item-input"
                  aria-label="Quantity"
                  value="0.90"
                />
                <select
                  class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                  aria-label="Measure"
                >
                  <option value="gm">gm</option>
                  <option value="kg" selected="">kg</option>
                </select>
              </div>
              <a
                href="javascript:"
                class="ado-package-btn-1 ado-package-btn-1-increase"
                ><i class="fas fa-plus"></i
              ></a>
            </div>
          </label>
        </div>
        <div class="col-md-6">
          <label class="ado-package-item" for="checkmark4">
            <input
              type="checkbox"
              name=""
              id="checkmark4"
              class="ado-package-check"
            />
            <div class="ado-package-item-left"></div>
            <div class="ado-package-item-center">
              <p class="ado-package-price">$500</p>
              <small class="fw-semibold mt-1 d-table"
                >typically 7 x 0.90g</small
              >
            </div>
            <div class="ado-package-item-right">
              <a
                href="javascript:"
                class="ado-package-btn-1 ado-package-btn-1-decrease"
                ><i class="fas fa-minus"></i
              ></a>
              <div class="input-group ado-package-item-input-group">
                <input
                  type="text"
                  class="form-control shadow-none px-3 ado-package-item-input"
                  aria-label="Quantity"
                  value="0.90"
                />
                <select
                  class="form-select shadow-none py-1 pe-2 ado-package-item-dropdown"
                  aria-label="Measure"
                >
                  <option value="gm">gm</option>
                  <option value="kg" selected="">kg</option>
                </select>
              </div>
              <a
                href="javascript:"
                class="ado-package-btn-1 ado-package-btn-1-increase"
                ><i class="fas fa-plus"></i
              ></a>
            </div>
          </label>
        </div>
      </div>
      <p class="co-title-2 mt-4 mb-2">Drivers</p>
      <div class="ado-drivers-list">
        <label for="drcheckmark1" class="ado-driver-item">
          <input
            type="checkbox"
            name=""
            id="drcheckmark1"
            class="ado-driver-check"
          />
          <div class="ado-driver-item-left">
            <div class="ado-driver-dp-holder">
              <img
                src="/images/dp-2.webp"
                width="60"
                height="60"
                class="object-fit-cover w-100 h-100"
                alt="Driver Name"
              />
            </div>
            <div class="ado-driver-cntnt-holder">
              <p class="ado-driver-name1 mb-1">
                Driver 1 <span class="badge badge-green-1 ms-2">Available</span>
              </p>
              <p class="ado-driver-areacode1">
                Area Code: <strong>M2N-3x1</strong>
              </p>
            </div>
          </div>
          <div class="ado-driver-item-right text-end">
            <p class="ado-driver-select-btn d-table text-center ms-auto">
              Select
            </p>
          </div>
        </label>
        <label for="drcheckmark2" class="ado-driver-item">
          <input
            type="checkbox"
            name=""
            id="drcheckmark2"
            class="ado-driver-check"
          />
          <div class="ado-driver-item-left">
            <div class="ado-driver-dp-holder">
              <img
                src="/images/dp-3.webp"
                width="60"
                height="60"
                class="object-fit-cover w-100 h-100"
                alt="Driver Name"
              />
            </div>
            <div class="ado-driver-cntnt-holder">
              <p class="ado-driver-name1 mb-1">
                Driver 2 <span class="badge badge-red-1 ms-2">Offline</span>
              </p>
              <p class="ado-driver-areacode1">
                Area Code: <strong>M2N-3x1</strong>
              </p>
            </div>
          </div>
          <div class="ado-driver-item-right text-end">
            <p class="ado-driver-select-btn d-table text-center ms-auto">
              Select
            </p>
          </div>
        </label>
        <label for="drcheckmark3" class="ado-driver-item">
          <input
            type="checkbox"
            name=""
            id="drcheckmark3"
            class="ado-driver-check"
          />
          <div class="ado-driver-item-left">
            <div class="ado-driver-dp-holder">
              <img
                src="/images/dp-4.webp"
                width="60"
                height="60"
                class="object-fit-cover w-100 h-100"
                alt="Driver Name"
              />
            </div>
            <div class="ado-driver-cntnt-holder">
              <p class="ado-driver-name1 mb-1">
                Driver 3
                <span class="badge badge-orange-1 ms-2">In-progress</span>
              </p>
              <p class="ado-driver-areacode1">
                Area Code: <strong>M2N-3x1</strong>
              </p>
            </div>
          </div>
          <div class="ado-driver-item-right text-end">
            <p class="ado-driver-select-btn d-table text-center ms-auto">
              Select
            </p>
          </div>
        </label>
        <label for="drcheckmark4" class="ado-driver-item">
          <input
            type="checkbox"
            name=""
            id="drcheckmark4"
            class="ado-driver-check"
          />
          <div class="ado-driver-item-left">
            <div class="ado-driver-dp-holder">
              <img
                src="/images/dp-1.webp"
                width="60"
                height="60"
                class="object-fit-cover w-100 h-100"
                alt="Driver Name"
              />
            </div>
            <div class="ado-driver-cntnt-holder">
              <p class="ado-driver-name1 mb-1">
                Driver 4 <span class="badge badge-green-1 ms-2">Available</span>
              </p>
              <p class="ado-driver-areacode1">
                Area Code: <strong>M2N-3x1</strong>
              </p>
            </div>
          </div>
          <div class="ado-driver-item-right text-end">
            <p class="ado-driver-select-btn d-table text-center ms-auto">
              Select
            </p>
          </div>
        </label>
        <label for="drcheckmark5" class="ado-driver-item">
          <input
            type="checkbox"
            name=""
            id="drcheckmark5"
            class="ado-driver-check"
          />
          <div class="ado-driver-item-left">
            <div class="ado-driver-dp-holder">
              <img
                src="/images/dp-2.webp"
                width="60"
                height="60"
                class="object-fit-cover w-100 h-100"
                alt="Driver Name"
              />
            </div>
            <div class="ado-driver-cntnt-holder">
              <p class="ado-driver-name1 mb-1">
                Driver 5 <span class="badge badge-green-1 ms-2">Available</span>
              </p>
              <p class="ado-driver-areacode1">
                Area Code: <strong>M2N-3x1</strong>
              </p>
            </div>
          </div>
          <div class="ado-driver-item-right text-end">
            <p class="ado-driver-select-btn d-table text-center ms-auto">
              Select
            </p>
          </div>
        </label>
        <label for="drcheckmark6" class="ado-driver-item">
          <input
            type="checkbox"
            name=""
            id="drcheckmark6"
            class="ado-driver-check"
          />
          <div class="ado-driver-item-left">
            <div class="ado-driver-dp-holder">
              <img
                src="/images/dp-3.webp"
                width="60"
                height="60"
                class="object-fit-cover w-100 h-100"
                alt="Driver Name"
              />
            </div>
            <div class="ado-driver-cntnt-holder">
              <p class="ado-driver-name1 mb-1">
                Driver 6 <span class="badge badge-green-1 ms-2">Available</span>
              </p>
              <p class="ado-driver-areacode1">
                Area Code: <strong>M2N-3x1</strong>
              </p>
            </div>
          </div>
          <div class="ado-driver-item-right text-end">
            <p class="ado-driver-select-btn d-table text-center ms-auto">
              Select
            </p>
          </div>
        </label>
      </div>
      <div class="row align-items-center mt-4 mb-3">
        <div class="col-md-6"></div>
        <div class="col-md-6 text-end">
          <a
            href="javascript:"
            class="co-closer btn-bordered-1 me-2 d-inline-block"
            ><i class="fas fa-times me-1"></i> Close</a
          >
          <a href="javascript:" class="co-closer btn-blue-1 d-inline-block"
            ><i class="fas fa-save me-1"></i> Save</a
          >
        </div>
      </div>
    </div>
    <div class="chat-slider">
      <div class="chat-slider-header">
        <div class="chat-p-holder">
          <div class="chat-p-dp-holder">
            <img
              src="/images/dp-1.webp"
              alt="Driver Name"
              width="40"
              height="40"
            />
          </div>
          <div class="chat-p-cntnt-holder">
            <p class="chat-p-text-1">Driver Name</p>
            <p class="chat-p-text-2">Online</p>
          </div>
        </div>
        <a href="javascript:" class="chat-closer" title="Close"
          ><i class="fas fa-long-arrow-right"></i
        ></a>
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
            <div
              class="progress-bar rounded-4 bg-orange-1"
              style="width: 70%"
            ></div>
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
            Hello! Your package is on its way and will reach you soon. Estimated
            delivery time: 30 minutes.
          </p>
          <p class="chat-conv-datetime">10:22 PM</p>
        </div>
        <div class="chat-conv-item chat-conv-item-sent">
          <p>
            Thank you for the update. Looking forward to receiving my package.
          </p>
          <p class="chat-conv-datetime">09:46 AM</p>
        </div>
      </div>
      <div class="chat-slider-footer">
        <div class="chat-slider-footer-inner">
          <a href="javascript:" class="chat-emoji-opener"
            ><i class="fas fa-face-laugh"></i
          ></a>
          <textarea
            name=""
            id=""
            class="chat-input textareaautoresize"
          ></textarea>
          <a href="javascript:" class="chat-attachment-opener"
            ><i class="fas fa-paperclip"></i
          ></a>
        </div>
        <a href="javascript:" class="chat-send-btn">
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
    </div>
    <div class="dis-edit-slider">
      <div class="co-header mb-3 pb-3 border-bottom">
        <div class="row align-items-center">
          <div class="col-md-6">
            <p class="co-title-1">Edit Dispatcher</p>
          </div>
          <div class="col-md-6 text-end">
            <a
              href="javascript:"
              class="dis-edit-closer btn-bordered-1 me-2 d-inline-block"
              ><i class="fas fa-times me-1"></i> Close</a
            >
            <a
              href="javascript:"
              class="dis-edit-closer btn-blue-1 d-inline-block"
              ><i class="fas fa-save me-1"></i> Save</a
            >
          </div>
        </div>
      </div>
      <p class="co-title-1 mb-3">Dispatcher Details</p>
      <div class="row">
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for=""
              >Dispatcher Name</label
            >
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="Enter full name"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for=""
              >Date of Birth</label
            >
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="DD/MM/YYYY"
              id="dob1"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">Phone Number</label>
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="Enter your number"
              inputmode="numeric"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for=""
              >Email Address</label
            >
            <input
              type="email"
              class="form-control shadow-none"
              placeholder="Enter your email address"
              inputmode="email"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">Salary</label>
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="Enter Salary"
              inputmode="numeric"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">Home Address</label>
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="Enter your address"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">City</label>
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="Enter your city name"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">Postal Code</label>
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="Enter your zip code"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">Country</label>
            <select
              class="form-select shadow-none head-dr-dropdown"
              id="discountry"
            >
              <option value="">Select Country</option>
              <option value="AF">Afghanistan</option>
              <option value="AL">Albania</option>
              <option value="DZ">Algeria</option>
              <option value="AS">American Samoa</option>
              <option value="AD">Andorra</option>
              <option value="AO">Angola</option>
              <option value="AI">Anguilla</option>
              <option value="AQ">Antarctica</option>
              <option value="AG">Antigua and Barbuda</option>
              <option value="AR">Argentina</option>
              <option value="AM">Armenia</option>
              <option value="AW">Aruba</option>
              <option value="AU">Australia</option>
              <option value="AT">Austria</option>
              <option value="AZ">Azerbaijan</option>
              <option value="BS">Bahamas</option>
              <option value="BH">Bahrain</option>
              <option value="BD">Bangladesh</option>
              <option value="BB">Barbados</option>
              <option value="BY">Belarus</option>
              <option value="BE">Belgium</option>
              <option value="BZ">Belize</option>
              <option value="BJ">Benin</option>
              <option value="BM">Bermuda</option>
              <option value="BT">Bhutan</option>
              <option value="BO">Bolivia</option>
              <option value="BA">Bosnia and Herzegovina</option>
              <option value="BW">Botswana</option>
              <option value="BR">Brazil</option>
              <option value="BN">Brunei</option>
              <option value="BG">Bulgaria</option>
              <option value="BF">Burkina Faso</option>
              <option value="BI">Burundi</option>
              <option value="CV">Cabo Verde</option>
              <option value="KH">Cambodia</option>
              <option value="CM">Cameroon</option>
              <option value="CA">Canada</option>
              <option value="KY">Cayman Islands</option>
              <option value="CF">Central African Republic</option>
              <option value="TD">Chad</option>
              <option value="CL">Chile</option>
              <option value="CN">China</option>
              <option value="CO">Colombia</option>
              <option value="KM">Comoros</option>
              <option value="CG">Congo</option>
              <option value="CR">Costa Rica</option>
              <option value="HR">Croatia</option>
              <option value="CU">Cuba</option>
              <option value="CY">Cyprus</option>
              <option value="CZ">Czechia</option>
              <option value="DK">Denmark</option>
              <option value="DJ">Djibouti</option>
              <option value="DM">Dominica</option>
              <option value="DO">Dominican Republic</option>
              <option value="EC">Ecuador</option>
              <option value="EG">Egypt</option>
              <option value="SV">El Salvador</option>
              <option value="GQ">Equatorial Guinea</option>
              <option value="ER">Eritrea</option>
              <option value="EE">Estonia</option>
              <option value="SZ">Eswatini</option>
              <option value="ET">Ethiopia</option>
              <option value="FJ">Fiji</option>
              <option value="FI">Finland</option>
              <option value="FR">France</option>
              <option value="GA">Gabon</option>
              <option value="GM">Gambia</option>
              <option value="GE">Georgia</option>
              <option value="DE">Germany</option>
              <option value="GH">Ghana</option>
              <option value="GR">Greece</option>
              <option value="GD">Grenada</option>
              <option value="GT">Guatemala</option>
              <option value="GN">Guinea</option>
              <option value="GW">Guinea-Bissau</option>
              <option value="GY">Guyana</option>
              <option value="HT">Haiti</option>
              <option value="HN">Honduras</option>
              <option value="HU">Hungary</option>
              <option value="IS">Iceland</option>
              <option value="IN">India</option>
              <option value="ID">Indonesia</option>
              <option value="IR">Iran</option>
              <option value="IQ">Iraq</option>
              <option value="IE">Ireland</option>
              <option value="IL">Israel</option>
              <option value="IT">Italy</option>
              <option value="JM">Jamaica</option>
              <option value="JP">Japan</option>
              <option value="JO">Jordan</option>
              <option value="KZ">Kazakhstan</option>
              <option value="KE">Kenya</option>
              <option value="KI">Kiribati</option>
              <option value="KP">Korea (North)</option>
              <option value="KR">Korea (South)</option>
              <option value="KW">Kuwait</option>
              <option value="KG">Kyrgyzstan</option>
              <option value="LA">Laos</option>
              <option value="LV">Latvia</option>
              <option value="LB">Lebanon</option>
              <option value="LS">Lesotho</option>
              <option value="LR">Liberia</option>
              <option value="LY">Libya</option>
              <option value="LI">Liechtenstein</option>
              <option value="LT">Lithuania</option>
              <option value="LU">Luxembourg</option>
              <option value="MG">Madagascar</option>
              <option value="MW">Malawi</option>
              <option value="MY">Malaysia</option>
              <option value="MV">Maldives</option>
              <option value="ML">Mali</option>
              <option value="MT">Malta</option>
              <option value="MH">Marshall Islands</option>
              <option value="MR">Mauritania</option>
              <option value="MU">Mauritius</option>
              <option value="MX">Mexico</option>
              <option value="FM">Micronesia</option>
              <option value="MD">Moldova</option>
              <option value="MC">Monaco</option>
              <option value="MN">Mongolia</option>
              <option value="ME">Montenegro</option>
              <option value="MA">Morocco</option>
              <option value="MZ">Mozambique</option>
              <option value="MM">Myanmar</option>
              <option value="NA">Namibia</option>
              <option value="NR">Nauru</option>
              <option value="NP">Nepal</option>
              <option value="NL">Netherlands</option>
              <option value="NZ">New Zealand</option>
              <option value="NI">Nicaragua</option>
              <option value="NE">Niger</option>
              <option value="NG">Nigeria</option>
              <option value="MK">North Macedonia</option>
              <option value="NO">Norway</option>
              <option value="OM">Oman</option>
              <option value="PK">Pakistan</option>
              <option value="PW">Palau</option>
              <option value="PS">Palestine</option>
              <option value="PA">Panama</option>
              <option value="PG">Papua New Guinea</option>
              <option value="PY">Paraguay</option>
              <option value="PE">Peru</option>
              <option value="PH">Philippines</option>
              <option value="PL">Poland</option>
              <option value="PT">Portugal</option>
              <option value="QA">Qatar</option>
              <option value="RO">Romania</option>
              <option value="RU">Russia</option>
              <option value="RW">Rwanda</option>
              <option value="WS">Samoa</option>
              <option value="SM">San Marino</option>
              <option value="ST">Sao Tome and Principe</option>
              <option value="SA">Saudi Arabia</option>
              <option value="SN">Senegal</option>
              <option value="RS">Serbia</option>
              <option value="SC">Seychelles</option>
              <option value="SL">Sierra Leone</option>
              <option value="SG">Singapore</option>
              <option value="SK">Slovakia</option>
              <option value="SI">Slovenia</option>
              <option value="SB">Solomon Islands</option>
              <option value="SO">Somalia</option>
              <option value="ZA">South Africa</option>
              <option value="ES">Spain</option>
              <option value="LK">Sri Lanka</option>
              <option value="SD">Sudan</option>
              <option value="SR">Suriname</option>
              <option value="SE">Sweden</option>
              <option value="CH">Switzerland</option>
              <option value="SY">Syria</option>
              <option value="TW">Taiwan</option>
              <option value="TJ">Tajikistan</option>
              <option value="TZ">Tanzania</option>
              <option value="TH">Thailand</option>
              <option value="TL">Timor-Leste</option>
              <option value="TG">Togo</option>
              <option value="TO">Tonga</option>
              <option value="TT">Trinidad and Tobago</option>
              <option value="TN">Tunisia</option>
              <option value="TR">Turkey</option>
              <option value="TM">Turkmenistan</option>
              <option value="TV">Tuvalu</option>
              <option value="UG">Uganda</option>
              <option value="UA">Ukraine</option>
              <option value="AE">United Arab Emirates</option>
              <option value="GB">United Kingdom</option>
              <option value="US">United States</option>
              <option value="UY">Uruguay</option>
              <option value="UZ">Uzbekistan</option>
              <option value="VU">Vanuatu</option>
              <option value="VE">Venezuela</option>
              <option value="VN">Vietnam</option>
              <option value="YE">Yemen</option>
              <option value="ZM">Zambia</option>
              <option value="ZW">Zimbabwe</option>
            </select>
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for="">Province</label>
            <select
              class="form-select shadow-none head-dr-dropdown"
              id="disprovince"
            >
              <option value="">Select Province</option>
              <option value="AB">Alberta</option>
              <option value="BC">British Columbia</option>
              <option value="MB">Manitoba</option>
              <option value="NB">New Brunswick</option>
              <option value="NL">Newfoundland and Labrador</option>
              <option value="NS">Nova Scotia</option>
              <option value="NT">Northwest Territories</option>
              <option value="NU">Nunavut</option>
              <option value="ON">Ontario</option>
              <option value="PE">Prince Edward Island</option>
              <option value="QC">Quebec</option>
              <option value="SK">Saskatchewan</option>
              <option value="YT">Yukon</option>
            </select>
          </div>
        </div>
      </div>
      <p class="co-title-1 mb-3">Work Schedule</p>
      <div class="row">
        <div class="col-md-12">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for=""
              >Select Working Days</label
            >
            <div class="row g-3">
              <div class="col-md-3 flex-grow-1">
                <label class="swd-item" for="swdSunday">
                  <input
                    type="checkbox"
                    name=""
                    id="swdSunday"
                    class="swd-check"
                  />
                  <div class="swd-item-left"></div>
                  <div class="swd-item-right">
                    <p class="swd-item-text">Sunday</p>
                  </div>
                </label>
              </div>
              <div class="col-md-3 flex-grow-1">
                <label class="swd-item" for="swdMonday">
                  <input
                    type="checkbox"
                    name=""
                    id="swdMonday"
                    class="swd-check"
                  />
                  <div class="swd-item-left"></div>
                  <div class="swd-item-right">
                    <p class="swd-item-text">Monday</p>
                  </div>
                </label>
              </div>
              <div class="col-md-3 flex-grow-1">
                <label class="swd-item" for="swdTuesday">
                  <input
                    type="checkbox"
                    name=""
                    id="swdTuesday"
                    class="swd-check"
                  />
                  <div class="swd-item-left"></div>
                  <div class="swd-item-right">
                    <p class="swd-item-text">Tuesday</p>
                  </div>
                </label>
              </div>
              <div class="col-md-3 flex-grow-1">
                <label class="swd-item" for="swdWednesday">
                  <input
                    type="checkbox"
                    name=""
                    id="swdWednesday"
                    class="swd-check"
                  />
                  <div class="swd-item-left"></div>
                  <div class="swd-item-right">
                    <p class="swd-item-text">Wednesday</p>
                  </div>
                </label>
              </div>
              <div class="col-md-3 flex-grow-1">
                <label class="swd-item" for="swdThursday">
                  <input
                    type="checkbox"
                    name=""
                    id="swdThursday"
                    class="swd-check"
                  />
                  <div class="swd-item-left"></div>
                  <div class="swd-item-right">
                    <p class="swd-item-text">Thursday</p>
                  </div>
                </label>
              </div>
              <div class="col-md-3 flex-grow-1">
                <label class="swd-item" for="swdFriday">
                  <input
                    type="checkbox"
                    name=""
                    id="swdFriday"
                    class="swd-check"
                  />
                  <div class="swd-item-left"></div>
                  <div class="swd-item-right">
                    <p class="swd-item-text">Friday</p>
                  </div>
                </label>
              </div>
              <div class="col-md-3 flex-grow-1">
                <label class="swd-item" for="swdSaturday">
                  <input
                    type="checkbox"
                    name=""
                    id="swdSaturday"
                    class="swd-check"
                  />
                  <div class="swd-item-left"></div>
                  <div class="swd-item-right">
                    <p class="swd-item-text">Saturday</p>
                  </div>
                </label>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for=""
              >Working Hours (Tuesday - Sunday)</label
            >
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="12 PM - 7 AM"
            />
          </div>
        </div>
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="fw-medium opacity-50 mb-1" for=""
              >Working Hours (Monday)</label
            >
            <input
              type="text"
              class="form-control shadow-none"
              placeholder="2 PM - 2 AM"
            />
          </div>
        </div>
      </div>
    </div>
    <div class="charts-slider-1" id="blocked-list">
      <div class="charts-header mb-3">
        <p class="charts-title-1 d-flex align-items-center">
          <img
            src="/images/block-icon-1.svg"
            width="20"
            height="20"
            alt="Blocked"
            class="me-2"
          />
          Blocked
        </p>
        <a href="javascript:" class="charts-closer" title="Close"
          ><i class="fas fa-times"></i
        ></a>
      </div>
      <a
        href="order-details.php"
        class="complaint-item mb-3 text-decoration-none text-black d-block"
      >
        <div class="row">
          <div class="col-md-7 mb-2">
            <p class="fw-semibold">System Block</p>
          </div>
          <div class="col-md-5 mb-2 text-end">
            <small>12 January 2025 at 10:20pm</small>
          </div>
        </div>
        <p class="text-1">
          [Driver name] has been blocked due to not updating the amount on this
          order [#3020211]
        </p>
      </a>
      <div class="row align-items-center">
        <div class="col-6">
          <a
            href="javascript:"
            class="btn-blue-1 text-decoration-none d-table"
            onclick="showToast()"
            ><img
              src="/images/suspend-driver-icon.svg"
              width="20"
              height="20"
              alt="blocked"
            />
            Unblock Driver</a
          >
        </div>
        <div class="col-6 text-end">
          <a
            href="javascript:"
            class="text-decoration-none fw-medium text-black inorderchatopener"
            title="Chat with Driver"
          >
            Chat with Driver
            <img
              src="/images/chat-icon.svg"
              width="18"
              height="18"
              alt="Chat"
              class="ms-1"
            />
          </a>
        </div>
      </div>
      <div class="toast-container position-relative mt-3 w-100">
        <div
          id="unblocknotification"
          class="toast align-items-center bg-green-1 border-0 w-100 shadow-none"
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
        >
          <div class="d-flex">
            <div class="toast-body">
              <h5 class="fw-bold text-white">Unblocked Successfully</h5>
              <p class="fw-medium text-white">
                [Driver Name] has been successfully unblocked. Now he's ready to
                take the next order.
              </p>
            </div>
            <button
              type="button"
              class="btn-close btn-close-white me-2 ms-auto mt-2 opacity-100 shadow-none"
              data-bs-dismiss="toast"
              aria-label="Close"
            ></button>
          </div>
        </div>
      </div>
    </div>
    <div class="slider-1" id="complaintslider">
      <div class="charts-header mb-3">
        <p class="charts-title-1 d-flex align-items-center">
          <img
            src="/images/complaint-icon-2.svg"
            width="20"
            height="20"
            alt="Blocked"
            class="me-2"
          />
          Complaints
        </p>
        <a href="javascript:" class="slider-1-closer" title="Close"
          ><i class="fas fa-times"></i
        ></a>
      </div>
      <a
        href="order-details.php"
        class="complaint-item mb-3 text-decoration-none text-black d-block"
      >
        <div class="row">
          <div class="col-md-7 mb-2">
            <p class="fw-semibold">Client Complaint</p>
          </div>
          <div class="col-md-5 mb-2 text-end">
            <small>12 January 2025 at 10:20pm</small>
          </div>
        </div>
        <p class="text-1">
          I received my order (Order ID: [Your Order ID]) on [Delivery Date],
          but [Missing Item Name] was missing. Please check and arrange a
          replacement or refund.
        </p>
      </a>
      <a
        href="order-details.php"
        class="complaint-item mb-3 text-decoration-none text-black d-block"
      >
        <div class="row">
          <div class="col-md-7 mb-2">
            <p class="fw-semibold">Driver Complaint</p>
          </div>
          <div class="col-md-5 mb-2 text-end">
            <small>14 January 2025 at 10:20pm</small>
          </div>
        </div>
        <p class="text-1">
          I would like to report an incident involving the driver assigned to my
          order (Order ID: [Your Order ID]). The driver, [Driver's Name if
          known], displayed inappropriate behavior during the delivery on
          [Date]. Specifically, [briefly describe the misbehavior, e.g., rude
          attitude, aggressive language, delayed delivery, etc.].
        </p>
      </a>
      <a
        href="order-details.php"
        class="complaint-item mb-3 text-decoration-none text-black d-block"
      >
        <div class="row">
          <div class="col-md-7 mb-2">
            <p class="fw-semibold">Dispatcher Complaint</p>
          </div>
          <div class="col-md-5 mb-2 text-end">
            <small>14 January 2025 at 10:20pm</small>
          </div>
        </div>
        <p class="text-1">
          I would like to report an incident involving the driver assigned to my
          order (Order ID: [Your Order ID]). The driver, [Driver's Name if
          known], displayed inappropriate behavior during the delivery on
          [Date]. Specifically, [briefly describe the misbehavior, e.g., rude
          attitude, aggressive language, delayed delivery, etc.].
        </p>
      </a>
      <a
        href="order-details.php"
        class="complaint-item mb-3 text-decoration-none text-black d-block"
      >
        <div class="row">
          <div class="col-md-7 mb-2">
            <p class="fw-semibold">Master Complaint</p>
          </div>
          <div class="col-md-5 mb-2 text-end">
            <small>14 January 2025 at 10:20pm</small>
          </div>
        </div>
        <p class="text-1">
          I would like to report an incident involving the driver assigned to my
          order (Order ID: [Your Order ID]). The driver, [Driver's Name if
          known], displayed inappropriate behavior during the delivery on
          [Date]. Specifically, [briefly describe the misbehavior, e.g., rude
          attitude, aggressive language, delayed delivery, etc.].
        </p>
      </a>
    </div>
    <div
      class="modal fade"
      id="suspenddispatchermodal"
      tabindex="-1"
      role="dialog"
      aria-labelledby="modalTitleId"
      aria-hidden="true"
    >
      <div
        class="modal-dialog modal-dialog-scrollable modal-dialog-centered modal-md"
        role="document"
      >
        <div class="modal-content">
          <div class="modal-header">
            <h5
              class="modal-title fw-semibold d-table mx-auto"
              id="modalTitleId"
            >
              Suspension Reason
            </h5>
          </div>
          <div class="modal-body text-center">
            <textarea
              rows="4"
              name=""
              id=""
              class="form-control shadow-none"
              placeholder="Please enter Suspension Reason"
            ></textarea>
            <div class="row mt-3 gx-2">
              <div class="col-6">
                <button
                  type="button"
                  class="btn-green-1 m-0 w-100 text-center"
                  data-bs-dismiss="modal"
                >
                  <i class="fas fa-check me-1"></i> Yes Suspend
                </button>
              </div>
              <div class="col-6">
                <button
                  type="button"
                  class="btn-red-1 m-0 w-100 text-center"
                  data-bs-dismiss="modal"
                >
                  <i class="fas fa-times me-1"></i> Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      class="modal fade"
      id="paysalarymodal"
      tabindex="-1"
      role="dialog"
      aria-labelledby="modalTitleId"
      aria-hidden="true"
    >
      <div
        class="modal-dialog modal-dialog-scrollable modal-dialog-centered modal-md"
        role="document"
      >
        <div class="modal-content">
          <div class="modal-header">
            <h5
              class="modal-title fw-semibold d-table mx-auto"
              id="modalTitleId"
            >
              Pay
            </h5>
          </div>
          <div class="modal-body text-center">
            <div class="d-flex align-items-center">
              <a
                href="javascript:"
                class="ado-package-btn-1 ado-package-btn-1-decrease me-2"
                ><i class="fas fa-minus"></i
              ></a>
              <div class="input-group ado-package-item-input-group">
                <div class="input-group-text">
                  <p class="fw-semibold">$</p>
                </div>
                <input
                  type="text"
                  class="form-control shadow-none border-start-0"
                  placeholder="Enter Pay"
                />
              </div>
              <a
                href="javascript:"
                class="ado-package-btn-1 ado-package-btn-1-increase ms-2"
                ><i class="fas fa-plus"></i
              ></a>
            </div>
            <div class="row mt-3 gx-2">
              <div class="col-6">
                <button
                  type="button"
                  class="btn-green-1 m-0 w-100 text-center"
                  data-bs-dismiss="modal"
                >
                  <i class="fas fa-check me-1"></i> Yes, Pay
                </button>
              </div>
              <div class="col-6">
                <button
                  type="button"
                  class="btn-red-1 m-0 w-100 text-center"
                  data-bs-dismiss="modal"
                >
                  <i class="fas fa-times me-1"></i> No, Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      class="modal fade"
      id="complaintmodal"
      tabindex="-1"
      role="dialog"
      aria-labelledby="modalTitleId"
      aria-hidden="true"
    >
      <div
        class="modal-dialog modal-dialog-scrollable modal-dialog-centered modal-md"
        role="document"
      >
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title fw-semibold" id="modalTitleId">Complaint</h5>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div class="modal-body">
            <p class="fw-medium mb-2">
              <span class="opacity-75 fw-medium">Order ID:</span> #302011
            </p>
            <p class="fw-medium mb-2">
              <span class="opacity-75 fw-medium">Driver Name:</span> Current
              Driver Name
            </p>
            <p class="fw-medium mb-2">
              <span class="opacity-75 fw-medium">Complaint by:</span>
            </p>
            <div class="form-check form-check-inline">
              <input
                class="form-check-input shadow-none border-dark-subtle"
                type="radio"
                name="complaintbyradio"
                id="cobr1"
                value=""
                checked
              />
              <label class="form-check-label fw-medium" for="cobr1"
                >Client</label
              >
            </div>
            <div class="form-check form-check-inline">
              <input
                class="form-check-input shadow-none border-dark-subtle"
                type="radio"
                name="complaintbyradio"
                id="cobr2"
                value=""
              />
              <label class="form-check-label fw-medium" for="cobr2"
                >Driver</label
              >
            </div>
            <div class="form-check form-check-inline">
              <input
                class="form-check-input shadow-none border-dark-subtle"
                type="radio"
                name="complaintbyradio"
                id="cobr3"
                value=""
              />
              <label class="form-check-label fw-medium" for="cobr3"
                >Dispatcher</label
              >
            </div>
            <div class="form-check form-check-inline">
              <input
                class="form-check-input shadow-none border-dark-subtle"
                type="radio"
                name="complaintbyradio"
                id="cobr4"
                value=""
              />
              <label class="form-check-label fw-medium" for="cobr4"
                >Master</label
              >
            </div>

            <textarea
              name=""
              class="form-control shadow-none mt-2"
              id=""
              placeholder="Complaint"
              rows="4"
            ></textarea>
            <div class="row mt-3 gx-2">
              <div class="col-6">
                <button
                  type="button"
                  class="btn-green-1 m-0 w-100 text-center"
                  data-bs-dismiss="modal"
                >
                  <i class="fas fa-check me-1"></i> Submit
                </button>
              </div>
              <div class="col-6">
                <button
                  type="button"
                  class="btn-red-1 m-0 w-100 text-center"
                  data-bs-dismiss="modal"
                >
                  <i class="fas fa-times me-1"></i> Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      class="modal fade"
      id="assignforcollectionmodal"
      tabindex="-1"
      role="dialog"
      aria-labelledby="modalTitleId"
      aria-hidden="true"
    >
      <div
        class="modal-dialog modal-dialog-scrollable modal-dialog-centered modal-lg"
        role="document"
      >
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title fw-semibold" id="modalTitleId">
              Confirm Collection Assignment
            </h5>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div class="modal-body">
            <p class="fw-medium mb-3">
              <span class="fw-semibold"
                >Are you sure you want to assign this collection to the
                driver?</span
              >
            </p>
            <p class="fw-medium mb-3">
              <span class="opacity-75 fw-medium">Order ID:</span> #302011
            </p>
            <p class="fw-medium mb-3">
              <span class="opacity-75 fw-medium">Client Name:</span> Current
              Client Name
            </p>
            <p class="fw-medium mb-3">
              <span class="opacity-75 fw-medium">Driver Name:</span> Current
              Driver Name
            </p>
            <p class="fw-medium mb-3">
              <span class="opacity-75 fw-medium">Unpaid Collection:</span> $320
            </p>
            <div class="mb-3">
              <div class="input-group">
                <span
                  class="input-group-text opacity-75 fw-medium p-0 bg-transparent border-0 pe-2"
                  >Paying Collection:</span
                >
                <input
                  type="text"
                  class="form-control rounded fw-medium"
                  value="$240"
                />
              </div>
            </div>
            <div class="row mt-3 gx-2">
              <div class="col-6">
                <button
                  type="button"
                  class="btn-green-1 m-0 w-100 text-center"
                  data-bs-dismiss="modal"
                >
                  <i class="fas fa-check me-1"></i> Yes, Assign
                </button>
              </div>
              <div class="col-6">
                <button
                  type="button"
                  class="btn-red-1 m-0 w-100 text-center"
                  data-bs-dismiss="modal"
                >
                  <i class="fas fa-times me-1"></i> Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      class="modal fade"
      id="ordercancelmodal"
      tabindex="-1"
      role="dialog"
      aria-labelledby="modalTitleId"
      aria-hidden="true"
    >
      <div
        class="modal-dialog modal-dialog-scrollable modal-dialog-centered modal-md"
        role="document"
      >
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title fw-semibold" id="modalTitleId">
              Cancel Reason
            </h5>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div class="modal-body">
            <p class="fw-medium mb-2">
              <span class="opacity-75 fw-medium">Cancelled by:</span>
            </p>
            <div class="form-check form-check-inline">
              <input
                class="form-check-input shadow-none border-dark-subtle"
                type="radio"
                name="cancelledbyradio"
                id="cabr1"
                value=""
                checked
              />
              <label class="form-check-label fw-medium" for="cabr1"
                >Client</label
              >
            </div>
            <div class="form-check form-check-inline">
              <input
                class="form-check-input shadow-none border-dark-subtle"
                type="radio"
                name="cancelledbyradio"
                id="cabr2"
                value=""
              />
              <label class="form-check-label fw-medium" for="cabr2"
                >Driver</label
              >
            </div>
            <div class="form-check form-check-inline">
              <input
                class="form-check-input shadow-none border-dark-subtle"
                type="radio"
                name="cancelledbyradio"
                id="cabr3"
                value=""
              />
              <label class="form-check-label fw-medium" for="cabr3"
                >Dispatcher</label
              >
            </div>
            <div class="form-check form-check-inline">
              <input
                class="form-check-input shadow-none border-dark-subtle"
                type="radio"
                name="cancelledbyradio"
                id="cabr4"
                value=""
              />
              <label class="form-check-label fw-medium" for="cabr4"
                >Master</label
              >
            </div>
            <textarea
              name=""
              class="form-control shadow-none mt-2"
              id=""
              placeholder="Please enter cancel reason"
              rows="4"
            ></textarea>
            <div class="row mt-3 gx-2">
              <div class="col-6">
                <button
                  type="button"
                  class="btn-green-1 m-0 w-100 text-center"
                  data-bs-dismiss="modal"
                >
                  <i class="fas fa-check me-1"></i> Yes
                </button>
              </div>
              <div class="col-6">
                <button
                  type="button"
                  class="btn-red-1 m-0 w-100 text-center"
                  data-bs-dismiss="modal"
                >
                  <i class="fas fa-times me-1"></i> No
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import DatepickerComponent from '~/components/DatepickerComponent.vue';
export default {
  components: { DatepickerComponent },
  layout: 'dashboard',
  beforeCreate() {
    this.$store.commit(
      'page/updateTitle',
      'Staff / Dispatchers / Dispatcher Details'
    );
  },
  head() {
    return {
      title: 'Dispatchers',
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
          src: 'https://unpkg.com/dropzone@5/dist/min/dropzone.min.js',
          type: 'text/javascript',
          defer: true,
        },
        {
          src: 'http://localhost:4555/js-code/driver-details.js',
          type: 'text/javascript',
          defer: true,
        },
      ],
    };
  },
  data() {
    return {
      loading: false,
      dispatcher: undefined,
    };
  },
  created() {
    this.getData();
  },
  methods: {
    getData() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/customer/${this.$route.params.id}`,
        method: 'get',
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.dispatcher = response.data.data;
          } else if (response.data.message) {
            this.$root.Notification.error(response.data.message);
          }
        })
        .catch((e) => {
          this.$router.go(-1);
        });
    },
  },
};
</script>
