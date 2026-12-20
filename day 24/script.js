//Task 1: Selecting elements
const title=document.getElementById("title");
console.log(title);
const title2=document.querySelector("#title")
console.log(title2);

const notes = document.querySelectorAll(".note");
console.log(notes.length);
notes.forEach(note => console.log(note.textContent));
try {
    notes.map(note => console.log(note));
} catch(error) {
    console.log(error);
}

// Task 2: textContent and innerHTML
const heading=document.getElementById("heading");
heading.textContent="New heading";
document.getElementById("p1").innerHTML = "Hello <b>JavaScript</b>";
document.getElementById("p1").textContent = "Hello";
document.getElementById("p2").innerHTML = "Hello";
console.log(document.getElementById("p1").textContent);
console.log(document.getElementById("p2").innerHTML);

const input=document.getElementById("username");
console.log(input.value);
input.value="Nandani";

//Task 3: Attributes and Dataset
const img=document.getElementById("photo");
img.src = "https://picsum.photos/300";
img.alt = "Random Image";
const link=document.getElementById("link");
link.setAttribute("href", "https://google.com");
link.setAttribute("target", "_blank");
document.getElementById("disableBtn").disabled = true;
const user = document.getElementById("user");
user.dataset.id = "5";
user.dataset.userName = "Asha";

console.log(user.dataset.id);
console.log(user.dataset.userName);

// TASK 4: STYLES AND CLASSES

const para = document.getElementById("stylePara");
para.classList.add("highlight");
para.classList.remove("highlight");
para.classList.toggle("big");
console.log(para.classList.contains("big"));
document.getElementById("box").style.backgroundColor = "lightblue";
document.getElementById("darkBtn").addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

//Task 5: Click counter
let count = 0;
const count1=document.getElementById("count");
const plus = document.getElementById("plus");
const reset = document.getElementById("reset");
const counterMessage = document.getElementById("counterMessage");

plus.addEventListener("click",()=>{
    count++;
    count1.textContent=count;
})
reset.addEventListener("click",()=>{
    count = 0;
    count1.textContent = count;
    plus.disabled = false;
    counterMessage.textContent = "";
})

//Task 6: Create and remove elements
const itemInput = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const itemList = document.getElementById("itemList");
const error = document.getElementById("error");

addBtn.addEventListener("click", () => {
    const value = itemInput.value.trim();

    if(value === "") {
        error.textContent = "Please enter an item!";
        return;
    }

    error.textContent = "";

    const li = document.createElement("li");
    li.textContent = value + " ";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => {
        li.remove();
    });

    li.appendChild(deleteBtn);
    itemList.appendChild(li);

    itemInput.value = "";
});

//Task 7: Events and the event object
document.getElementById("clickBtn")
.addEventListener("click", event => {
    console.log(event.type);
    console.log(event.target);
});
const keyInput = document.getElementById("keyInput");
const keyList = document.getElementById("keyList");
keyInput.addEventListener("keydown", event => {
    console.log(event.key);

    if(event.key === "Enter") {
        const li = document.createElement("li");
        li.textContent = keyInput.value;
        keyList.appendChild(li);
        keyInput.value = "";
    }
});

const colorBox = document.getElementById("colorBox");

colorBox.addEventListener("mouseover", () => {
    colorBox.style.backgroundColor = "red";
});

colorBox.addEventListener("mouseout", () => {
    colorBox.style.backgroundColor = "lightblue";
});

const parent = document.getElementById("parent");
const child = document.getElementById("child");

parent.addEventListener("click", event => {
    console.log("Parent target:", event.target);
    console.log("Parent currentTarget:", event.currentTarget);
});

child.addEventListener("click", event => {
    console.log("Child target:", event.target);
    console.log("Child currentTarget:", event.currentTarget);
    event.stopPropagation();
});

//Task 8:Live input
const textarea = document.getElementById("messageInput");
const counterText = document.getElementById("counterText");

textarea.addEventListener("input", () => {
    const length = textarea.value.length;

    counterText.textContent = length + " / 100";

    if(100 - length < 10) {
        counterText.classList.add("warning");
    } else {
        counterText.classList.remove("warning");
    }
});
const password = document.getElementById("password");
const showPassword = document.getElementById("showPassword");
showPassword.addEventListener("change", () => {
    password.type = showPassword.checked ? "text" : "password";
});

//Task 9: Event delegation
const todoList = document.getElementById("todoList");
todoList.addEventListener("click", event => {
    const li = event.target.closest("li");

    if(li && todoList.contains(li)) {
        li.classList.toggle("done");
    }
});
let itemCount = 1;
document.getElementById("newItem").addEventListener("click", () => {
    const li = document.createElement("li");
    li.textContent = "New Item " + itemCount++;
    todoList.appendChild(li);
});

//Task 10:BUILD FROM DATA
const products = [
    {name:"Laptop", price:50000, category:"Electronics"},
    {name:"Mobile", price:20000, category:"Electronics"},
    {name:"Shoes", price:2500, category:"Fashion"},
    {name:"Watch", price:3000, category:"Fashion"},
    {name:"Keyboard", price:1500, category:"Electronics"}
];
const container = document.getElementById("products");
products.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("card");

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = "Price:" + product.price;

    const category = document.createElement("p");
    category.textContent = "Category: " + product.category;
    card.append(name, price, category);
    container.appendChild(card);
});
const search = document.getElementById("search");
const noResults = document.getElementById("noResults");
search.addEventListener("input", () => {
    const value = search.value.toLowerCase();
    const cards = container.querySelectorAll(".card");

    let visibleCount = 0;

    cards.forEach(card => {
        const name = card.querySelector("h3").textContent.toLowerCase();
        if(name.includes(value)) {
            card.classList.remove("hidden");
            visibleCount++;
        } else {
            card.classList.add("hidden");
        }
    });
    noResults.classList.toggle("hidden", visibleCount !== 0);
});

//Task 11: Debug challenge
const btn = document.querySelector("#debugBtn");

btn.addEventListener("click", showMessage);

function showMessage() {
    document.getElementById("out").innerHTML = "Hello";
}

const items = document.querySelectorAll(".item");

items.forEach(item => item.classList.add("seen"));

const nameInput = document.querySelector("#name");
console.log(nameInput.value);

document.querySelector("#myForm")
.addEventListener("submit", event => {
    event.preventDefault();
    console.log("sent");
});
