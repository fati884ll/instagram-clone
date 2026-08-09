// ========================================
// INSTAGRAM CLONE - KALIN
// ========================================


// ========================================
// LIKE SYSTEM
// ========================================

const likeButtons = document.querySelectorAll(".like-button");

likeButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const post = button.closest(".post");

        const likeCount =
            post.querySelector(".like-count");

        let count =
            Number(likeCount.textContent);

        const isLiked =
            button.classList.contains("liked");


        if (isLiked) {

            count--;

            button.classList.remove("liked");

            button.textContent = "♡";

        } else {

            count++;

            button.classList.add("liked");

            button.textContent = "♥";

        }


        likeCount.textContent = count;

    });

});


// ========================================
// COMMENT SYSTEM
// ========================================

const commentButtons =
    document.querySelectorAll(".comment-button");


commentButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const post =
            button.closest(".post");

        const input =
            post.querySelector(".comment-input");

        const commentsList =
            post.querySelector(".comments-list");


        const text =
            input.value.trim();


        if (text === "") {

            return;

        }


        const comment =
            document.createElement("div");


        comment.classList.add("comment");


        comment.innerHTML = `
            <strong>Kalin</strong>
            ${text}
        `;


        commentsList.appendChild(comment);


        input.value = "";

    });

});


// ========================================
// COMMENT WITH ENTER
// ========================================

const commentInputs =
    document.querySelectorAll(".comment-input");


commentInputs.forEach(function (input) {

    input.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            const post =
                input.closest(".post");

            const button =
                post.querySelector(".comment-button");

            button.click();

        }

    });

});


// ========================================
// FOLLOW SYSTEM
// ========================================

const followButtons =
    document.querySelectorAll(".follow-button");


followButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const following =
            button.classList.contains("following");


        if (following) {

            button.classList.remove("following");

            button.textContent = "Follow";

        } else {

            button.classList.add("following");

            button.textContent = "Following";

        }

    });

});


// ========================================
// DARK / LIGHT MODE
// ========================================

const themeButton =
    document.getElementById("themeButton");


themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark");


    const darkMode =
        document.body.classList.contains("dark");


    if (darkMode) {

        themeButton.textContent = "☀️";

    } else {

        themeButton.textContent = "🌙";

    }

});


// ========================================
// SEARCH
// ========================================

const searchInput =
    document.getElementById("searchInput");


const posts =
    document.querySelectorAll(".post");


searchInput.addEventListener("input", function () {

    const search =
        searchInput.value.toLowerCase().trim();


    posts.forEach(function (post) {

        const username =
            post
                .querySelector(".user-info strong")
                .textContent
                .toLowerCase();


        if (
            search === "" ||
            username.includes(search)
        ) {

            post.style.display = "";

        } else {

            post.style.display = "none";

        }

    });

});


// ========================================
// COMMENT BUTTON FOCUS
// ========================================

const commentFocusButtons =
    document.querySelectorAll(".comment-focus");


commentFocusButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const post =
            button.closest(".post");

        const input =
            post.querySelector(".comment-input");

        input.focus();

    });

});


// ========================================
// SAVE BUTTON
// ========================================

const saveButtons =
    document.querySelectorAll(".save-button");


saveButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const saved =
            button.classList.contains("saved");


        if (saved) {

            button.classList.remove("saved");

            button.textContent = "♧";

        } else {

            button.classList.add("saved");

            button.textContent = "✓";

        }

    });

});