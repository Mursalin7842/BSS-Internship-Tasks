const addMovieBtn = document.getElementById('add-movie-btn');
const searchBtn  = document.getElementById('search-btn');

//Movies array
const movies = [];

const renderMovies = (filter = '') => {
  const movieList = document.getElementById('movie-list');
  movieList.innerHTML = '';

  if(movies.length === 0){
    movieList.classList.remove('visible');
  }else{
    movieList.classList.add('visible');
  }

  const filteredMovies = !filter ? movies : movies.filter((elements)=> elements.info.title.includes(filter));

  filteredMovies.forEach((movie)=> {
    const movieEl = document.createElement("li");

    const { info } = movie; // object destructuring extracting info key from movie object
    //movieEl.textContent = movie.info.title;
    //movieEl.textContent = info.title.getFormattedTitle();        //now can directly use info instead of movie.info
    
    //movieEl.textContent = movie.getFormattedTitle();
    
    let {getmFormattedTitle} = movie;
    getFormattedTitle = getFormattedTitle.bind(movie); //binding the function to movie object 
    //for(const key in movie.info){
    for (const key in info) {
      if (key !== "title") {
        //movieEl.textContent += `Extra Information: ${key}: ${movie.info[key]}`;
        movieEl.textContent += ` Extra Information: ${key}: ${info[key]}`;
      }
    }
    movieList.append(movieEl);
  });
}

const addMovieHandler= () =>{
  const title = document.getElementById('title').value;
  const extraName = document.getElementById('extra-name').value;
  const extraValue = document.getElementById('extra-value').value;

  if(title.trim() ==='' ||
  extraName.trim()===''||
  extraValue.trim() === ''){
    alert("Please Enter all the fields");
    return;
  }

  const newMovie = {
    info: {
      //title, // if key and values variables name are same then we can write only key name 
      set title(val){
        if(val.trim() === ''){
          this._title = 'DEFAULT';
          return;
        }
        this._title = val;
      },
      get title(){
        return this._title;
      },

      
      [extraName] : extraValue
    },
    id: Math.random(),
    getFormattedTitle: function(){
      return this.info.title.toUpperCase(); 
    }
  }

  movies.push(newMovie);
  renderMovies();
  console.log(movies);
};

const searchMovieHandler = () => {

  const filterTerm = document.getElementById('filter-title').value;

  renderMovies(filterTerm);


}

addMovieBtn.addEventListener('click', addMovieHandler);
searchBtn.addEventListener('click', searchMovieHandler);