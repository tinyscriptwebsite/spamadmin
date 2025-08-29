// Chat Configuration
export default {
  // File upload settings
  fileUpload: {
    enabled: false, // Set to true when backend supports file uploads
    maxSize: 10 * 1024 * 1024, // 10MB
    allowedTypes: [
      'image/jpeg',
      'image/png', 
      'image/gif',
      'image/webp',
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'
    ],
    // Field names to try for file uploads
    fieldNames: ['files', 'attachments', 'fileUrls']
  },
  
  // Message settings
  message: {
    maxLength: 1000,
    enableEmoji: true,
    enableTypingIndicator: true
  },
  
  // Real-time settings
  realtime: {
    enableSocket: true,
    reconnectAttempts: 5,
    reconnectDelay: 1000
  },
  
  // UI settings
  ui: {
    enableFilePreview: true,
    enableImageModal: true,
    enableUnreadBadges: true,
    enableSearch: true
  }
};

// Helper function to check if file uploads are supported
export function supportsFileUpload() {
  return this.fileUpload.enabled;
}

// Helper function to get supported file field names
export function getSupportedFileFields() {
  return this.fileUpload.fieldNames;
}
