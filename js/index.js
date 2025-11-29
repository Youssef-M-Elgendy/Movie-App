url("movie/now_playing");

//* HTML Elements

let nav = document.querySelector(".nav");
let navBtn = document.querySelector(".right-nav i");
let navLeft = document.querySelector(".left-nav ");
let navMenu = document.querySelector(".left-nav ul");
let navRight = document.querySelector(".right-nav ");
let menu1 = document.querySelector(".one");
let menu2 = document.querySelector(".two");
let menu3 = document.querySelector(".three");
let menu4 = document.querySelector(".four");
let menu5 = document.querySelector(".five");
let search = document.querySelector(".form-control")
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const ageInput = document.getElementById("age");
const passwordInput = document.getElementById("password");
const repasswordInput = document.getElementById("repassword");
const submitBtn = document.querySelector("#contact button");
let navLinks = $(".navLinks li");

//? Function

async function url(term){
    const loading = document.getElementById("loading");
    loading.classList.remove("hidden"); // show loading

    try {
        let urlData = await fetch(`https://api.themoviedb.org/3/${term}?api_key=a295c2fda0d44898d34830970fce7edc&language=en-US&include_adult=false`);
        let responce = await urlData.json();
        displayMovie(responce.results);
    } catch (error) {
        console.error("Error fetching data:", error);
        document.querySelector(".main").innerHTML = `<div class="col-12 text-center text-white py-5"><h3>Failed to load movies</h3></div>`;
    } finally {
        loading.classList.add("hidden"); // hide loading
    }
}


function displayMovie(arr) {
    let movieCard = "";
    for (let i = 0; i < arr.length; i++) {
        let vote = arr[i].vote_average; 
        let voteDisplay = vote.toFixed(1);
        let fullStars = Math.floor(vote / 2); 
        let decimal = (vote / 2) - fullStars;
        let halfStar = decimal >= 0.5 ? 1 : 0;
        let starsHTML = '';
        for(let j=0;j<fullStars;j++){
            starsHTML += '<i class="fa-solid fa-star text-warning"></i>';
        }
        if(halfStar){
            starsHTML += '<i class="fa-solid fa-star-half-stroke text-warning"></i>';
        }
        let poster = arr[i].poster_path 
            ? `https://image.tmdb.org/t/p/w500${arr[i].poster_path}`
            : "./image/default-movie.jpg";
        movieCard += `
        <div class="col-lg-4 col-md-6 col-sm-12 mb-4 ">
            <div class="card movie-card border-0 shadow-sm overflow-hidden position-relative">
                <div class="img overflow-hidden bg-black">
                    <img src="${poster}" class="card-img-top " alt="${arr[i].title}">
                </div>
                <div class="layer d-flex flex-column position-absolute w-100 h-100 p-3">
                    <h2 class="card-title text-center">${arr[i].title}</h2>
                    <p class="card-text my-4 fw-light">${arr[i].overview}</p>
                    <div class="bottom-info d-flex flex-column justify-content-between ">
                        <h5 class="m-0 mb-3 fw-light">Release: ${arr[i].release_date}</h5>
                        <div class="stars mt-2">${starsHTML}</div>
                        <div class="rating d-flex align-items-center justify-content-center mt-3 fw-light">${voteDisplay}</div>
                    </div>
                </div>
            </div>
        </div>`;
    }
    if(arr.length === 0){
        movieCard = `<div class="col-12 text-center text-white py-5"><h3>No movies found</h3></div>`;
    }
    document.querySelector(".main").innerHTML = movieCard;
}

search.addEventListener("input", function() {
    let term = search.value.trim().toLowerCase(); 
    if(term.length > 0){
        searchMovie(term);
    } else {
        url("movie/now_playing");
    }
});

async function searchMovie(query){
    let searchUrl = await fetch(`https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&api_key=a295c2fda0d44898d34830970fce7edc&language=en-US&include_adult=false`);
    let searchRes = await searchUrl.json();
    let filteredResults = searchRes.results.filter(movie => movie.title.toLowerCase().includes(query));
    displayMovie(filteredResults);
}

//& Event

