import React from 'react'
import { Link } from 'react-router-dom'

interface Anime {
  mal_id: number
  title: string
  images: {
    jpg: {
      image_url: string
      large_image_url: string
    }
  }
  score: number
  type: string
  episodes: number
  genres: Array<{
    mal_id: number
    name: string
  }>
}

interface AnimeGridProps {
  animeList: Anime[]
}

const AnimeGrid: React.FC<AnimeGridProps> = ({ animeList }) => {
  return (
    <div className="anime-grid">
      {animeList.map((anime) => (
        <Link
          key={anime.mal_id}
          to={`/anime/${anime.mal_id}`}
          className="anime-card"
        >
          <div className="anime-image">
            <img
              src={anime.images.jpg.large_image_url}
              alt={anime.title}
              loading="lazy"
            />
            <div className="anime-score">
              {anime.score ? `⭐ ${anime.score}` : 'N/A'}
            </div>
          </div>
          <div className="anime-content">
            <h3 className="anime-title">{anime.title}</h3>
            <div className="anime-meta">
              <span className="anime-type">{anime.type}</span>
              <span className="anime-episodes">
                {anime.episodes ? `${anime.episodes} eps` : 'Unknown'}
              </span>
            </div>
            <div className="anime-genres">
              {anime.genres.slice(0, 3).map(genre => (
                <span key={genre.mal_id} className="genre-tag small">
                  {genre.name}
                </span>
              ))}
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default AnimeGrid