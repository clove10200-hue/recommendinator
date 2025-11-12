  import { useState, useEffect } from 'react'
  
  export function apiCall(various, params){
  // The paramaters used here will be string arguments taken from the app files. 
  // TMDB's API call is structured to accept search paramaters as strings in the URL, such as 
  // '&language=en-US' to query only for movies that are in english. We will need to determine
  // Exactly which paramaters we will be searching for.

  const [results, setResults] = useState([])

  const url = "https://api.themoviedb.org/3/discover/movie?"
  const options = {method: 'GET', headers: {accept: 'application/json', Authorization: 'API-KEY'}} //The API key could also be imported from an external file, if we don't want to commit it

  useEffect(() => {
    fetch((url + various + params), options)
      .then((r) => r.json())
      .then((response) => {
        setResults(response.results);
      })
      .catch(error =>{console.log('Network error. Please try again.', error)});
  });

  return results
}