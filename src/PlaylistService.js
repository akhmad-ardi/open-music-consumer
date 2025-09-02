const { Pool } = require('pg');

class PlaylistService {
  constructor() {
    this._pool = new Pool();
  }

  async getPlaylistSongs(playlistId) {
    const queryPlaylist = {
      text: `SELECT playlists.id, playlists.name 
              FROM playlists
              WHERE playlists.id = $1`,
      values: [playlistId],
    };

    const resultPlaylist = await this._pool.query(queryPlaylist);
    const playlist = resultPlaylist.rows[0];

    const queryPlaylistSong = {
      text: `SELECT * FROM playlist_songs ps 
              INNER JOIN songs ON ps.song_id = songs.id 
              WHERE ps.playlist_id = $1`,
      values: [playlist.id],
    };

    const resultPlaylistSong = await this._pool.query(queryPlaylistSong);

    return {
      playlist: {
        ...playlist,
        songs: resultPlaylistSong.rows.map((song) => ({
          id: song.id,
          title: song.title,
          performer: song.performer,
        })),
      },
    };
  }
}

module.exports = PlaylistService;
