/* =========================================================
   DATOS DE LA APP — aquí se edita TODO el contenido.
   - SONGS: videos de YouTube (id = lo que va después de "v=" en el link)
   - TOPICS: los 24 temas con su vocabulario
   - VERBS: los 50 verbos en grupos de 5
   - WEEKS: plan de 12 semanas
   Para agregar una canción: copia una línea de SONGS, cambia id, título y temas.
   ========================================================= */

/* Canal de Buddy en español: su lista de "subidas" se embebe completa (siempre actualizada) */
const BUDDY = {
  channel: "https://www.youtube.com/@buddy_es/videos",
  uploads: "UUY2hlHCYOYrPfk4blgj-aeQ", // lista con TODOS los videos del canal @buddy_es
};

const SONGS = [
  // ---------- Videos de Buddy.ai (buddy: true) ----------
  { id: "c9q5IR_bN6I", t: "Animales en inglés", ch: "Buddy.ai", buddy: true, topics: ["animales"] },
  { id: "YisxvpHG1Wk", t: "Los animales de la granja (canción)", ch: "Buddy.ai", buddy: true, topics: ["animales"] },
  { id: "EoOaiWkCPvY", t: "Mascotas – Pets song", ch: "Buddy.ai", buddy: true, topics: ["animales", "familia"] },
  { id: "XK-7pv0d_nk", t: "Animales marinos en inglés", ch: "Buddy.ai", buddy: true, topics: ["animales"] },
  { id: "nSBJyZE_-7A", t: "Colores en inglés", ch: "Buddy.ai", buddy: true, topics: ["colores"] },
  { id: "Lg1alDPzQcE", t: "Los números en inglés", ch: "Buddy.ai", buddy: true, topics: ["numeros"] },
  { id: "Nzuzs0yE4is", t: "Frutas en inglés", ch: "Buddy.ai", buddy: true, topics: ["alimentos"] },
  { id: "CxaE8xHcS28", t: "Partes del cuerpo en inglés", ch: "Buddy.ai", buddy: true, topics: ["cuerpo"] },
  { id: "DE7i-b7hEDU", t: "Ropa de invierno en inglés", ch: "Buddy.ai", buddy: true, topics: ["ropa", "clima"] },
  { id: "anXXiUAbxjU", t: "Los días de la semana en inglés", ch: "Buddy.ai", buddy: true, topics: ["tiempo"] },
  { id: "fZ9sOW35YCs", t: "The Alphabet with Buddy (A–F)", ch: "Buddy.ai", buddy: true, topics: ["alfabeto", "lectura"] },
  { id: "t7GioFRKY4E", t: "1 hora de palabras con Buddy", ch: "Buddy.ai", buddy: true, long: true, topics: ["animales", "colores", "alimentos", "ropa"] },
  { id: "fqsWxu5RRW0", t: "Las aventuras de Buddy – Colección #2", ch: "Buddy.ai", buddy: true, long: true, topics: ["saludos"] },
  { id: "BOsMC4mlxzk", t: "El vlog de Buddy", ch: "Buddy.ai", buddy: true, topics: ["saludos"] },

  // ---------- Canciones de otros canales ----------
  // id de YouTube, título, canal, temas (ids de TOPICS)
  { id: "tVlcKp3bWH8", t: "Hello!", ch: "Super Simple Songs", topics: ["saludos", "info", "emociones"] },
  { id: "-0o79IMmAYE", t: "Good Morning Song", ch: "Maple Leaf Learning", topics: ["saludos"] },
  { id: "PraN5ZoSjiY", t: "Bye Bye Goodbye", ch: "Super Simple Songs", topics: ["saludos"] },
  { id: "saDkICxEdgY", t: "Hello Hello + más canciones", ch: "Super Simple Songs", topics: ["saludos", "instrucciones"], long: true },
  { id: "75p-N9YKqNo", t: "The ABC Song", ch: "KidsTV123", topics: ["alfabeto", "lectura", "escritura"] },
  { id: "BELlZKpi1Zs", t: "Phonics Song (sonidos de las letras)", ch: "KidsTV123", topics: ["alfabeto", "lectura"] },
  { id: "D0Ajq682yrA", t: "Number Song 1–20", ch: "The Singing Walrus", topics: ["numeros"] },
  { id: "0TgLtF3PMOc", t: "Count to 100 (¡con ejercicio!)", ch: "Jack Hartmann", topics: ["numeros"] },
  { id: "jYAWf8Y91hA", t: "I See Something Blue", ch: "Super Simple Songs", topics: ["colores"] },
  { id: "TJhfl5vdxp4", t: "The Shape Song #1", ch: "Super Simple Songs", topics: ["figuras"] },
  { id: "yCjJyiqpAuU", t: "Twinkle Twinkle Little Star", ch: "Super Simple Songs", topics: ["figuras"] },
  { id: "WX8HmogNyCY", t: "Head Shoulders Knees & Toes (Speeding Up)", ch: "Super Simple Songs", topics: ["cuerpo", "verbos"] },
  { id: "ZanHgPprl-0", t: "Head Shoulders Knees & Toes (Sing It)", ch: "Super Simple Songs", topics: ["cuerpo"] },
  { id: "eBVqcTEC3zQ", t: "One Little Finger", ch: "Super Simple Songs", topics: ["cuerpo", "ubicacion"] },
  { id: "XqZsoesa55w", t: "Baby Shark (mommy, daddy, grandma…)", ch: "Pinkfong", topics: ["familia"] },
  { id: "_6HzoUcx3eo", t: "Old MacDonald Had A Farm", ch: "Super Simple Songs", topics: ["animales"] },
  { id: "GoSq-yZcJ-4", t: "Walking In The Jungle", ch: "Super Simple Songs", topics: ["animales", "verbos"] },
  { id: "frN3nvhIHUk", t: "Do You Like Broccoli Ice Cream?", ch: "Super Simple Songs", topics: ["alimentos", "preguntas"] },
  { id: "SFE0mMWbA-Y", t: "Clean Up Song", ch: "Super Simple Songs", topics: ["colegio", "casa", "instrucciones"] },
  { id: "-jBfb33_KHU", t: "Put On Your Shoes", ch: "Super Simple Songs", topics: ["ropa"] },
  { id: "KDE6i_ZZkFU", t: "Get Dressed for the Day", ch: "The Singing Walrus", topics: ["ropa", "rutina"] },
  { id: "jdgZFLKRZ0A", t: "Let's Get Dressed", ch: "Fun Kids English", topics: ["ropa"] },
  { id: "KivttwaXQZ4", t: "Feelings Song", ch: "The Singing Walrus", topics: ["emociones"] },
  { id: "l4WNrvVjiTw", t: "If You're Happy", ch: "Super Simple Songs", topics: ["emociones", "verbos"] },
  { id: "eUXkj6j6Ezw", t: "Wake Up! Daily Routines", ch: "Dream English Kids", topics: ["rutina"] },
  { id: "wCio_xVlgQ0", t: "Brush Your Teeth", ch: "Super Simple Songs", topics: ["rutina"] },
  { id: "rD6FRDd9Hew", t: "How's The Weather?", ch: "Super Simple Songs", topics: ["clima", "preguntas"] },
  { id: "36n93jvjkDs", t: "Days of the Week", ch: "Dream English Kids", topics: ["tiempo"] },
  { id: "Fe9bnYRzFvk", t: "Months of the Year", ch: "The Singing Walrus", topics: ["tiempo"] },
  { id: "8ZjpI6fgYSY", t: "Seasons Song", ch: "Have Fun Teaching", topics: ["tiempo", "clima"] },
  { id: "QYerFOnPxu8", t: "In On Under", ch: "Busy Beavers", topics: ["ubicacion"] },
  { id: "Jz6Hhf9dRDM", t: "On, In, Under (Prepositions)", ch: "Songs for Speech", topics: ["ubicacion"] },
];

