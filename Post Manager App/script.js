const API_URL = "https://jsonplaceholder.typicode.com";
const postsContainer = document.getElementById("postsContainer");
const loadingText = document.getElementById("loading");
const searchInput = document.getElementById("search");
const successMsg = document.getElementById("successMsg");

async function fetchPosts() {
    try {
        loadingText.style.display = "block";

        const res = await fetch(`${API_URL}/posts`);
        if (!res.ok) throw new Error("Failed to fetch posts");

        const posts = await res.json();
        displayPosts(posts);
        loadingText.style.display = "none";

    } catch (error) {
        loadingText.innerText = "Error loading posts!";
        console.error(error);
    }
}

function displayPosts(posts) {
    postsContainer.innerHTML = "";

    posts.forEach(post => {
        const div = document.createElement("div");
        div.className = "post";

        div.innerHTML = `
            <h3 contenteditable="true">${post.title}</h3>
            <p>${post.body}</p>

            <button onclick="viewComments(${post.id}, this)">View Comments</button>
            <button onclick="deletePost(${post.id}, this)">Delete</button>
            <button onclick="updatePost(${post.id}, this)">Update Title</button>

            <div class="comments"></div>
        `;

        postsContainer.appendChild(div);
    });
}

async function viewComments(postId, btn) {
    const commentsDiv = btn.nextElementSibling.nextElementSibling.nextElementSibling;

    try {
        const res = await fetch(`${API_URL}/posts/${postId}/comments`);
        if (!res.ok) throw new Error("Comments not found");

        const comments = await res.json();
        commentsDiv.innerHTML = "";

        comments.forEach(c => {
            const p = document.createElement("p");
            p.className = "comment";
            p.innerText = c.body;
            commentsDiv.appendChild(p);
        });

    } catch (err) {
        commentsDiv.innerText = "No comments found (404)";
    }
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

async function updatePost(id, btn) {
    const title = btn.parentElement.querySelector("h3").innerText;

    try {
        const res = await fetch(`${API_URL}/posts/1`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title })
        });

        if (res.ok) {
            alert("Title Updated Successfully!");
        }

    } catch {
        alert("Update failed");
    }
}

async function deletePost(id, btn) {
    try {
        const res = await fetch(`${API_URL}/posts/${id}`, {
            method: "DELETE"
        });

        if (res.ok) {
            btn.parentElement.remove();
        }

    } catch {
        alert("Delete failed");
    }
}

searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();
    const posts = document.querySelectorAll(".post");

    posts.forEach(post => {
        post.style.display = post.innerText.toLowerCase().includes(value)
            ? "block"
            : "none";
    });
});

fetchPosts();
