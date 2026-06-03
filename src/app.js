const BASE_URL = "http://localhost:3000";
// Отримання списку постів

async function getPosts() {
  try {
    const response = await fetch(`${BASE_URL}/posts`);

    if (!response.ok) {
      throw new Error("Не вдалося отримати пости");
    }

    const posts = await response.json();

    return posts;
  } catch (error) {
    console.error(error);
  }
}

// Створення нового поста

async function createPost(title, content) {
  try {
    const response = await fetch(`${BASE_URL}/posts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        content,
      }),
    });

    if (!response.ok) {
      throw new Error("Не вдалося створити пост");
    }

    return await response.json();
  } catch (error) {
    console.error(error);
  }
}

// Оновлення поста

async function updatePost(id, title, content) {
  try {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        content,
      }),
    });

    if (!response.ok) {
      throw new Error("Не вдалося оновити пост");
    }

    return await response.json();
  } catch (error) {
    console.error(error);
  }
}

// Видалення поста

async function deletePost(id) {
  try {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Не вдалося видалити пост");
    }
  } catch (error) {
    console.error(error);
  }
}

// Додавання коментаря до поста

async function createComment(postId, comment) {
  try {
    const response = await fetch(`${BASE_URL}/comments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        postId: postId,
        text: comment,
      }),
    });

    if (!response.ok) {
      throw new Error("Не вдалося додати коментар");
    }

    return await response.json();
  } catch (error) {
    console.error(error);
  }
}

// Оновлення відображення постів на сторінці

async function renderPosts(posts) {

    const postsContainer = document.getElementById('postsContainer');

    postsContainer.innerHTML = '';

    // Отримуємо всі коментарі

    const response = await fetch(`${BASE_URL}/comments`);

    const comments = await response.json();

    posts.forEach(post => {

        // Коментарі тільки для цього поста

        const postComments = comments.filter(comment =>
            comment.postId === post.id
        );

        // HTML коментарів

        const commentsHTML = postComments.map(comment =>
            `<li>${comment.text}</li>`
        ).join('');

        postsContainer.innerHTML += `
            <div class="post">

                <h2>${post.title}</h2>

                <p>${post.content}</p>

                <button class="editPostButton" data-id="${post.id}">
                    Редагувати
                </button>

                <button class="deletePostButton" data-id="${post.id}">
                    Видалити
                </button>

                <div class="commentsContainer">

                    <h3>Коментарі:</h3>

                    <ul>
                        ${commentsHTML}
                    </ul>

                    <form class="createCommentForm" data-id="${post.id}">

                        <input
                            type="text"
                            class="commentInput"
                            placeholder="Новий коментар"
                            required
                        >

                        <button type="submit">
                            Додати коментар
                        </button>

                    </form>

                </div>

            </div>
        `;
    });

}

// Створення поста

document
  .getElementById("createPostForm")
  .addEventListener("submit", async (event) => {
    event.preventDefault();

    const titleInput = document.getElementById("titleInput");
    const contentInput = document.getElementById("contentInput");

    await createPost(titleInput.value, contentInput.value);

    titleInput.value = "";
    contentInput.value = "";

    const posts = await getPosts();

    renderPosts(posts);
  });

// Редагування і видалення

document.addEventListener("click", async (event) => {
  // Видалення поста

  if (event.target.classList.contains("deletePostButton")) {
    const id = event.target.dataset.id;

    await deletePost(id);

    const posts = await getPosts();

    renderPosts(posts);
  }

  // Редагування поста

  if (event.target.classList.contains("editPostButton")) {
    const id = event.target.dataset.id;

    const newTitle = prompt("Новий заголовок");

    const newContent = prompt("Новий текст");

    if (!newTitle || !newContent) return;

    await updatePost(id, newTitle, newContent);

    const posts = await getPosts();

    renderPosts(posts);
  }
});

// Додавання коментаря

document.addEventListener("submit", async (event) => {
  if (event.target.classList.contains("createCommentForm")) {
    event.preventDefault();

    const postId = event.target.dataset.id;

    const commentInput = event.target.querySelector(".commentInput");

    await createComment(postId, commentInput.value);

    commentInput.value = "";

    const posts = await getPosts();

    renderPosts(posts);
  }
});

// Запуск додатку

async function startApp() {
  const posts = await getPosts();

  renderPosts(posts);
}

startApp();