/* Cada palabra: [inglés, español, dibujo]
   El dibujo puede ser un emoji, un texto corto, "shape:circle" o "prep:in". */
const TOPICS = [
  {
    id: "saludos", n: 1, en: "Greetings", es: "Saludos", icon: "👋", color: "#FF8A65",
    words: [
      ["Hello", "Hola", "👋"], ["Goodbye", "Adiós", "🚪"], ["Good morning", "Buenos días", "🌅"],
      ["Good afternoon", "Buenas tardes", "🌤️"], ["Good night", "Buenas noches", "🌙"],
      ["Please", "Por favor", "🙏"], ["Thank you", "Gracias", "💖"], ["Sorry", "Lo siento", "😔"],
      ["See you later", "Hasta luego", "👀"],
    ],
  },
  {
    id: "info", n: 2, en: "About me", es: "Información personal", icon: "🙋‍♀️", color: "#F06292",
    words: [
      ["My name is…", "Me llamo…", "📛"], ["I am six", "Tengo seis años", "6️⃣"], ["Girl", "Niña", "👧"],
      ["Boy", "Niño", "👦"], ["How are you?", "¿Cómo estás?", "🤔"], ["I'm fine", "Estoy bien", "😊"],
      ["Friend", "Amigo / amiga", "🤝"], ["Birthday", "Cumpleaños", "🎂"], ["Yes", "Sí", "👍"], ["No", "No", "👎"],
    ],
  },
  {
    id: "alfabeto", n: 3, en: "Alphabet", es: "Alfabeto", icon: "🔤", color: "#BA68C8", letters: true,
    words: [
      ["apple", "manzana (A)", "🍎"], ["ball", "pelota (B)", "⚽"], ["cat", "gato (C)", "🐱"], ["dog", "perro (D)", "🐶"],
      ["egg", "huevo (E)", "🥚"], ["fish", "pez (F)", "🐟"], ["grapes", "uvas (G)", "🍇"], ["hat", "sombrero (H)", "🎩"],
      ["ice cream", "helado (I)", "🍦"], ["juice", "jugo (J)", "🧃"], ["kite", "cometa (K)", "🪁"], ["lion", "león (L)", "🦁"],
      ["moon", "luna (M)", "🌙"], ["nose", "nariz (N)", "👃"], ["orange", "naranja (O)", "🍊"], ["pig", "cerdo (P)", "🐷"],
      ["queen", "reina (Q)", "👸"], ["rabbit", "conejo (R)", "🐰"], ["sun", "sol (S)", "☀️"], ["tree", "árbol (T)", "🌳"],
      ["umbrella", "sombrilla (U)", "☂️"], ["violin", "violín (V)", "🎻"], ["watch", "reloj (W)", "⌚"], ["box", "caja (X)", "📦"],
      ["yo-yo", "yoyo (Y)", "🪀"], ["zebra", "cebra (Z)", "🦓"],
    ],
  },
  {
    id: "numeros", n: 4, en: "Numbers", es: "Números", icon: "🔢", color: "#4FC3F7", numbers: true,
    words: [
      ["one", "uno", "1"], ["two", "dos", "2"], ["three", "tres", "3"], ["four", "cuatro", "4"], ["five", "cinco", "5"],
      ["six", "seis", "6"], ["seven", "siete", "7"], ["eight", "ocho", "8"], ["nine", "nueve", "9"], ["ten", "diez", "10"],
      ["eleven", "once", "11"], ["twelve", "doce", "12"], ["thirteen", "trece", "13"], ["fourteen", "catorce", "14"],
      ["fifteen", "quince", "15"], ["sixteen", "dieciséis", "16"], ["seventeen", "diecisiete", "17"], ["eighteen", "dieciocho", "18"],
      ["nineteen", "diecinueve", "19"], ["twenty", "veinte", "20"], ["thirty", "treinta", "30"], ["forty", "cuarenta", "40"],
      ["fifty", "cincuenta", "50"], ["sixty", "sesenta", "60"], ["seventy", "setenta", "70"], ["eighty", "ochenta", "80"],
      ["ninety", "noventa", "90"], ["one hundred", "cien", "100"],
    ],
  },
  {
    id: "colores", n: 5, en: "Colors", es: "Colores", icon: "🎨", color: "#FFB74D",
    words: [
      ["red", "rojo", "🔴"], ["blue", "azul", "🔵"], ["yellow", "amarillo", "🟡"], ["green", "verde", "🟢"],
      ["orange", "naranja", "🟠"], ["purple", "morado", "🟣"], ["pink", "rosado", "🩷"], ["brown", "café", "🟤"],
      ["black", "negro", "⚫"], ["white", "blanco", "⚪"], ["gray", "gris", "🩶"],
    ],
  },
  {
    id: "figuras", n: 6, en: "Shapes", es: "Figuras", icon: "🔷", color: "#4DB6AC",
    words: [
      ["circle", "círculo", "shape:circle"], ["square", "cuadrado", "shape:square"], ["triangle", "triángulo", "shape:triangle"],
      ["rectangle", "rectángulo", "shape:rectangle"], ["star", "estrella", "shape:star"], ["heart", "corazón", "shape:heart"],
      ["oval", "óvalo", "shape:oval"], ["diamond", "rombo", "shape:diamond"],
    ],
  },
  {
    id: "cuerpo", n: 7, en: "My body", es: "Cuerpo", icon: "🧒", color: "#E57373",
    words: [
      ["head", "cabeza", "🙂"], ["eyes", "ojos", "👀"], ["ears", "orejas", "👂"], ["nose", "nariz", "👃"],
      ["mouth", "boca", "👄"], ["hair", "cabello", "💇‍♀️"], ["shoulders", "hombros", "🤷‍♀️"], ["arms", "brazos", "💪"],
      ["hands", "manos", "✋"], ["fingers", "dedos", "☝️"], ["legs", "piernas", "🦵"], ["knees", "rodillas", "🧎‍♀️"],
      ["feet", "pies", "🦶"], ["toes", "dedos del pie", "👣"],
    ],
  },
  {
    id: "familia", n: 8, en: "Family", es: "Familia", icon: "👨‍👩‍👧", color: "#9575CD",
    words: [
      ["mother", "mamá", "👩"], ["father", "papá", "👨"], ["sister", "hermana", "👧"], ["brother", "hermano", "👦"],
      ["baby", "bebé", "👶"], ["grandmother", "abuela", "👵"], ["grandfather", "abuelo", "👴"], ["family", "familia", "👨‍👩‍👧"],
      ["aunt", "tía", "👩‍🦰"], ["uncle", "tío", "👨‍🦱"], ["cousin", "primo / prima", "🧒"], ["pet", "mascota", "🐕"],
    ],
  },
  {
    id: "animales", n: 9, en: "Animals", es: "Animales", icon: "🦁", color: "#AED581",
    words: [
      ["dog", "perro", "🐶"], ["cat", "gato", "🐱"], ["fish", "pez", "🐟"], ["bird", "pájaro", "🐦"], ["rabbit", "conejo", "🐰"],
      ["cow", "vaca", "🐮"], ["pig", "cerdo", "🐷"], ["horse", "caballo", "🐴"], ["duck", "pato", "🦆"], ["sheep", "oveja", "🐑"],
      ["chicken", "gallina", "🐔"], ["lion", "león", "🦁"], ["elephant", "elefante", "🐘"], ["monkey", "mono", "🐵"],
      ["tiger", "tigre", "🐯"], ["giraffe", "jirafa", "🦒"], ["snake", "serpiente", "🐍"], ["bear", "oso", "🐻"],
    ],
  },
  {
    id: "alimentos", n: 10, en: "Food", es: "Alimentos", icon: "🍎", color: "#FF8A80",
    words: [
      ["apple", "manzana", "🍎"], ["banana", "banano", "🍌"], ["orange", "naranja", "🍊"], ["grapes", "uvas", "🍇"],
      ["strawberry", "fresa", "🍓"], ["watermelon", "sandía", "🍉"], ["carrot", "zanahoria", "🥕"], ["tomato", "tomate", "🍅"],
      ["broccoli", "brócoli", "🥦"], ["bread", "pan", "🍞"], ["milk", "leche", "🥛"], ["water", "agua", "💧"],
      ["juice", "jugo", "🧃"], ["egg", "huevo", "🥚"], ["rice", "arroz", "🍚"], ["cheese", "queso", "🧀"],
      ["ice cream", "helado", "🍦"], ["breakfast", "desayuno", "🥣"], ["lunch", "almuerzo", "🍱"], ["dinner", "cena", "🍽️"],
    ],
  },
  {
    id: "colegio", n: 11, en: "School", es: "Colegio", icon: "🏫", color: "#64B5F6",
    words: [
      ["school", "colegio", "🏫"], ["teacher", "profesora", "👩‍🏫"], ["book", "libro", "📕"], ["pencil", "lápiz", "✏️"],
      ["crayon", "crayola", "🖍️"], ["scissors", "tijeras", "✂️"], ["backpack", "maleta", "🎒"], ["notebook", "cuaderno", "📓"],
      ["chair", "silla", "🪑"], ["ruler", "regla", "📏"], ["glue", "pegante", "🧴"], ["eraser", "borrador", "🧽"],
      ["English", "inglés", "🔤"], ["Math", "matemáticas", "➕"], ["Art", "arte", "🎨"], ["Music", "música", "🎵"],
    ],
  },
  {
    id: "casa", n: 12, en: "My house", es: "Casa", icon: "🏠", color: "#A1887F",
    words: [
      ["house", "casa", "🏠"], ["bed", "cama", "🛏️"], ["sofa", "sofá", "🛋️"], ["bathtub", "bañera", "🛁"],
      ["kitchen", "cocina", "🍳"], ["door", "puerta", "🚪"], ["window", "ventana", "🪟"], ["table", "mesa", "🍽️"],
      ["chair", "silla", "🪑"], ["lamp", "lámpara", "💡"], ["TV", "televisor", "📺"], ["clock", "reloj", "🕰️"],
      ["toys", "juguetes", "🧸"], ["garden", "jardín", "🌷"],
    ],
  },
  {
    id: "ropa", n: 13, en: "Clothes", es: "Ropa", icon: "👕", color: "#F48FB1",
    words: [
      ["shirt", "camiseta", "👕"], ["pants", "pantalón", "👖"], ["dress", "vestido", "👗"], ["shoes", "zapatos", "👟"],
      ["socks", "medias", "🧦"], ["hat", "sombrero", "👒"], ["cap", "gorra", "🧢"], ["jacket", "chaqueta", "🧥"],
      ["scarf", "bufanda", "🧣"], ["gloves", "guantes", "🧤"], ["glasses", "gafas", "👓"], ["boots", "botas", "👢"],
      ["bag", "bolso", "👜"],
    ],
  },
  {
    id: "emociones", n: 14, en: "Feelings", es: "Emociones", icon: "😊", color: "#FFD54F",
    words: [
      ["happy", "feliz", "😀"], ["sad", "triste", "😢"], ["angry", "enojada", "😠"], ["scared", "asustada", "😨"],
      ["tired", "cansada", "😴"], ["surprised", "sorprendida", "😲"], ["hungry", "con hambre", "🤤"], ["excited", "emocionada", "🤩"],
      ["silly", "chistosa", "🤪"], ["calm", "tranquila", "😌"], ["sick", "enferma", "🤒"],
    ],
  },
  { id: "verbos", n: 15, en: "Verbs", es: "Verbos", icon: "🏃‍♀️", color: "#81C784", verbs: true, words: [] /* se llena con VERBS */ },
  {
    id: "rutina", n: 16, en: "My day", es: "Acciones cotidianas", icon: "⏰", color: "#7986CB",
    words: [
      ["wake up", "despertarse", "⏰"], ["brush my teeth", "cepillarme los dientes", "🪥"], ["take a shower", "bañarme", "🚿"],
      ["get dressed", "vestirme", "👗"], ["eat breakfast", "desayunar", "🥣"], ["go to school", "ir al colegio", "🏫"],
      ["do homework", "hacer tareas", "📝"], ["play", "jugar", "🧸"], ["wash my hands", "lavarme las manos", "🧼"],
      ["comb my hair", "peinarme", "💇‍♀️"], ["eat dinner", "cenar", "🍽️"], ["go to bed", "ir a dormir", "🛏️"],
    ],
  },
  {
    id: "clima", n: 17, en: "Weather", es: "Clima", icon: "🌦️", color: "#4DD0E1",
    words: [
      ["sunny", "soleado", "☀️"], ["rainy", "lluvioso", "🌧️"], ["cloudy", "nublado", "☁️"], ["windy", "con viento", "🌬️"],
      ["snowy", "nevado", "❄️"], ["stormy", "tormenta", "⛈️"], ["hot", "caliente", "🥵"], ["cold", "frío", "🥶"], ["rainbow", "arcoíris", "🌈"],
    ],
  },
  {
    id: "tiempo", n: 18, en: "Days & time", es: "Tiempo", icon: "📅", color: "#FFAB91",
    words: [
      ["Monday", "lunes", "Lun"], ["Tuesday", "martes", "Mar"], ["Wednesday", "miércoles", "Mié"], ["Thursday", "jueves", "Jue"],
      ["Friday", "viernes", "Vie"], ["Saturday", "sábado", "Sáb"], ["Sunday", "domingo", "Dom"],
      ["January", "enero", "Ene"], ["February", "febrero", "Feb"], ["March", "marzo", "Mzo"], ["April", "abril", "Abr"],
      ["May", "mayo", "May"], ["June", "junio", "Jun"], ["July", "julio", "Jul"], ["August", "agosto", "Ago"],
      ["September", "septiembre", "Sep"], ["October", "octubre", "Oct"], ["November", "noviembre", "Nov"], ["December", "diciembre", "Dic"],
      ["spring", "primavera", "🌸"], ["summer", "verano", "🏖️"], ["autumn", "otoño", "🍂"], ["winter", "invierno", "⛄"],
      ["today", "hoy", "📍"], ["tomorrow", "mañana", "➡️"], ["yesterday", "ayer", "⬅️"],
    ],
  },
  {
    id: "ubicacion", n: 19, en: "Where is it?", es: "Ubicación", icon: "📦", color: "#90A4AE",
    words: [
      ["in", "dentro", "prep:in"], ["on", "encima", "prep:on"], ["under", "debajo", "prep:under"],
      ["next to", "al lado", "prep:next"], ["behind", "detrás", "prep:behind"], ["in front of", "delante", "prep:front"],
      ["between", "entre", "prep:between"], ["above", "arriba de", "prep:above"],
    ],
  },
  {
    id: "descripciones", n: 20, en: "Describing", es: "Descripciones", icon: "🐘", color: "#CE93D8",
    words: [
      ["big", "grande", "🐘"], ["small", "pequeño", "🐭"], ["tall", "alto", "🦒"], ["short", "bajito", "🐧"],
      ["long", "largo", "🐍"], ["fast", "rápido", "🐆"], ["slow", "lento", "🐢"], ["beautiful", "hermoso", "🌺"],
      ["hot", "caliente", "🔥"], ["cold", "frío", "🧊"], ["loud", "ruidoso", "📢"], ["quiet", "silencioso", "🤫"],
      ["new", "nuevo", "✨"], ["old", "viejo", "🏚️"],
    ],
  },
  {
    id: "preguntas", n: 21, en: "Questions", es: "Preguntas", icon: "❓", color: "#FFCC80", qa: true,
    words: [
      ["What?", "¿Qué?", "❓"], ["Who?", "¿Quién?", "🧑"], ["Where?", "¿Dónde?", "📍"], ["When?", "¿Cuándo?", "⏰"],
      ["How?", "¿Cómo?", "🤔"], ["How many?", "¿Cuántos?", "🔢"], ["Why?", "¿Por qué?", "💭"], ["What color?", "¿Qué color?", "🎨"],
    ],
  },
  {
    id: "instrucciones", n: 22, en: "Classroom", es: "Instrucciones", icon: "🙋‍♀️", color: "#80CBC4", simon: true,
    words: [
      ["Stand up", "Ponte de pie", "🧍‍♀️"], ["Sit down", "Siéntate", "🪑"], ["Open your book", "Abre tu libro", "📖"],
      ["Close your book", "Cierra tu libro", "📕"], ["Listen", "Escucha", "👂"], ["Look", "Mira", "👀"],
      ["Raise your hand", "Levanta la mano", "🙋‍♀️"], ["Be quiet", "Silencio", "🤫"], ["Clap your hands", "Aplaude", "👏"],
      ["Come here", "Ven aquí", "👉"], ["Line up", "Haz la fila", "🚶‍♀️"], ["Draw", "Dibuja", "🖍️"], ["Write", "Escribe", "✍️"],
    ],
  },
  {
    id: "lectura", n: 23, en: "Reading", es: "Lectura inicial", icon: "📖", color: "#A5D6A7", letters: true,
    words: [
      ["cat", "gato", "🐱"], ["dog", "perro", "🐶"], ["sun", "sol", "☀️"], ["hat", "sombrero", "🎩"], ["pig", "cerdo", "🐷"],
      ["bed", "cama", "🛏️"], ["cup", "taza", "☕"], ["bus", "bus", "🚌"], ["fox", "zorro", "🦊"], ["box", "caja", "📦"],
      ["bee", "abeja", "🐝"], ["car", "carro", "🚗"], ["red", "rojo", "🔴"], ["ten", "diez", "🔟"],
    ],
  },
  {
    id: "escritura", n: 24, en: "Writing", es: "Escritura", icon: "✏️", color: "#B39DDB", build: true,
    words: [
      ["mom", "mamá", "👩"], ["dad", "papá", "👨"], ["cat", "gato", "🐱"], ["dog", "perro", "🐶"], ["sun", "sol", "☀️"],
      ["six", "seis", "6"], ["red", "rojo", "🔴"], ["blue", "azul", "🔵"], ["ball", "pelota", "⚽"], ["fish", "pez", "🐟"],
    ],
  },
];

