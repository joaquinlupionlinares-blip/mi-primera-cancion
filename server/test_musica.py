"""python -m unittest test_musica.py  (sin red: solo el orden y los filtros del buscador)"""
import unittest

from musica import rank_songs


def song(vid, title, artist, secs=200, album="Álbum", explicit=False, thumb="https://lh3.googleusercontent.com/abc=w120-h120"):
    return {"videoId": vid, "title": title, "artists": [{"name": artist}], "album": {"name": album}, "duration_seconds": secs,
            "isExplicit": explicit, "thumbnails": [{"url": thumb}]}


class TestMusica(unittest.TestCase):
    def test_quita_lo_que_no_sirve(self):
        r = rank_songs([
            song("aaaaaaaaaaa", "Soltera", "Karaoke Pro"),            # sin voz
            song("bbbbbbbbbbb", "Soltera (Instrumental)", "Shakira"),  # sin voz
            song("ccccccccccc", "Soltera", "Shakira", explicit=True),  # explícita
            song("ddddddddddd", "Soltera", "Shakira", secs=12),        # demasiado corta
            song("eeeeeeeeeee", "Soltera", "Shakira", secs=4000),      # demasiado larga
            song("bad id", "Soltera", "Shakira"),                      # identificador raro
            song("fffffffffff", "Soltera", "Shakira"),
        ], "soltera shakira")
        self.assertEqual([x["id"] for x in r], ["fffffffffff"])
        self.assertEqual(r[0]["artista"], "Shakira")
        self.assertEqual(r[0]["fuente"], "ytmusic")

    def test_artista_de_verdad(self):
        r = rank_songs([
            song("aaaaaaaaaaa", "Soltera (8-Bit Shakira Emulation)", "8-Bit Arcade"),
            song("bbbbbbbbbbb", "Soltera", "Malparidas"),
            song("ccccccccccc", "Soltera", "Shakira"),
        ], "soltera shakira")
        self.assertEqual([x["id"] for x in r], ["ccccccccccc", "bbbbbbbbbbb"])

    def test_original_delante(self):
        r = rank_songs([
            song("aaaaaaaaaaa", "Despacito (Remix)", "Luis Fonsi"),
            song("bbbbbbbbbbb", "Otra canción", "Alguien"),
            song("ccccccccccc", "Despacito", "Luis Fonsi"),
        ], "despacito")
        self.assertEqual(r[0]["id"], "ccccccccccc")
        self.assertEqual(r[-1]["id"], "bbbbbbbbbbb")

    def test_sin_repetidas_y_limite(self):
        many = [song(f"{i:011d}", f"Canción {i}", "Grupo") for i in range(10)]
        dup = [song("aaaaaaaaaaa", "La Vaca Lola", "Toy Cantando"), song("bbbbbbbbbbb", "La vaca lola", "Toy Cantando")]
        self.assertEqual(len(rank_songs(dup, "la vaca lola")), 1)
        self.assertEqual(len(rank_songs(many, "cancion")), 6)

    def test_portada_segura(self):
        ok = rank_songs([song("aaaaaaaaaaa", "A b", "C", thumb="https://lh3.googleusercontent.com/x_y-z=w120-h120")], "a b")
        bad = rank_songs([song("aaaaaaaaaaa", "A b", "C", thumb="https://evil.example/x.png")], "a b")
        js = rank_songs([song("aaaaaaaaaaa", "A b", "C", thumb="javascript:alert(1)")], "a b")
        self.assertTrue(ok[0]["portada"].startswith("https://lh3.googleusercontent.com/"))
        self.assertEqual(bad[0]["portada"], "")
        self.assertEqual(js[0]["portada"], "")


if __name__ == "__main__":
    unittest.main()
