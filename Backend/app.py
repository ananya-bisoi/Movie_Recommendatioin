from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from recommender import recommend
from routes.auth import router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)

@app.get("/")

def home():
    return {"message": "Netflix Recommendation API"}

@app.get("/recommend/{movie_name}")

def get_recommendations(movie_name: str):

    names, posters = recommend(movie_name)

    return {
        "movies": names,
        "posters": posters
    }