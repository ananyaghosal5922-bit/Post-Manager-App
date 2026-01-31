const API_URL = "https://jsonplaceholder.typicode.com";
const postsContainer = document.getElementById("postsContainer");
const loadingText = document.getElementById("loading");
const searchInput = document.getElementById("search");
const successMsg = document.getElementById("successMsg");
const userFilter = document.getElementById("userFilter");
const sortTitle = document.getElementById("sortTitle");

let allPosts = [];

async function fetchPosts() {
    try {
        loadingText.style.display = "block";

        const res = await fetch(`${API_URL}/posts`);
        if (!res.ok) throw new Error("Failed to fetch posts");

        const posts = await res.json();
        allPosts = posts;
        displayPosts(posts);
 
        loadingText.style.display = "none";

    } catch (error) {
        loadingText.innerText = "Error loading posts!";
    }
}

function displayPosts(posts) { 
    postsContainer.innerHTML = "";

    posts.forEach(post => {
        const div = document.createElement("div");
        div.className = "post";

        div.innerHTML = `
            <h3 onclick="openPost(${post.id})">${post.title}</h3>
            <p>${post.body}</p> 
        `;

        postsContainer.appendChild(div);
    });
}
function applyFilters() {
    let filteredPosts = [...allPosts];

    if (userFilter.value !== "all") {
        filteredPosts = filteredPosts.filter(
            post => post.userId == userFilter.value
        );
    }
    const searchValue = searchInput.value.toLowerCase();
    filteredPosts = filteredPosts.filter(post =>
        post.title.toLowerCase().includes(searchValue) ||
        post.body.toLowerCase().includes(searchValue)
    );

    if (sortTitle.value === "asc") {
        filteredPosts.sort((a, b) =>
            a.title.localeCompare(b.title)
        );
    } else if (sortTitle.value === "desc") {
        filteredPosts.sort((a, b) =>
            b.title.localeCompare(a.title)
        );
    }

    displayPosts(filteredPosts);
}
function openPost(id) {
    window.location.href = `post.html?id=${id}`;
}

document.getElementById("postForm").addEventListener("submit", async e => {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const body = document.getElementById("body").value;

    try {
        const res = await fetch(`${API_URL}/posts`, { 
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                title,
                body,
                userId: 1
            })
        });

        const data = await res.json();
        successMsg.innerText = "Success! New Post ID: " + data.id;

    } catch {
        successMsg.innerText = "Error creating post";
    }
});
    searchInput.addEventListener("input", applyFilters);
    userFilter.addEventListener("change", applyFilters);
    sortTitle.addEventListener("change", applyFilters);

fetchPosts();
