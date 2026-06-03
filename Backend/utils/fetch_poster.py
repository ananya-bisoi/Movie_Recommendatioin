import requests
import os
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("TMDB_API_KEY")

DEFAULT_POSTER = "https://via.placeholder.com/500x750?text=No+Poster"


def fetch_poster(movie_id):

    try:

        url = f"https://api.themoviedb.org/3/movie/{movie_id}"

        params = {
            "api_key": API_KEY
        }

        response = requests.get(
            url,
            params=params,
            timeout=(0.5,1)
        )
        

        response.raise_for_status()

        data = response.json()

        poster = data.get("poster_path")

        if poster:

            return (
                "https://image.tmdb.org/t/p/w500"
                + poster
            )

        return DEFAULT_POSTER

    except requests.exceptions.Timeout:

        print("TMDB Timeout:",movie_id)

        return DEFAULT_POSTER

    except Exception as e:

        print("Poster Error:",e)

        return DEFAULT_POSTER