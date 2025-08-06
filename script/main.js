/**
 * CPRG218 Assignment: Creating a Dynamic Webpage using the OMDB API
 *
 * Instructions:
 * 1. Sign up for a free API key at https://www.omdbapi.com/apikey.aspx
 * 2. Confirm your key by email.
 * 3. Copy the API key and paste it in the "myApiKey" variable below.
 * 4. DO NOT UPLOAD your API key to GitHub or Brightspace — delete it before submission.
 */

const myApiKey = ""; // <-- Paste your API key here and REMOVE it before uploading your code.

const BASE_URL = "https://www.omdbapi.com";

document.addEventListener('DOMContentLoaded', addEventHandlers);

/**
 * Add event handlers to the search icon and Enter key
 */
function addEventHandlers() {
    document.getElementById("searchIconDiv").addEventListener("click", searchHandler);
    document.getElementById("searchBar").addEventListener("keydown", (event) => {
        if (event.key === 'Enter') {
            searchHandler();
        }
    });
}

function searchHandler() {
    const inputTxt = document.getElementById("searchBar").value.trim();
    if (inputTxt !== "") {
        clearPreviousResult();
        getMovies(inputTxt);
    }
}

function clearPreviousResult() {
    const movieCards = document.getElementById("movieCards");
    while (movieCards.firstChild) {
        movieCards.removeChild(movieCards.firstChild);
    }
}

/**
 * Fetches movies from OMDB using the 's=' search parameter
 */
async function getMovies(movieTitle) {
    const API_URL = `${BASE_URL}/?apikey=${myApiKey}&s=${encodeURIComponent(movieTitle)}`;

    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        // If no movies found
        if (data.Response === "False" || !data.Search) {
            createEmptyView(); // Task 2
            return;
        }

        const movieList = data.Search;

        // Loop through movies and create cards
        for (const movie of movieList) {
            const posterOK = await checkPosterURL(movie);
            if (posterOK) {
                createMovieCard(movie); // Task 3
            }
        }

    } catch (error) {
        console.error("Error fetching movies:", error);
        createEmptyView();
    }
}

/**
 * Checks if the poster image is valid
 */
async function checkPosterURL(movie) {
    try {
        const response = await fetch(movie.Poster);
        return response.ok;
    } catch {
        return false;
    }
}

/**
 * TASK 2: Create a fallback view when no movies are found
 */
function createEmptyView() {
    const noResultMsg = document.createElement("p");
    noResultMsg.className = "noresult";
    noResultMsg.innerText = "No movie found!!! Please search for another title.";
    document.getElementById("movieCards").appendChild(noResultMsg);
}

/**
 * TASK 3: Create and display a movie card
 */
function createMovieCard(movie) {
    const card = document.createElement("article");
    card.className = "card";

    const title = document.createElement("p");
    title.className = "cardTitle";
    title.innerText = `${movie.Title} (${movie.Year})`;

    const posterDiv = document.createElement("div");
    posterDiv.className = "cardPosterDiv";

    const posterImg = document.createElement("img");
    posterImg.className = "moviePoster";
    posterImg.src = movie.Poster;
    posterImg.alt = "Movie poster";

    posterDiv.appendChild(posterImg);
    card.appendChild(title);
    card.appendChild(posterDiv);

    document.getElementById("movieCards").appendChild(card);
}
