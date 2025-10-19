(function initializeAdmin() {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (!users.find(u => u.username === "admin")) {
    users.push({ username: "admin", password: "admin123" });
    localStorage.setItem("users", JSON.stringify(users));
  }
})();

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("loggedInUser"));
}

function logoutUser() {
  localStorage.removeItem("loggedInUser");
  alert("You have been logged out.");
  location.reload();
}

function updateAuthUI() {
  const user = getCurrentUser();
  const loginBtn = document.getElementById("loginBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const addBtn = document.getElementById("openAddFormBtn");

  if (user) {
    loginBtn.style.display = "none";
    logoutBtn.style.display = "inline-block";
    addBtn.style.display = "inline-block";
  } else {
    loginBtn.style.display = "inline-block";
    logoutBtn.style.display = "none";
    addBtn.style.display = "none";
  }
}

const defaultRecipes = [
    {name:"Pasta Alfredo",category:"veg", image:"/images/1.png", description:"Creamy white sauce pasta with garlic and cheese.", ingredients:["Pasta","Butter","Garlic","Milk","Cheese","Salt & Pepper"], instructions:"Boil pasta. Add sauce and mix well.", video:"https://www.youtube.com/watch?v=2Rri2BSuJT8"},
    {name:"Veg Fried Rice",category:"veg",image:"/images/2.png", description:"Delicious stir-fried rice with veggies and soy sauce.", ingredients:["Rice","Veggies","Soy Sauce","Oil","Salt"], instructions:"Stir fry vegetables and mix with rice.", video:"https://www.youtube.com/watch?v=2y-g-eNFzoI"}, 
    {name:"Paneer Butter Masala",category:"veg", image:"/images/3.png", description:"Rich and creamy curry with paneer cubes in tomato gravy.", ingredients:["Paneer","Butter","Tomatoes","Cream","Spices"], instructions:"Cook tomato gravy, add paneer and cream.", video:"https://www.youtube.com/watch?v=avAeFUAmF9Q"},
    {name:"Chicken Biryani",category:"nonveg", image:"/images/4.png", description:"Fragrant rice dish layered with marinated chicken.", ingredients:["Rice","Chicken","Spices","Yogurt","Onions"], instructions:"Cook marinated chicken and layer with rice.", video:"https://www.youtube.com/watch?v=nf9tq7cNkTQ"},
    {name:"Chocolate Cake",category:"veg", image:"/images/5.png", description:"Moist and rich chocolate cake topped with frosting.", ingredients:["Flour","Cocoa","Sugar","Eggs","Butter"], instructions:"Mix ingredients and bake for 35 minutes.", video:"https://www.youtube.com/watch?v=J7bjH5IdMjc"}, 
    {name:"Masala Dosa", category:"veg",image:"/images/6.png", description:"Crispy dosa filled with spiced potato mixture.", ingredients:["Rice","Urad Dal","Potato","Spices"], instructions:"Prepare batter, cook dosa, add filling.", video:"https://www.youtube.com/watch?v=mDqkxZ3UVzc"},
    {name:"Mango Smoothie",category:"veg", image:"/images/7.png", description:"Refreshing mango drink perfect for summer.", ingredients:["Mango","Milk","Sugar","Ice"], instructions:"Blend everything until smooth.", video:"https://www.youtube.com/watch?v=FYTHVTpGiUA"}, 
    {name:"Idli Sambar",category:"veg", image:"/images/8.png", description:"Steamed rice cakes served with tangy lentil soup.", ingredients:["Rice","Urad Dal","Tamarind","Spices"], instructions:"Steam idlis and serve with hot sambar.", video:"https://www.youtube.com/watch?v=ZbrBF7L0Q4g"}, 
    {name:"Grilled Sandwich",category:"veg",image:"/images/9.png", description:"Cheesy vegetable sandwich grilled to perfection.", ingredients:["Bread","Cheese","Vegetables","Butter"], instructions:"Assemble sandwich and grill until crispy.", video:"https://www.youtube.com/watch?v=2-fPGoqbGbo"},
    {name:"Spring Rolls",category:"veg", image:"/images/10.png", description:"Crispy rolls stuffed with vegetables and noodles.", ingredients:["Sheets","Cabbage","Carrot","Sauce"], instructions:"Wrap filling and deep fry until golden.", video:"https://www.youtube.com/watch?v=vhnt7lqx6LU"}, 
    {name:"Pancakes", category:"veg",image:"/images/11.png", description:"Soft and fluffy pancakes with syrup.", ingredients:["Flour","Milk","Eggs","Sugar","Butter"], instructions:"Mix batter and cook on pan until golden.", video:"https://www.youtube.com/watch?v=hhMLGdgpF2o"}, 
    {name:"Tacos",category:"veg", image:"/images/14.png", description:"Mexican tacos with spiced meat and veggies.", ingredients:["Tortilla","Beef","Lettuce","Tomato"], instructions:"Fill tortilla with cooked meat and toppings.", video:"https://www.youtube.com/watch?v=dwwqoU7nN-E&vl=en"},
    {name:"Samosa",category:"veg", image:"/images/12.png", description:"Crispy fried pastry filled with potato stuffing.", ingredients:["Flour","Potato","Spices","Oil"], instructions:"Make dough, fill with masala, and fry.", video:"https://www.youtube.com/watch?v=cyBOk-clhnQ"}, 
    {name:"Pizza Margherita",category:"veg",image:"/images/13.png", description:"Classic Italian pizza with tomato and cheese.", ingredients:["Pizza Base","Tomato Sauce","Cheese"], instructions:"Add toppings and bake until crust is crisp.", video:"https://www.youtube.com/watch?v=Xt3pRLPgI6I"},
    {name:"Cupcakes",category:"veg", image:"/images/15.png", description:"Mini cakes topped with colorful frosting.", ingredients:["Flour","Butter","Sugar","Eggs"], instructions:"Bake cupcakes and decorate with cream.", video:"https://www.youtube.com/watch?v=bpj6oy2OnLc"}
];

(function normalizeOldData() {
  const all = JSON.parse(localStorage.getItem("allRecipes"));
  if (!all) return;
  const fixed = all.map(r => ({
    ...r,
    category: (r.category || "").toLowerCase().replace(/\s/g, "")
  }));
  localStorage.setItem("allRecipes", JSON.stringify(fixed));
})();

function getAllRecipes() {
  const stored = JSON.parse(localStorage.getItem("allRecipes"));
  if (!stored) {
    localStorage.setItem("allRecipes", JSON.stringify(defaultRecipes));
    return defaultRecipes;
  }
  return stored;
}

function saveAllRecipes(recipes) {
  localStorage.setItem("allRecipes", JSON.stringify(recipes));
}

function validateImage(src) {
  if (!src) return "https://via.placeholder.com/300x200?text=No+Image";
  if (src.startsWith("http") || src.startsWith("./") || src.includes("/images/")) return src;
  return "https://via.placeholder.com/300x200?text=Invalid+Image";
}

function displayRecipes(filter = "all") {
  const container = document.getElementById("recipeContainer");
  container.innerHTML = "";

  const normFilter = (filter || "all").toLowerCase().replace(/\s/g, "");
  const all = getAllRecipes().filter(r => {
    const c = (r.category || "").toLowerCase().replace(/\s/g, "");
    return normFilter === "all" || c === normFilter;
  });

  if (all.length === 0) {
    container.innerHTML = `<p style="text-align:center;color:#777;">No recipes found for this category.</p>`;
    return;
  }

  const user = getCurrentUser();
  all.forEach((r, i) => {
    const card = document.createElement("div");
    card.classList.add("recipe-card");

    const img = document.createElement("img");
    img.src = validateImage(r.image);
    img.alt = r.name;
    img.onerror = () => (img.src = "https://via.placeholder.com/300x200?text=No+Image");
    card.appendChild(img);

    const info = document.createElement("div");
    info.classList.add("recipe-info");
    info.innerHTML = `<h3>${r.name}</h3><p>${r.description}</p><small>Category: ${r.category}</small>${r.createdBy ? `<p style="font-size:0.8rem;color:#777;">👩‍🍳 by ${r.createdBy}</p>` : ""}`;
    card.appendChild(info);

    if (r.video) {
      const videoBtn = document.createElement("button");
      videoBtn.textContent = "🎥 Watch Video";
      videoBtn.className = "watch-btn";
      videoBtn.onclick = (e) => { e.stopPropagation(); window.open(r.video, "_blank"); };
      card.appendChild(videoBtn);
    }

    if (user && (user.username === r.createdBy || user.username === "admin")) {
      const editBtn = document.createElement("button");
      editBtn.textContent = "✏️ Edit";
      editBtn.className = "edit-btn";
      editBtn.onclick = (e) => { e.stopPropagation(); openEditRecipeModal(i); };
      card.appendChild(editBtn);

      const delBtn = document.createElement("button");
      delBtn.textContent = "🗑️ Delete";
      delBtn.className = "delete-btn";
      delBtn.onclick = (e) => { e.stopPropagation(); deleteRecipe(i); };
      card.appendChild(delBtn);
    }

    card.onclick = () => openModal(r);
    container.appendChild(card);
  });
}

function openModal(recipe) {
  const modal = document.getElementById("recipeModal");
  modal.style.display = "flex";

  document.getElementById("modalTitle").innerText = recipe.name;
  const modalImage = document.getElementById("modalImage");
  modalImage.src = validateImage(recipe.image);
  modalImage.alt = recipe.name;

  document.getElementById("modalDescription").innerText = recipe.description;

  const ingList = document.getElementById("modalIngredients");
  ingList.innerHTML = "";
  recipe.ingredients.forEach(i => {
    const li = document.createElement("li");
    li.textContent = i;
    ingList.appendChild(li);
  });

  document.getElementById("modalInstructions").innerText = recipe.instructions;

  const btn = document.getElementById("modalVideoBtn");
  if (recipe.video) {
    btn.style.display = "inline-block";
    btn.onclick = () => window.open(recipe.video, "_blank");
  } else {
    btn.style.display = "none";
  }
}

document.getElementById("closeModal")?.addEventListener("click", () => {
  document.getElementById("recipeModal").style.display = "none";
});

function openAddRecipeModal() {
  const user = getCurrentUser();
  if (!user) return alert("Please login to add a recipe.");
  document.getElementById("addRecipeModal").style.display = "flex";
}
document.getElementById("closeAddModal")?.addEventListener("click", () => {
  document.getElementById("addRecipeModal").style.display = "none";
});

function addRecipe() {
  const user = getCurrentUser();
  if (!user) return alert("You must be logged in to add a recipe.");

  const name = document.getElementById("newRecipeName").value.trim();
  const desc = document.getElementById("newRecipeDesc").value.trim();
  const ingredients = document.getElementById("newRecipeIngredients").value.trim().split(",");
  const instructions = document.getElementById("newRecipeInstructions").value.trim();
  const video = document.getElementById("newRecipeVideo").value.trim();
  const category = document.getElementById("newRecipeCategory").value.toLowerCase().replace(/\s/g, "");
  const image = document.getElementById("newRecipeImage").value.trim() || "./images/default.png";

  if (!name || !desc || !instructions) return alert("Please fill all required fields.");

  const all = getAllRecipes();
  all.push({ name, description: desc, image, ingredients, instructions, video, category, createdBy: user.username });
  saveAllRecipes(all);
  document.getElementById("addRecipeModal").style.display = "none";
  displayRecipes("all");
}

/* ---------- EDIT MODAL ---------- */
function openEditRecipeModal(index) {
  const all = getAllRecipes();
  const r = all[index];
  const user = getCurrentUser();
  if (!r || !user) return;
  if (r.createdBy !== user.username && user.username !== "admin") return alert("You can only edit your own recipes!");

  // Populate form
  document.getElementById("editRecipeName").value = r.name;
  document.getElementById("editRecipeDesc").value = r.description;
  document.getElementById("editRecipeIngredients").value = r.ingredients.join(", ");
  document.getElementById("editRecipeInstructions").value = r.instructions;
  document.getElementById("editRecipeVideo").value = r.video || "";
  document.getElementById("editRecipeCategory").value = r.category;
  document.getElementById("editRecipeImage").value = r.image;
  document.getElementById("editRecipeIndex").value = index;

  document.getElementById("editRecipeModal").style.display = "flex";
}

function saveEditedRecipe() {
  const index = document.getElementById("editRecipeIndex").value;
  const all = getAllRecipes();
  const r = all[index];
  if (!r) return;

  r.name = document.getElementById("editRecipeName").value.trim();
  r.description = document.getElementById("editRecipeDesc").value.trim();
  r.ingredients = document.getElementById("editRecipeIngredients").value.split(",").map(i => i.trim());
  r.instructions = document.getElementById("editRecipeInstructions").value.trim();
  r.video = document.getElementById("editRecipeVideo").value.trim();
  r.category = document.getElementById("editRecipeCategory").value.toLowerCase().replace(/\s/g,"");
  r.image = document.getElementById("editRecipeImage").value.trim();

  saveAllRecipes(all);
  document.getElementById("editRecipeModal").style.display = "none";
  displayRecipes("all");
}

document.getElementById("closeEditModal")?.addEventListener("click", () => {
  document.getElementById("editRecipeModal").style.display = "none";
});

function deleteRecipe(index) {
  const all = getAllRecipes();
  const r = all[index];
  const user = getCurrentUser();
  if (!r || !user) return;
  if (r.createdBy !== user.username && user.username !== "admin") return alert("You can only delete your own recipes!");

  if (!confirm(`Delete "${r.name}"?`)) return;
  all.splice(index, 1);
  saveAllRecipes(all);
  displayRecipes("all");
}

document.getElementById("searchInput")?.addEventListener("input", (e) => {
  const val = e.target.value.toLowerCase().trim();
  if (val === "") return displayRecipes(document.getElementById("categoryFilter").value);

  const filtered = getAllRecipes().filter(r => r.name.toLowerCase().includes(val) || r.description.toLowerCase().includes(val));
  const container = document.getElementById("recipeContainer");
  container.innerHTML = "";
  filtered.forEach((r) => {
    const card = document.createElement("div");
    card.classList.add("recipe-card");
    const imgSrc = validateImage(r.image);
    card.innerHTML = `<img src="${imgSrc}" alt="${r.name}"><div class="recipe-info"><h3>${r.name}</h3><p>${r.description}</p></div>`;
    card.onclick = () => openModal(r);
    container.appendChild(card);
  });
});

document.getElementById("categoryFilter")?.addEventListener("change", (e) => {
  const selected = e.target.value.toLowerCase().replace(/\s/g,"");
  displayRecipes(selected);
});

window.onload = () => {
  updateAuthUI();
  displayRecipes("all");
};