const CommonPasswords = [
    "Password@123", "Password@1234", "Admin@1234",
    "Login@2021", "Mathan@1234", "Man1234%", "Baby&7777", "Password1234#", "########", "00000000",
    "Abcd1234@", "Abcdefgh1234@", "Password1111@", "12345678", "87654321", "Mom@12345678",
    "King1234@", "11111111", "22222222", "qwerty123456", "password8888@"
];

function isCommon(password) {
    for (let i = 0; i < CommonPasswords.length; i++) {
        if (password.toLowerCase() === CommonPasswords[i].toLowerCase()) {
            return true;
        }
    }
    return false;
}

function checkPassword() {
    const password = document.getElementById("passwordInput").value;
    const bar = document.getElementById("strengthBar");
    const statusText = document.getElementById("statusText");
    const feedbackList = document.getElementById("feedbackList");

    feedbackList.innerHTML = "";

    if (password.length === 0) {
        bar.style.width = "0%";
        statusText.textContent = "Enter a password to check";
        statusText.style.color = "#f8fafc";
        return;
    }

    if (isCommon(password)) {
        bar.style.width = "100%";
        bar.style.backgroundColor = "#ef4444";
        statusText.textContent = "Too Common! Try a different one";
        statusText.style.color = "#ef4444";
        return;
    }

    if (password.length < 8) {
        bar.style.width = "20%";
        bar.style.backgroundColor = "#ef4444";
        statusText.textContent = "Weak - Password must contain 8 or more characters";
        statusText.style.color = "#ef4444";
        return;
    }

    let caps_count = 0;
    let small_count = 0;
    let number_count = 0;
    let symbol_count = 0;
    let score = 0;

    for (let i = 0; i < password.length; i++) {
        let ch = password.charAt(i);
        if (ch >= 'A' && ch <= 'Z') {
            caps_count++;
        } else if (ch >= 'a' && ch <= 'z') {
            small_count++;
        } else if (ch >= '0' && ch <= '9') {
            number_count++;
        } else if (ch === '@' || ch === '%' || ch === '&' || ch === '*' || ch === '#' ||
                   ch === '$' || ch === '^' || ch === '!' || ch === '_' || ch === '/' ||
                   ch === '?' || ch === '.' || ch === '-') {
            symbol_count++;
        }
    }

    if (caps_count >= 1) score++;
    if (small_count >= 1) score++;
    if (number_count >= 1) score++;
    if (symbol_count >= 1) score++;
    if (password.length >= 12) score++;

    if (score === 5) {
        bar.style.width = "100%";
        bar.style.backgroundColor = "#22c55e";
        statusText.textContent = "Strong Password";
        statusText.style.color = "#22c55e";
    } else if (score >= 3) {
        bar.style.width = "65%";
        bar.style.backgroundColor = "#f59e0b";
        statusText.textContent = "Medium Password";
        statusText.style.color = "#f59e0b";
    } else {
        bar.style.width = "35%";
        bar.style.backgroundColor = "#ef4444";
        statusText.textContent = "Weak Password";
        statusText.style.color = "#ef4444";
    }

    if (score < 5) {
        if (caps_count === 0) addFeedback("Add at least 1 capital letter [A-Z]");
        if (small_count === 0) addFeedback("Add at least 1 small letter [a-z]");
        if (number_count === 0) addFeedback("Add at least 1 number [0-9]");
        if (symbol_count === 0) addFeedback("Add at least 1 symbol [! @ # % ^ & *]");
        if (password.length < 12) addFeedback("Make your password at least 12 characters long");
    }
}

function addFeedback(message) {
    const li = document.createElement("li");
    li.textContent = message;
    document.getElementById("feedbackList").appendChild(li);
}

function suggestPassword() {
    const caps = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const small = "abcdefghijklmnopqrstuvwxyz";
    const num = "0123456789";
    const sym = "!@#$%^&*_-+=/?|";
    const all = caps + small + num + sym;

    let suggested = "";
    suggested += caps.charAt(Math.floor(Math.random() * caps.length));
    suggested += small.charAt(Math.floor(Math.random() * small.length));
    suggested += num.charAt(Math.floor(Math.random() * num.length));
    suggested += sym.charAt(Math.floor(Math.random() * sym.length));

    for (let i = 0; i < 8; i++) {
        suggested += all.charAt(Math.floor(Math.random() * all.length));
    }

    const input = document.getElementById("passwordInput");
    input.type = "text";
    document.getElementById("toggleBtn").textContent = "Hide";
    input.value = suggested;
    checkPassword();
}

function togglePassword() {
    const input = document.getElementById("passwordInput");
    const btn = document.getElementById("toggleBtn");
    if (input.type === "password") {
        input.type = "text";
        btn.textContent = "Hide";
    } else {
        input.type = "password";
        btn.textContent = "Show";
    }
}

function copyPassword() {
    const input = document.getElementById("passwordInput");
    if (input.value !== "") {
        navigator.clipboard.writeText(input.value);
        alert("Password copied!");
    }
}