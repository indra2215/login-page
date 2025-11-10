🔹 Firebase Google Login – Setup Flow & Key Checkpoints

1️⃣ Create Firebase Project → Go to Firebase Console → Add Project → Disable Analytics (optional).

2️⃣ Add Web App → Click “</>” icon → Register app → Copy the Firebase config snippet.

3️⃣ Enable Google Sign-In → Authentication → Sign-in Method → Enable Google, select your Gmail → Save.

4️⃣ Authorize Domains → Add

localhost

127.0.0.1

<your-project>.firebaseapp.com

<your-project>.web.app
(⚠ Don’t include port numbers like :5500.)

5️⃣ Frontend Setup → Create index.html, style.css, and script.js.

In index.html, add

<script type="module" src="script.js"></script>


This is where your Firebase configuration connects (inside the module).

6️⃣ script.js Core Logic

Import Firebase modules from CDN.

Paste your firebaseConfig inside:

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();


Use signInWithPopup(auth, provider) on button click.

7️⃣ Redirect After Login → On success,

window.location.href = "dashboard.html";


Dashboard shows user photo, name, email + Logout option.

8️⃣ Common Fixes

auth/configuration-not-found → Enable Google provider.

auth/unauthorized-domain → Add localhost / 127.0.0.1 to Authorized Domains.

Always open via http://localhost
, not file://