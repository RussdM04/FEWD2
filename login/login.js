document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    const hardcodedEmail = "demesar001@tcdsb.ca";
    const hardcodedPassword = "password123";
    const username = "RussdM";

    if (validateEmail(email) && validatePassword(password)) {
        if (email === hardcodedEmail && password === hardcodedPassword) {
            window.location.href = `/ourcars/ourcars.html?username=${encodeURIComponent(username)}`;
        } else {
            alert('Incorrect email or password!');
        }
    } else {
        alert('Invalid email or password format!');
    }
});

function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function validatePassword(password) {
    return password.length >= 8;
}
