const transactionData = [];

function getInputValueNumber(id){
    const inputValue = document.getElementById(id).value;
    const inputValueNumber = parseInt(inputValue);
    return inputValueNumber;
}

function getInputValue(id){
    const inputValue = document.getElementById(id).value;
    return inputValue;
}

// toggling function

function handleToggle(id){
    const forms = document.getElementsByClassName('form');
    for (const form of forms){
        form.style.display = "none"
    }
    document.getElementById(id).style.display = 'block'

}
function getSelectedBtn (id){
    const button = document.getElementsByClassName('selected-btn');
    for(const btn of button){
        btn.classList.remove('border-[#0874f2]' ,'bg-[#0874f20d]');
        btn.classList.add('border-[#0808081a]')
    }
   document.getElementById(id).classList.remove("border-[#0808081a]")
    document.getElementById(id).classList.add("border-[#0874f2]","bg-[#0874f20d]")
}

// for add money
document.getElementById('add-money-parent').addEventListener('click',function(e){
    e.preventDefault();
    handleToggle('add-money-form')
    getSelectedBtn('add-money-parent')
})


document.getElementById('add-money-btn').addEventListener('click',function(e){
    e.preventDefault();
    const accountNumber = getInputValue('account-number');
    const addAmount = getInputValueNumber('add-amount');
    const pinNumber = getInputValue('pin-number');
    const availableBalance = parseInt(document.getElementById('available-balance').innerText);

    if(accountNumber.length < 11){
        alert('Invalid account number')
        return
    }
    if(pinNumber.length !== 4){ 
        alert('Invalid pin number')
        return
    }
    const finalAmount = addAmount + availableBalance;

    document.getElementById('available-balance').innerText = finalAmount;

    const data = {
        name:'Add Money',
        date: new Date().toLocaleTimeString()
    }
    transactionData.push(data)
})

// for withdraw money
document.getElementById('cashOut-parent').addEventListener('click',function(e){
    e.preventDefault();
    handleToggle('cashOut-form');
    getSelectedBtn('cashOut-parent')
})

document.getElementById('withdraw-btn').addEventListener('click',function(e){
    e.preventDefault();
    const agentNumber = getInputValue('agent-number');
    const withdrawAmount = getInputValueNumber('withdraw-amount');
    const pinNumber = getInputValue('pin-number');
    const availableBalance = parseInt(document.getElementById('available-balance').innerText);

    if(agentNumber.length < 11){
        alert('Invalid account number')
        return
    }
    if(pinNumber.length !== 4){ 
        alert('Invalid pin number')
        return
    }
    const finalAmount =  availableBalance - withdrawAmount;
    document.getElementById('available-balance').innerText = finalAmount;

    const data = {
        name:'CashOut',
        date: new Date().toLocaleTimeString()
    }
    transactionData.push(data)
})

// for transfer money
document.getElementById('transfer-money-parent').addEventListener('click',function(e){
    e.preventDefault();
    handleToggle('transaction-money-form');
    getSelectedBtn('transfer-money-parent')
})

document.getElementById('transfer-btn').addEventListener('click',function(e){
    e.preventDefault();
    const accountNumber = getInputValue('account-number');
    const transferAmount = getInputValueNumber('transfer-amount');
    const pinNumber = getInputValue('pin-number');
    const availableBalance = parseInt(document.getElementById('available-balance').innerText);

    if(accountNumber.length < 11){
        alert('Invalid account number')
        return
    }
    if(pinNumber.length !== 4){ 
        alert('Invalid pin number')
        return
    }
    const finalAmount = availableBalance - transferAmount;
    document.getElementById('available-balance').innerText = finalAmount;

    const data = {
        name:'Transfer Money',
        date: new Date().toLocaleTimeString()
    }
    transactionData.push(data)

})
// for get bonus
document.getElementById('get-bonus-parent').addEventListener('click',function(e){
    e.preventDefault();
    handleToggle('get-bonus-form');
    getSelectedBtn('get-bonus-parent')
})

// for pay-bill
document.getElementById('pay-bill-parent').addEventListener('click',function(e){
    e.preventDefault();
    handleToggle('pay-bill-form');
    getSelectedBtn('pay-bill-parent')
})

document.getElementById('pay-bill-btn').addEventListener('click',function(e){
    e.preventDefault();
    const accountNumber = getInputValue('account-number');
    const payAmount = getInputValueNumber('pay-bill-amount');
    const pinNumber = getInputValue('pin-number');
    const availableBalance = parseInt(document.getElementById('available-balance').innerText);

      if(accountNumber.length < 11){
        alert('Invalid account number')
        return
    }
    if(pinNumber.length !== 4){ 
        alert('Invalid pin number')
        return
    }
    const finalAmount = availableBalance - payAmount;
    document.getElementById('available-balance').innerText = finalAmount;

    
    const data = {
        name:'Pay Bill',
        date: new Date().toLocaleTimeString()
    }
    transactionData.push(data)

})

// for transaction
document.getElementById('transaction-parent').addEventListener('click',function(e){
    e.preventDefault();
    handleToggle('transaction-form');
    getSelectedBtn('transaction-parent')
})
document.getElementById('transaction-form').addEventListener('click',function(e){
    e.preventDefault();
    const transactionDataContainer = document.getElementById('transaction-card');

    for (const data of transactionData){
        const div = document.createElement("div");
        div.innerHTML = ` <div class="left-div flex justify-between items-center py-3 gap-3">
                    <div class = "flex gap-5">
                    <div class="p-3 rounded-full bg-[#0808080d]">
                        <img src="assets/wallet1.png" alt="">
                    </div>
                    <div>
                        <h1>${data.name}</h1>
                        <p>${data.date}</p>
                    </div>
                    </div>
                    <div>
                    <i class="fa-solid fa-ellipsis-vertical"></i>
                    </div>
                </div>
                `
        
        transactionDataContainer.appendChild(div)
    }
   
})