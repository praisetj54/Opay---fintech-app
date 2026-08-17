/* =====================================
   PRAISEPAY PRACTICE BANKING SIMULATOR
===================================== */


/* =====================================
   ACCOUNT
===================================== */

let balance =
    Number(
        localStorage.getItem("practiceBalance")
    ) || 5000000;


let transactions =
    JSON.parse(
        localStorage.getItem(
            "practiceTransactions"
        )
    ) || [

        {
            name: "Opening Balance",

            amount: 5000000,

            type: "credit",

            date:
                new Date().toLocaleString()
        }

    ];


/* =====================================
   MONEY FORMAT
===================================== */

function money(amount) {

    return "₦" +
        Number(amount).toLocaleString(
            "en-NG",
            {
                minimumFractionDigits: 2,

                maximumFractionDigits: 2
            }
        );

}


/* =====================================
   SAVE DATA
===================================== */

function saveData() {

    localStorage.setItem(
        "practiceBalance",
        balance
    );

    localStorage.setItem(
        "practiceTransactions",
        JSON.stringify(
            transactions
        )
    );

}


/* =====================================
   UPDATE SCREEN
===================================== */

function updateBalance() {

    document.getElementById(
        "balance"
    ).innerText = money(balance);

    saveData();

    displayTransactions();

}


/* =====================================
   TRANSACTION DISPLAY
===================================== */

function displayTransactions() {

    const container =
        document.getElementById(
            "transactions"
        );

    container.innerHTML = "";


    transactions
        .slice()
        .reverse()
        .slice(0, 5)
        .forEach(transaction => {

            const element =
                document.createElement("div");

            element.className =
                "transaction";


            element.innerHTML = `

                <div class="transaction-left">

                    <div class="transaction-icon">

                        ${
                            transaction.type ===
                            "credit"
                            ? "↓"
                            : "↑"
                        }

                    </div>


                    <div>

                        <div class="transaction-name">

                            ${transaction.name}

                        </div>


                        <div class="transaction-date">

                            ${transaction.date}

                        </div>

                    </div>

                </div>


                <strong
                    class="${transaction.type}"
                >

                    ${
                        transaction.type ===
                        "credit"
                        ? "+"
                        : "-"
                    }

                    ${money(
                        Math.abs(
                            transaction.amount
                        )
                    )}

                </strong>

            `;


            container.appendChild(
                element
            );

        });

}


/* =====================================
   MODAL
===================================== */

function openModal(
    title,
    body
) {

    document.getElementById(
        "modalTitle"
    ).innerText = title;


    document.getElementById(
        "modalBody"
    ).innerHTML = body;


    document.getElementById(
        "modal"
    ).style.display = "flex";

}


function closeModal() {

    document.getElementById(
        "modal"
    ).style.display = "none";

}


/* =====================================
   TRANSFER
===================================== */

function openTransfer() {

    openModal(
        "Send Money",

        `

        <label>Bank</label>

        <select id="bank">

            <option>OPay — Demo</option>

            <option>
                Access Bank — Demo
            </option>

            <option>
                GTBank — Demo
            </option>

            <option>
                First Bank — Demo
            </option>

            <option>
                UBA — Demo
            </option>

            <option>
                Zenith Bank — Demo
            </option>

        </select>


        <label>
            Account Number
        </label>

        <input
            id="recipient"
            type="number"
            placeholder="Enter account number"
        >


        <label>
            Amount
        </label>

        <input
            id="transferAmount"
            type="number"
            placeholder="₦0.00"
        >


        <label>
            Description
        </label>

        <input
            id="description"
            placeholder="Optional"
        >


        <button
            onclick="sendMoney()"
        >
            Send Money
        </button>

        `
    );

}


function sendMoney() {

    const recipient =
        document.getElementById(
            "recipient"
        ).value;


    const amount =
        Number(
            document.getElementById(
                "transferAmount"
            ).value
        );


    if (
        !recipient ||
        recipient.length < 5
    ) {

        showToast(
            "Enter a valid account number"
        );

        return;

    }


    if (
        !amount ||
        amount <= 0
    ) {

        showToast(
            "Enter a valid amount"
        );

        return;

    }


    if (
        amount > balance
    ) {

        showToast(
            "Insufficient demo balance"
        );

        return;

    }


    balance -= amount;


    transactions.push({

        name:
            "Transfer to " +
            recipient,

        amount: amount,

        type: "debit",

        date:
            new Date().toLocaleString()

    });


    updateBalance();

    closeModal();

    showToast(
        "Demo transfer successful"
    );

}


/* =====================================
   RECEIVE
===================================== */