navBtn.addEventListener("click",function(){
    if(navBtn.classList.contains("fa-align-justify")){
        navBtn.classList.remove("fa-align-justify")
        navBtn.classList.add("fa-x")
        navLeft.classList.remove("navMove")
        navRight.classList.remove("navMove")
        navMenu.classList.remove("navMoveMenu")
        nav.classList.add("z-index")
        $('.navLinks li').animate({"paddingTop":"25px","opacity":"1"},900);
    }
    else{
        navBtn.classList.add("fa-align-justify")
        navBtn.classList.remove("fa-x")
        navLeft.classList.add("navMove")
        navRight.classList.add("navMove")
        navMenu.classList.add("navMoveMenu")
        setTimeout(() => {
            nav.classList.remove("z-index")
        }, 900)
        $('.navLinks li').animate({"paddingTop":"250px","opacity":"0"},900);
    }
});

menu1.addEventListener("click",function(){
    url("movie/now_playing");
})
menu2.addEventListener("click",function(){
    url("movie/popular");
})
menu3.addEventListener("click",function(){
    url("movie/top_rated");
})
menu4.addEventListener("click",function(){
    url("trending/all/day");
})
menu5.addEventListener("click",function(){
    url("movie/upcoming");
})


//~ Regex

const regexName = /^[\p{L}\s]{1,36}$/u;
const regexEmail = /^[A-Za-z0-9._%+-]+@(?!gamil|gmial|gnail)[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const regexPhone = /^(?:(?:\+?20|0)?1[0125][0-9]{8}|0?2[0-9]{8})$/;
const regexAge = /^(?:1[6-9]|[2-9][0-9]|100)$/;
const regexPassword = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

function showError(input, message, isValid) {
    const errorDiv = input.closest(".form-group").querySelector(".error");
    if (!isValid) {
        errorDiv.textContent = message;
        errorDiv.classList.add("visible");
        input.classList.remove("valid");
        input.classList.add("invalid");
    } else {
    errorDiv.textContent = "";
    errorDiv.classList.remove("visible");
    input.classList.remove("invalid");
    input.classList.add("valid");
    }
    updateSubmitButtonState();
}

function validate(input, regex, message) {
    const ok = regex.test(input.value.trim());
    showError(input, message, ok);
    return ok;
}

function validateRepassword() {
    const ok = (repasswordInput.value === passwordInput.value) && passwordInput.value !== "";
    showError(repasswordInput, "Passwords do not match", ok);
    return ok;
}

nameInput.addEventListener("input", () => validate(nameInput, regexName, "Invalid Name , only Characters allowed"));
emailInput.addEventListener("input", () => validate(emailInput, regexEmail, "Invalid Email , try example@domain.com"));
phoneInput.addEventListener("input", () => validate(phoneInput, regexPhone, "Invalid Name , only Characters allowed"));
ageInput.addEventListener("input", () => validate(ageInput, regexAge, "Your age must be over 16+"));
passwordInput.addEventListener("input", () => validate(passwordInput, regexPassword, "password must contain numbers & letters at least 8 character"));
repasswordInput.addEventListener("input", validateRepassword);

submitBtn.addEventListener("click", (e) => {
    e.preventDefault(); 
    const v1 = validate(nameInput, regexName, "Invalid Name , only Characters allowed");
    const v2 = validate(emailInput, regexEmail, "Invalid Email , try example@domain.com");
    const v3 = validate(phoneInput, regexPhone, "Invalid Name , only Characters allowed");
    const v4 = validate(ageInput, regexAge, "Your age must be over 16+");
    const v5 = validate(passwordInput, regexPassword, "password must contain numbers & letters at least 8 character");
    const v6 = validateRepassword();
    if (v1 && v2 && v3 && v4 && v5 && v6) {
        submitBtn.closest("form").submit(); 
    } else {
        const firstInvalid = document.querySelector(".form-control.invalid");
        if (firstInvalid) firstInvalid.focus();
    }
});


function updateSubmitButtonState() {
    const anyInvalid = !!document.querySelector(".form-control.invalid");
    if (anyInvalid) {
    submitBtn.classList.add("has-error");
    } else {
    submitBtn.classList.remove("has-error");
    submitBtn.classList.remove("moved");
    }
}

submitBtn.addEventListener("mouseenter", (e) => {
    const anyInvalid = !!document.querySelector(".form-control.invalid");
    if (anyInvalid) {
    e.preventDefault && e.preventDefault();
    submitBtn.classList.toggle("moved");
    } else {
    }
});
