import pickle
from fuzzywuzzy import process
from utils.fetch_poster import fetch_poster

new_movies = pickle.load(open('new_movies.pkl', 'rb'))
similarity = pickle.load(open('similarity.pkl', 'rb'))

def recommend(movie):

    movie_titles = new_movies['title'].tolist()

    # Find closest movie title match
    match = process.extractOne(movie, movie_titles)

    if not match:
        return [], []

    matched_movie = match[0]

    print("Matched Movie:", matched_movie)

    movie_index = new_movies[
        new_movies['title'] == matched_movie
    ].index[0]

    distances = similarity[movie_index]

    movie_list = sorted(
        list(enumerate(distances)),
        reverse=True,
        key=lambda x: x[1]
    )[1:11]

    recommended_movies = []
    recommended_posters = []

    for i in movie_list:

        movie_id = new_movies.iloc[i[0]].movie_id

        recommended_movies.append(
            new_movies.iloc[i[0]].title
        )

        recommended_posters.append(
            fetch_poster(movie_id)
        )

    return recommended_movies, recommended_posters