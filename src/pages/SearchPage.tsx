import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '../store'
import { setQuery, searchAnime } from '../store/searchSlice'
import { useDebounce } from '../hooks/useDebounce'
import SearchBar from '../components/SearchBar'
import AnimeGrid from '../components/AnimeGrid'
import Pagination from '../components/Pagination'
import LoadingSpinner from '../components/LoadingSpinner'

const SearchPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { query, results, loading, error, pagination } = useSelector(
    (state: RootState) => state.search
  )
  
  const [currentPage, setCurrentPage] = useState(1)
  const debouncedQuery = useDebounce(query, 250)

  useEffect(() => {
    if (debouncedQuery) {
      dispatch(searchAnime({ query: debouncedQuery, page: currentPage }))
    }
  }, [debouncedQuery, currentPage, dispatch])

  const handleSearch = (newQuery: string) => {
    dispatch(setQuery(newQuery))
    setCurrentPage(1)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="search-page">
      <div className="container">
        <div className="search-header">
          <h1>Discover Anime</h1>
          <p>Search through thousands of anime series</p>
        </div>

        <SearchBar value={query} onChange={handleSearch} />

        {loading && <LoadingSpinner />}

        {error && !loading && (
          <div className="error-message">
            <p>Error: {error}</p>
          </div>
        )}

        {!loading && !error && debouncedQuery && results.length === 0 && (
          <div className="empty-state">
            <p>No anime found for "{debouncedQuery}"</p>
          </div>
        )}

        {!loading && !error && results.length > 0 && (
          <>
            <div className="results-info">
              <p>Found {pagination.total} results for "{debouncedQuery}"</p>
            </div>
            <AnimeGrid animeList={results} />
            <Pagination
              currentPage={currentPage}
              totalPages={pagination.lastVisiblePage}
              onPageChange={handlePageChange}
            />
          </>
        )}

        {!loading && !error && !debouncedQuery && (
          <div className="welcome-state">
            <div className="welcome-content">
              <h2>Welcome to Anime Search</h2>
              <p>Start typing to search for your favorite anime series</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchPage