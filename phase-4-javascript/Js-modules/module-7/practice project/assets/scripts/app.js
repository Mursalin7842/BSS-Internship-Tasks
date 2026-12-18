const addMovieModal = document.getElementById('add-modal');

const startAddMovieButton = document.querySelector('header button');

const backdrop = document.getElementById("backdrop");

const cancelAddMovieButton = addMovieModal.querySelector('.btn--passive');

const addMovieButton = cancelAddMovieButton.nextElementSibling;

//input validations

const userInputs = addMovieModal.querySelectorAll('input');

const toggleBackdrop = () => {
  backdrop.classList.toggle("visible");
};

const toggleModal =() => {

    addMovieModal.classList.toggle('visible');
    toggleBackdrop();
};

const backdropHandler = () =>{
    toggleModal();
}

const cancelAddMovieHandler = () => {
    clearMovieInput();
    toggleModal();
}
const clearMovieInput = () => {
    for(const values of userInputs){
        values.value = "";
    }
};
const movies = [];

//update the UI based on the movies array

const entryTextSection = document.getElementById('entry-text');

const updateUi = () =>{
    if(movies.length === 0){
        entryTextSection.style.display = 'block';
    }else{
        entryTextSection.style.display = 'none';
    }
};

const deleteMovie = movieId => {
    let movieIndex = 0;
    for (const movieElements of movies) {
      if (movieElements.id === movieId) {
        break;
      }
      movieIndex++;
    }
    movies.splice(movieIndex, 1);

    const listRoot = document.getElementById("movie-list");
    listRoot.children[movieIndex].remove();
};

const deleteMovieHandler = (movieId) =>{
    const deleteMovieModal = document.getElementById('delete-modal');
    const cancelDeleteMovieButton = deleteMovieModal.querySelector('.btn--passive');
    const confirmDeleteMovieButton = deleteMovieModal.querySelector('.btn--danger');

    deleteMovieModal.classList.add("visible");

    cancelDeleteMovieButton.onclick= () => {
        deleteMovieModal.classList.remove('visible');
    };
    
    confirmDeleteMovieButton.onclick= () => {
        deleteMovie(movieId);
        deleteMovieModal.classList.remove('visible');
        updateUi();
    };
};

const renderNewMovieElement = (id, title, imageUrl, rating) => {
    const newMovieElement = document.createElement('li');
    newMovieElement.className = 'movie-element';
    newMovieElement.innerHTML =`
    <div class = "movie-element__image">
        <img src = "${imageUrl}" alt = "${title}">
    </div>
    <div class = "movie-element__info">
        <h2>${title}</h2>
        <p>${rating}/5 stars</p>
        <br>
        <p>Id: ${id}</p>
    </div>
    `
    newMovieElement.addEventListener('click', deleteMovieHandler.bind(null,id));
    const listRoot = document.getElementById('movie-list');
    listRoot.append(newMovieElement);
};

const addMovieHandler = () => {

    const titleValue = userInputs[0].value;
    const imageUrlValue = userInputs[1].value;
    const ratingValue = userInputs[2].value;

    if(
        titleValue.trim() === ''||
        imageUrlValue.trim() === ''||
        ratingValue.trim() === ''||
        parseInt(ratingValue) < 1 ||  //parseInt() and +ratingValue both convert string to number
        +ratingValue > 5
    ){
        alert('Please enter valid values (rating between 1 and 5).');
        return;
    }

    const newMovie ={
        id: Math.random() + Math.random(),
        title: titleValue,
        image: imageUrlValue,
        rating: ratingValue
    };

    movies.push(newMovie);
    renderNewMovieElement(newMovie.id, newMovie.title, newMovie.image, newMovie.rating);
    updateUi();
    console.log(movies);
    clearMovieInput();
    toggleModal();

}

startAddMovieButton.addEventListener('click', toggleModal);
//backdrop.addEventListener('click', toggleModal);

backdrop.addEventListener('click', backdropHandler);

//cancelAddMovieButton.addEventListener('click', toggleModal);

cancelAddMovieButton.addEventListener('click', cancelAddMovieHandler);

addMovieButton.addEventListener('click', addMovieHandler);