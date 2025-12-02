/* eslint-disable no-shadow */
// NOTE: This token has expired (valid Dec 2023 - Dec 2024)
// To get a new token:
// 1. Go to https://app.videosdk.live/
// 2. Sign up or login
// 3. Go to API Keys section
// 4. Generate a new token
// 5. Replace the token below
export const token =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhcGlrZXkiOiI0NGU5NTg2ZC0zMGIxLTQyMTUtODE3NS02OGU4NjBiNjg5YzIiLCJwZXJtaXNzaW9ucyI6WyJhbGxvd19qb2luIl0sInJvbGVzIjpbInJ0YyJdLCJpYXQiOjE3NjQ2OTU5OTgsImV4cCI6MTkyMjQ4Mzk5OH0.ev3iIl9bMDVlnze5jxaUaWwEaHSq8pPX2lomPHFpZsM';

// API call to create meeting
export const createMeeting = async ({ token }) => {
  try {
    const res = await fetch('https://api.videosdk.live/v2/rooms', {
      method: 'POST',
      headers: {
        authorization: `${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}),
    });

    if (!res.ok) {
      const error = await res.json();
      console.error('Failed to create meeting:', error);
      throw new Error('Failed to create meeting. Please check your API token.');
    }

    const { roomId } = await res.json();
    return roomId;
  } catch (error) {
    console.error('Error creating meeting:', error);
    throw error;
  }
};
