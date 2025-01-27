    importScripts(
      'https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js'
    )
    importScripts(
      'https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js'
    )
    firebase.initializeApp({"apiKey":"AIzaSyC31nGpVRtB9jfs7CLhJnT9zcG1y3UOBFQ","authDomain":"metaverse-eabfe.firebaseapp.com","projectId":"metaverse-eabfe","storageBucket":"metaverse-eabfe.firebasestorage.app","messagingSenderId":"12055921712","appId":"1:12055921712:web:870d65b0669297cb4559f5","measurementId":"G-B7WDDF8F6P"})

    // Retrieve an instance of Firebase Messaging so that it can handle background
    // messages.
    const messaging = firebase.messaging()

    