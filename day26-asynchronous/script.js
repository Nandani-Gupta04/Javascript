            //Task-1 Order of output
        console.log("A");
        setTimeout(()=>{console.log("B")},0);
        console.log("C");
  // b) the same code with Promise.resolve().then()
  console.log("A"); 
  setTimeout(() => console.log("B"), 0);     
    Promise.resolve().then(() => console.log("C")); 
    console.log("D");    

    //(c) setTimeout with 1000 ms
    console.log(1);
setTimeout(() => {
    console.log(2);
}, 1000);
console.log(3);

//Task 2: From callbacks to async/await
console.log("Step 1");
setTimeout(() => {
    console.log("Step 2");
    setTimeout(() => {
        console.log("Step 3");
    }, 1000);

}, 1000);

function wait(ms){
    return new Promise((resolve)=>setTimeout(resolve,ms))
}

console.log("Promise chaining");
wait(1000).then(()=>{
    console.log("step 2");
    return wait(1000);
}).then(() => {
        console.log("Step 3");});

console.log("async/await");
async function printSteps() {
    console.log("1");

    await wait(1000);
    console.log("2");

    await wait(1000);
    console.log(" 3");
}

printSteps();

//Task 3: Create and use Promises
function checkAge(age){
    return new Promise((resolve,reject)=>
{if (age>=18){
    resolve("Allowed");
}
else{
    reject(new Error("TOO young"));
}});
}
checkAge(24)
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error.message);
    })
    .finally(() => {
        console.log("Age check completed");
    });


async function testAge(){
    try{
        const result1=await checkAge(20);
        console.log(result1);
const result2 = await checkAge(15);
        console.log(result2);
    }
    catch(error){
        console.log(error.message);
    }
    finally{
        console.log("Completed");
    }
}
testAge();

//Task 4: Parallel promises
function wait(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}
async function sequential() {

    const start = Date.now();

    await wait(1000);
    await wait(2000);
    await wait(3000);

    const end = Date.now();

    console.log("Sequential time:", end - start, "ms");
}

sequential();
async function parallel() {

    const start = Date.now();

    await Promise.all([
        wait(1000),
        wait(2000),
        wait(3000)
    ]);

    const end = Date.now();

    console.log("Parallel time:", end - start, "ms");
}

parallel();
async function fastest() {

    const start = Date.now();

    await Promise.race([
        wait(1000),
        wait(2000),
        wait(3000)
    ]);

    console.log("Fastest:", Date.now() - start, "ms");
}

fastest();
const promises = [
    Promise.resolve("Task 1 completed"),
    Promise.reject(new Error("Task 2 failed")),
    Promise.resolve("Task 3 completed")
];

Promise.allSettled(promises).then((results) => {
    console.log(results);
});

//Task 5: Your first Fetch
async function getUsers(){
    const response=await fetch("https://jsonplaceholder.typicode.com/users");
    console.log(response);
    console.log("Status", response.status);
    console.log("Complted",response.ok);
 const user =await response.json();
 console.log(user);
 const userList=document.getElementById("userList");
 user.forEach(users => {
    const li = document.createElement("li");
    li.textContent = `Name: ${users.name} | Email: ${users.email} | 
    City: ${users.address?.city || "Unknown"}`;
    userList.appendChild(li);
 });
}
getUsers();

//Task 6: Errors 

async function getUsers1() {

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users/9999"
    );

    console.log("Response:", response);
    console.log("Status:", response.status);
    console.log("OK:", response.ok);

    const data = await response.json();

    console.log("Data:", data);
}

getUsers1();

async function getUsers2() {

    try {

        const response = await fetch(
            "https://this-domain-does-not-exist-12345.com"
        );

        console.log(response);

    } catch (error) {

        console.log("Network Error:", error.message);

    }
}

getUsers2();

//Task 7:Query parameters
async function getPosts(){
const response1=await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
const posts=await response1.json();
console.log(posts);
    console.log("Total Posts:", posts.length);
}
getPosts();

async function getUserPost(){
    const res=await fetch("https://jsonplaceholder.typicode.com/posts?userId=1");
    const posts = await res.json();

    console.log(posts);
    console.log("Total Posts:", posts.length);
}
getUserPost1();
async function getUserPost1(){
    const res=await fetch("https://jsonplaceholder.typicode.com/posts?_page=2&_limit=10");
    const posts = await res.json();

    console.log(posts);
    console.log("Total Posts:", posts.length);
}
getUserPost1();

