import Vue from 'vue'

// Custom validation mixin
const validationMixin = {
  data() {
    return {
      validationErrors: {}
    }
  },
  methods: {
    // Canadian phone number validation
    validateCanadianPhone(phone) {
      if (!phone) return false
      
      // Remove all non-digits
      const cleanPhone = phone.replace(/\D/g, '')
      
      // Canadian phone number validation: exactly 10 digits
      if (cleanPhone.length !== 10) return false
      
      // Check if it's a valid Canadian area code (starts with 2-9, not 0 or 1)
      const areaCode = cleanPhone.substring(0, 3)
      return !areaCode.startsWith('0') && !areaCode.startsWith('1')
    },

    // Time format validation
    validateTimeFormat(timeValue) {
      if (!timeValue) return true // Allow empty values
      
      // Handle moment object from Ant Design TimePicker
      if (timeValue && typeof timeValue.format === 'function') {
        const timeString = timeValue.format('HH:mm')
        return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(timeString)
      }
      
      // Handle string format
      if (typeof timeValue === 'string') {
        return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(timeValue)
      }
      
      return false
    },

    // Time range validation
    validateTimeRange(startTime, endTime) {
      if (!startTime || !endTime) return true
      
      let startTimeFormatted, endTimeFormatted
      
      // Handle moment objects
      if (startTime && typeof startTime.format === 'function') {
        startTimeFormatted = startTime.format('HH:mm')
      } else if (typeof startTime === 'string') {
        startTimeFormatted = startTime
      } else {
        return true
      }
      
      if (endTime && typeof endTime.format === 'function') {
        endTimeFormatted = endTime.format('HH:mm')
      } else if (typeof endTime === 'string') {
        endTimeFormatted = endTime
      } else {
        return true
      }
      
      // Convert to minutes for comparison
      const startMinutes = startTimeFormatted.split(':').reduce((acc, time) => (60 * acc) + +time)
      const endMinutes = endTimeFormatted.split(':').reduce((acc, time) => (60 * acc) + +time)
      
      return endMinutes > startMinutes
    },

    // Set validation error
    setValidationError(field, message) {
      this.$set(this.validationErrors, field, message)
    },

    // Clear validation error
    clearValidationError(field) {
      this.$set(this.validationErrors, field, '')
    },

    // Check if field has error
    hasValidationError(field) {
      return this.validationErrors[field] && this.validationErrors[field] !== ''
    },

    // Get validation error message
    getValidationError(field) {
      return this.validationErrors[field] || ''
    },

    // Validate all form fields
    validateForm() {
      let isValid = true
      
      // Clear previous errors
      this.validationErrors = {}
      
      // Validate required fields
      const requiredFields = [
        'fullName', 'lastName', 'phone', 'email', 'city', 'postalCode', 'country', 'province', 'userName', 'password'
      ]
      
      requiredFields.forEach(field => {
        if (!this.body[field] || this.body[field].trim() === '') {
          this.setValidationError(field, `${this.getFieldLabel(field)} is required`)
          isValid = false
        }
      })
      
      // Validate phone number
      if (this.body.phone && !this.validateCanadianPhone(this.body.phone)) {
        this.setValidationError('phone', 'Please enter a valid Canadian phone number')
        isValid = false
      }
      
      // Validate email
      if (this.body.email && !this.validateEmail(this.body.email)) {
        this.setValidationError('email', 'Please enter a valid email address')
        isValid = false
      }
      
      // Validate salary
      if (this.body.salary && (isNaN(this.body.salary) || this.body.salary < 0)) {
        this.setValidationError('salary', 'Salary must be a positive number')
        isValid = false
      }
      
      return isValid
    },

    // Email validation
    validateEmail(email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return emailRegex.test(email)
    },

    // Get field label
    getFieldLabel(field) {
      const labels = {
        fullName: 'First Name',
        lastName: 'Last Name',
        phone: 'Phone Number',
        email: 'Email Address',
        city: 'City',
        postalCode: 'Postal Code',
        country: 'Country',
        province: 'Province',
        userName: 'Username',
        password: 'Password'
      }
      return labels[field] || field
    }
  }
}

// Make validation mixin available globally
Vue.mixin(validationMixin)

export default validationMixin