/* Los 50 verbos (en grupos de 5) con emoji y frase de ejemplo */
const VERBS = [
  ["be", "ser / estar", "🙋‍♀️", "I am happy."], ["have", "tener", "🎁", "I have a dog."], ["go", "ir", "🚶‍♀️", "I go to school."],
  ["come", "venir", "👉", "Come here!"], ["eat", "comer", "🍽️", "I eat an apple."],
  ["drink", "beber", "🥤", "I drink water."], ["sleep", "dormir", "😴", "I sleep at night."], ["wake up", "despertarse", "⏰", "I wake up early."],
  ["play", "jugar", "🧸", "I play with my toys."], ["run", "correr", "🏃‍♀️", "I run fast."],
  ["walk", "caminar", "🚶", "I walk to the park."], ["jump", "saltar", "🦘", "I jump high."], ["dance", "bailar", "💃", "I dance with mom."],
  ["sing", "cantar", "🎤", "I sing a song."], ["read", "leer", "📖", "I read a book."],
  ["write", "escribir", "✍️", "I write my name."], ["draw", "dibujar", "🖍️", "I draw a cat."], ["paint", "pintar", "🎨", "I paint a flower."],
  ["speak", "hablar", "🗣️", "I speak English."], ["listen", "escuchar", "👂", "I listen to music."],
  ["see", "ver", "👀", "I see a bird."], ["look", "mirar", "🔎", "Look at me!"], ["hear", "oír", "🔔", "I hear a bell."],
  ["say", "decir", "💬", "Say hello!"], ["make", "hacer / crear", "🏗️", "I make a cake."],
  ["do", "hacer", "📝", "I do my homework."], ["open", "abrir", "📂", "Open the door."], ["close", "cerrar", "🚪", "Close the window."],
  ["wash", "lavar", "🧼", "I wash my hands."], ["brush", "cepillar", "🪥", "I brush my teeth."],
  ["cook", "cocinar", "🍳", "Dad cooks rice."], ["help", "ayudar", "🤝", "I help my mom."], ["give", "dar", "🎁", "Give me the ball."],
  ["take", "tomar / llevar", "✋", "Take a pencil."], ["put", "poner", "📥", "Put it on the table."],
  ["get", "obtener", "🏅", "I get a star."], ["like", "gustar", "👍", "I like ice cream."], ["love", "amar", "❤️", "I love my family."],
  ["want", "querer", "🙏", "I want a cookie."], ["need", "necesitar", "🆘", "I need help."],
  ["know", "saber / conocer", "💡", "I know the answer."], ["think", "pensar", "🤔", "I think so."], ["laugh", "reír", "😂", "I laugh a lot."],
  ["cry", "llorar", "😭", "The baby cries."], ["swim", "nadar", "🏊‍♀️", "I swim in the pool."],
  ["climb", "trepar", "🧗‍♀️", "I climb a tree."], ["ride", "montar", "🚲", "I ride my bike."], ["kick", "patear", "⚽", "I kick the ball."],
  ["throw", "lanzar", "🤾‍♀️", "I throw the ball."], ["catch", "atrapar", "🥅", "I catch the ball."],
];
TOPICS.find(t => t.id === "verbos").words = VERBS.map(v => [v[0], v[1], v[2]]);

