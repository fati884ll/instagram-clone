// ========================================
// PAGE NAVIGATION
// ========================================

const navButtons = document.querySelectorAll(".nav-btn");

const pages = {
    home: document.getElementById("homePage"),
    explore: document.getElementById("explorePage"),
    messages: document.getElementById("messagesPage")
};


navButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const pageName = button.dataset.page;

        Object.values(pages).forEach(function(page) {
            page.classList.remove("active-page");
        });


        if (pages[pageName]) {
            pages[pageName].classList.add("active-page");
        }


        navButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

    });

});


// ========================================
// LIKE
// ========================================

const likeButtons =
    document.querySelectorAll(".like-button");


likeButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const post = button.closest(".post");

        const countElement =
            post.querySelector(".like-count");

        let count =
            Number(countElement.textContent);


        if (button.classList.contains("liked")) {

            count--;

            button.classList.remove("liked");

            button.textContent = "♡";

        } else {

            count++;

            button.classList.add("liked");

            button.textContent = "♥";

        }


        countElement.textContent = count;

    });

});


// ========================================
// COMMENTS
// ========================================

const commentButtons =
    document.querySelectorAll(".comment-button");


commentButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const post =
            button.closest(".post");

        const input =
            post.querySelector(".comment-input");

        const list =
            post.querySelector(".comments-list");

        const text =
            input.value.trim();


        if (text === "") {
            return;
        }


        const comment =
            document.createElement("div");


        comment.className = "comment";


        comment.innerHTML =
            `<strong>Kalin</strong> ${text}`;


        list.appendChild(comment);

        input.value = "";

    });

});


// ========================================
// COMMENT WITH ENTER
// ========================================

document
    .querySelectorAll(".comment-input")
    .forEach(function(input) {

        input.addEventListener("keydown", function(event) {

            if (event.key === "Enter") {

                const post =
                    input.closest(".post");

                post
                    .querySelector(".comment-button")
                    .click();

            }

        });

    });


// ========================================
// FOLLOW
// ========================================

document
    .querySelectorAll(".follow-button")
    .forEach(function(button) {

        button.addEventListener("click", function() {

            if (button.textContent === "Follow") {

                button.textContent = "Following";

            } else {

                button.textContent = "Follow";

            }

        });

    });


// ========================================
// DARK MODE
// ========================================

const themeButton =
    document.getElementById("themeButton");


themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark");


    if (document.body.classList.contains("dark")) {

        themeButton.textContent = "☀️";

    } else {

        themeButton.textContent = "🌙";

    }

});


// ========================================
// MESSAGES
// ========================================

const messageInput =
    document.getElementById("messageInput");

const sendMessage =
    document.getElementById("sendMessage");

const chatMessages =
    document.getElementById("chatMessages");


function sendChatMessage() {

    const text =
        messageInput.value.trim();


    if (text === "") {
        return;
    }


    const message =
        document.createElement("div");


    message.className =
        "message sent";


    message.textContent = text;


    chatMessages.appendChild(message);


    messageInput.value = "";


    chatMessages.scrollTop =
        chatMessages.scrollHeight;

}


sendMessage.addEventListener(
    "click",
    sendChatMessage
);


messageInput.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {
            sendChatMessage();
        }

    }
);


// ========================================
// CHAT USERS
// ========================================

const chatUsers =
    document.querySelectorAll(".chat-user");


const chatName =
    document.getElementById("chatName");


chatUsers.forEach(function(user) {

    user.addEventListener("click", function() {

        chatUsers.forEach(function(item) {

            item.classList.remove("selected");

        });


        user.classList.add("selected");


        chatName.textContent =
            user.dataset.user;

    });

});


// ========================================
// COMMENT BUTTON FOCUS
// ========================================

document
    .querySelectorAll(".comment-focus")
    .forEach(function(button) {

        button.addEventListener("click", function() {

            const post =
                button.closest(".post");

            post
                .querySelector(".comment-input")
                .focus();

        });

    });


// ========================================
// SAVE
// ========================================

document
    .querySelectorAll(".save-button")
    .forEach(function(button) {

        button.addEventListener("click", function() {

            if (button.textContent === "♧") {

                button.textContent = "✓";

            } else {

                button.textContent = "♧";

            }

        });

    });


// ========================================
// CREATE POST MODAL
// ========================================

const createButton =
    document.getElementById("createButton");

const createModal =
    document.getElementById("createModal");

const closeModal =
    document.getElementById("closeModal");

const imageUpload =
    document.getElementById("imageUpload");

const previewImage =
    document.getElementById("previewImage");


createButton.addEventListener("click", function() {

    createModal.classList.add("show");

});


closeModal.addEventListener("click", function() {

    createModal.classList.remove("show");

});


// ========================================
// IMAGE PREVIEW
// ========================================

imageUpload.addEventListener("change", function() {

    const file =
        imageUpload.files[0];


    if (!file) {
        return;
    }


    const imageURL =
        URL.createObjectURL(file);


    previewImage.src =
        imageURL;


    previewImage.style.display =
        "block";

});


// ========================================
// SEARCH
// ========================================

const searchInput =
    document.getElementById("searchInput");


searchInput.addEventListener("input", function() {

    const search =
        searchInput.value
            .toLowerCase()
            .trim();


    document
        .querySelectorAll(".post")
        .forEach(function(post) {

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