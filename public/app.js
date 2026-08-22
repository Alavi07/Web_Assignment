const API_URL = "/api/products";

const addBtn = document.getElementById("addBtn");
const cancelBtn = document.getElementById("cancelBtn");

const modal = document.getElementById("modal");
const form = document.getElementById("productForm");

const formTitle = document.getElementById("formTitle");

const productId = document.getElementById("productId");
const nameInput = document.getElementById("name");
const categoryInput = document.getElementById("category");
const priceInput = document.getElementById("price");
const quantityInput = document.getElementById("quantity");

const productTable = document.getElementById("productTable");
const message = document.getElementById("message");

async function loadProducts() {
  try {
    message.textContent = "Loading products...";
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("Failed to load products");
    }
    const products = await response.json();
    displayProducts(products);
  } catch (error) {
    message.textContent = "Failed to load products.";
    console.error(error);
  }
}

function displayProducts(products) {
  productTable.innerHTML = "";
  if (products.length === 0) {
    message.textContent = "No products found.";
    return;
  }
  message.textContent = "";
  products.forEach(product => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${product.name}</td>
      <td>${product.category}</td>
      <td>${product.price}</td>
      <td>${product.quantity}</td>
      <td>
        <button
          class="edit"
          onclick="editProduct('${product._id}')"
        >
          Edit
        </button>
        <button
          class="delete"
          onclick="deleteProduct('${product._id}')"
        >
          Delete
        </button>
      </td>
    `;
    productTable.appendChild(row);
  });
}

addBtn.addEventListener("click", () => {
  form.reset();
  productId.value = "";
  formTitle.textContent = "Add Product";
  modal.classList.remove("hidden");
});

cancelBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
  form.reset();
  productId.value = "";
});

form.addEventListener("submit", async (event) => {

  event.preventDefault();
  const id = productId.value;
  const product = {
    name: nameInput.value.trim(),
    category: categoryInput.value.trim(),
    price: Number(priceInput.value),
    quantity: Number(quantityInput.value)
  };

  try {
    let response;
    if (id) {

      response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(product)
      });

    } else {
      response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(product)
      });
    }

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Operation failed");
    }
    modal.classList.add("hidden");
    form.reset();
    productId.value = "";
    await loadProducts();
  } catch (error) {
    alert(error.message);
    console.error(error);
  }
});

async function editProduct(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) {
      throw new Error("Failed to get product");
    }
    const product = await response.json();
    productId.value = product._id;
    nameInput.value = product.name;
    categoryInput.value = product.category;
    priceInput.value = product.price;
    quantityInput.value = product.quantity;
    formTitle.textContent = "Edit Product";
    modal.classList.remove("hidden");
  } catch (error) {
    alert(error.message);
    console.error(error);
  }
}

async function deleteProduct(id) {
  const confirmed = confirm(
    "Are you sure you want to delete this product?"
  );
  if (!confirmed) {
    return;
  }
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Failed to delete product");
    }
    await loadProducts();
  } catch (error) {
    alert(error.message);
    console.error(error);
  }
}
loadProducts();