/* Frases para el juego "Arma la frase" (Escritura) */
const SENTENCES = [
  { w: ["I", "am", "six"], e: "6️⃣", es: "Tengo seis años." },
  { w: ["I", "like", "apples"], e: "🍎", es: "Me gustan las manzanas." },
  { w: ["I", "have", "a", "dog"], e: "🐶", es: "Tengo un perro." },
  { w: ["The", "cat", "is", "black"], e: "🐈‍⬛", es: "El gato es negro." },
  { w: ["The", "sun", "is", "yellow"], e: "☀️", es: "El sol es amarillo." },
  { w: ["I", "can", "jump"], e: "🦘", es: "Puedo saltar." },
  { w: ["I", "love", "my", "mom"], e: "❤️", es: "Amo a mi mamá." },
  { w: ["It", "is", "sunny"], e: "☀️", es: "Está soleado." },
  { w: ["I", "see", "a", "red", "ball"], e: "🔴", es: "Veo una pelota roja." },
  { w: ["I", "eat", "a", "banana"], e: "🍌", es: "Como un banano." },
  { w: ["My", "name", "is", "{name}"], e: "📛", es: "Mi nombre es {name}." },
  { w: ["I", "am", "happy"], e: "😀", es: "Estoy feliz." },
];

/* Preguntas con respuesta (juego "Responde") */
const QA = [
  { q: "What color is the sun?", es: "¿De qué color es el sol?", a: "🟡", opts: ["🟡", "🔵", "🟢", "🔴"] },
  { q: "What color is the grass?", es: "¿De qué color es el pasto?", a: "🟢", opts: ["🟢", "🟣", "🟠", "⚪"] },
  { q: "What animal says moo?", es: "¿Qué animal dice muu?", a: "🐮", opts: ["🐮", "🐶", "🐱", "🐷"] },
  { q: "How many legs does a dog have?", es: "¿Cuántas patas tiene un perro?", a: "4", opts: ["4", "2", "6", "3"] },
  { q: "Where do you sleep?", es: "¿Dónde duermes?", a: "🛏️", opts: ["🛏️", "🚿", "🍳", "🏫"] },
  { q: "Who is your mother's mother?", es: "¿Quién es la mamá de tu mamá?", a: "👵", opts: ["👵", "👶", "👦", "👨"] },
  { q: "What do you drink?", es: "¿Qué bebes?", a: "🥛", opts: ["🥛", "🪑", "👟", "🔑"] },
  { q: "What do you wear on your feet?", es: "¿Qué te pones en los pies?", a: "👟", opts: ["👟", "🧢", "🧤", "👓"] },
  { q: "How is the weather when it rains?", es: "¿Cómo está el clima cuando llueve?", a: "🌧️", opts: ["🌧️", "☀️", "🌈", "🔥"] },
  { q: "What do you use to write?", es: "¿Con qué escribes?", a: "✏️", opts: ["✏️", "🍌", "🧦", "🛁"] },
  { q: "How many fingers on one hand?", es: "¿Cuántos dedos hay en una mano?", a: "5", opts: ["5", "10", "3", "8"] },
  { q: "What animal is very big and gray?", es: "¿Qué animal es muy grande y gris?", a: "🐘", opts: ["🐘", "🐭", "🐦", "🐟"] },
  { q: "How do you feel on your birthday?", es: "¿Cómo te sientes en tu cumpleaños?", a: "🤩", opts: ["🤩", "😢", "😠", "🤒"] },
  { q: "What do you see at night?", es: "¿Qué ves en la noche?", a: "🌙", opts: ["🌙", "☀️", "🌈", "🌤️"] },
];

