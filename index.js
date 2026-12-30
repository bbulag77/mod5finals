
let omdbData = [];

function closeWindow() {
    window.close();
}

function handleReset() {
    const titleInput = document.getElementById("input__title");
    const imdbidInput = document.getElementById("input__imdbid");
    titleInput.value = "";
    imdbidInput.value = ""
}


function handleSubmit() {
     
    const titleInput = document.getElementById("input__title");
    console.log("title input = ", titleInput.value);
    const isTitleValid = ValidateTitleValue(titleInput);
    const imdbidInput = document.getElementById("input__imdbid");
    console.log("IMDB ID input = ", imdbidInput.value);
    const isimdbValid = validateImdbId(imdbidInput);

    if ((titleInput.value === null || titleInput.value === "")
     && (imdbidInput.value === null || imdbidInput.value === ""))
    {
        return alert("Enter title or IMDB code. ");
    }

    if ((isTitleValid === false )
       && isimdbValid === false) {
      alert ("Please enter either title or IMDB code")
      handleReset();
     return;
    }

    if ((isTitleValid === true) && (isimdbValid === false)) 
    {
       omdTitle (titleInput.value); 
       return;
    } 

    if ((isTitleValid === false) && isimdbValid === true)
       {
            omdbCodeSearch (imdbidInput);
      return; 
    } 
      else 
        {return alert("Please enter valid title or IMDB code"); }
  }


function ValidateTitleValue(titleInput) {
  if ((titleInput.value === null || titleInput.value === "")) {
    return false;
  } 
    else {return true;}
}  

function validateImdbId (imdbId){
  //let imdbValid = false;
  const imdbText = imdbId.value;
  const tt = imdbText.substring(0,2);
  const numb = imdbText.substring(2,9);

  if (imdbId.value === null) {
    return false; 
  }

  if (!tt === "tt") {
    return false;
  }

  if (!tt === "tt" ) {
    return false;
  }


  if (numb === null || numb === "") {
    return false;
  }

  if (tt === "tt" && isNumeric(numb)=== true) {
    return true;
  } 
    else 
      {return false;
        alert
      ("IMDB code must be in the format tt1234567. Code entered is " + imdbId.value);
    }
}

function isNumeric(str) {
  return typeof str === "string" &&
         /^[-+]?([0-9]+\.?[0-9]*|[0-9]*\.?[0-9]+)([eE][-+]?[0-9]+)?$/.test(str);
}



async function omdTitle(mtitle) {
  
    const website = `https://www.omdbapi.com/?s=${mtitle}&apikey=6fb74029`;
    console.log(website);
    const omdb=await fetch(website);
    omdbData=await omdb.json();
    console.log("omdb data(Title) = ", omdbData);
    const {Title, Year, imdbID, Type, Poster, Response} = omdbData;
    const userListEla=document.querySelector(".scrnarea");

    if (Response === "False") {
      alert("Movie not found. Please check the title and year and try again.");
      handleReset();
      return;
    }

   //userListEla.innerHTML = await userHTMLa(omdbData).join(""); 
   userListEla.innerHTML = omdbData.Search.map(user => userHTMLa(user)).join("");
}

async function renderViews(filter) {
   
  const views = omdbData;

 // const sortedByKey = Object.fromEntries(
 // Object.entries(views).sort(([keyA.Title], [keyB.Title]) => keyA.Title.localeCompare(keyB.Title))
//);

  console.log('views before sorting', views);
  //console.log('views after sorting', sortedByKey);

  console.log(typeof views, views);

  if (filter === "A_TO_Z") {
    Array.from(views).sort((a, b) => ((a.Title) - (b.Title)));
    console.log('views after sorting - ascending', views);
  }
  else if (filter === "Z_TO_A") {
    Array.from(views).sort((a, b) => (b.Title - a.Title));
    console.log('views after sorting - descending', views);
  }
   


  const userListEla=document.querySelector(".scrnarea");

  //userListEla.innerHTML =  await userHTMLa(views);
  userListEla.innerHTML = views.Search.map(user => userHTMLa(user)).join("");
}

function filterViews(filter) {
  renderViews(filter.target.value);
} 

 

function userHTMLa(omdbdata) {
  
    return `<div class="scrnarea">
               
              <div class="scrn1">  
                <div class="view__omdb">
                  
                        <div class="infoa">
                          <figure class="omdb__img--wrapper">
                            <img class="omedb__img" src="${omdbdata.Poster}" alt="">
		                      </figure>
                        </div>
                        <div class="infob">
                          <div class="infob__title">
                            ${omdbdata.Title}
                          </div>
                          <div class="infob__year">
                            Year: ${omdbdata.Year}
                          </div>
                    </div>
                </div>
             
            </div>  
		      `;
}

 async function omdbCodeSearch (momdbid) {
  
    const website = `https://www.omdbapi.com/?i=${momdbid.value}&apikey=6fb74029`
    const omdb=await fetch(website);
    omdbData=await omdb.json();

    const {Title, Year, Rated, Released, Runtime, Genre, Director, Writer, Actors, Plot, Language, Country, Awards, Poster, Ratings, Metascore, imdbRating, imdbVotes, imdbID, Type, DVD, BoxOffice, Production, Website, Response} = omdbData;
    const userListEl=document.querySelector(".scrnarea");
    if (Response === "False") {
      alert("Movie not found. Please check the entered IMDB code try again.");
      handleReset();
      return;
    }
     
    userListEl.innerHTML = await userHTML(omdbData);

  }
 
  function userHTML(user) {
    return `<div class="scrnarea">
              <div class="scrnarea1"
                  <div class="info1">
                    <div class="infoa1">
                      <div class="image1">
                        <img class="omdb__img1--wrapper" src="${user.Poster}" alt=" ">
                      </div>
                    </div>
                    <div class="infob1">
                      <div class="infob1__title">
                        ${user.Title}
                      </div>
                      <div class="infob1__cast">
                        Cast: ${user.Actors}
                      </div>
                      <div class="description1">
                        <h3>Description: </h3>
                        <p class="description1__text">
                          ${user.Plot}
                        </p>
                      </div>
                      <div class="infoa11">
                        <div class="genre1">
                          Genre: ${user.Genre}
                        </div>
                        <div class="release__date1">
                          Release date: ${user.Released}
                        </div>
                        <div class="infoa11__ratdur">
                          <div class="infoa111__rate">
                            Rating: ${user.Rated}
                          </div>
                          <div class="infoa11__duration">
                            Duration: ${user.Runtime}
                          </div>
                        </div>
                        <div class="infoa11__language">
                          Language: ${user.Language}
                        </div>
                        <div class="infoa11__director">
                          Director: ${user.Director}
                        </div>
                        <div class="infoa11__writer">
                          Writer: ${user.Writer}
                        </div>
                        <div class="imbdtype1">
                          <div class="infoa11__imdb">
                            IMDb ID: ${user.imdbID}
                          </div>
                          <div class="infoa11__type">
                            Type: ${user.Type}
                          </div>
                        </div>
                      </div>
                    </div>   
                  </div> 
              </div>
            </div>`
}

function filterViews(filter) {

  renderViews(filter.target.value);

}

 

  