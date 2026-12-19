"""python -m unittest server/test_enlaces.py  (sin red: solo reconoce enlaces)"""
import unittest

from enlaces import clean_search, parse_link, search_query, youtube_url


class TestEnlaces(unittest.TestCase):
    def test_youtube(self):
        self.assertEqual(parse_link("https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=10"), ("youtube", "dQw4w9WgXcQ"))
        self.assertEqual(parse_link("https://music.youtube.com/watch?v=dQw4w9WgXcQ&si=abc"), ("youtube", "dQw4w9WgXcQ"))
        self.assertEqual(parse_link("https://youtu.be/dQw4w9WgXcQ?si=x"), ("youtube", "dQw4w9WgXcQ"))
        self.assertEqual(parse_link("https://m.youtube.com/shorts/dQw4w9WgXcQ"), ("youtube", "dQw4w9WgXcQ"))
        self.assertEqual(youtube_url("dQw4w9WgXcQ"), "https://www.youtube.com/watch?v=dQw4w9WgXcQ")

    def test_spotify(self):
        self.assertEqual(parse_link("https://open.spotify.com/track/0yLdNVWF3Srea0uzk55zFn?si=1"), ("spotify", "0yLdNVWF3Srea0uzk55zFn"))
        self.assertEqual(parse_link("https://open.spotify.com/intl-es/track/0yLdNVWF3Srea0uzk55zFn"), ("spotify", "0yLdNVWF3Srea0uzk55zFn"))
        self.assertEqual(parse_link("spotify:track:0yLdNVWF3Srea0uzk55zFn"), ("spotify", "0yLdNVWF3Srea0uzk55zFn"))
        self.assertEqual(parse_link("https://spotify.link/AbCd123"), ("spotify-corto", "https://spotify.link/AbCd123"))

    def test_rechaza(self):
        for bad in [
            "", None, "hola", "file:///etc/passwd", "https://example.com/watch?v=dQw4w9WgXcQ",
            "https://youtube.com.evil.example/watch?v=dQw4w9WgXcQ", "https://notyoutube.com/watch?v=dQw4w9WgXcQ",
            "https://www.youtube.com/watch?v=--exec=calc", "https://www.youtube.com/playlist?list=PL123",
            "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M", "https://user:pw@www.youtube.com/watch?v=dQw4w9WgXcQ",
            "https://www.youtube.com/watch?v=dQw4w9WgXc", "spotify:playlist:37i9dQZF1DXcBWIGoYBM5M",
        ]:
            self.assertIsNone(parse_link(bad), bad)

    def test_busqueda_limpia(self):
        self.assertEqual(search_query("Flowers", "Miley Cyrus"), "ytsearch5:Miley Cyrus Flowers audio")
        self.assertNotIn('"', search_query('Fl"ow\ners', "A"))
        self.assertIsNone(search_query("", ""))

    def test_buscador(self):
        self.assertEqual(clean_search("  Aitana   Mon Amour "), "Aitana Mon Amour")
        self.assertEqual(clean_search("canción de Frozen ¡Suéltalo!"), "canción de Frozen ¡Suéltalo!")
        self.assertEqual(len(clean_search("a" * 300)), 80)
        self.assertEqual(clean_search('ho"la\n\x00<b>'), "ho la b")
        for bad in ["", None, "a", "   ", "--", ":", "- :"]:
            self.assertIsNone(clean_search(bad), bad)
        for odd in ["https://evil.example/x", "ytsearch99:algo", "ytdl:x", "file:/etc", "--exec calc", "-o calc"]:
            q = clean_search(odd)
            self.assertNotIn(":", q, odd)
            self.assertFalse(q.startswith("-"), odd)
        self.assertEqual(clean_search("Frozen: Suéltalo"), "Frozen Suéltalo")
        self.assertNotIn("\n", clean_search("uno\ndos"))


if __name__ == "__main__":
    unittest.main()
