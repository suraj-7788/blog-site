// Simple LocalStorage comment system
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-post-id]").forEach(section => {
    const postId = section.dataset.postId;
    const comments = JSON.parse(localStorage.getItem(postId)) || [];

    section.innerHTML = `
      <div class="comment-box">
        <h3>Comments</h3>
        <textarea placeholder="Write a comment..."></textarea>
        <button>Post Comment</button>
        <div class="comment-list"></div>
      </div>
    `;

    const textarea = section.querySelector("textarea");
    const button = section.querySelector("button");
    const list = section.querySelector(".comment-list");

    const render = () => {
      list.innerHTML = comments.map(c => `<div class="comment-item">${c}</div>`).join("");
    };

    render();

    button.addEventListener("click", () => {
      const value = textarea.value.trim();
      if (!value) return;
      comments.push(value);
      localStorage.setItem(postId, JSON.stringify(comments));
      textarea.value = "";
      render();
    });
  });
});
