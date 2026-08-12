import { auth, db } from "./firebase.js";

import {
    createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
    doc,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const form = document.getElementById("signupForm");
const btn = document.getElementById("signupBtn");
const message = document.getElementById("message");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    message.innerHTML = "";

    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Validation

    if (fullname.length < 3) {
        return showError("Full name must be at least 3 characters.");
    }

    // Email Validation

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return showError("Please enter a valid email address.");
    }

    // Kenyan Phone Number Validation

    const phoneRegex =
        /^(?:\+254|254|0)(7[0-9]{8}|1[0-9]{8})$/;

    if (!phoneRegex.test(phone)) {
        return showError(
            "Enter a valid Kenyan phone number."
        );
    }

    // Password Validation

    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&^()_\-+=])[A-Za-z\d@$!%*?#&^()_\-+=]{8,}$/;

    if (!passwordRegex.test(password)) {
        return showError(
            "Password must be at least 8 characters and contain uppercase, lowercase, a number and a special character."
        );
    }

    // Confirm Password

    if (password !== confirmPassword) {
        return showError("Passwords do not match.");
    }

    btn.disabled = true;
    btn.innerHTML = "Creating Account...";

    try {

        const userCredential =
            await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

        const user = userCredential.user;

        await setDoc(doc(db, "users", user.uid), {

            uid: user.uid,

            fullname,

            email,

            phone,

            role: "customer",

            createdAt: serverTimestamp()

        });

        message.style.color = "green";
        message.innerHTML =
            "Account created successfully.";

        form.reset();

        setTimeout(() => {
            window.location.href = "login.html";
        }, 2000);

    }

    catch (error) {

        switch (error.code) {

            case "auth/email-already-in-use":
                showError("This email is already registered.");
                break;

            case "auth/invalid-email":
                showError("Invalid email address.");
                break;

            case "auth/weak-password":
                showError("Password is too weak.");
                break;

            case "auth/network-request-failed":
                showError("Check your internet connection.");
                break;

            default:
                showError("Something went wrong. Please try again.");
        }

    }

    finally {

        btn.disabled = false;
        btn.innerHTML = "Sign Up";

    }

});

function showError(text) {

    message.style.color = "red";
    message.innerHTML = text;

}