//Task 8: POST, PATCH and DELETE

async function createPost(){
    const response=await fetch("https://jsonplaceholder.typicode.com/posts",
        {
            method:"POST",
            headers:{
                "Content-Type": "application/json"},
                body: JSON.stringify({
                title: "My First Post",
                body: "I am learning JavaScript Fetch API",
                userId: 1
            })
        }
    );
    const data = await response.json();

    console.log("Created:", data);
    console.log("New ID:", data.id);
}
createPost();
async function updatePost() {

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts/1",
        {
            method: "PATCH",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                title: "Updated JavaScript Title"
            })
        }
    );

    const data = await response.json();

    console.log("Updated Post:", data);
}

updatePost();
async function deletePost() {

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts/1",
        {
            method: "DELETE"
        }
    );

    console.log("Status:", response.status);
    console.log("Success:", response.ok);
}

deletePost();
async function checkPost() {

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts/1"
    );

    const data = await response.json();

    console.log("Post:", data);
}

checkPost();

//Task 9: Screen states

const reloadBtn =document.getElementById("reload");
const retryBtn = document.getElementById("retry");
const message = document.getElementById("message");
const postList = document.getElementById("postList");

function wait(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}
async function loadPosts() {

    reloadBtn.disabled = true;
    retryBtn.hidden = true;

    message.textContent = "Loading...";
    postList.innerHTML = "";
    try{
        await wait(1500);
const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts?_limit=10"
        );
        if (!response.ok) {
            throw new Error("Failed to load posts");
        }
        const posts = await response.json();
        if (posts.length === 0) {
            message.textContent = "No posts found";
            return;
        }message.textContent = "";

        posts.forEach(post => {

            const li = document.createElement("li");

            li.textContent = post.title;

            postList.appendChild(li);

        });
    }
        catch (error) {

        message.textContent = "Error: " + error.message;

        retryBtn.hidden = false;
    }
    finally {

        reloadBtn.disabled = false;

    }
}
reloadBtn.addEventListener("click", loadPosts);

retryBtn.addEventListener("click", loadPosts);

loadPosts();

//Task 10:Live search

const searchInput = document.getElementById("search");
const count = document.getElementById("count");
const results = document.getElementById("results");

let timer;
let requestId = 0;

searchInput.addEventListener("input", () => {

    clearTimeout(timer);

    const query = searchInput.value.trim();

    if (!query) {
        results.innerHTML = "";
        count.textContent = "";
        return;
    }

    timer = setTimeout(async () => {

        // Generate new request ID
        const currentId = ++requestId;

        console.log("Request ID:", currentId);

        try {

            const response = await fetch(
                `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}&limit=5`
            );

            if (!response.ok) {
                throw new Error("Search failed");
            }

            const data = await response.json();

            if (currentId !== requestId) {
                console.log("Old response ignored:", currentId);
                return;
            }

            console.log("Latest response updated:", currentId);

            count.textContent =
                `Results found: ${data.products.length}`;

            results.innerHTML = "";

            data.products.forEach(product => {

                const li = document.createElement("li");

                li.textContent = product.title;

                results.appendChild(li);

            });

        } catch (error) {

            if (currentId === requestId) {
                count.textContent = error.message;
            }

        }

    }, 400);

});

//Task 11: Parallel data
const loadBtn=document.getElementById("load");
const msg=document.getElementById("message1");
const list=document.getElementById("userList1");

async function loadAll(){
    loadBtn.disabled=true;
    msg.textContent="Loading...";
try{
    const[userResponse,postResponse]=await Promise.all([
        fetch("https://jsonplaceholder.typicode.com/users")
        ,
        fetch("https://jsonplaceholder.typicode.com/posts")
    ]);
    if(!userResponse.ok || !postResponse.ok){
        throw new Error("Failed to fetch data");
    }
    const[user,post]=await Promise.all([
        userResponse.json(),
        postResponse.json()
    ]);
    msg.textContent="";
    user.forEach(users => {
        const totalPosts = post.filter(posts => {

                return posts.userId === users.id;
            }).length;
            const li=document.createElement("li");
            li.textContent=`${users.name} - ${totalPosts} posts`;

            list.appendChild(li);
    });
}catch(error){
     msg.textContent = error.message;

}finally{
    loadBtn.disabled = false;
}
}
loadBtn.addEventListener("click", loadAll);