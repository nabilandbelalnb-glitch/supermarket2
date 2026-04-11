let products = [];
// 🔄 Load data from LocalStorage when page opens
if (localStorage.getItem("products")) {
  products = JSON.parse(localStorage.getItem("products"));
  displayProducts();
}

// ➕ Add Product
function addProduct() {
  let name = document.getElementById("name").value;
  let price = document.getElementById("price").value;
  let count = document.getElementById("count").value;
  let old_price = document.getElementById("old_price").value;

  if (name === "" || price === "" || count === "" || old_price === "") {
    alert("Please fill all fields");
    return;
  }

  let product = { name, price, count, old_price };
  products.push(product);

  saveToLocalStorage();
  clearInputs();
  displayProducts();
}

// 💾 Save to LocalStorage
function saveToLocalStorage() {
  localStorage.setItem("products", JSON.stringify(products));
}

// 📋 Display Products
function displayProducts(list = products) {
  let table = "";

  list.forEach((product, index) => {
    table += `
      <tr>
        <td>${product.name}</td>
        <td>${product.price}</td>
        <td>${product.old_price}</td>
        <td class ='count'>${product.count}</td>
        <td>${(product.old_price - product.price) * product.count}</td>
        <td></td>
        <td>
          <button class="delete" onclick="deleteProduct(${index})">Delete</button>
        </td>
        </td>

        </td>
      </tr>
    `;
  });

  document.getElementById("tableBody").innerHTML = table;
}

// const btn = document.getElementById("openModal");

// ❌ Delete Product
function deleteProduct(index) {
  products.splice(index, 1);
  saveToLocalStorage();
  displayProducts();
}

// 🔍 Search Product
function searchProduct() {
  let searchValue = document.getElementById("search").value.toLowerCase();

  let filtered = products.filter((p) =>
    p.name.toLowerCase().includes(searchValue),
  );

  displayProducts(filtered);
}

// 🧹 Clear Inputs
function clearInputs() {
  document.getElementById("name").value = "";
  document.getElementById("price").value = "";
  document.getElementById("old_price").value = "";
  document.getElementById("count").value = "";
}
