// Selección hecha a mano: artista | título | año | género | por qué | marcas (t: trompeta o vientos, a: argentino) | tapa en Wikimedia
const RECOMENDADOS=`The Specials|Specials|1979|Ska|El debut de la banda que fundó el sello 2 Tone, producido por Elvis Costello.|t|en/9/94/Specials_uk_front.jpg
Madness|One Step Beyond...|1979|Ska|El tema que le da título es una versión de Prince Buster y sigue siendo un himno del género.||en/f/f5/Madness.jpg
The Selecter|Too Much Pressure|1980|Ska|Otra pieza central del sello 2 Tone, con la voz de Pauline Black.||en/1/1e/Toomuchselecter.jpg
The Beat|I Just Can't Stop It|1980|Ska|Ska y pop con el saxo de Saxa, que ya venía tocando desde la época original en Jamaica.|t|en/e/e9/I_Just_Cant_Stop_It.jpg
Bad Manners|Ska 'n' B|1980|Ska|El costado más fiestero de la ola británica, con sección de vientos al frente.|t|en/6/64/Bad_Manners_-_Ska_%27n%27_B.jpg
The Skatalites|Ska Authentic|1964|Ska|La banda que definió el ska jamaiquino, con la trompeta de Johnny "Dizzy" Moore.|t
Prince Buster|Fabulous Greatest Hits|1968|Ska|Los originales que después versionaron las bandas de 2 Tone.|t
Los Fabulosos Cadillacs|Yo te avisé!!|1987|Ska argentino|El segundo disco de los Cadillacs, de su etapa más cercana al ska.|ta
Los Fabulosos Cadillacs|El León|1992|Ska argentino|El momento en que mezclaron el ska con salsa y otros ritmos latinos.|ta|en/4/4f/LFC-El_Leon.jpg
Los Auténticos Decadentes|El milagro argentino|1989|Ska argentino|El debut, con mucho ska y humor.|ta
Dancing Mood|20 minutos|2001|Ska argentino|La orquesta de ska y rocksteady que lidera el trompetista Hugo Lobo.|ta
Fishbone|Truth and Soul|1988|Ska|Ska, funk y metal de Los Ángeles, con vientos y mucha energía.|t|en/5/58/Fishbone_Truth_and_Soul.jpg
Operation Ivy|Energy|1989|Ska punk|El único disco de estudio de una banda clave para todo el ska punk posterior.||en/a/ae/Operation_Ivy_-_Energy_%281989%29.jpg
Rancid|...And Out Come the Wolves|1995|Ska punk|Punk con momentos de ska de dos ex Operation Ivy.||en/0/08/Rancid_-_...And_Out_Come_the_Wolves_cover.jpg
The Mighty Mighty Bosstones|Let's Face It|1997|Ska punk|Incluye "The Impression That I Get", con sus vientos inconfundibles.|t|en/0/0a/Let%27s_Face_It_Bosstones_cover.jpg
Reel Big Fish|Turn the Radio Off|1996|Ska punk|Tercera ola del ska con vientos en primer plano.|t|en/7/74/Reel_Big_Fish_-_Turn_the_Radio_Off_cover.jpg
Ska-P|El vals del obrero|1996|Ska punk|El clásico del ska punk español.|t|en/4/4d/El_Vals_del_Obrero.jpg
Bob Marley & The Wailers|Exodus|1977|Reggae|Grabado en Londres, reúne "Jamming", "One Love" y "Three Little Birds".||en/b/b8/Bob_Marley_and_the_Wailers_-_Exodus.png
Toots & The Maytals|Funky Kingston|1973|Reggae|Toots Hibbert viene de los años del ska y acá lleva el soul al reggae.|t|en/b/bc/Funky_Kingston_cover.jpg
Los Pericos|El ritual de la banana|1987|Reggae|El debut que llevó el reggae a las radios argentinas.|a
Miles Davis|Kind of Blue|1959|Jazz|Trompeta, silencio y espacio. Con Coltrane, Cannonball Adderley y Bill Evans.|t|en/1/10/Miles_Davis_-_Kind_of_Blue_album_cover.jpg
Miles Davis|Sketches of Spain|1960|Jazz|Miles con los arreglos orquestales de Gil Evans, a partir de música española.|t|en/4/4e/Miles_Davis_-_Sketches_of_Spain.png
Lee Morgan|The Sidewinder|1964|Jazz|Un trompetista de Blue Note con un groove que casi se puede bailar.|t|en/e/e2/Lee_Morgan-The_Sidewinder_%28album_cover%29.jpg
Clifford Brown & Max Roach|Clifford Brown & Max Roach|1954|Jazz|Clifford Brown es una referencia obligada para cualquier trompetista.|t|en/0/07/CliffordBrownMaxRoach.jpg
Chet Baker|Chet Baker Sings|1954|Jazz|El sonido íntimo del cool: Chet toca la trompeta y canta con la misma suavidad.|t|en/6/60/Chet_Baker_Sings.jpg
Freddie Hubbard|Red Clay|1970|Jazz|Trompeta potente entre el hard bop y el funk, con Herbie Hancock en teclados.|t|en/f/fa/FreddieHubbard_RedClay.jpg
Art Blakey & The Jazz Messengers|Moanin'|1959|Jazz|Un manual del hard bop, con un Lee Morgan muy joven en trompeta.|t|en/c/cb/Moanin%27_%28Art_Blakey%29.jpg
Ella Fitzgerald & Louis Armstrong|Ella and Louis|1956|Jazz|Dos voces enormes y la trompeta de Satchmo.|t|en/0/0d/Ellaandlouis.jpg
John Coltrane|A Love Supreme|1965|Jazz|Una suite en cuatro partes grabada con su cuarteto clásico.||en/9/9a/John_Coltrane_-_A_Love_Supreme.jpg
Dave Brubeck|Time Out|1959|Jazz|Compases poco comunes y un éxito inesperado: "Take Five".|
Gato Barbieri|Chapter One: Latin America|1973|Jazz|El saxofonista rosarino junta jazz con música y músicos de la región.|ta|en/8/8a/Chapter_one.jpg
Herb Alpert & The Tijuana Brass|Whipped Cream & Other Delights|1965|Pop|Trompetas al frente y una de las tapas más famosas del vinilo.|t|en/d/da/HA_WhippedCream.jpg
Hugh Masekela|The Promise of a Future|1968|Jazz|El trompetista sudafricano de "Grazing in the Grass".|t|en/7/79/Hugh_Masekela_-_The_Promise_of_a_Future.jpg
Chicago|Chicago Transit Authority|1969|Rock|Rock con sección de vientos propia, cuando eso era una rareza.|t|en/0/03/Chicago_Transit_Authority.png
Blood, Sweat & Tears|Blood, Sweat & Tears|1968|Rock|Rock y jazz con metales como protagonistas. Incluye "Spinning Wheel".|t|en/0/0a/BS%26T_cover.jpg
Buena Vista Social Club|Buena Vista Social Club|1997|Son cubano|Grabado en La Habana, con la trompeta de Manuel "Guajiro" Mirabal.|t
Willie Colón & Rubén Blades|Siembra|1978|Salsa|Salsa con historias y trombones. Incluye "Pedro Navaja".|t|en/1/14/Rub%C3%A9n_Blades_%26_Willie_Col%C3%B3n_-_Siembra.png
Pescado Rabioso|Artaud|1973|Rock nacional|En los hechos, un disco solista de Spinetta, con una tapa original de forma irregular.|a|en/6/67/Artaud_album.png
Almendra|Almendra|1969|Rock nacional|El debut con "Muchacha (ojos de papel)" y la tapa dibujada por Spinetta.|a|en/f/f9/Almendra_album_cover.jpg
Invisible|El jardín de los presentes|1976|Rock nacional|Spinetta se acerca al tango, con bandoneón incluido.|a|en/2/20/El_jard%C3%ADn_de_los_presentes.jpg
Luis Alberto Spinetta|Kamikaze|1982|Rock nacional|Casi todo acústico, con "Barro tal vez", que compuso de adolescente.|a
Manal|Manal|1970|Rock nacional|Blues cantado en castellano y con paisaje porteño.|a|https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Manal_-_Manal.jpg/500px-Manal_-_Manal.jpg
Vox Dei|La Biblia|1971|Rock nacional|Una de las primeras obras conceptuales del rock argentino.|a|en/c/c8/Vox_Dei_La_Biblia_Cover.jpg
Sui Generis|Confesiones de invierno|1973|Rock nacional|El segundo disco de Charly García y Nito Mestre.|a|en/8/8b/Confesiones_de_invierno.jpg
Serú Girán|La grasa de las capitales|1979|Rock nacional|Con una tapa que parodia a las revistas de la época.|a|en/5/50/La_Grasa_de_las_Capitales.jpg
Charly García|Clics modernos|1983|Rock nacional|Grabado en Nueva York, cambió el sonido del rock argentino.|a|en/7/73/Clics_modernos.jpg
Charly García|Piano bar|1984|Rock nacional|Grabado casi en vivo, con una banda en la que tocaba Fito Páez.|a
Soda Stereo|Signos|1986|Rock nacional|El disco de "Persiana americana" y "Prófugos".|a|en/5/53/Signos_%28Soda_Stereo%29.jpg
Soda Stereo|Canción animal|1990|Rock nacional|Guitarras al frente y "De música ligera".|a|en/2/2b/SodaStereo_CancionAnimal.jpg
Sumo|Divididos por la felicidad|1985|Rock nacional|Post punk, reggae y Luca Prodan. Incluye "La rubia tarada".|a
Virus|Locura|1985|Rock nacional|Pop elegante y bailable: "Pronta entrega" y "Una luna de miel en la mano".|a
Patricio Rey y sus Redonditos de Ricota|Oktubre|1986|Rock nacional|Incluye "Jijiji" y una tapa icónica de Rocambole.|a|en/8/8f/Oktubre_%281986%29_cover.jpg
Fito Páez|El amor después del amor|1992|Rock nacional|El disco más vendido de la historia del rock argentino.|a|en/d/d1/El_amor_despu%C3%A9s_del_amor.jpg
Astor Piazzolla|Libertango|1974|Tango|Piazzolla lo grabó en Italia, con sonido eléctrico y de fusión.|a
Mercedes Sosa|Mujeres argentinas|1969|Folklore|Obra de Ariel Ramírez y Félix Luna. Incluye "Alfonsina y el mar".|a
Mercedes Sosa|Mercedes Sosa en Argentina|1982|Folklore|Los conciertos en el Teatro Opera, al volver del exilio.|a|en/0/0c/Mercedes_Sosa_en_Argentina.png
Atahualpa Yupanqui|El payador perseguido|1965|Folklore|Un largo relato por milonga con guitarra y voz.|a
The Beatles|Revolver|1966|Rock|Experimentación de estudio y los vientos de "Got to Get You into My Life".|t|en/e/ec/Revolver_%28album_cover%29.jpg
The Beatles|Abbey Road|1969|Rock|El último que grabaron juntos, con el gran medley del lado B.||https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/The_Beatles_Abbey_Road_album_cover.jpg/500px-The_Beatles_Abbey_Road_album_cover.jpg
Pink Floyd|The Dark Side of the Moon|1973|Rock|Pensado para escuchar de corrido y un clásico para probar un equipo.||https://thumb.wikimedia.org/wikipedia/en/thumb/f/f6/The_Dark_Side_of_the_Moon_cover.jpeg/500px-The_Dark_Side_of_the_Moon_cover.jpeg
Led Zeppelin|Led Zeppelin IV|1971|Rock|Una tapa sin nombre ni título, y "Stairway to Heaven" adentro.||https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Zeppelin_IV.jpg/500px-Zeppelin_IV.jpg
Queen|A Night at the Opera|1975|Rock|De "Bohemian Rhapsody" al music hall en un mismo disco.||en/4/4d/Queen_A_Night_At_The_Opera.png
The Rolling Stones|Exile on Main St.|1972|Rock|Rock, blues y góspel con los vientos de Bobby Keys y Jim Price.|t|en/c/ca/ExileMainSt.jpg
The Clash|London Calling|1979|Punk|Punk abierto al reggae, al rockabilly y al ska.|t|en/0/00/TheClashLondonCallingalbumcover.jpg
David Bowie|The Rise and Fall of Ziggy Stardust and the Spiders from Mars|1972|Rock|Bowie inventa un personaje y de paso una época.||en/0/01/ZiggyStardust.jpg
Fleetwood Mac|Rumours|1977|Rock|Grabado mientras se separaban las parejas de la banda.||en/f/fb/FMacRumours.PNG
The Police|Reggatta de Blanc|1979|Rock|Rock con ritmo de reggae. Incluye "Message in a Bottle".||en/a/a9/Police-album-reggattadeblanc.jpg
Talking Heads|Remain in Light|1980|Rock|Ritmos de inspiración africana y producción de Brian Eno.||en/2/2d/TalkingHeadsRemaininLight.jpg
Michael Jackson|Thriller|1982|Pop|Producido por Quincy Jones, que empezó su carrera como trompetista.|t|en/5/55/Michael_Jackson_-_Thriller.png
Stevie Wonder|Songs in the Key of Life|1976|Soul y funk|Incluye "Sir Duke", un homenaje a Duke Ellington con vientos memorables.|t|en/8/8e/Stevie_Wonder_-_Songs_in_the_Key_of_Life_cover.png
Marvin Gaye|What's Going On|1971|Soul y funk|Soul orquestado que se escucha como una sola pieza.||en/8/84/MarvinGayeWhat%27sGoingOnalbumcover.jpg
Aretha Franklin|I Never Loved a Man the Way I Love You|1967|Soul y funk|El disco de "Respect".|t|en/1/15/Aretha_Franklin_%E2%80%93_I_Never_Loved_a_Man_the_Way_I_Love_You.jpg
Otis Redding|Otis Blue|1965|Soul y funk|Grabado en Stax, con los vientos de los Memphis Horns.|t|en/4/45/Otis_Blue.jpg
B.B. King|Live at the Regal|1965|Blues|Uno de los discos en vivo más admirados del blues.|t|en/2/2f/BB_King-Live_at_the_Regal_%28album_cover%29.jpg
Stan Getz & João Gilberto|Getz/Gilberto|1964|Bossa nova|El disco de "The Girl from Ipanema".||en/9/96/Getz-gilberto.jpg`.split('\n').map(l=>{const[artista,titulo,anio,genero,porque,m,tapaUrl='']=l.split('|');return{tapaUrl:tapaUrl&&'https://upload.wikimedia.org/wikipedia/'+tapaUrl,artista,titulo,anio:+anio,genero,porque,t:m.includes('t'),a:m.includes('a')}});
