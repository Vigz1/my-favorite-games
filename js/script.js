
// Function to generate a favourite game message
function createFavouriteMessage(game) {
    return "Francis's current favourite game is " + game + ".";
}
function countGames(games) {
    return games.length;
}

// Select all game cards
const gameCards = document.querySelectorAll(".game-card");

// Display the number of game cards
const gameCountDisplay = document.querySelector("#game-count");

if (gameCountDisplay) {
    gameCountDisplay.textContent = "You have " + countGames(gameCards) + " featured games.";
}

const gameSearch = document.querySelector("#game-search");
const genreButtons = document.querySelectorAll(".genre-filter");

// Keep track of the selected genre
let activeGenre = "all";

// Highlight All Games by default
if (genreButtons.length > 0) {
    genreButtons.forEach(function(button) {
        if (button.dataset.genre === "all") {
            button.classList.add("active");
        }
    });
}

// Function to filter games
function filterGames() {
    const searchTerm = gameSearch.value.toLowerCase();

    gameCards.forEach(function(card) {
        const gameTitle = card.querySelector("h3").textContent.toLowerCase();
        const gameGenre = card.dataset.genre;

        const matchesSearch = gameTitle.includes(searchTerm);
        const matchesGenre = activeGenre === "all" || gameGenre === activeGenre;

        if (matchesSearch && matchesGenre) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// Listen for typing
if (gameSearch) {
    gameSearch.addEventListener("input", filterGames);
}


// Listen for genre button clicks
if (genreButtons.length > 0) {
    genreButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            const selectedGenre = button.dataset.genre;

            if (selectedGenre === activeGenre && selectedGenre !== "all") {
                activeGenre = "all";
            } else {
                activeGenre = selectedGenre;
            }

            // Update button highlights
            genreButtons.forEach(function(btn) {
                btn.classList.toggle("active", btn.dataset.genre === activeGenre);
            });

            filterGames();
        });
    });
}

// Add individual detail toggles to each card
gameCards.forEach(function(card) {
    const detailsButton = card.querySelector(".details-button");
    const gameDetails = card.querySelector(".game-details");

    if (detailsButton && gameDetails) {
        detailsButton.addEventListener("click", function() {
            gameDetails.classList.toggle("show-details");

            if (gameDetails.classList.contains("show-details")) {
                detailsButton.textContent = "Hide Details";
            } else {
                detailsButton.textContent = "View Details";
            }
        });
    }
});

// Select the random game form and result area
const randomGameForm = document.querySelector("#random-game-form");
const randomGameResult = document.querySelector("#random-game-result");
if (randomGameForm && randomGameResult && gameCards.length > 0) {
    randomGameForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const randomIndex = Math.floor(Math.random() * gameCards.length);

        const selectedGame = gameCards[randomIndex].querySelector("h3").textContent;

        randomGameResult.textContent = "Your next game should be: " + selectedGame + "!";
    });
}

// Select the contact form and its fields
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const formSuccess = document.querySelector("#form-success");

// Select the error message elements
const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");

if (contactForm) {
// Validate the name field
function validateName() {
    if (nameInput.value.trim() === "") {
        nameError.textContent = "Please enter your name.";
        return false;
    }

    if (nameInput.value.trim().length < 2) {
        nameError.textContent = "Your name must be at least 2 characters.";
        return false;
    }

    nameError.textContent = "";
    return true;
}

// Validate the email field
function validateEmail() {
    if (emailInput.value.trim() === "") {
        emailError.textContent = "Please enter your email address.";
        return false;
    }

    if (!emailInput.validity.valid) {
        emailError.textContent = "Please enter a valid email address.";
        return false;
    }

    emailError.textContent = "";
    return true;
}

// Validate the message field
function validateMessage() {
    if (messageInput.value.trim() === "") {
        messageError.textContent = "Please enter a message.";
        return false;
    }

    if (messageInput.value.trim().length < 10) {
        messageError.textContent = "Your message must be at least 10 characters.";
        return false;
    }

    messageError.textContent = "";
    return true;
}

// Validate fields when users type
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
messageInput.addEventListener("input", validateMessage);

// Handle form submission
contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (isNameValid && isEmailValid && isMessageValid) {
        formSuccess.textContent = "Your message has been validated successfully!";
        contactForm.reset();
    }
});
}