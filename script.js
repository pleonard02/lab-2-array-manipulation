const shoppingList = [];
const legendButton = document.getElementById("legend-button");
const shoppingLegend = document.getElementById("shopping-legend");
const inputList = document.getElementById("input-for-list");
const addBtn = document.getElementById("add-item");
const deleteBtn = document.getElementById("delete-button");
const resetBtn = document.getElementById("reset-button");
const searchInput = document.getElementById("search-list");
const searchBtn = document.getElementById("search-button");
const listMessage = document.getElementById("list-message");
const shoppingListDisplay = document.getElementById("shopping-list");


legendButton.addEventListener("click", function () {
    shoppingLegend.hidden = !shoppingLegend.hidden;

    legendButton.setAttribute("aria-expanded", String(!shoppingLegend.hidden));
});

function addItem(item) {
    let newItem = item.trim().toLowerCase();

    if (newItem === "") {
        return("Please enter an item");
    }
    const itemAlreadyExists = shoppingList.some(
        (listItem) => listItem.name === newItem
    );

    if (itemAlreadyExists) {
        return "Item is already on your shopping list.";
    }

    shoppingList.push({
        name: newItem,
        inCart: false,
        selectedForDelete: false
    });

    return `${newItem} has been added to your list.`

}

addBtn.addEventListener("click", function () {
    const message = addItem(inputList.value);
    listMessage.textContent = message;
    displayList();
    inputList.value ="";
});

function displayList() {
    shoppingListDisplay.textContent = "";

    shoppingList.forEach((item, index) => {
        const listItem = document.createElement("li");
        const deleteCheckbox = document.createElement("input");
        const itemText = document.createElement("span");

        deleteCheckbox.type = "checkbox";
        deleteCheckbox.checked = item.selectedForDelete;

        deleteCheckbox.setAttribute("aria-label", `Select ${item.name} for deletion`);

        itemText.textContent = item.name;
        listItem.classList.toggle("in-cart", item.inCart);

        itemText.addEventListener("click", function () {
            shoppingList[index].inCart = 
                !shoppingList[index].inCart;

            if (shoppingList[index].inCart) {
                itemText.style.textDecoration = "line-through";
            } else {
                itemText.style.textDecoration = "none";
            }

            listItem.classList.toggle(
                "in-cart",
                shoppingList[index].inCart
            );
        });

        deleteCheckbox.addEventListener("change", function() {
            shoppingList[index].selectedForDelete =
                deleteCheckbox.checked;
        });

        listItem.append(deleteCheckbox, itemText);
        shoppingListDisplay.appendChild(listItem);
    });
} 

    deleteBtn.addEventListener("click", function () {
        const selectedItems = shoppingList.filter(
            (item) => item.selectedForDelete
        ).length;

        if (selectedItems === 0) {
            listMessage.textContent = "Check the items you want to delete.";
            return;
        }

        for (let index = shoppingList.length - 1; index >= 0; index--) {
            if (shoppingList[index].selectedForDelete) {
                shoppingList.splice(index, 1);
            }
        } 

        listMessage.textContent = `${selectedItems} selected item` + `${selectedItems === 1 ? "" : "s"} deleted.`;

        displayList();
    });

    resetBtn.addEventListener("click", function () {
        shoppingList.length = 0;
        listMessage.textContent = "Your shopping list has been reset.";
        displayList();
    });

    searchBtn.addEventListener("click", function() {
        const searchTerm = searchInput.value.trim().toLowerCase();

        const listItems = shoppingListDisplay.querySelectorAll("li");

        listItems.forEach(function (listItem) {
            listItem.style.backgroundColor = "";
        });

        if (searchTerm === "") {
            listMessage.textContent = "Please enter an item to search for.";
            return;
        }

        const foundIndex = shoppingList.findIndex(function (item) {
            return item.name.includes(searchTerm);
        });

        if (foundIndex === -1) {
            listMessage.textContent = `${searchTerm} is not on your shopping list.`;

            return;
        }

        listItems[foundIndex].style.backgroundColor = "#fff8c4";

        listItems[foundIndex].scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        listMessage.textContent = `${shoppingList[foundIndex].name} was found.`;

        searchInput.value = "";
    });