/* Plan de 12 semanas (del documento de refuerzo) */
const WEEKS = [
  { n: 1, cycle: 1, title: "Greetings, alphabet, spelling", goal: "Decir su nombre y deletrearlo", topics: ["saludos", "info", "alfabeto"] },
  { n: 2, cycle: 1, title: "Numbers, colors, shapes", goal: "Reconocer y nombrar números, colores y figuras", topics: ["numeros", "colores", "figuras"] },
  { n: 3, cycle: 1, title: "Body parts, face, senses", goal: "Identificar las partes de su cuerpo", topics: ["cuerpo"] },
  { n: 4, cycle: 1, title: "Family, personal information", goal: "Presentar a su familia", topics: ["familia", "info"] },
  { n: 5, cycle: 2, title: "Animals, food, fruits", goal: "Nombrar animales y alimentos", topics: ["animales", "alimentos"] },
  { n: 6, cycle: 2, title: "School, home, toys", goal: "Identificar objetos de su entorno", topics: ["colegio", "casa"] },
  { n: 7, cycle: 2, title: "Clothes, weather, seasons", goal: "Describir lo que lleva puesto y el clima", topics: ["ropa", "clima", "tiempo"] },
  { n: 8, cycle: 2, title: "Feelings, adjectives, positions", goal: "Expresar emociones y describir objetos", topics: ["emociones", "descripciones", "ubicacion"] },
  { n: 9, cycle: 3, title: "Action verbs I", goal: "Reconocer y utilizar verbos", topics: ["verbos"], verbGroups: [0, 1, 2, 3, 4] },
  { n: 10, cycle: 3, title: "Action verbs II, daily routines", goal: "Describir actividades cotidianas", topics: ["verbos", "rutina"], verbGroups: [5, 6, 7, 8, 9] },
  { n: 11, cycle: 3, title: "Questions, instructions, sentences", goal: "Responder preguntas sencillas", topics: ["preguntas", "instrucciones", "escritura"] },
  { n: 12, cycle: 3, title: "Reading, spelling, review", goal: "Leer, escribir y presentar lo aprendido", topics: ["lectura", "escritura", "alfabeto"] },
];
const CYCLES = { 1: "Fundamentos", 2: "Vocabulario cotidiano", 3: "Comunicación" };

