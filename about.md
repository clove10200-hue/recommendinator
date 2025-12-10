# Movie Recommend-inator

A simple web app that allows people to get recommendations based on a search query.

## Publicly hosted URL

This is hosted on my server till Jan 2, 2026 (or possibly later TBD).

**URL:** https://ock08s0wg4ko8ggccsgcggk0.ashmw.net/

## Team

- Christian Love: Project Manager, Front-End developer
- Danny Divinsky: Tech Lead, Back-End developer

## App Target Audience

The intended audience of this app is a person who wants to start watching new movies but doesn't know where to start. The Recommend-inator provides recommendations based off of provided preferences and allows users to reject or collect movies to curate a 'diary' of watched movies.

## Tech Highlights

### API

We used the [TMDB movie query API](https://developer.themoviedb.org/reference/). Specifically used was the Search query functionality, which allows for querying by title, language, and release year, to let the user give general parameters for the query. Also used was the Discover functionality to query based off of genre and keywords, in order to give the app its base recommendation functionality. 

### Database

Firebase with two collections:

- `favorites` collection
- `blacklist` collection

Documents in each collection store relevant data from the API query - movie name, its TMDB ID, its description, and a URL path to its official release poster. An additional field is appended to each document that contains the UID of the user that added it to the collection to allow the favorites & blacklists to work per-user.

Data is queried directly from each main collection, and the security rules are leveraged to sort for each user. Users can only read, write, or delete their own documents, in laymen terms if their UID matches the UID field in a document; this circumvents the need to directly filter out documents in the database by user

### Challenges

Working around the TMDB API was the first primary challenge. Our team wanted users to be able to search for movies in addition to being able to filter recommendations by genre and other such parameters, but the functionality for string queries and for filter queries are split into different calls in the API. We had to compromise and use a hybrid approach to fully implement both functionalties.

The other primary challenge was properly configuring Firebase rules for user access. The UID of each user is appended to each favorites or blacklist document which is used to determine user access for read and write access, and it took a great deal of effort to determine how to set up Firebases's rules and the database query function in the entryService file to allow for proper query functionality, siloed by user.

## Credits

Thanks to the Vite, React, TMDB API, and Google's Firebase for making this project possible.

## Images

### Favorites & Search Working

![Favorites & Search Working](./images/search-favorites.png)

### Default Home screen

![Default home screen](./images/default-home.png)

### Home Logged out

![Logged out](./images/logged-out.png)

### Error handling for missing .env variable

![Missing Env Variable](./images/error-handling-for-missing-env.png)