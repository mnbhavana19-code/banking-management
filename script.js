
let accounts = JSON.parse(
    localStorage.getItem("bankAccounts")
) || [];

const form = document.getElementById("bankForm");
const accountList = document.getElementById("accountList");

function saveData() {
    localStorage.setItem(
        "bankAccounts",
        JSON.stringify(accounts)
    );
}

function displayAccounts(data = accounts) {
    accountList.innerHTML = "";

    data.forEach(account => {
        const row = document.createElement("tr");

        const values = [
            account.name,
            account.account,
            account.email,
            account.phone,
            account.type,
            "₹" + Number(account.balance).toFixed(2)
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actions = document.createElement("td");

        const buttons = [
            ["Edit", "edit", () => editAccount(account.id)],
            ["Delete", "delete", () => deleteAccount(account.id)],
            ["Deposit", "deposit", () => transaction(account.id, "deposit")],
            ["Withdraw", "withdraw", () => transaction(account.id, "withdraw")]
        ];

        buttons.forEach(([label, className, action]) => {
            const button = document.createElement("button");
            button.textContent = label;
            button.className = className;
            button.addEventListener("click", action);
            actions.appendChild(button);
        });

        row.appendChild(actions);
        accountList.appendChild(row);
    });
}

// CREATE AND UPDATE
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const id = document.getElementById("editId").value;
    const name = document.getElementById("name").value.trim();
    const account = document.getElementById("account").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const type = document.getElementById("type").value;
    const balance = Number(document.getElementById("balance").value);

    if (!name || !account || !email || !phone ||
        !type || !Number.isFinite(balance) || balance < 0) {
        alert("Please enter valid account details.");
        return;
    }

    const duplicate = accounts.some(a =>
        a.account === account && String(a.id) !== id
    );

    if (duplicate) {
        alert("Account number already exists!");
        return;
    }

    if (id) {
        const index = accounts.findIndex(a => a.id === id);

        if (index !== -1) {
            accounts[index] = {
                ...accounts[index],
                name,
                account,
                email,
                phone,
                type,
                balance
            };
        }

        alert("Account updated successfully!");
    } else {
        const newAccount = {
            id: String(Date.now()),
            name,
            account,
            email,
            phone,
            type,
            balance
        };

        accounts.push(newAccount);
        alert("Account created successfully!");
    }

    saveData();
    displayAccounts();
    form.reset();
    document.getElementById("editId").value = "";
    document.getElementById("submitBtn").textContent = "Add Account";
});

// READ
function editAccount(id) {
    const account = accounts.find(a => a.id === id);

    if (!account) return;

    document.getElementById("editId").value = account.id;
    document.getElementById("name").value = account.name;
    document.getElementById("account").value = account.account;
    document.getElementById("email").value = account.email;
    document.getElementById("phone").value = account.phone;
    document.getElementById("type").value = account.type;
    document.getElementById("balance").value = account.balance;

    document.getElementById("submitBtn").textContent =
        "Update Account";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// DELETE
function deleteAccount(id) {
    if (confirm("Are you sure you want to delete this account?")) {
        accounts = accounts.filter(a => a.id !== id);

        saveData();
        displayAccounts();

        alert("Account deleted successfully!");
    }
}

// DEPOSIT AND WITHDRAW
function transaction(id, operation) {
    const account = accounts.find(a => a.id === id);

    if (!account) return;

    const amount = Number(
        prompt("Enter amount:")
    );

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    if (operation === "deposit") {
        account.balance += amount;
        alert("Deposit successful!");
    } else {
        if (amount > account.balance) {
            alert("Insufficient balance!");
            return;
        }

        account.balance -= amount;
        alert("Withdrawal successful!");
    }

    saveData();
    displayAccounts();
}

// SEARCH
document.getElementById("search").addEventListener(
    "input",
    function() {
        const searchValue = this.value.toLowerCase();

        const filtered = accounts.filter(account =>
            account.name.toLowerCase().includes(searchValue) ||
            account.account.toLowerCase().includes(searchValue)
        );

        displayAccounts(filtered);
    }
);

// INITIAL DISPLAY
displayAccounts();
