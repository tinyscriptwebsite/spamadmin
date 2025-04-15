<template>
  <div class="chat-slider-footer d-flex">
    <div class="chat-slider-footer-inner">
      <!-- <a href="javascript:" class="chat-emoji-opener"
        ><i class="fas fa-face-laugh"></i
      ></a> -->
      <textarea
        v-model="text"
        name=""
        id=""
        class="chat-input textareaautoresize"
        rows="1"
        v-on:keyup.enter="sendMessage"
        style="height: 30px"
      ></textarea>
      <!-- <a href="javascript:" class="chat-attachment-opener"
        ><i class="fas fa-paperclip"></i
      ></a> -->
    </div>
    <v-btn
      :disabled="!text.length"
      :loading="loading"
      fab
      small
      @click="sendMessage"
      depressed
      class="blue white--text"
    >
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
        ></path>
      </svg>
    </v-btn>
  </div>
</template>

<script>
export default {
  props: {
    chatInformation: {
      type: Object,
      default() {
        return {};
      },
    },
  },
  data() {
    return {
      loading: false,
      text: "",
    };
  },
  watch: {
    text(newVal) {
      this.sendTypingEvent();
    },
  },
  methods: {
    sendTypingEvent() {
      this.$root.socket.emit(
        "typing",
        JSON.stringify({
          room: this.chatInformation.room,
        })
      );
    },
    sendMessage() {
      this.loading = true;
      this.$axios({
        url: `/api/v1/chat/messages/${this.chatInformation.chatId}`,
        method: "post",
        data: {
          text: this.text,
        },
      })
        .then((response) => {
          this.loading = false;
          if (response.data.status) {
            this.$emit("update", response.data.data);
            // send in socket
            this.$root.socket.emit(
              "message",
              JSON.stringify({
                to: this.chatInformation.personId,
                room: this.chatInformation.room,
                chat: this.chatInformation.chatId,
                text: this.text,
                // file: Joi.string(),
                // replayTo: Joi.string().hex().length(24),
              })
            );
            this.text = "";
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
