let products = JSON.parse(localStorage.getItem("products")) || [];
let editIndex = null;

function displayProducts() {
    let list = document.getElementById("productList");
    list.innerHTML = "";

    products.forEach((product, index) => {
        list.innerHTML += `
            <tr>
                <td>${product.name}</td>
                <td>₹${product.price}</td>
                <td>
                    <button class="edit" onclick="editProduct(${index})">Edit</button>
                    <button class="delete" onclick="deleteProduct(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function addProduct() {
    let name = document.getElementById("name").value;
    let price = document.getElementById("price").value;

    if (name === "" || price === "") {
        alert("Please fill all fields");
        return;
    }

    if (editIndex === null) {
        products.push({ name, price });
    } else {
        products[editIndex] = { name, price };
        editIndex = null;
    }

    localStorage.setItem("products", JSON.stringify(products));
    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
    displayProducts();
}

function editProduct(index) {
    document.getElementById("name").value = products[index].name;
    document.getElementById("price").value = products[index].price;
    editIndex = index;
}

function deleteProduct(index) {
    products.splice(index, 1);
    localStorage.setItem("products", JSON.stringify(products));
    displayProducts();
}

displayProducts();