function openReceive() {

    openModal(
        "Receive Money",

        `

        <div
            style="
                text-align:center;
                background:#f3f3f3;
                padding:20px;
                border-radius:12px;
                margin-bottom:15px;
            "
        >

            <p>Demo Account Number</p>

            <h2>
                8123456789
            </h2>

        </div>


        <label>
            Amount to simulate
        </label>

        <input
            id="receiveAmount"
            type="number"
            placeholder="₦0.00"
        >


        <button
            onclick="receiveMoney()"
        >
            Simulate Receipt
        </button>

        `
    );

}


function receiveMoney() {

    const amount =
        Number(
            document.getElementById(
                "receiveAmount"
            ).value
        );


    if (
        !amount ||
        amount <= 0
    ) {

        showToast(
            "Enter a valid amount"
        );

        return;

    }


    balance += amount;


    transactions.push({

        name:
            "Money Received",

        amount: amount,

        type: "credit",

        date:
            new Date().toLocaleString()

    });


    updateBalance();

    closeModal();

    showToast(
        "Demo money received"
    );

}


/* =====================================
   ADD MONEY
===================================== */

function openAddMoney() {

    openModal(
        "Add Money",

        `

        <label>
            Amount
        </label>

        <input
            id="addAmount"
            type="number"
            placeholder="₦0.00"
        >


        <button
            onclick="addMoney()"
        >
            Add Demo Money
        </button>

        `
    );

}


function addMoney() {

    const amount =
        Number(
            document.getElementById(
                "addAmount"
            ).value
        );


    if (
        !amount ||
        amount <= 0
    ) {

        showToast(
            "Enter a valid amount"
        );

        return;

    }


    balance += amount;


    transactions.push({

        name:
            "Demo Deposit",

        amount: amount,

        type: "credit",

        date:
            new Date().toLocaleString()

    });


    updateBalance();

    closeModal();

    showToast(
        "Demo money added"
    );

}


/* =====================================
   WITHDRAW
===================================== */

function openWithdraw() {

    openModal(
        "Withdraw",

        `

        <label>
            Amount
        </label>

        <input
            id="withdrawAmount"
            type="number"
            placeholder="₦0.00"
        >


        <button
            onclick="withdrawMoney()"
        >
            Withdraw
        </button>

        `
    );

}


function withdrawMoney() {

    const amount =
        Number(
            document.getElementById(
                "withdrawAmount"
            ).value
        );


    if (
        !amount ||
        amount <= 0
    ) {

        showToast(
            "Enter a valid amount"
        );

        return;

    }


    if (
        amount > balance
    ) {

        showToast(
            "Insufficient demo balance"
        );

        return;

    }


    balance -= amount;


    transactions.push({

        name:
            "Demo Withdrawal",

        amount: amount,

        type: "debit",

        date:
            new Date().toLocaleString()

    });


    updateBalance();

    closeModal();

    showToast(
        "Demo withdrawal successful"
    );

}


/* =====================================
   AIRTIME
===================================== */

function openAirtime() {

    openModal(
        "Buy Airtime",

        `

        <label>
            Network
        </label>

        <select id="network">

            <option>
                MTN
            </option>

            <option>
                Airtel
            </option>

            <option>
                Glo
            </option>

            <option>
                9mobile
            </option>

        </select>


        <label>
            Phone Number
        </label>

        <input
            id="phone"
            type="tel"
            placeholder="08000000000"
        >


        <label>
            Amount
        </label>

        <input
            id="airtimeAmount"
            type="number"
            placeholder="₦100"
        >


        <button
            onclick="buyAirtime()"
        >
            Buy Airtime
        </button>

        `
    );

}


function buyAirtime() {

    const amount =
        Number(
            document.getElementById(
                "airtimeAmount"
            ).value
        );


    if (
        !amount ||
        amount <= 0 ||
        amount > balance
    ) {

        showToast(
            "Invalid amount or insufficient balance"
        );

        return;

    }


    balance -= amount;


    transactions.push({

        name:
            "Airtime Purchase",

        amount: amount,

        type: "debit",

        date:
            new Date().toLocaleString()

    });


    updateBalance();

    closeModal();

    showToast(
        "Airtime purchase simulated"
    );

}


/* =====================================
   DATA
===================================== */

function openData() {

    openModal(
        "Buy Data",

        `

        <label>
            Network
        </label>

        <select>

            <option>
                MTN
            </option>

            <option>
                Airtel
            </option>

            <option>
                Glo
            </option>

            <option>
                9mobile
            </option>

        </select>


        <label>
            Data Plan
        </label>

        <select
            id="dataPlan"
        >

            <option value="1500">
                5GB — ₦1,500
            </option>

            <option value="2500">
                10GB — ₦2,500
            </option>

            <option value="4000">
                20GB — ₦4,000
            </option>

        </select>


        <button
            onclick="buyData()"
        >
            Buy Data
        </button>

        `
    );

}


