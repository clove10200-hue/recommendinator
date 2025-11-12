  import { useState, useEffect } from 'react'
  
  export function apiCall(various, params){
  const [results, setResults] = useState([])

  const url = "https://api.themoviedb.org/3/discover/movie?"
  const options = {method: 'GET', headers: {accept: 'application/json', auth: 'API-KEY'}}
  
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