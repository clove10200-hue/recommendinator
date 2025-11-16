
  export function apiCall(APIArray){
  // The paramaters used here will be string arguments taken from the app files. 
  // TMDB's API call is structured to accept search paramaters as strings in the URL, such as 
  // '&language=en-US' to query only for movies that are in english. We will need to determine
  // Exactly which paramaters we will be searching for.

  const urlAppend = APIArray.join("");

  const url = "https://api.themoviedb.org/3/discover/movie?"
  const options = {method: 'GET', headers: {accept: 'application/json', Authorization: 'Bearer API-Key'}} //The API key could also be imported from an external file, if we don't want to commit it


  return fetch((url + urlAppend), options)
    .then((r) => r.json())
    .catch(error =>{console.log('Network error. Please try again.', error)});
  
}