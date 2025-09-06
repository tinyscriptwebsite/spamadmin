<template></template>

<script>
export default {
  props: {
    id: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      events: undefined,
      channel: undefined,
      retryCount: 0,
      maxRetries: 5,
      retryDelay: 1000, // Start with 1 second
      isConnecting: false,
    };
  },
  mounted() {
    this.listen();
  },
  methods: {
    listen() {
      if (!process.client || this.isConnecting) return;
      
      this.isConnecting = true;
      this.retryCount = 0;
      this.connect();
    },
    
    connect() {
      if (!process.client) return;
      
      try {
        const bearerToken = this.$axios.defaults.headers.common.Authorization;
        if (!bearerToken) {
          console.error("No authorization token available");
          this.handleConnectionError();
          return;
        }
        
        const token = bearerToken.split(" ")[1];
        if (!token) {
          console.error("Invalid authorization token format");
          this.handleConnectionError();
          return;
        }
        
        const url = this.$axios.defaults.baseURL +
          `/api/v1/authentication/driver-live-location-report/${this.id}?authorization=${token}`;
        
        
        this.events = new EventSource(url, {
          withCredentials: true,
        });
        
        this.events.onopen = () => {
          this.isConnecting = false;
          this.retryCount = 0; // Reset retry count on successful connection
        };
        
        this.events.onmessage = (e) => {
          try {
            const payload = JSON.parse(e.data);
            const message = payload.message;
            if (message.status) {
              if (payload.type === "config") {
                this.channel = message?.data?.channel;
              } else if (payload.type === "process") {
                if ((this.channel = message.data.channel)) {
                  const location = JSON.parse(message.data.location);
                  this.$emit("update", location);
                }
              }
            }
          } catch (parseError) {
            console.error("Error parsing EventSource message:", parseError);
          }
        };
        
        this.events.onerror = (error) => {
          console.error("EventSource error:", error);
          this.handleConnectionError();
        };
        
      } catch (error) {
        console.error("Error creating EventSource:", error);
        this.handleConnectionError();
      }
    },
    
    handleConnectionError() {
      this.isConnecting = false;
      
      if (this.events) {
        this.events.close();
        this.events = undefined;
      }
      
      if (this.retryCount < this.maxRetries) {
        this.retryCount++;
        const delay = this.retryDelay * Math.pow(2, this.retryCount - 1); // Exponential backoff
        
        setTimeout(() => {
          this.connect();
        }, delay);
      } else {
        console.error("Max retry attempts reached for EventSource connection");
        this.$emit("connection-failed", {
          error: "Max retry attempts reached",
          retryCount: this.retryCount
        });
      }
    },
    
    reconnect() {
      if (this.events) {
        this.events.close();
        this.events = undefined;
      }
      this.retryCount = 0;
      this.listen();
    },
  },
  beforeDestroy() {
    if (this.events) this.events.close();
  },
  destroyed() {
    if (this.events) this.events.close();
  },
};
</script>
