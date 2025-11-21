<template>
  <div>
    <v-progress-circular v-if="loading" indeterminate />
    <div v-else>
      <div class="row gx-3 align-items-center" v-if="dispatcher !== null">
        <div class="col-5 mb-2 d-inline-flex align-items-center">
          <a class="text-decoration-none me-3 text-dark opacity-75 title-1"
            ><i class="fas fa-long-arrow-left"></i
          ></a>
          <div class="od-driver-card">
            <div class="od-driver-card-dp-holder">
              <img
                v-if="dispatcher?.avatar"
                :src="`http://api.spamadmin.cloud/files/${dispatcher.avatar}`"
                :alt="dispatcher?.fullName"
                width="54"
                height="54"
                class="object-fit-cover w-100 h-100"
              />
              <img
                v-else
                src="/images/user-placeholder.webp"
                :alt="dispatcher?.fullName || 'Driver'"
                width="54"
                height="54"
                class="object-fit-cover w-100 h-100"
              />
            </div>
            <div class="od-driver-card-cntnt-holder">
              <p class="od-driver-card-name">
                {{ dispatcher.fullName + " " + dispatcher.lastName }}
              </p>
              <p class="od-driver-card-status-1">
                Added by {{ dispatcher.creator.fullName }} on
                {{ formatTime(dispatcher.createdAt, "DD/MM/YYYY hh:mma") }}
              </p>
            </div>
          </div>
        </div>
        <div
          class="col-7 column align-items-center justify-content-end gap-2 mb-2 text-end"
        >
          <div class="mb-2 w-fit">
            <generate-password v-if="dispatcher" :id="dispatcher._id" />
          </div>
          <pay-salary
          tag="DISPATCHER"
            @update="getData()"
            v-if="dispatcher"
            :id="dispatcher._id"
          />
          <suspension
            @update="getData()"
            title="Dispatcher"
            v-if="dispatcher && dispatcher.hasAccess"
            :id="dispatcher._id"
          />
          <un-suspension
            @update="getData()"
            v-if="dispatcher && !dispatcher.hasAccess"
            title="Dispatcher"
            :id="dispatcher._id"
          />
        </div>
      </div>
      <div class="card rounded-4 px-3 pt-3 mb-3">
        <p class="cc-header-title-1">
          Information
          <a
            v-if="!dispatcher.hasAccess"
            class="badge badge-red-2 text-decoration-none mt-1 red white--text"
            data-id="#blocked-list"
            ><i class="fas fa-ban me-1"></i> Blocked</a
          >
        </p>
        <!-- dis-edit-opener -->
        <add-dispatcher
          v-if="dispatcher"
          @update="getData()"
          :isEdit="true"
          :id="dispatcher._id"
        />
        <div class="row mt-3">
          <div class="col-md-6 mb-3">
            <p class="fw-medium opacity-75 mb-1">Phone Number</p>
            <p class="text-2">{{ dispatcher.phone }}</p>
          </div>
          <div class="col-md-6 mb-3">
            <p class="fw-medium opacity-75 mb-1">Email Address</p>
            <p class="text-2">{{ dispatcher.email }}</p>
          </div>
          <div class="col-md-6 mb-3">
            <p class="fw-medium opacity-75 mb-1">Position</p>
            <p class="text-2">Dispatcher</p>
          </div>
          <div class="col-md-6 mb-3">
            <p class="fw-medium opacity-75 mb-1">Joining Date</p>
            <p class="text-2">
              {{ formatTime(dispatcher.createdAt, "DD/MM/YYYY hh:mma") }}
            </p>
          </div>
          <div class="col-md-6 mb-3">
            <p class="fw-medium opacity-75 mb-1">Salary/month</p>
            <p class="text-2">$ {{ dispatcher.salary }}</p>
          </div>
          <div class="col-md-6 mb-3">
            <p class="fw-medium opacity-75 mb-1">Working Days</p>
            <p class="text-2">
              <span v-for="(w, i) in dispatcher.workingSchedule" :key="i">
                {{ days[w.dayOfWeek] }}
              </span>
            </p>
          </div>
          <div class="col-md-6 mb-3">
            <p class="fw-medium opacity-75 mb-1">Working Time</p>
            <p class="text-2">
              <span
                v-for="schedule in dispatcher?.workingSchedule"
                :key="schedule._id"
                class="fw-medium mb-2"
              >
                {{ convertTime(schedule.start) }} to
                {{ convertTime(schedule.end) }},
              </span>
            </p>
          </div>
          <div class="col-md-6 mb-3">
            <p class="fw-medium opacity-75 mb-1">Address</p>
            <p class="text-2">{{ dispatcher.address }}</p>
          </div>
        </div>
      </div>
      <!-- tabs -->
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
                  /></svg
                >Managing Drivers
              </button>
            </li>
            <li class="nav-item" role="presentation">
              <button
                class="nav-link"
                id="disd-tab-2"
                @click="addMap"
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
                  /></svg
                >Managing Area Code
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
                  /></svg
                >Order History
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
                  /></svg
                >Log Activity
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
                  /></svg
                >Payroll History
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
                  /></svg
                >Inventory Activity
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
              <div
                v-for="driver in drivers"
                class="drivers-list-item-1 align-items-center mb-2"
              >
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
                  <p class="drivers-list-dr-name">
                    {{ driver.fullName + " " + driver.lastName }}
                  </p>
                  <p
                    v-if="driver.isOnline"
                    class="text-1 fw-medium text-green-1"
                  >
                    Online
                  </p>
                  <p v-else class="text-1 fw-medium text-red-1">Offline</p>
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
              <div id="map" class="w-100 rounded-2" style="height: 520px"></div>
              <p class="fw-medium opacity-75 mb-2 mt-3">Area Codes</p>
              <div class="d-flex flex-wrap mt-1">
                <span
                  class="badge me-2 spam-badge-1"
                  v-for="area in dispatcher.workingArea"
                  >{{ area }}</span
                >
              </div>
            </div>
            <div
              class="tab-pane fade"
              id="disd-tab-item-3"
              role="tabpanel"
              aria-labelledby="disd-tab-3"
              tabindex="0"
            >
              <dispatcher-orders
                @afterGettingPaymentData="getPaymentData()"
                :id="dispatcher._id"
              />
            </div>
            <!-- online offline -->
            <div
              class="tab-pane fade p-3 rounded-3 card"
              id="disd-tab-item-4"
              role="tabpanel"
              aria-labelledby="disd-tab-4"
              tabindex="0"
            >
              <div v-if="onlineOffline !== undefined" class="row">
                <div class="col-md-6">
                  <div class="badge badge-green-1 d-block rounded-2 p-3">
                    <p class="text-1 fw-semibold text-green-1 mb-2">
                      Online Time
                    </p>
                    <p class="text-2 fw-bold text-green-1">
                      {{ onlineOffline.online }}
                    </p>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="badge badge-orange-1 d-block rounded-2 p-3">
                    <p class="text-1 fw-semibold text-orange-1 mb-2">
                      Offline Time
                    </p>
                    <p class="text-2 fw-bold text-orange-1">
                      {{ onlineOffline.offline }}
                    </p>
                  </div>
                </div>
              </div>
              <div class="accordion cust-acc-1">
                <div
                  class="accordion-item"
                  v-for="(item, index) in onlineOffline.history"
                  :key="index"
                >
                  <div class="accordion-header" :id="'pq-acc-head-' + index">
                    <button
                      class="accordion-button shadow-none"
                      :class="{ collapsed: index !== 0 }"
                      type=" button"
                      data-bs-toggle="collapse"
                      :data-bs-target="'#pq-acc-' + index"
                      :aria-expanded="index === 0 ? 'true' : 'false'"
                      :aria-controls="'pq-acc-' + index"
                    >
                      <div class="col-6">
                        <p class="pq-title-1">
                          {{ formatTime(item.date, "DD MMM YYYY") }}
                        </p>
                      </div>
                      <div class="col-6 text-end">
                        <p class="pq-text-1 pe-4">{{ item.total || 0 }}</p>
                      </div>
                    </button>

                    <div
                      :id="'pq-acc-' + index"
                      class="accordion-collapse collapse"
                      :class="{ show: index === 0 }"
                    >
                      <div class="accordion-body ml-3">
                        <div class="row mb-1">
                          <div class="col-9">
                            <p class="pq-title-2">Online</p>
                          </div>
                          <div class="col-3 text-end">
                            <p class="pq-text-2 pe-3 mr-2">
                              {{ item.online || 0 }}
                            </p>
                          </div>
                        </div>
                        <div class="row mb-1">
                          <div class="col-9">
                            <p class="pq-title-2">Offline</p>
                          </div>
                          <div class="col-3 text-end">
                            <p class="pq-text-2 pe-3 mr-2">
                              {{ item.offline || 0 }}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <!-- payment tab -->
            <div
              class="tab-pane fade p-3 rounded-3 card"
              id="disd-tab-item-5"
              role="tabpanel"
              aria-labelledby="disd-tab-5"
              tabindex="0"
            >
              <div v-for="payment in payments" class="row">
                <div class="col-md-10">
                  <p class="text-1 fw-medium">
                    Payment - Paid by Master at -
                    {{ formatTime(payment.createdAt, "DD//MM/YYYY hh:mm:a") }}
                  </p>
                </div>
                <div class="col-md-2 text-end">
                  <p class="text-1 fw-bold">${{ payment.amount }}</p>
                </div>
                <hr />
              </div>
            </div>
            <!-- inventory tab -->
            <div
              class="tab-pane fade p-3 rounded-3 card"
              id="disd-tab-item-6"
              role="tabpanel"
              aria-labelledby="disd-tab-6"
              tabindex="0"
            >
              <div v-for="inventory in inventories" class="row">
                <div class="col-md-10">
                  <p class="text-1 fw-medium">
                    {{ inventory.product.name }} added at -
                    {{ formatTime(inventory.createdAt, `DD/MM/YYYY, hh:mm:a`) }}
                  </p>
                </div>
                <div class="col-md-2 text-end">
                  <p class="text-1 fw-bold">
                    {{ formatWeight(inventory.addStock) }}
                  </p>
                </div>
                <hr />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapboxAccessToken } from "~/config";
