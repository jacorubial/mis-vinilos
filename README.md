# Marianoteca

App instalable para llevar una colección de vinilos: colección, deseados, historia de cada disco, recomendaciones y estadísticas. Funciona sin internet una vez abierta.

Los discos y las fotos se guardan solo en el dispositivo de quien la usa. En este repositorio no hay datos personales.

Al cambiar cualquier archivo, correr `python3 armar.py` para que los teléfonos reciban la versión nueva.

Datos: MusicBrainz. Tapas: Cover Art Archive. Historias: Wikipedia (CC BY-SA 4.0). Tipografías: Passion One y Figtree (OFL).

Lectores: ZXing y Tesseract.js (Apache 2.0), en `lib/lectores`. Si se actualizan, cambiar el nombre de su caché en `armar.py`.

`musica.enc` es la canción de fondo, cifrada. La clave no está en el repositorio.
