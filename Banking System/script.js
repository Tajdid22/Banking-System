let balance = Number(localStorage.getItem("balance")) || 0;
let history = JSON.parse(localStorage.getItem("history")) || [];

const balanceElement = document.getElementById("balance");
const historyElement = document.getElementById("history");

function updateUI() {
    balanceElement.innerText = `৳ ${balance.toLocaleString()}`;
    historyElement.innerHTML = "";

    history.forEach(item => {
        const li = document.createElement("li");

        li.className = "p-3 rounded text-sm flex justify-between items-center";

        
        if (item.type === "deposit") {
            li.classList.add("bg-green-100", "text-green-700");
            li.innerHTML = `✔️ Deposited: ৳ ${item.amount}`;
        } else {
            li.classList.add("bg-red-100", "text-red-700");
            li.innerHTML = `❌ Withdrawn: ৳ ${item.amount}`;
        }

        historyElement.prepend(li);
    });

    localStorage.setItem("balance", balance);
    localStorage.setItem("history", JSON.stringify(history));
}

function addMoney() {
    const input = document.getElementById("depositAmount");
    const amount = Number(input.value);

    if (amount <= 0 || isNaN(amount)) {
        alert("Please enter a valid amount");
        return;
    }

    balance += amount;

    history.push({
        type: "deposit",
        amount: amount
    });

    input.value = "";
    updateUI();
}

function withdrawMoney() {
    const input = document.getElementById("withdrawAmount");
    const amount = Number(input.value);

    if (amount <= 0 || isNaN(amount)) {
        alert("Please enter a valid amount");
        return;
    }

    if (amount > balance) {
        alert("Insufficient balance");
        return;
    }

    balance -= amount;

    history.push({
        type: "withdraw",
        amount: amount
    });

    input.value = "";
    updateUI();
}

updateUI();
