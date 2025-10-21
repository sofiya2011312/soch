let users = [
    { login: "horseadmin", password: "stable123" },
    { login: "jockey", password: "ridefast" }
];


document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const errorMessage = document.getElementById("errorMessage");

    const userFound = users.find(user => user.login === username && user.password === password);

    if (userFound) {
        document.querySelector(".login-container").classList.add("hidden");
        document.getElementById("dashboard").classList.remove("hidden");
        errorMessage.textContent = "";
    } else {
        errorMessage.textContent = "Неверный логин или пароль";
    }
});

function logout() {
    document.querySelector(".login-container").classList.remove("hidden");
    document.getElementById("dashboard").classList.add("hidden");
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}
