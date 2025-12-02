import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseQuery = fetchBaseQuery({
  baseUrl: 'https://api.spotify.com/v1',
  prepareHeaders: (headers, { getState }) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

export const spotifyApi = createApi({
  reducerPath: 'spotifyApi',
  baseQuery: baseQuery,
  endpoints: (builder) => ({
    getMe: builder.query({
      query: () => '/me',
    }),
    getTopTracks: builder.query({
      query: (params) => ({
        url: '/me/top/tracks',
        params: {
          time_range: params?.time_range || 'medium_term',
          limit: params?.limit || 20,
        },
      }),
    }),
    getTopArtists: builder.query({
      query: (params) => ({
        url: '/me/top/artists',
        params: {
          time_range: params?.time_range || 'medium_term',
          limit: params?.limit || 20,
        },
      }),
    }),
    getUserPlaylists: builder.query({
      query: (params) => ({
        url: '/me/playlists',
        params: {
          limit: params?.limit || 20,
        },
      }),
    }),
  }),
});

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const {
  useGetMeQuery,
  useGetTopTracksQuery,
  useGetTopArtistsQuery,
  useGetUserPlaylistsQuery,
} = spotifyApi;
