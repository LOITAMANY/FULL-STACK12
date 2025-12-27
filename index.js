function payNow() {
  const amountInput = document.getElementById("amount");
  const status = document.getElementById("status");
  const balance = document.getElementById("balance");

  const amount = Number(amountInput.value);

  if (!amount || amount <= 0) {
    status.textContent = "Please enter a valid amount";
    status.style.color = "red";
    return;
  }

  // DEMO payment simulation
  status.textContent = "Processing payment...";
  status.style.color = "orange";

  setTimeout(() => {
    const currentBalance = Number(balance.textContent);
    balance.textContent = currentBalance + amount;

    status.textContent = "Payment Successful (Demo)";
    status.style.color = "green";

    amountInput.value = "";
  }, 1500);
}
