<template>
  <div class="message-attachment">
    <!-- Image Preview -->
    <div v-if="isImage" class="attachment-image">
      <img 
        :src="fileUrl" 
        :alt="fileName"
        @click="openImagePreview"
        class="attachment-image-preview"
      />
      <div class="attachment-overlay">
        <v-btn icon small color="white" @click="downloadFile">
          <i class="fas fa-download"></i>
        </v-btn>
      </div>
    </div>
    
    <!-- File Attachment -->
    <div v-else class="attachment-file">
      <div class="file-icon">
        <i :class="fileIcon"></i>
      </div>
      <div class="file-info">
        <div class="file-name">{{ fileName }}</div>
        <div class="file-size">{{ formatFileSize(fileSize) }}</div>
      </div>
      <div class="file-actions">
        <v-btn icon small @click="downloadFile">
          <i class="fas fa-download"></i>
        </v-btn>
        <v-btn icon small @click="openFile">
          <i class="fas fa-external-link-alt"></i>
        </v-btn>
      </div>
    </div>
    
    <!-- Image Preview Modal -->
    <v-dialog v-model="showImagePreview" max-width="800px">
      <v-card>
        <v-card-title class="d-flex justify-space-between align-center">
          <span>{{ fileName }}</span>
          <v-btn icon @click="showImagePreview = false">
            <i class="fas fa-times"></i>
          </v-btn>
        </v-card-title>
        <v-card-text class="pa-0">
          <img 
            :src="fileUrl" 
            :alt="fileName"
            class="preview-image"
          />
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="primary" @click="downloadFile">
            <i class="fas fa-download mr-2"></i>
            Download
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
export default {
  name: 'MessageAttachment',
  props: {
    fileUrl: {
      type: String,
      required: true
    },
    fileName: {
      type: String,
      required: true
    },
    fileSize: {
      type: Number,
      default: 0
    },
    fileType: {
      type: String,
      default: ''
    }
  },
  
  data() {
    return {
      showImagePreview: false
    };
  },
  
  computed: {
    isImage() {
      return this.fileType.startsWith('image/');
    },
    
    fileIcon() {
      const type = this.fileType.toLowerCase();
      
      if (type.includes('pdf')) return 'fas fa-file-pdf';
      if (type.includes('word') || type.includes('document')) return 'fas fa-file-word';
      if (type.includes('excel') || type.includes('spreadsheet')) return 'fas fa-file-excel';
      if (type.includes('powerpoint') || type.includes('presentation')) return 'fas fa-file-powerpoint';
      if (type.includes('text')) return 'fas fa-file-alt';
      if (type.includes('zip') || type.includes('archive')) return 'fas fa-file-archive';
      if (type.includes('video')) return 'fas fa-file-video';
      if (type.includes('audio')) return 'fas fa-file-audio';
      
      return 'fas fa-file';
    }
  },
  
  methods: {
    formatFileSize(bytes) {
      if (bytes === 0) return '0 Bytes';
      const k = 1024;
      const sizes = ['Bytes', 'KB', 'MB', 'GB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    },
    
    openImagePreview() {
      this.showImagePreview = true;
    },
    
    downloadFile() {
      const link = document.createElement('a');
      link.href = this.fileUrl;
      link.download = this.fileName;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    },
    
    openFile() {
      window.open(this.fileUrl, '_blank');
    }
  }
};
</script>

<style scoped>
.message-attachment {
  margin-top: 8px;
}

/* Image Attachment */
.attachment-image {
  position: relative;
  display: inline-block;
  max-width: 200px;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
}

.attachment-image-preview {
  width: 100%;
  height: auto;
  display: block;
  transition: transform 0.3s ease;
}

.attachment-image:hover .attachment-image-preview {
  transform: scale(1.05);
}

.attachment-overlay {
  position: absolute;
  top: 8px;
  right: 8px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.attachment-image:hover .attachment-overlay {
  opacity: 1;
}

/* File Attachment */
.attachment-file {
  display: flex;
  align-items: center;
  padding: 12px;
  background-color: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  max-width: 300px;
  transition: all 0.3s ease;
}

.attachment-file:hover {
  background-color: #e9ecef;
  border-color: #dee2e6;
}

.file-icon {
  margin-right: 12px;
  font-size: 24px;
  color: #6c757d;
  width: 32px;
  text-align: center;
}

.file-info {
  flex: 1;
  min-width: 0;
}

.file-name {
  font-size: 14px;
  font-weight: 500;
  color: #212529;
  margin-bottom: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.file-size {
  font-size: 12px;
  color: #6c757d;
}

.file-actions {
  display: flex;
  gap: 4px;
  margin-left: 8px;
}

/* Image Preview Modal */
.preview-image {
  width: 100%;
  height: auto;
  max-height: 70vh;
  object-fit: contain;
}

/* Responsive Design */
@media (max-width: 768px) {
  .attachment-image {
    max-width: 150px;
  }
  
  .attachment-file {
    max-width: 250px;
  }
  
  .file-icon {
    font-size: 20px;
    width: 28px;
  }
  
  .file-name {
    font-size: 13px;
  }
  
  .file-size {
    font-size: 11px;
  }
}
</style>