/* Rutina sugerida de 20–25 min para cada día de la semana */
const DAY_PLAN = [
  { d: "Día 1", what: "🃏 Tarjetas: escuchar y repetir cada palabra", game: "cards" },
  { d: "Día 2", what: "🎵 Canción del tema + 👂 Escucha y toca", game: "listen" },
  { d: "Día 3", what: "🧠 Memoria + 📖 Lee y elige", game: "memory" },
  { d: "Día 4", what: "🔡 Deletrea / 🎤 Dilo en voz alta", game: "spell" },
  { d: "Día 5", what: "⭐ Repaso divertido + canción en el TV", game: "listen" },
];

/* Stickers que se desbloquean cada 10 estrellas */
const STICKERS = ["🦄", "🐬", "🌈", "🍩", "🚀", "🦋", "🐼", "🍓", "🎈", "👑", "🐙", "🌻", "🦖", "🧁", "🐝", "🌟", "🐧", "🎠", "🍉", "🦜", "🏰", "🐨", "🪐", "🎀", "🐳", "🌮", "🧸", "🦩", "🍭", "🏆"];

/* Juegos web gratuitos externos (se abren en otra pestaña) */
const EXTERNAL = [
  { name: "LearnEnglish Kids (British Council)", url: "https://learnenglishkids.britishcouncil.org/", desc: "Juegos, canciones e historias gratis del British Council." },
  { name: "Lingokids — canciones gratis", url: "https://lingokids.com/english-for-kids/songs", desc: "Letras y videos de canciones infantiles en inglés." },
  { name: "Super Simple (canal)", url: "https://www.youtube.com/@SuperSimpleSongs", desc: "El canal de muchas de las canciones de la app." },
  { name: "Starfall ABCs", url: "https://www.starfall.com/h/abcs/", desc: "Letras y sonidos (la parte gratis basta para empezar)." },
];
