// Import Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } 
  from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

// Your Firebase configuration (same as before)
const firebaseConfig = {
  apiKey: "AIzaSyDrCI4L839Nm56gsgcrkb8FPZoyNv9dzso",
  authDomain: "login-page-d0075.firebaseapp.com",
  projectId: "login-page-d0075",
  storageBucket: "login-page-d0075.firebasestorage.app",
  messagingSenderId: "432019985309",
  appId: "1:432019985309:web:7a1fdcecf4e8f063d81574",
  measurementId: "G-CSH3CPYW92"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// DOM Elements
const userPhoto = document.getElementById("userPhoto");
const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const logoutBtn = document.getElementById("logoutBtn");

// Watch auth state
onAuthStateChanged(auth, (user) => {
  if (user) {
    // Show user info
    userPhoto.src = user.photoURL || "https://via.placeholder.com/90";
    userName.textContent = user.displayName || "No name available";
    userEmail.textContent = user.email;

    console.log("Logged in user:", user);
  } else {
    // Not logged in → redirect back to login page
    window.location.href = "index.html";
  }
});

// Logout button handler
logoutBtn.addEventListener("click", async () => {
  try {
    await signOut(auth);
    alert("You’ve been logged out.");
    window.location.href = "index.html";
  } catch (err) {
    alert("Logout failed: " + err.message);
  }
});
