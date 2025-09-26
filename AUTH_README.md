# Authentication & User Management Documentation

This document provides a comprehensive overview of the authentication and user management functionality in the SpamFolder client application. The system implements JWT-based authentication with role-based access control.

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Authentication Store](#authentication-store)
3. [Login System](#login-system)
4. [User Roles & Permissions](#user-roles--permissions)
5. [Token Management](#token-management)
6. [Route Protection](#route-protection)
7. [User Profile Management](#user-profile-management)
8. [Security Features](#security-features)
9. [Best Practices](#best-practices)

## Architecture Overview

The authentication system follows a centralized pattern with the following key components:

- **Auth Store** (`store/auth/index.js`) - Manages authentication state and user data
- **Login Page** (`pages/index.vue`) - Handles user authentication
- **Header Component** (`components/CHeader.vue`) - Displays user info and logout
- **Route Guards** - Protects authenticated routes
- **Token Management** - Handles JWT tokens and refresh logic

## Authentication Store

### State Management

```javascript
// store/auth/index.js
export const state = () => ({
  user: null,
  token: null,
  refreshToken: null,
  isAuthenticated: false,
  userRole: null,
  permissions: []
})
```

### Key Actions

- `login(credentials)` - Authenticates user and stores tokens
- `logout()` - Clears authentication state
- `refreshToken()` - Refreshes expired tokens
- `updateUser(userData)` - Updates user profile information
- `checkAuth()` - Validates current authentication status

## Login System

### Login Page Features

- **Email/Password Authentication** - Standard login form
- **Remember Me** - Optional persistent login
- **Form Validation** - Client-side validation with error handling
- **Loading States** - Visual feedback during authentication
- **Error Handling** - User-friendly error messages

### Authentication Flow

1. User enters credentials
2. Form validation occurs
3. API call to authenticate
4. JWT tokens are received and stored
5. User data is fetched and stored
6. Redirect to dashboard or intended page

## User Roles & Permissions

### Role Types

- **Admin** - Full system access
- **Manager** - Management-level access
- **Dispatcher** - Delivery management access
- **Driver** - Delivery execution access
- **Client** - Limited access to own data

### Permission System

```javascript
// Permission checking example
if (this.$store.getters['auth/hasPermission']('manage_deliveries')) {
  // Show delivery management features
}
```

## Token Management

### JWT Token Handling

- **Access Token** - Short-lived token for API requests
- **Refresh Token** - Long-lived token for token renewal
- **Automatic Refresh** - Seamless token renewal
- **Token Storage** - Secure storage in Vuex store

### Token Refresh Logic

```javascript
// Automatic token refresh
async refreshToken() {
  try {
    const response = await this.$axios.post('/auth/refresh', {
      refreshToken: this.refreshToken
    })
    this.setToken(response.data.accessToken)
    return true
  } catch (error) {
    this.logout()
    return false
  }
}
```

## Route Protection

### Protected Routes

- Dashboard and main application pages
- User profile and settings
- Administrative functions
- Delivery management
- Analytics and reporting

### Route Guard Implementation

```javascript
// Middleware for protected routes
export default function ({ store, redirect }) {
  if (!store.getters['auth/isAuthenticated']) {
    return redirect('/')
  }
}
```

## User Profile Management

### Profile Features

- **Personal Information** - Name, email, contact details
- **Avatar Management** - Profile picture upload and display
- **Password Change** - Secure password update
- **Preferences** - User-specific settings
- **Activity History** - Login and action logs

### Profile Update Flow

1. User accesses profile page
2. Edits information in form
3. Validation occurs
4. API call to update profile
5. Store is updated with new data
6. UI reflects changes

## Security Features

### Password Security

- **Strong Password Requirements** - Minimum complexity rules
- **Password Hashing** - Server-side password hashing
- **Password History** - Prevents reuse of recent passwords
- **Account Lockout** - Protection against brute force attacks

### Session Management

- **Session Timeout** - Automatic logout after inactivity
- **Concurrent Sessions** - Control over multiple logins
- **Device Tracking** - Monitor login devices
- **Security Notifications** - Alerts for suspicious activity

## Best Practices

### Development Guidelines

1. **Always validate on both client and server**
2. **Use HTTPS for all authentication requests**
3. **Implement proper error handling**
4. **Store sensitive data securely**
5. **Use environment variables for API endpoints**
6. **Implement proper logout cleanup**
7. **Add loading states for better UX**

### Security Considerations

1. **Never store passwords in plain text**
2. **Implement CSRF protection**
3. **Use secure token storage**
4. **Implement rate limiting**
5. **Add audit logging**
6. **Regular security updates**
7. **Monitor for suspicious activity**

## API Endpoints

### Authentication Endpoints

- `POST /auth/login` - User login
- `POST /auth/logout` - User logout
- `POST /auth/refresh` - Token refresh
- `GET /auth/me` - Get current user
- `PUT /auth/profile` - Update user profile
- `POST /auth/change-password` - Change password

### Response Formats

```javascript
// Login Response
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "role": "admin",
      "permissions": ["read", "write", "admin"]
    },
    "tokens": {
      "accessToken": "eyJhbGciOiJIUzI1NiIs...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
    }
  }
}
```

## Error Handling

### Common Error Scenarios

- **Invalid Credentials** - Wrong email/password
- **Account Locked** - Too many failed attempts
- **Token Expired** - Automatic refresh or re-login
- **Network Errors** - Connection issues
- **Server Errors** - Backend problems

### Error Response Format

```javascript
{
  "success": false,
  "error": {
    "code": "INVALID_CREDENTIALS",
    "message": "Invalid email or password",
    "details": "Please check your credentials and try again"
  }
}
```

## Testing

### Unit Tests

- Authentication store actions
- Login form validation
- Token management functions
- Permission checking logic

### Integration Tests

- Complete login flow
- Token refresh mechanism
- Route protection
- Profile update functionality

## Troubleshooting

### Common Issues

1. **Login Not Working**
   - Check API endpoint configuration
   - Verify credentials format
   - Check network connectivity

2. **Token Refresh Failing**
   - Verify refresh token validity
   - Check token expiration settings
   - Review API response format

3. **Permission Errors**
   - Verify user role assignment
   - Check permission configuration
   - Review route guard logic

## Future Enhancements

### Planned Features

- **Two-Factor Authentication** - SMS/Email verification
- **Social Login** - Google/Facebook integration
- **Single Sign-On** - Enterprise SSO support
- **Advanced Permissions** - Granular access control
- **Audit Logging** - Comprehensive activity tracking
- **Password Policies** - Configurable security rules
