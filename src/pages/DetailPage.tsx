import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import LoadingSpinner from '../components/LoadingSpinner'

interface AnimeDetail {
  mal_id: number
  title: string
  title_english: string
  title_japanese: string
  images: {
    jpg: {
      large_image_url: string
    }
  }
  score: number
  rank: number
  popularity: number
  type: string
  episodes: number
  status: string
  aired: {
    string: string
  }
  duration: string
  rating: string
  synopsis: string
  background: string
  genres: Array<{
    name: string
  }>
  studios: Array<{
    name: string
  }>
  producers: Array<{
    name: string
  }>
}

const DetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const [anime, setAnime] = useState<AnimeDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchAnimeDetails = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const response = await fetch(`https://api.jikan.moe/v4/anime/${id}`)
        
        if (!response.ok) {
          throw new Error(`Failed to fetch anime details: ${response.status}`)
        }
        
        const data = await response.json()
        setAnime(data.data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchAnimeDetails()
    }
  }, [id])

  if (loading) {
    return (
      <div className="detail-page">
        <div className="container">
          <LoadingSpinner />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="detail-page">
        <div className="container">
          <div className="error-message">
            <h2>Error</h2>
            <p>{error}</p>
            <Link to="/" className="back-link">← Back to Search</Link>
          </div>
        </div>
      </div>
    )
  }

  if (!anime) {
    return (
      <div className="detail-page">
        <div className="container">
          <div className="error-message">
            <h2>Anime not found</h2>
            <Link to="/" className="back-link">← Back to Search</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="detail-page">
      <div className="container">
        <div className="anime-detail">
          <div className="anime-header">
            <div className="anime-poster">
              <img
                src={anime.images.jpg.large_image_url}
                alt={anime.title}
                loading="lazy"
              />
            </div>
            <div className="anime-info">
              <h1>{anime.title}</h1>
              {anime.title_english && anime.title_english !== anime.title && (
                <h2>{anime.title_english}</h2>
              )}
              {anime.title_japanese && (
                <h3>{anime.title_japanese}</h3>
              )}

              <div className="anime-meta">
                <div className="meta-item">
                  <span className="label">Score:</span>
                  <span className="value score">{anime.score || 'N/A'}</span>
                </div>
                <div className="meta-item">
                  <span className="label">Rank:</span>
                  <span className="value">#{anime.rank || 'N/A'}</span>
                </div>
                <div className="meta-item">
                  <span className="label">Popularity:</span>
                  <span className="value">#{anime.popularity || 'N/A'}</span>
                </div>
                <div className="meta-item">
                  <span className="label">Type:</span>
                  <span className="value">{anime.type}</span>
                </div>
                <div className="meta-item">
                  <span className="label">Episodes:</span>
                  <span className="value">{anime.episodes || 'Unknown'}</span>
                </div>
                <div className="meta-item">
                  <span className="label">Status:</span>
                  <span className="value">{anime.status}</span>
                </div>
                <div className="meta-item">
                  <span className="label">Aired:</span>
                  <span className="value">{anime.aired.string}</span>
                </div>
                <div className="meta-item">
                  <span className="label">Duration:</span>
                  <span className="value">{anime.duration}</span>
                </div>
                <div className="meta-item">
                  <span className="label">Rating:</span>
                  <span className="value">{anime.rating}</span>
                </div>
              </div>

              <div className="anime-genres">
                {anime.genres.map(genre => (
                  <span key={genre.name} className="genre-tag">
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="anime-content">
            <div className="synopsis-section">
              <h3>Synopsis</h3>
              <p>{anime.synopsis || 'No synopsis available.'}</p>
            </div>

            {anime.background && (
              <div className="background-section">
                <h3>Background</h3>
                <p>{anime.background}</p>
              </div>
            )}

            <div className="additional-info">
              <div className="info-column">
                <h4>Studios</h4>
                <div className="info-list">
                  {anime.studios.map(studio => (
                    <span key={studio.name}>{studio.name}</span>
                  ))}
                </div>
              </div>
              
              <div className="info-column">
                <h4>Producers</h4>
                <div className="info-list">
                  {anime.producers.map(producer => (
                    <span key={producer.name}>{producer.name}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DetailPage