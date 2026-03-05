const form = document.getElementById("inventoryForm");
const list = document.getElementById("inventoryList");

form.addEventListener("submit", function(e){
    e.preventDefault();
    const name = document.getElementById("itemName").value.trim();
    const qty = document.getElementById("itemQty").value.trim();

    if(name && qty){
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        li.textContent = name;
        const span = document.createElement("span");
        span.textContent = qty;
        li.appendChild(span);
        list.appendChild(li);

        form.reset();
    }
});