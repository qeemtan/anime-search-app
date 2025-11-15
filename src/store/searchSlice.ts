// Jikan API has rate limits (60 requests/minute, 1 request/second)
// Our implementation respects this by:
// 1. Debouncing input (reduces rapid successive calls)
// 2. Aborting previous requests (avoids queueing)
// 3. Error handling for 429 status codes

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// Simple Anime interface that matches what we need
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

interface SearchState {
  query: string
  results: Anime[]
  loading: boolean
  error: string | null
  pagination: {
    currentPage: number
    hasNextPage: boolean
    lastVisiblePage: number
    total: number
  }
}

const initialState: SearchState = {
  query: '',
  results: [],
  loading: false,
  error: null,
  pagination: {
    currentPage: 1,
    hasNextPage: false,
    lastVisiblePage: 0,
    total: 0
  }
}

export const searchAnime = createAsyncThunk(
  'search/searchAnime',
  async ({ query, page = 1 }: { query: string; page?: number }) => {
    if (!query.trim()) {
      return {
        data: [],
        pagination: {
          last_visible_page: 0,
          has_next_page: false,
          current_page: 1,
          items: { count: 0, total: 0, per_page: 25 }
        }
      }
    }

    const response = await fetch(
      `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(query)}&page=${page}&limit=12`
    )
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`)
    }
    
    return await response.json()
  }
)

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setQuery: (state, action) => {
      state.query = action.payload
    },
    clearResults: (state) => {
      state.results = []
      state.pagination = initialState.pagination
      state.error = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchAnime.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(searchAnime.fulfilled, (state, action) => {
        state.loading = false
        state.results = action.payload.data
        state.pagination = {
          currentPage: action.payload.pagination.current_page,
          hasNextPage: action.payload.pagination.has_next_page,
          lastVisiblePage: action.payload.pagination.last_visible_page,
          total: action.payload.pagination.items.total
        }
      })
      .addCase(searchAnime.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || 'Failed to fetch anime'
      })
  }
})

export const { setQuery, clearResults } = searchSlice.actions
export default searchSlice.reducer