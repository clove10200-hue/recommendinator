# Movie Recommend-inator

A simple web app that allows people to get recommendations based on a search query.

## Publicly hosted URL

This is hosted on my server till Jan 2, 2026 (or possibly later TBD).

**URL:** https://ock08s0wg4ko8ggccsgcggk0.ashmw.net/

## Team

- Christian Love: Project Manager, Front-End developer
- Danny Divinsky: Tech Lead, Back-End developer

## App Target Audience

some stuff

app demo screenshots goes here

## Tech Highlights

### API

We used the [TMDB movie query API](https://developer.themoviedb.org/reference/). Specifically used was the Search query functionality, which allows for querying by title, language, and release year, to let the user give general parameters for the query.

### Database

Firebase with two collections:

- `favorites` collection
- `blacklist` collection

Documents in each collection store relevant data from the API query - movie name, its TMDB ID, its description, and a URL path to its official release poster. An additional field is appended to each document that contains the UID of the user that added it to the collection to allow the favorites & blacklists to work per-user.

Data is queried directly from each main collection, and the security rules are leveraged to sort for each user. Users can only read, write, or delete their own documents, in laymen terms if their UID matches the UID field in a document; this circumvents the need to directly filter out documents in the database by user
