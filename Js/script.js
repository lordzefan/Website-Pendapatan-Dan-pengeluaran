//Dom button
let buttonIncome = document.getElementById("button-income");
let buttonExpense = document.getElementById("button-expense");

//tBody table
let tBodyIncome = document.getElementById("tBody-income");
let tBodyExpense = document.getElementById("tBody-expense");


//global variabel
let transaction = {
    income: [],
    expense: []
}

function incomeHandler() {
    //input
    let inputName = document.getElementById("nama").value;
    let inputSaldo = document.getElementById("saldo").value;
    let id;
    if (transaction.income.length === 0) {
        id = 1;
    } else {
        id = transaction.income[transaction.income.length - 1].id + 1;
    }
    // Handle income logic
    let tempObj = {
        id,
        transaction: inputName,
        saldo: inputSaldo
    }

    transaction.income.push(tempObj);
    GetTransaction();
    SaldoCount();
    alert(`"${inputName}" " telah ditambahkan ke pemasukan.`);
    let resetName = document.getElementById("nama");
    let resetSaldo = document.getElementById("saldo");
    resetName.value = "";
    resetSaldo.value = "";
}

function expenseHandler() {
    //input
    let inputName = document.getElementById("nama").value;
    let inputSaldo = document.getElementById("saldo").value;
    let id;
    if (transaction.expense.length === 0) {
        id = 1;
    } else {
        id = transaction.income[transaction.income.length - 1].id + 1;
    }
    // Handle income logic
    let tempObj = {
        id,
        transaction: inputName,
        saldo: inputSaldo
    }

    transaction.expense.push(tempObj);
    GetTransaction();
    SaldoCount();
    alert(`"${inputName}" " telah ditambahkan ke pengeluaran.`);
    let resetName = document.getElementById("nama");
    let resetSaldo = document.getElementById("saldo");
    resetName.value = "";
    resetSaldo.value = "";
}

function GetTransaction() {
    tBodyIncome.innerHTML = "";
    tBodyExpense.innerHTML = "";
    transaction.income.forEach(inc => {
        tBodyIncome.innerHTML += `<tr>
            <td>${inc.id}</td>
            <td>${inc.transaction}</td>
            <td>${inc.saldo}</td>
        </tr>`;
    })
    transaction.expense.forEach(exp => {
        tBodyExpense.innerHTML += `<tr>
            <td>${exp.id}</td>
            <td>${exp.transaction}</td>
            <td>${exp.saldo}</td>
        </tr>`;
    })
}

function SaldoCount() {
    let totalIncome = 0;
    let totalExpense = 0;

    transaction.income.forEach(inc => {
        totalIncome += +inc.saldo;
    })
    transaction.expense.forEach(exp => {
        totalExpense += +exp.saldo;
    })
    let selisih = totalIncome - totalExpense;
    let saldoValue = document.getElementById("saldo-value");
    saldoValue.innerText = selisih;
    console.log(totalIncome, totalExpense, selisih)
}

//add event listener
buttonIncome.addEventListener("click", incomeHandler);
buttonExpense.addEventListener("click", expenseHandler);
GetTransaction();
SaldoCount();