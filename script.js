// USERS DATA
let users = JSON.parse(localStorage.getItem("users")) || {
    admin: { password: "1234", balance: 1000, history: [] }
};

let currentUser = localStorage.getItem("currentUser");

// PAGE LOAD
window.onload = function(){

    if(window.location.href.includes("dashboard.html")){
        if(!currentUser){
            window.location.href = "index.html";
            return;
        }

        document.getElementById("balance").innerText = users[currentUser].balance.toFixed(2);
        showHistory();
    }
};

// LOGIN
function login(){
    let u = document.getElementById("user").value;
    let p = document.getElementById("pass").value;

    if(users[u] && users[u].password === p){
        localStorage.setItem("currentUser", u);
        window.location.href = "dashboard.html";
    } else {
        alert("Wrong Username or Password");
    }
}

// REGISTER (NEW USER)
function register(){
    let u = document.getElementById("user").value;
    let p = document.getElementById("pass").value;

    if(users[u]){
        alert("User already exists");
        return;
    }

    users[u] = { password: p, balance: 1000, history: [] };

    localStorage.setItem("users", JSON.stringify(users));
    alert("User Registered! Now login");
}

// LOGOUT
function logout(){
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}

// BET
function bet(team, type, odds, inputId){

    let amount = document.getElementById(inputId).value;

    if(amount == "" || amount <= 0){
        alert("Enter valid amount");
        return;
    }

    amount = parseFloat(amount);

    let user = users[currentUser];

    if(user.balance < amount){
        alert("Not enough balance!");
        return;
    }

    let win = Math.random() < 0.5;
    let profit = 0;
    let result = "";

    if(type === "BACK"){
        if(win){
            profit = amount * (odds - 1);
            user.balance += profit;
            result = "WIN +" + profit.toFixed(2);
        } else {
            user.balance -= amount;
            result = "LOSS -" + amount;
        }
    }

    if(type === "LAY"){
        if(!win){
            profit = amount * (odds - 1);
            user.balance += profit;
            result = "WIN +" + profit.toFixed(2);
        } else {
            user.balance -= amount;
            result = "LOSS -" + amount;
        }
    }

    // SAVE
    user.history.unshift(team + " | " + type + " | ₹" + amount + " | " + result);

    localStorage.setItem("users", JSON.stringify(users));

    document.getElementById("balance").innerText = user.balance.toFixed(2);

    showHistory();
}

// SHOW HISTORY
function showHistory(){
    let list = document.getElementById("history");
    if(!list) return;

    list.innerHTML = "";

    let user = users[currentUser];

    user.history.forEach(item => {
        let li = document.createElement("li");
        li.innerText = item;
        list.appendChild(li);
    });
}

// RESET
function resetBalance(){
    let user = users[currentUser];

    user.balance = 1000;
    user.history = [];

    localStorage.setItem("users", JSON.stringify(users));

    document.getElementById("balance").innerText = user.balance;
    showHistory();
}