import { formatTime, formatWeight, getDeliveryBadgeIcon } from "~/utils/utils";

export default {
  components: {
    DatepickerComponent: () => import("~/components/DatepickerComponent.vue"),
  },

  layout: "dashboard",
  beforeCreate() {
    this.$store.commit(
      "page/updateTitle",
      "Staff / Dispatchers / Dispatcher Details"
    );
  },
  data() {
    return {
      formatTime,
      formatWeight,
      map: null,
      bounds: null,
      payments: [],
      inventories: [],
      onlineOffline: undefined,
      polygons: [],
      totalAreas: 0,
      days: [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      loading: false,
      getDeliveryBadgeIcon,
      dispatcher: undefined,
    };
  },
  created() {
    this.getData();
  },
  mounted() {},
  methods: {
    addMap() {
      // Use Mapbox plugin for map creation
      this.map = this.$mapbox.utils.createMap("map", {
        center: [-79.04629, 43.85254],
        style:
          this.$mapbox.defaultStyle || "mapbox://styles/mapbox/streets-v12",
        scrollZoom: true,
        doubleClickZoom: true,
        dragPan: true,
        dragRotate: true,
        keyboard: true,
        touchZoomRotate: true,
      });

      // Navigation (zoom + compass + rotate)
      this.map.addControl(
        new this.$mapbox.gl.NavigationControl({
          showCompass: true,
          showZoom: true,
          visualizePitch: true, // enables pitch control
        }),
        "bottom-right"
      );

      // Fullscreen button
      this.map.addControl(
        new this.$mapbox.gl.FullscreenControl(),
        "bottom-right"
      );
      // ⭐ FIX: Ensure map is fully ready before drawing polygons
      this.map.on("load", () => {
        this.drawPostalCodeArea();
      });
    },
    async drawPostalCodeArea() {
      try {
        const bounds = new this.$mapbox.gl.LngLatBounds();
        const totalAreas = this.dispatcher.workingArea.length;
        let completed = 0;

        for (const areaName of this.dispatcher.workingArea) {
          try {
            const response = await fetch(
              `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
                areaName
              )}.json?access_token=${mapboxAccessToken}&types=place,locality,postcode&limit=1`
            );

            const data = await response.json();
            completed++;

            if (data.features && data.features.length > 0) {
              const feature = data.features[0];

              if (feature.center) bounds.extend(feature.center);

              if (feature.bbox) {
                const [minLng, minLat, maxLng, maxLat] = feature.bbox;
                const coords = [
                  [maxLng, maxLat],
                  [minLng, maxLat],
                  [minLng, minLat],
                  [maxLng, minLat],
                  [maxLng, maxLat],
                ];

                coords.forEach((c) => bounds.extend(c));

                const id = `polygon-${completed}`;

                this.map.addSource(id, {
                  type: "geojson",
                  data: {
                    type: "Feature",
                    geometry: {
                      type: "Polygon",
                      coordinates: [coords],
                    },
                  },
                });

                this.map.addLayer({
                  id,
                  type: "fill",
                  source: id,
                  paint: {
                    "fill-color": "#4285F4",
                    "fill-opacity": 0.2,
                  },
                });

                this.map.addLayer({
                  id: `${id}-outline`,
                  type: "line",
                  source: id,
                  paint: {
                    "line-color": "#4285F4",
                    "line-width": 2,
                  },
                });
              }
            }

            // Only fit when ALL requests are done
            if (completed === totalAreas) {
              this.fitMapToBounds(bounds);
            }
          } catch (err) {
            console.error(err);
            completed++;
            if (completed === totalAreas) {
              this.fitMapToBounds(bounds);
            }
          }
        }
      } catch (err) {
        console.warn("Error:", err);
      }
    },
    fitMapToBounds(bounds) {
      console.log(bounds);
      if (!bounds.isEmpty()) {
        // Fit bounds with padding
        this.map.fitBounds(bounds, { padding: 50 });
      }
    },
    convertTime(time) {
      let timeStr = time.toString().padStart(4, "0");
      let hours = timeStr.substring(0, 2);
      let minutes = timeStr.substring(2);
      // Create a Date object assuming UTC time
      let utcDate = new Date();
      utcDate.setUTCHours(hours, minutes, 0, 0);

      // Convert to local time
      let localHours = utcDate.getHours().toString().padStart(2, "0");
      let localMinutes = utcDate.getMinutes().toString().padStart(2, "0");

      return `${localHours}:${localMinutes}`;
    },
    async getData() {
      this.loading = true;

      try {
        const [
          dispatcherRes,
          driversRes,
          inventoryRes,
          paymentsRes,
          onlineOfflineRes,
        ] = await Promise.all([
          this.$axios.get(`/api/v1/customer/${this.$route.params.id}`),
          this.$axios.get(
            `/api/v1/customer/dispatcher-drivers/${this.$route.params.id}`
          ),
          this.$axios.get(`/api/v1/inventory?creator=${this.$route.params.id}`),
          this.$axios.get(`/api/v1/payment?customer=${this.$route.params.id}`),
          this.$axios.get(
            `/api/v1/customer/dispatcher-onlinetime/${this.$route.params.id}`
          ),
        ]);

        // Assign results
        this.dispatcher = dispatcherRes.data.data;
        this.drivers = driversRes.data.data;
        this.inventories = inventoryRes.data.data;
        this.payments = paymentsRes.data.data;
        this.onlineOffline = onlineOfflineRes.data.data;
      } catch (err) {
        this.$root.Notification?.error("Something went wrong.");
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>
