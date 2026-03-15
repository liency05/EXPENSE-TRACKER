let total = 0;

function addExpense(){

let name = document.getElementById("expenseName").value;
let amount = document.getElementById("expenseAmount").value;

if(name === "" || amount === ""){
alert("Please enter expense details");
return;
}

let list = document.getElementById("expenseList");

let li = document.createElement("li");

li.innerHTML = name + " - ₹" + amount +
" <button onclick='deleteExpense(this,"+amount+")'>Delete</button>";

list.appendChild(li);

total += parseInt(amount);
document.getElementById("totalAmount").innerText = total;

document.getElementById("expenseName").value = "";
document.getElementById("expenseAmount").value = "";

}

function deleteExpense(button, amount){

button.parentElement.remove();

total -= parseInt(amount);
document.getElementById("totalAmount").innerText = total;

}