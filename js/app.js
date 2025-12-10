document.addEventListener("DOMContentLoaded", () =>{
    console.log("Venkat")

    let transactions = [];
    
    const textEl = document.getElementById("expenceName");
    const amountEle = document.getElementById("amount");
    const addBtn = document.getElementById("addBtn");
    const list = document.getElementById("list");
    const balanceEle = document.getElementById("balance");

    // Load from localStorage
    function loadData(){
        const data = localStorage.getItem("transactions");
        if(data){
            transactions = JSON.parse(data);
        }
        render();
    }

    // Save to localStorage
    function saveData(){
        localStorage.setItem("transactions", JSON.stringify(transactions));
    }

    // Add Transaction
    addBtn.addEventListener("click", ()=>{
        const text = textEl.value.trim();
        const amount = Number(amountEle.value);

        if(text === "" | amount === 0) return;

        const transaction = {
            id : Date.now(),
            text,
            amount
        };

        transactions.push(transaction);

        saveData();
        render();

        textEl.value = "";
        amountEle.value = "";
    });

    // Delete a Transaction
    function deleteTransaction(id){
        transactions = transactions.filter(t => t.id !== id);
        saveData();
        render();
    }

    // Render UI
    function render(){
        list.innerHTML = "";

        transactions.forEach(t =>{
            const li = document.createElement("li");

            li.innerHTML = `
                ${t.text}
                <span style="color:${t.amount > 0 ? 'green' : "red"}">
                    ${t.amount}
                </span>
                <button class="delete-btn" onclick="deleteTransaction(${t.id})">X</button>
            `;

            list.appendChild(li);
        });

        updateBalance();
    }

    // Update Total Balance
    function updateBalance(){
        const amounts = transactions.map(t => Number(t.amount));

        const total = transactions.reduce((acc, curr) => acc + curr.amount, 0)

        const income = amounts
            .filter(a => a>0)
            .reduce((acc, curr) => acc+curr,0);
        
            const expense = amounts
                .filter(a => a<0)
                .reduce((acc, val) => acc+val,0);

        balanceEle.textContent = `Total Balance: ${total}`;
        document.getElementById("income").textContent = `Income: ₹${income}`;  
        document.getElementById("expense").textContent =`Expense: ₹${expense}`;

    }

    window.deleteTransaction = deleteTransaction;

    const themetoggle = document.getElementById("toggleTheme");
    if(localStorage.getItem("theme") == "dark"){
        document.body.classList.add("dark");
        themetoggle.textContent = "☀️";
    }
    themetoggle.addEventListener("click", ()=>{
        document.body.classList.toggle("dark");

        const themes = document.body.classList.contains("dark") ? "dark" : "light";
        themetoggle.textContent = themes === "dark" ? "☀️" : "🌛";
        localStorage.setItem("theme", themes);
    });

    loadData();

});