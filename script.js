// Import Firebase SDKs from CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { 
  getAuth, 
  signInWithPopup, 
  GoogleAuthProvider, 
  onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

// ===== Your Firebase configuration =====
const firebaseConfig = {
  apiKey: "AIzaSyDrCI4L839Nm56gsgcrkb8FPZoyNv9dzso",
  authDomain: "login-page-d0075.firebaseapp.com",
  projectId: "login-page-d0075",
  storageBucket: "login-page-d0075.firebasestorage.app",
  messagingSenderId: "432019985309",
  appId: "1:432019985309:web:7a1fdcecf4e8f063d81574",
  measurementId: "G-CSH3CPYW92"
};

// ===== Initialize Firebase =====
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// ===== DOM Elements =====
const googleBtn = document.getElementById("googleLogin");
const msg = document.getElementById("msg");

// ===== Google Sign-In =====
googleBtn.addEventListener("click", async () => {
  msg.textContent = "🔄 Opening Google sign-in...";
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    console.log("✅ Logged in user:", user);

    // Display short success message
    msg.textContent = `✅ Welcome, ${user.displayName || user.email}`;

    // Redirect to dashboard page after short delay
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1000);
  } catch (error) {
    console.error("❌ Login error:", error);
    msg.textContent = `❌ ${error.message}`;
  }
});

// ===== Monitor Login State (Optional) =====
// This ensures that if the user is already logged in, they go directly to the dashboard
onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("Already logged in as:", user.email);
    window.location.href = "dashboard.html";
  } else {
    console.log("No user logged in yet");
  }
});
