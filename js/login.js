import { auth, db } from "./firebase.js";

import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    message.style.color = "red";
    message.textContent = "";

    try {

        // Login user
        const userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        const user = userCredential.user;

        // Get user document
        const userDoc = await getDoc(doc(db, "users", user.uid));

        if (!userDoc.exists()) {

            message.textContent = "User record not found.";

            return;
        }

        const userData = userDoc.data();

        message.style.color = "green";
        message.textContent = "Login successful...";

        // Redirect according to role

        switch (userData.role) {

            case "customer":
                window.location.href = "customer/dashboard.html";
                break;

            case "staff":
                window.location.href = "staff/dashboard.html";
                break;

            case "manager":
                window.location.href = "manager/dashboard.html";
                break;

            default:
                message.style.color = "red";
                message.textContent = "Invalid user role.";
        }

    }

    catch (error) {

        switch (error.code) {

            case "auth/invalid-email":
                message.textContent = "Invalid email address.";
                break;

            case "auth/user-not-found":
                message.textContent = "No account found with this email.";
                break;

            case "auth/wrong-password":
                message.textContent = "Incorrect password.";
                break;

            case "auth/invalid-credential":
                message.textContent = "Incorrect email or password.";
                break;

            case "auth/too-many-requests":
                message.textContent = "Too many failed attempts. Try again later.";
                break;

            default:
                message.textContent = error.message;

        }

    }

});