function buyData() {

    const amount =
        Number(
            document.getElementById(
                "dataPlan"
            ).value
        );


    if (
        amount > balance
    ) {

        showToast(
            "Insufficient balance"
        );

        return;

    }


    balance -= amount;


    transactions.push({

        name:
            "Data Purchase",

        amount: amount,

        type: "debit",

        date:
            new Date().toLocaleString()

    });


    updateBalance();

    closeModal();

    showToast(
        "Data purchase simulated"
    );

}


/* =====================================
   ELECTRICITY
===================================== */

function openElectricity() {

    openModal(
        "Electricity",

        `

        <label>
            Provider
        </label>

        <select>

            <option>
                PHED
            </option>

            <option>
                EKEDC
            </option>

            <option>
                EEDC
            </option>

        </select>


        <label>
            Meter Number
        </label>

        <input
            placeholder="Meter number"
        >


        <label>
            Amount
        </label>

        <input
            id="electricAmount"
            type="number"
            placeholder="₦0.00"
        >


        <button
            onclick="
                payBill('Electricity')
            "
        >
            Pay Electricity
        </button>

        `
    );

}


/* =====================================
   TV
===================================== */

function openTV() {

    openModal(
        "TV Subscription",

        `

        <label>
            Provider
        </label>

        <select>

            <option>
                DStv
            </option>

            <option>
                GOtv
            </option>

            <option>
                Startimes
            </option>

        </select>


        <label>
            Smart Card / IUC
        </label>

        <input
            placeholder="Enter number"
        >


        <label>
            Amount
        </label>

        <input
            id="tvAmount"
            type="number"
            placeholder="₦0.00"
        >


        <button
            onclick="
                payBill('TV Subscription')
            "
        >
            Pay Subscription
        </button>

        `
    );

}


/* =====================================
   BILL PAYMENT
===================================== */

function payBill(type) {

    const inputID =
        type === "Electricity"
        ? "electricAmount"
        : "tvAmount";


    const amount =
        Number(
            document.getElementById(
                inputID
            ).value
        );


    if (
        !amount ||
        amount <= 0
    ) {

        showToast(
            "Enter a valid amount"
        );

        return;

    }


    if (
        amount > balance
    ) {

        showToast(
            "Insufficient balance"
        );

        return;

    }


    balance -= amount;


    transactions.push({

        name: type,

        amount: amount,

        type: "debit",

        date:
            new Date().toLocaleString()

    });


    updateBalance();

    closeModal();

    showToast(
        type +
        " payment simulated"
    );

}


/* =====================================
   SAVINGS
===================================== */

function openSavings() {

    openModal(
        "Savings",

        `

        <div
            style="
                background:#eaf8ef;
                padding:15px;
                border-radius:10px;
                margin-bottom:15px;
            "
        >

            <strong>
                Demo Savings
            </strong>

            <p
                style="
                    font-size:12px;
                    margin-top:6px;
                    color:#666;
                "
            >
                This is a practice savings wallet.
            </p>

        </div>


        <label>
            Amount
        </label>

        <input
            id="saveAmount"
            type="number"
            placeholder="₦0.00"
        >


        <button
            onclick="saveMoney()"
        >
            Save Money
        </button>

        `
    );

}


function saveMoney() {

    const amount =
        Number(
            document.getElementById(
                "saveAmount"
            ).value
        );


    if (
        !amount ||
        amount <= 0 ||
        amount > balance
    ) {

        showToast(
            "Invalid amount"
        );

        return;

    }


    balance -= amount;


    transactions.push({

        name:
            "Demo Savings",

        amount: amount,

        type: "debit",

        date:
            new Date().toLocaleString()

    });


    updateBalance();

    closeModal();

    showToast(
        "Money moved to demo savings"
    );

}


/* =====================================
   CARD
===================================== */

function openCard() {

    openModal(
        "My Demo Card",

        `

        <div
            class="card-preview"
        >

            <div class="card-logo">
                PRAISEPAY
            </div>


            <div class="card-number">
                5399 0000 1234 5678
            </div>


            <div class="card-details">

                <span>
                    PRAISETJ
                </span>

                <span>
                    12/30
                </span>

            </div>

        </div>


        <p
            style="
                text-align:center;
                color:#777;
                font-size:12px;
            "
        >
            Practice card only.
            Not a real payment card.
        </p>

        `
    );

}


/* =====================================
   ALL TRANSACTIONS
===================================== */

function openTransactions() {

    let html = "";


    transactions
        .slice()
        .reverse()
        .forEach(transaction => {

            html += `

                <div class="transaction">

                    <div
                        class="transaction-left"
                    >

                        <div
                            class="transaction-icon"
                        >

                            ${
                                transaction.type
                                === "credit"
                                ? "↓"
                                : "↑"
                            }

                        </div>


                        <div>

                            <div
                                class="transaction-name"
                            >

                                ${transaction.name}

                            </div>


                            <div
                                class="transaction-date"
                            >

                                ${transaction.date}

                            </div>

                        </div>

                    </div>


                    <strong
                        class="${transaction.type}"
                    >

                        ${
                            transaction.ty