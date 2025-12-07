## Project Title: TBD

# Host Link: https://ock08s0wg4ko8ggccsgcggk0.ashmw.net/

# Team:
Christian Love: Project Manager, front end developer
Daniel Divinsy: Tech Lead, back end developer

# App Target Audience:
some stuff

app demo screenshots goes here

# Tech Highlights
API used: [TMDB movie query API](https://developer.themoviedb.org/reference/). Specifically used was the Search query functionality,
which allows for querying by title, language, and release year, to let the user give general parameters for the query.

Database used: Firebase Firestore. There are two collections stored inside it - a general Favorites collection and a general Blacklist collection. Documents in each collection store relevant data from the API query - movie name, its TMDB ID, its description, and a URL path to its official release poster. An additional field is appended to each document that contains the UID of the user that added it to the collection.

Data is queried directly from each main collection, and the security rules are leveraged to sort for each user. Users can only read, write, or delete documents if their UID matches the UID field in a document; this circumvents the need to directly sort documents in the database by user. 