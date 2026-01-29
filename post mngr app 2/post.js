const API_URL = "https://jsonplaceholder.typicode.com";

const params = new URLSearchParams(window.location.search);
const postId = params.get("id");

const postTitle = document.getElementById("postTitle");
const postBody = document.getElementById("postBody");
const commentsDiv = document.getElementById("comments");
const updateBtn = document.getElementById("updateBtn");
const deleteBtn = document.getElementById("deleteBtn");

async function fetchPost() {
    try {
        const res = await fetch(`${API_URL}/posts/${postId}`);
        if (!res.ok) throw new Error("Post not found");

        const post = await res.json();
        postTitle.innerText = post.title;
        postBody.innerText = post.body;

    } catch {
        postTitle.innerText = "404 - Post Not Found";
    }
}

async function fetchComments() {
    try {
        const res = await fetch(`${API_URL}/posts/${postId}/comments`);
        const comments = await res.json();

        comments.forEach(c => {
            const p = document.createElement("p");
            p.className = "comment";
            p.innerText = c.body;
            commentsDiv.appendChild(p);
        });

    } catch {
        commentsDiv.innerText = "No comments available";
    }
}

updateBtn.addEventListener("click", async () => {
    try {
        const res = await fetch(`${API_URL}/posts/${postId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                title: postTitle.innerText
            })
        });

        if (res.ok) alert("Post updated successfully!");

    } catch {
        alert("Update failed");
    }
});

deleteBtn.addEventListener("click", async () => {
    const confirmDelete = confirm("Are you sure?");

    if (!confirmDelete) return;

    try {
        const res = await fetch(`${API_URL}/posts/${postId}`, {
            method: "DELETE"
        });

        if (res.ok) {
            alert("Post deleted!");
            window.location.href = "index.html";
        }

    } catch {
        alert("Delete failed");
    }
});

fetchPost();
fetchComments();
