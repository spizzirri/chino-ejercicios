// Teoría por unidad de 《新HSK教程 1》 (New HSK Course 1). El pinyin de ejemplos y diálogos se genera con scripts/pinyin.js.
// lecciones: 3 escenas/temas del libro (claves = palabras que se practican en esa lección). La Lección 4 (lectura) se agrega sola.
// vocab: [hanzi, pinyin, significado]; gramatica: { titulo, explicacion, estructura, ejemplos: [[hanzi, es]] };
// dialogos: { titulo, contexto, lineas: [[hablante, hanzi, es]] }
const T = {};
T[1] = {
  objetivos: [
    "Saludar con 你好 y, con respeto, con 您好.",
    "Saludar a un grupo con 大家 y 们.",
    "Agradecer (谢谢), responder (不客气) y despedirte (再见).",
  ],
  lecciones: [
    {
      titulo: "Saludar: 你好 y 您好",
      descripcion:
        "Saludo básico, el 您 de respeto y saludar por nombre o cargo (王老师).",
      claves: "你好 您好 您 你 好 王 老师 小语 AI",
    },
    {
      titulo: "Saludos en el aula",
      descripcion:
        "大家好, 同学们 y 学生: cómo se saludan el profe y los alumnos.",
      claves: "大家 们 学生 同学 同学们 你们 大家好",
    },
    {
      titulo: "Gracias y chau",
      descripcion: "谢谢 / 不客气 y despedirse con 再见.",
      claves: "谢谢 不客气 再见 再",
    },
  ],
  vocab: [
    ["你", "nǐ", "vos, tú"],
    ["好", "hǎo", "bien, bueno"],
    ["你好", "nǐ hǎo", "hola"],
    ["您", "nín", "usted (respeto)"],
    ["老师", "lǎoshī", "profesor/a"],
    ["大家", "dàjiā", "todos"],
    ["们", "men", "sufijo de plural (personas)"],
    ["学生", "xuésheng", "alumno, estudiante"],
    ["同学", "tóngxué", "compañero de clase"],
    ["谢谢", "xièxie", "gracias"],
    ["不客气", "bú kèqi", "de nada"],
    ["再见", "zàijiàn", "chau, hasta luego"],
    ["王", "Wáng", "Wang (apellido)"],
    ["小语", "Xiǎoyǔ", "Xiaoyu (la asistente AI del libro)"],
  ],
  gramatica: [
    {
      titulo: "Nota · Saludo: nombre o cargo + 你好/您好",
      explicacion:
        "La Unidad 1 no tiene 小语讲堂: el foco es la pronunciación y los saludos. Para saludar a alguien decís primero a quién (nombre o cargo) y después 你好. Con el profe o gente mayor usás 您好.",
      estructura: "Nombre / cargo + 你好 / 您好",
      ejemplos: [
        ["小语，你好！", "¡Hola, Xiaoyu!"],
        ["王老师，您好！", "¡Hola, profe Wang! (con respeto)"],
        ["老师好！", "¡Hola, profe!"],
      ],
    },
    {
      titulo: "Nota · 们: plural de personas",
      explicacion:
        "们 se pega a pronombres y a palabras de personas para hacerlas plural. No se usa con cosas.",
      estructura: "你 / 同学 / 学生 + 们",
      ejemplos: [
        ["你们好！", "¡Hola a ustedes!"],
        ["同学们好！", "¡Hola, chicos!"],
        ["学生们：老师好！", "Los alumnos: ¡Hola, profe!"],
      ],
    },
    {
      titulo: "Nota · Tonos de 不 en 不客气",
      explicacion:
        "不 es bù (4.º tono), pero antes de otro 4.º tono cambia a 2.º: 不客气 se dice bú kèqi. Es la respuesta a 谢谢.",
      estructura: "谢谢 → 不客气",
      ejemplos: [
        ["谢谢！不客气！", "¡Gracias! ¡De nada!"],
        ["谢谢老师！", "¡Gracias, profe!"],
      ],
    },
  ],
  dialogos: [
    {
      titulo: "Hola, Xiaoyu",
      contexto: "En la oficina, el profe Wang saluda a la asistente AI Xiaoyu.",
      lineas: [
        ["王老师", "小语，你好！", "¡Hola, Xiaoyu!"],
        ["小语", "王老师，您好！", "¡Hola, profe Wang!"],
      ],
    },
    {
      titulo: "En el aula",
      contexto: "El profe Wang entra al aula con Xiaoyu.",
      lineas: [
        ["王老师", "大家好！", "¡Hola a todos!"],
        ["学生们", "老师，您好！", "¡Hola, profe!"],
        ["小语", "同学们好！", "¡Hola, chicos!"],
      ],
    },
    {
      titulo: "Gracias y chau",
      contexto: "Termina la clase.",
      lineas: [
        ["学生们", "谢谢小语！", "¡Gracias, Xiaoyu!"],
        ["小语", "不客气！", "¡De nada!"],
        ["王老师", "同学们，再见！", "¡Chau, chicos!"],
        ["学生们", "老师，再见！", "¡Chau, profe!"],
      ],
    },
  ],
};
T[2] = {
  objetivos: [
    "Preguntar y decir el nombre con 叫 y 什么.",
    "Pedir perdón (对不起) y responder (没关系 / 没事).",
    "Presentarte y decir «mucho gusto».",
    "Entender el orden básico de la oración china.",
  ],
  lecciones: [
    {
      titulo: "¿Cómo te llamás?",
      descripcion: "请问, 叫, 什么, 名字: preguntar y decir el nombre.",
      claves: "请问 叫 什么 名字 我 陈天中 王一飞",
    },
    {
      titulo: "Perdón, no soy Annie",
      descripcion: "是 / 不是, 对不起 y 没关系 / 没事.",
      claves: "是 不 不是 对不起 没关系 没事 安妮 白家月",
    },
    {
      titulo: "Mucho gusto",
      descripcion: "很高兴认识你 y 也: la primera vez que te conocen.",
      claves: "很 高兴 认识 也 李文",
    },
  ],
  vocab: [
    ["请问", "qǐngwèn", "disculpá, una pregunta"],
    ["叫", "jiào", "llamarse"],
    ["什么", "shénme", "qué"],
    ["名字", "míngzi", "nombre"],
    ["我", "wǒ", "yo"],
    ["是", "shì", "ser"],
    ["不", "bù", "no"],
    ["对不起", "duìbuqǐ", "perdón"],
    ["没关系", "méi guānxi", "no pasa nada"],
    ["没事", "méishì", "no hay problema"],
    ["很", "hěn", "muy"],
    ["高兴", "gāoxìng", "contento"],
    ["认识", "rènshi", "conocer (a alguien)"],
    ["也", "yě", "también"],
    ["陈天中", "Chén Tiānzhōng", "Chen Tianzhong"],
    ["白家月", "Bái Jiāyuè", "Bai Jiayue"],
    ["安妮", "Ānní", "Annie"],
    ["李文", "Lǐ Wén", "Li Wen"],
    ["王一飞", "Wáng Yīfēi", "Wang Yifei (el profe Wang)"],
  ],
  gramatica: [
    {
      titulo: "小语讲堂 · Orden básico de la oración",
      explicacion:
        "El chino no conjuga verbos: el orden lo es todo. Va sujeto + verbo + objeto, como en castellano, pero las palabras de pregunta (什么) quedan en el lugar de la respuesta.",
      estructura: "Sujeto + Verbo + Objeto",
      ejemplos: [
        ["我叫李文。", "Me llamo Li Wen."],
        ["你叫什么名字？", "¿Cómo te llamás? (lit. vos llamarte qué nombre)"],
        ["我是白家月。", "Soy Bai Jiayue."],
      ],
    },
    {
      titulo: "Nota · Negar con 不",
      explicacion: "不 va siempre antes del verbo o adjetivo que niega.",
      estructura: "Sujeto + 不 + Verbo",
      ejemplos: [
        ["我不是安妮。", "No soy Annie."],
        ["我不叫李文。", "No me llamo Li Wen."],
      ],
    },
    {
      titulo: "Nota · 也 y 很 van antes del verbo/adjetivo",
      explicacion:
        "也 (también) y 很 (muy) se ponen después del sujeto y antes de lo que modifican.",
      estructura: "Sujeto + 也 + 很 + Adjetivo",
      ejemplos: [
        ["很高兴认识你。", "Mucho gusto en conocerte."],
        ["认识你我也很高兴。", "Yo también estoy contento de conocerte."],
      ],
    },
  ],
  dialogos: [
    {
      titulo: "¿Cómo te llamás?",
      contexto:
        "En clase, el profe Wang le pregunta el nombre a un alumno nuevo.",
      lineas: [
        ["王一飞", "请问，你叫什么名字？", "Disculpá, ¿cómo te llamás?"],
        ["陈天中", "我叫陈天中。", "Me llamo Chen Tianzhong."],
      ],
    },
    {
      titulo: "No soy Annie",
      contexto: "Chen Tianzhong confunde a Bai Jiayue con Annie.",
      lineas: [
        ["陈天中", "你好，安妮！", "¡Hola, Annie!"],
        [
          "白家月",
          "你好，陈天中！我不是安妮，我是白家月。",
          "¡Hola, Chen Tianzhong! No soy Annie, soy Bai Jiayue.",
        ],
        ["陈天中", "对不起！", "¡Perdón!"],
        ["白家月", "没关系！", "¡No pasa nada!"],
      ],
    },
    {
      titulo: "Mucho gusto",
      contexto: "En el campus, Li Wen y Bai Jiayue se conocen.",
      lineas: [
        ["李文", "你好！我叫李文。", "¡Hola! Me llamo Li Wen."],
        ["白家月", "你好！我叫白家月。", "¡Hola! Me llamo Bai Jiayue."],
        ["李文", "很高兴认识你。", "Mucho gusto en conocerte."],
        [
          "白家月",
          "认识你我也很高兴。",
          "Yo también estoy contenta de conocerte.",
        ],
      ],
    },
  ],
};
T[3] = {
  objetivos: [
    "Decir tu nacionalidad con 是 (A 是 B).",
    "Marcar posesión con 的 y preguntar «¿quién?» con 谁.",
    "Hacer preguntas de sí o no con 吗.",
    "Charlar por teléfono: 喂, 忙, 想.",
  ],
  lecciones: [
    {
      titulo: "¿De dónde sos?",
      descripcion: "Oraciones con 是 y nacionalidades: 中国人, 法国人, 中文.",
      claves: "中国 中国人 人 法国 法国人 中文 是",
    },
    {
      titulo: "¿Quién es?",
      descripcion:
        "这是谁？, 的 de posesión y 哪国人 con la novia de Chen Tianzhong.",
      claves: "的 这 谁 女朋友 哪 国 泰国 泰国人 她 他 哪国人",
    },
    {
      titulo: "Llamada familiar",
      descripcion: "喂, 吗, 还, 忙 y 想: Wang Yixue llama a su hermano.",
      claves: "吗 喂 姐姐 工作 还 忙 对 我们 想 王一雪",
    },
  ],
  vocab: [
    ["中国", "Zhōngguó", "China"],
    ["人", "rén", "persona"],
    ["法国", "Fǎguó", "Francia"],
    ["中文", "Zhōngwén", "idioma chino"],
    ["的", "de", "partícula de posesión"],
    ["吗", "ma", "partícula de pregunta sí/no"],
    ["这", "zhè", "este, esto"],
    ["谁", "shéi", "quién"],
    ["女朋友", "nǚpéngyou", "novia"],
    ["哪", "nǎ", "cuál, qué"],
    ["国", "guó", "país"],
    ["泰国", "Tàiguó", "Tailandia"],
    ["她", "tā", "ella"],
    ["他", "tā", "él"],
    ["喂", "wéi", "¿hola? (al teléfono)"],
    ["姐姐", "jiějie", "hermana mayor"],
    ["工作", "gōngzuò", "trabajo; trabajar"],
    ["还", "hái", "todavía"],
    ["忙", "máng", "ocupado"],
    ["对", "duì", "correcto, sí"],
    ["我们", "wǒmen", "nosotros"],
    ["想", "xiǎng", "extrañar; pensar"],
    ["王一雪", "Wáng Yīxuě", "Wang Yixue"],
  ],
  gramatica: [
    {
      titulo: "小语讲堂 · Oraciones con 是",
      explicacion:
        "是 une dos sustantivos: dice qué es algo o a qué grupo pertenece. Se niega con 不是.",
      estructura: "A + 是 + B  ·  A + 不是 + B",
      ejemplos: [
        ["我是中国人。", "Soy chino."],
        ["白家月是法国人。", "Bai Jiayue es francesa."],
        ["他不是老师。", "Él no es profesor."],
      ],
    },
    {
      titulo: "小语讲堂 · La partícula 的",
      explicacion:
        "的 marca posesión, como el «de» castellano pero al revés: primero el dueño. Con familia, pareja o grupos cercanos se puede omitir (我姐姐, 你女朋友).",
      estructura: "Dueño + 的 + Cosa/Persona",
      ejemplos: [
        ["这是我的女朋友。", "Esta es mi novia."],
        ["我的中文老师是中国人。", "Mi profe de chino es chino."],
        ["你女朋友是哪国人？", "¿De qué país es tu novia?"],
      ],
    },
    {
      titulo: "小语讲堂 · Preguntas con 吗",
      explicacion:
        "Agregás 吗 al final de una afirmación y se vuelve pregunta de sí o no. El orden no cambia.",
      estructura: "Afirmación + 吗？",
      ejemplos: [
        ["你是中国人吗？", "¿Sos chino?"],
        ["你工作还忙吗？", "¿Seguís con mucho trabajo?"],
        ["她是你的老师吗？", "¿Ella es tu profe?"],
      ],
    },
  ],
  dialogos: [
    {
      titulo: "¿De dónde sos?",
      contexto: "Li Wen y Bai Jiayue hablan de sus países.",
      lineas: [
        ["李文", "我是中国人。你是哪国人？", "Soy chino. ¿De qué país sos?"],
        [
          "白家月",
          "我是法国人。我的中文老师也是中国人。",
          "Soy francesa. Mi profe de chino también es chino.",
        ],
      ],
    },
    {
      titulo: "¿Quién es?",
      contexto: "Annie ve una foto en el celular de Chen Tianzhong.",
      lineas: [
        ["安妮", "这是谁？", "¿Quién es?"],
        ["陈天中", "这是我的女朋友。", "Es mi novia."],
        ["安妮", "你女朋友是哪国人？", "¿De qué país es tu novia?"],
        ["陈天中", "她也是泰国人。", "Ella también es tailandesa."],
      ],
    },
    {
      titulo: "¡Hola, Yifei!",
      contexto: "Wang Yixue hace una videollamada a su hermano Wang Yifei.",
      lineas: [
        ["王一雪", "喂，一飞！", "¡Hola, Yifei!"],
        ["王一飞", "姐姐！", "¡Hermana!"],
        ["王一雪", "你工作还忙吗？", "¿Seguís con mucho trabajo?"],
        [
          "王一飞",
          "对，我还很忙。你也忙吗？",
          "Sí, sigo muy ocupado. ¿Vos también estás ocupada?",
        ],
        [
          "王一雪",
          "我不忙。我们很想你。",
          "No estoy ocupada. Te extrañamos mucho.",
        ],
        ["王一飞", "我也想你们。", "Yo también los extraño."],
      ],
    },
  ],
};
T[4] = {
  objetivos: [
    "Decir lo que tenés (o no) con 有 / 没有.",
    "Contar del 0 al 9999 y usar 二 / 两.",
    "Usar número + clasificador + sustantivo (两个孩子, 四口人).",
    "Preguntar la edad (几岁 / 多大) y devolver la pregunta con 呢.",
  ],
  lecciones: [
    {
      titulo: "Tener y contar",
      descripcion: "有 / 没有, 多少 y los números: «tiene veinte alumnos».",
      claves:
        "有 没 没有 多少 一 二 三 四 五 六 七 八 九 十 百 千 万 零 二十 一百",
    },
    {
      titulo: "¿Cuántos son en tu familia?",
      descripcion: "Familia, 几口人, 和 y la pregunta corta con 呢.",
      claves: "哥哥 妹妹 几 口 家 爸爸 妈妈 和 呢 杨同乐",
    },
    {
      titulo: "Hijos y edades",
      descripcion: "两个孩子, 儿子, 女儿, 多大, 几岁 y 今年.",
      claves: "两 个 孩子 儿子 女儿 多大 岁 今年 刘明",
    },
  ],
  vocab: [
    ["有", "yǒu", "tener; haber"],
    ["没", "méi", "no (niega 有)"],
    ["多少", "duōshao", "cuánto(s)"],
    ["个", "gè", "clasificador general"],
    ["一", "yī", "uno"],
    ["二", "èr", "dos"],
    ["三", "sān", "tres"],
    ["四", "sì", "cuatro"],
    ["五", "wǔ", "cinco"],
    ["六", "liù", "seis"],
    ["七", "qī", "siete"],
    ["八", "bā", "ocho"],
    ["九", "jiǔ", "nueve"],
    ["十", "shí", "diez"],
    ["百", "bǎi", "cien"],
    ["千", "qiān", "mil"],
    ["万", "wàn", "diez mil"],
    ["零", "líng", "cero"],
    ["哥哥", "gēge", "hermano mayor"],
    ["妹妹", "mèimei", "hermana menor"],
    ["几", "jǐ", "cuántos (pocos)"],
    ["口", "kǒu", "clasificador de miembros de la familia"],
    ["家", "jiā", "casa, familia"],
    ["爸爸", "bàba", "papá"],
    ["妈妈", "māma", "mamá"],
    ["和", "hé", "y (entre sustantivos)"],
    ["呢", "ne", "¿y…? (pregunta corta)"],
    ["两", "liǎng", "dos (antes de clasificador)"],
    ["孩子", "háizi", "hijo/a, chico/a"],
    ["儿子", "érzi", "hijo"],
    ["女儿", "nǚ'ér", "hija"],
    ["多大", "duō dà", "qué edad"],
    ["岁", "suì", "años (de edad)"],
    ["今年", "jīnnián", "este año"],
    ["刘明", "Liú Míng", "Liu Ming"],
    ["杨同乐", "Yáng Tónglè", "Yang Tongle"],
  ],
  gramatica: [
    {
      titulo: "小语讲堂 · Oraciones con 有 (1): posesión",
      explicacion:
        "有 indica que alguien tiene algo. Para negarlo NO se usa 不: se dice 没有 (o 没).",
      estructura: "Sujeto + 有 + Objeto  ·  Sujeto + 没(有) + Objeto",
      ejemplos: [
        ["她有二十个学生。", "Tiene veinte alumnos."],
        ["她有一个姐姐。", "Tiene una hermana mayor."],
        ["我没有姐姐。", "No tengo hermana mayor."],
      ],
    },
    {
      titulo: "小语讲堂 · Los números",
      explicacion:
        "Se arman como un ábaco: 二十二 = 2×10+2. Un cero intermedio se lee 零 (二百零八 = 208). El 2 se dice 二 al contar y en ordinales, y 两 antes de un clasificador.",
      estructura: "二十二 · 一百二十 · 两个 / 两口",
      ejemplos: [
        ["九百九十九", "999"],
        ["一千五百二十八", "1528"],
        ["两个人", "dos personas"],
      ],
    },
    {
      titulo: "小语讲堂 · La partícula 呢 (1)",
      explicacion:
        "Después de contar algo, «…，你呢？» devuelve la misma pregunta: «¿y vos?».",
      estructura: "Sustantivo/Pronombre + 呢？",
      ejemplos: [
        ["我有两个哥哥，你呢？", "Tengo dos hermanos mayores, ¿y vos?"],
        ["我今年二十岁，你呢？", "Este año cumplo veinte, ¿y vos?"],
      ],
    },
    {
      titulo: "小语讲堂 · Clasificadores: número + clasificador + sustantivo",
      explicacion:
        "En chino no se dice «dos hijos» directo: entre el número y el sustantivo va un clasificador. 个 es el comodín; 口 se usa para contar la familia.",
      estructura: "Número + Clasificador + (Sustantivo)",
      ejemplos: [
        ["我有两个孩子。", "Tengo dos hijos."],
        ["我家有四口人。", "En mi familia somos cuatro."],
        ["你有几个妹妹？", "¿Cuántas hermanas menores tenés?"],
      ],
    },
  ],
  dialogos: [
    {
      titulo: "Veinte alumnos",
      contexto: "En casa, Liu Ming y Wang Yixue charlan sobre Yifei.",
      lineas: [
        ["刘明", "一飞忙吗？", "¿Yifei está ocupado?"],
        ["王一雪", "他很忙。", "Está muy ocupado."],
        ["刘明", "他有多少个学生？", "¿Cuántos alumnos tiene?"],
        ["王一雪", "他有二十个学生。", "Tiene veinte alumnos."],
      ],
    },
    {
      titulo: "Cuatro en la familia",
      contexto:
        "En la empresa, Wang Yixue y Yang Tongle charlan en el descanso.",
      lineas: [
        [
          "王一雪",
          "我有两个哥哥，你呢？",
          "Tengo dos hermanos mayores, ¿y vos?",
        ],
        ["杨同乐", "我没有哥哥。", "No tengo hermanos mayores."],
        ["王一雪", "你家有几口人？", "¿Cuántos son en tu familia?"],
        [
          "杨同乐",
          "我家有四口人，爸爸、妈妈、妹妹和我。",
          "Somos cuatro: papá, mamá, mi hermana menor y yo.",
        ],
      ],
    },
    {
      titulo: "¿Cuántos años tiene?",
      contexto: "Yang Tongle ve una foto de los hijos de Wang Yixue.",
      lineas: [
        ["杨同乐", "这是你儿子吗？", "¿Este es tu hijo?"],
        ["王一雪", "是的。我有两个孩子。", "Sí. Tengo dos hijos."],
        ["杨同乐", "你儿子几岁？", "¿Cuántos años tiene tu hijo?"],
        ["王一雪", "他五岁。", "Tiene cinco."],
        ["杨同乐", "你女儿多大？", "¿Y tu hija qué edad tiene?"],
        ["王一雪", "她今年十二岁。", "Este año cumple doce."],
      ],
    },
  ],
};
T[5] = {
  objetivos: [
    "Decir y preguntar la fecha y el día de la semana.",
    "Armar oraciones sin verbo con fechas y edades (今天星期日).",
    "Contar qué sabés hacer con 会.",
    "Hablar de cosas que te gustan: 喜欢, 好看.",
  ],
  lecciones: [
    {
      titulo: "¿Qué día es hoy?",
      descripcion: "Fechas (年, 月, 号/日), 星期 y 休息.",
      claves: "今天 天 号 月 日 星期 星期日 星期天 休息 年 明天 几号",
    },
    {
      titulo: "Sé cocinar",
      descripcion: "会 + verbo: 做饭, 面条儿, 饺子, 菜.",
      claves: "会 做 饭 做饭 面条儿 饺子 一些 菜 不会",
    },
    {
      titulo: "Mi computadora nueva",
      descripcion: "上班 / 下班, 新, 电脑, 喜欢, 它 y 好看.",
      claves: "上班 下班 新 电脑 喜欢 它 好看",
    },
  ],
  vocab: [
    ["今天", "jīntiān", "hoy"],
    ["天", "tiān", "día"],
    ["号", "hào", "día del mes (oral)"],
    ["月", "yuè", "mes; luna"],
    ["日", "rì", "día del mes (escrito)"],
    ["星期", "xīngqī", "semana"],
    ["休息", "xiūxi", "descansar"],
    ["年", "nián", "año"],
    ["明天", "míngtiān", "mañana"],
    ["会", "huì", "saber (hacer algo aprendido)"],
    ["做", "zuò", "hacer"],
    ["饭", "fàn", "comida"],
    ["面条儿", "miàntiáor", "fideos"],
    ["饺子", "jiǎozi", "ravioles chinos (jiaozi)"],
    ["一些", "yìxiē", "algunos, un poco"],
    ["菜", "cài", "plato; verdura"],
    ["上班", "shàngbān", "ir a trabajar"],
    ["下班", "xiàbān", "salir del trabajo"],
    ["新", "xīn", "nuevo"],
    ["电脑", "diànnǎo", "computadora"],
    ["喜欢", "xǐhuan", "gustar"],
    ["它", "tā", "eso/ello (cosas, animales)"],
    ["好看", "hǎokàn", "lindo"],
  ],
  gramatica: [
    {
      titulo: "小语讲堂 · La fecha (1)",
      explicacion:
        "Va de lo grande a lo chico: año → mes → día → día de la semana. Los años se leen dígito por dígito. 星期 + número = lunes a sábado; el domingo es 星期日 o 星期天.",
      estructura: "…年…月…号/日，星期…",
      ejemplos: [
        ["今天九月八号，星期日。", "Hoy es 8 de septiembre, domingo."],
        ["明天几号？", "¿Qué fecha es mañana?"],
        ["今天星期几？", "¿Qué día es hoy?"],
      ],
    },
    {
      titulo: "小语讲堂 · Oraciones de predicado nominal",
      explicacion:
        "Con fechas, días, edades y precios el verbo 是 se puede omitir. Pero al negar sí hace falta: 不是.",
      estructura: "Sujeto + Fecha/Edad  ·  Sujeto + 不是 + …",
      ejemplos: [
        ["今天星期日。", "Hoy es domingo."],
        ["我女儿十二岁。", "Mi hija tiene doce años."],
        ["明天不是星期一。", "Mañana no es lunes."],
      ],
    },
    {
      titulo: "小语讲堂 · El verbo modal 会",
      explicacion:
        "会 + verbo = saber hacer algo porque lo aprendiste (cocinar, un idioma). La negación es 不会.",
      estructura: "Sujeto + (不)会 + Verbo",
      ejemplos: [
        ["我会做面条儿。", "Sé hacer fideos."],
        ["我不会做饺子。", "No sé hacer jiaozi."],
        ["你会做饭吗？", "¿Sabés cocinar?"],
      ],
    },
  ],
  dialogos: [
    {
      titulo: "Hoy descanso",
      contexto: "En casa, Liu Ming y Wang Yixue charlan.",
      lineas: [
        ["王一雪", "今天几号？", "¿Qué fecha es hoy?"],
        ["刘明", "九月八号。", "8 de septiembre."],
        ["王一雪", "今天星期几？", "¿Qué día es hoy?"],
        ["刘明", "星期日。今天我休息。", "Domingo. Hoy descanso."],
      ],
    },
    {
      titulo: "Sé hacer fideos",
      contexto: "Wang Yixue y Yang Tongle hablan de cocina.",
      lineas: [
        ["王一雪", "你会做饭吗？", "¿Sabés cocinar?"],
        [
          "杨同乐",
          "我会做面条儿，也会做一些菜。",
          "Sé hacer fideos y también algunos platos.",
        ],
        ["王一雪", "你会做饺子吗？", "¿Sabés hacer jiaozi?"],
        ["杨同乐", "我不会。", "No sé."],
      ],
    },
    {
      titulo: "La computadora nueva",
      contexto: "En la empresa, a la salida del trabajo.",
      lineas: [
        ["王一雪", "同乐，你下班吗？", "Tongle, ¿ya salís?"],
        ["杨同乐", "是的。", "Sí."],
        ["王一雪", "这是你的新电脑吗？", "¿Esta es tu computadora nueva?"],
        ["杨同乐", "是，我很喜欢它。", "Sí, me gusta mucho."],
        ["王一雪", "它很好看！", "¡Es muy linda!"],
      ],
    },
  ],
};
T[6] = {
  objetivos: [
    "Pedir y dictar un número de teléfono (1 = yāo).",
    "Decir lo que querés hacer con 想.",
    "Encadenar verbos: 去超市买东西, 坐出租车去.",
    "Preguntar cómo se hace algo con 怎么.",
  ],
  lecciones: [
    {
      titulo: "¿Cuál es tu número?",
      descripcion: "手机, 电话 y números de teléfono con 多少.",
      claves: "手机 电话 手机号 号 多少",
    },
    {
      titulo: "Voy al súper",
      descripcion: "想 + verbo, 去哪儿, 超市, 买东西, 牛奶.",
      claves: "去 哪儿 超市 买 东西 牛奶 想 些",
    },
    {
      titulo: "Cena en el restaurante",
      descripcion: "吃晚饭, 包子, 米饭, 非常好吃, 怎么去 y 坐出租车.",
      claves:
        "吃 晚饭 饭店 包子 好吃 非常 那边 米饭 怎么 坐 出租车 西安饭店 刘小雪 刘小明",
    },
  ],
  vocab: [
    ["手机", "shǒujī", "celular"],
    ["电话", "diànhuà", "teléfono"],
    ["去", "qù", "ir"],
    ["哪儿", "nǎr", "dónde"],
    ["超市", "chāoshì", "supermercado"],
    ["买", "mǎi", "comprar"],
    ["东西", "dōngxi", "cosas"],
    ["牛奶", "niúnǎi", "leche"],
    ["吃", "chī", "comer"],
    ["晚饭", "wǎnfàn", "cena"],
    ["饭店", "fàndiàn", "restaurante"],
    ["包子", "bāozi", "baozi (bollo al vapor)"],
    ["好吃", "hǎochī", "rico"],
    ["非常", "fēicháng", "muy, re"],
    ["那边", "nàbiān", "allá, ahí"],
    ["米饭", "mǐfàn", "arroz"],
    ["怎么", "zěnme", "cómo"],
    ["坐", "zuò", "ir en (transporte); sentarse"],
    ["出租车", "chūzūchē", "taxi"],
    ["西安饭店", "Xī'ān Fàndiàn", "restaurante Xi'an"],
    ["刘小雪", "Liú Xiǎoxuě", "Liu Xiaoxue"],
    ["刘小明", "Liú Xiǎomíng", "Liu Xiaoming"],
  ],
  gramatica: [
    {
      titulo: "Nota · Números de teléfono",
      explicacion:
        "Se pregunta con 多少 y se dicta dígito por dígito. El 1 se lee yāo para no confundirlo con 七 (qī).",
      estructura: "你的手机号是多少？",
      ejemplos: [
        ["你的手机号是多少？", "¿Cuál es tu número de celular?"],
        ["我的手机号是一三九……", "Mi número es 139…"],
      ],
    },
    {
      titulo: "小语讲堂 · El verbo modal 想",
      explicacion:
        "想 + verbo = querer / tener ganas de hacer algo. Se niega con 不想.",
      estructura: "Sujeto + (不)想 + Verbo",
      ejemplos: [
        ["我想去超市。", "Quiero ir al súper."],
        ["我想买些牛奶。", "Quiero comprar un poco de leche."],
        ["我不想吃包子。", "No quiero comer baozi."],
      ],
    },
    {
      titulo: "小语讲堂 · Verbos en serie (1)",
      explicacion:
        "Dos verbos seguidos con el mismo sujeto: el segundo dice para qué (去超市买东西) o el primero dice cómo (坐出租车去).",
      estructura: "Sujeto + V1 (+O1) + V2 (+O2)",
      ejemplos: [
        ["我去超市买东西。", "Voy al súper a comprar cosas."],
        ["我们坐出租车去。", "Vamos en taxi."],
        ["我想去饭店吃晚饭。", "Quiero ir a cenar a un restaurante."],
      ],
    },
    {
      titulo: "小语讲堂 · El pronombre 怎么",
      explicacion: "怎么 + verbo pregunta la manera de hacer algo: ¿cómo?",
      estructura: "Sujeto + 怎么 + Verbo？",
      ejemplos: [
        ["我们怎么去？", "¿Cómo vamos?"],
        ["这个菜怎么做？", "¿Cómo se hace este plato?"],
      ],
    },
  ],
  dialogos: [
    {
      titulo: "El número de celular",
      contexto: "En el campus, Li Wen le pide el número a Bai Jiayue.",
      lineas: [
        [
          "李文",
          "家月，你的手机号是多少？",
          "Jiayue, ¿cuál es tu número de celular?",
        ],
        ["白家月", "我的手机号是一三九……", "Mi número es 139…"],
        ["李文", "我的手机号是一八六……", "El mío es 186…"],
        ["白家月", "好的。", "Dale."],
      ],
    },
    {
      titulo: "Voy al súper",
      contexto: "Chen Tianzhong se cruza con Bai Jiayue.",
      lineas: [
        ["陈天中", "家月，你去哪儿？", "Jiayue, ¿a dónde vas?"],
        ["白家月", "我想去超市。", "Quiero ir al súper."],
        ["陈天中", "你去超市买什么？", "¿Qué vas a comprar?"],
        ["白家月", "我想买些牛奶。", "Quiero comprar un poco de leche."],
      ],
    },
    {
      titulo: "Cena del domingo",
      contexto: "En casa, la familia de Wang Yixue arma el plan para cenar.",
      lineas: [
        ["王一雪", "星期天我们去哪儿吃晚饭？", "¿Dónde cenamos el domingo?"],
        ["刘明", "我想再去西安饭店。", "Quiero volver al restaurante Xi'an."],
        [
          "刘小雪",
          "那边的包子非常好吃，我想吃。",
          "Los baozi de ahí son riquísimos, quiero comer.",
        ],
        [
          "刘小明",
          "妈妈，我不想吃包子，我想吃米饭。",
          "Mamá, no quiero baozi, quiero arroz.",
        ],
        ["王一雪", "好。我们怎么去？", "Bueno. ¿Cómo vamos?"],
        ["刘明", "我们坐出租车去。", "Vamos en taxi."],
      ],
    },
  ],
};
T[7] = {
  objetivos: [
    "Decir la hora (点, 分, 半) y las partes del día.",
    "Proponer planes con 吧.",
    "Ubicar bien la hora y los adverbios antes del verbo.",
    "Preguntar «¿dónde estás?» con 在…呢.",
  ],
  lecciones: [
    {
      titulo: "¿Qué hora es?",
      descripcion: "现在几点, 点 / 分 / 半, 上午 / 下午 y proponer con 吧.",
      claves: "现在 点 分 半 上午 中午 下午 几点 吧 见",
    },
    {
      titulo: "¿Vamos al cine?",
      descripcion: "电影, 电影院, 有事 y dónde va la hora en la oración.",
      claves: "课 上课 下课 电影 电影院 有事 事 看 晚上",
    },
    {
      titulo: "¿Dónde estás?",
      descripcion: "在…呢, 买菜, 店里 y 十分钟后.",
      claves: "在 呢 店 里 买菜 分钟 后 下班 上班",
    },
  ],
  vocab: [
    ["现在", "xiànzài", "ahora"],
    ["点", "diǎn", "hora (en punto)"],
    ["分", "fēn", "minuto"],
    ["半", "bàn", "media"],
    ["上午", "shàngwǔ", "mañana (antes del mediodía)"],
    ["中午", "zhōngwǔ", "mediodía"],
    ["下午", "xiàwǔ", "tarde"],
    ["晚上", "wǎnshang", "noche, a la noche"],
    ["课", "kè", "clase"],
    ["吧", "ba", "partícula de sugerencia"],
    ["电影", "diànyǐng", "película"],
    ["电影院", "diànyǐngyuàn", "cine"],
    ["有事", "yǒu shì", "estar ocupado, tener cosas que hacer"],
    ["事", "shì", "asunto, cosa"],
    ["在", "zài", "estar en"],
    ["店", "diàn", "negocio, tienda"],
    ["里", "li", "dentro"],
    ["买菜", "mǎi cài", "hacer las compras"],
    ["分钟", "fēnzhōng", "minuto (duración)"],
    ["后", "hòu", "después"],
    ["看", "kàn", "mirar, ver"],
  ],
  gramatica: [
    {
      titulo: "小语讲堂 · La hora (2)",
      explicacion:
        "点 = hora, 分 = minutos, 半 = y media. Se dice primero la franja (上午, 下午, 晚上) y después la hora. Con 10 minutos o menos no se omite 分.",
      estructura: "Franja + …点…分 / 点半",
      ejemplos: [
        ["现在上午八点四十。", "Son las 8:40 de la mañana."],
        ["我晚上六点半下班。", "Salgo del trabajo a las 6:30 de la tarde."],
        ["十点十分", "10:10"],
      ],
    },
    {
      titulo: "小语讲堂 · La partícula 吧 (1)",
      explicacion:
        "吧 al final convierte la frase en una propuesta o sugerencia suave: «dale, hagamos…».",
      estructura: "Oración + 吧",
      ejemplos: [
        ["我们下午两点见吧。", "Veámonos a las dos de la tarde."],
        ["我们去看电影吧。", "Vamos al cine."],
      ],
    },
    {
      titulo: "小语讲堂 · Dónde van la hora y los adverbios",
      explicacion:
        "La hora y los adverbios (也, 还, 很) van antes del verbo. La hora puede ir antes o después del sujeto, nunca al final.",
      estructura: "Sujeto + Hora + Adverbio + Verbo",
      ejemplos: [
        ["我上午十点十分有课。", "Tengo clase a las 10:10 de la mañana."],
        ["下午我还有事。", "A la tarde todavía tengo cosas que hacer."],
        ["我四点半下课。", "Salgo de clase a las 4:30."],
      ],
    },
    {
      titulo: "小语讲堂 · La partícula 呢 (2)",
      explicacion:
        "En preguntas con palabra interrogativa, 呢 al final suaviza o da curiosidad: 你在哪儿呢？ = ¿dónde estás?",
      estructura: "Pregunta + 呢？",
      ejemplos: [
        ["你在哪儿呢？", "¿Dónde estás?"],
        ["我在家呢。", "Estoy en casa."],
      ],
    },
  ],
  dialogos: [
    {
      titulo: "Nos vemos a las dos",
      contexto: "Bai Jiayue y Annie hablan por teléfono.",
      lineas: [
        ["白家月", "现在几点？", "¿Qué hora es?"],
        ["安妮", "上午八点四十。", "Las 8:40 de la mañana."],
        ["白家月", "我上午十点十分有课。", "Tengo clase a las 10:10."],
        [
          "安妮",
          "好，我们下午两点见吧。",
          "Bueno, veámonos a las dos de la tarde.",
        ],
      ],
    },
    {
      titulo: "¿Vamos al cine?",
      contexto: "Li Wen invita a Bai Jiayue al cine.",
      lineas: [
        ["李文", "我们晚上去电影院看电影吧。", "Vamos al cine esta noche."],
        [
          "白家月",
          "我不想看电影。下午我还有事。",
          "No tengo ganas de ver una peli. A la tarde tengo cosas.",
        ],
        ["李文", "你几点下课？", "¿A qué hora salís de clase?"],
        ["白家月", "我四点半下课。", "Salgo a las 4:30."],
      ],
    },
    {
      titulo: "¿Dónde estás?",
      contexto: "Wang Yixue llama a Liu Ming.",
      lineas: [
        ["王一雪", "喂，你在哪儿呢？", "Hola, ¿dónde estás?"],
        ["刘明", "我在家呢。", "Estoy en casa."],
        [
          "王一雪",
          "我晚上六点半下班。你去店里买菜吧。",
          "Salgo a las 6:30. Andá a comprar verduras al negocio.",
        ],
        ["刘明", "好，我十分钟后去。", "Dale, voy en diez minutos."],
      ],
    },
  ],
};
T[8] = {
  objetivos: [
    "Ubicar cosas con palabras de posición (上, 下, 外, 前).",
    "Decir dónde hacés algo con 在 + lugar + verbo.",
    "Expresar posibilidad con 能 / 不能.",
    "Contar animales con 只 y exclamar con 真.",
  ],
  lecciones: [
    {
      titulo: "¿Dónde está el gatito?",
      descripcion: "小猫, 房间外, 桌子上 / 下 y 真漂亮.",
      claves: "小猫 猫 只 房间 外 看见 桌子 上 下 漂亮 真",
    },
    {
      titulo: "Nos vemos en la librería",
      descripcion: "在 + lugar + verbo, 前, 书店, 学校, 到 y 能.",
      claves: "书店 书 学校 到 能 午饭 前 不能",
    },
    {
      titulo: "En el hospital",
      descripcion: "医院, 医生, 病人, 多 y 大: la charla con el doctor Hu.",
      claves: "医院 医生 病人 多 大 胡医生",
    },
  ],
  vocab: [
    ["小猫", "xiǎomāo", "gatito"],
    ["猫", "māo", "gato"],
    ["只", "zhī", "clasificador de animales"],
    ["房间", "fángjiān", "habitación"],
    ["外", "wài", "afuera"],
    ["看见", "kànjiàn", "ver"],
    ["桌子", "zhuōzi", "mesa"],
    ["上", "shàng", "arriba, sobre"],
    ["下", "xià", "abajo, debajo"],
    ["前", "qián", "delante"],
    ["漂亮", "piàoliang", "lindo"],
    ["真", "zhēn", "realmente, ¡qué…!"],
    ["书店", "shūdiàn", "librería"],
    ["书", "shū", "libro"],
    ["学校", "xuéxiào", "escuela"],
    ["到", "dào", "llegar"],
    ["能", "néng", "poder"],
    ["午饭", "wǔfàn", "almuerzo"],
    ["医院", "yīyuàn", "hospital"],
    ["医生", "yīshēng", "médico"],
    ["病人", "bìngrén", "paciente"],
    ["多", "duō", "mucho(s)"],
    ["大", "dà", "grande"],
    ["胡医生", "Hú yīshēng", "doctor Hu"],
  ],
  gramatica: [
    {
      titulo: "小语讲堂 · Palabras de posición",
      explicacion:
        "上, 下, 外, 前 van DESPUÉS del sustantivo: «la mesa-arriba» = sobre la mesa.",
      estructura: "Sustantivo + 上/下/外/前",
      ejemplos: [
        ["房间外有一只小猫。", "Afuera de la habitación hay un gatito."],
        ["小猫在桌子下。", "El gatito está debajo de la mesa."],
        ["手机在桌子上。", "El celular está sobre la mesa."],
      ],
    },
    {
      titulo: "小语讲堂 · La preposición 在",
      explicacion:
        "在 + lugar va antes del verbo para decir dónde pasa la acción.",
      estructura: "Sujeto + 在 + Lugar + Verbo",
      ejemplos: [
        ["我在学校吃午饭。", "Almuerzo en la escuela."],
        ["我爸爸也在医院工作。", "Mi papá también trabaja en el hospital."],
        [
          "我们在学校书店前见吧。",
          "Veámonos frente a la librería de la escuela.",
        ],
      ],
    },
    {
      titulo: "小语讲堂 · El verbo modal 能",
      explicacion:
        "能 + verbo = poder (tener la posibilidad o las condiciones). Se niega con 不能.",
      estructura: "Sujeto + (不)能 + Verbo",
      ejemplos: [
        ["下午两点你能到吗？", "¿Podés llegar a las dos de la tarde?"],
        ["我能到。", "Puedo llegar."],
        ["我不能去。", "No puedo ir."],
      ],
    },
  ],
  dialogos: [
    {
      titulo: "El gatito",
      contexto: "Bai Jiayue y Chen Tianzhong encuentran un gatito.",
      lineas: [
        [
          "白家月",
          "房间外有一只小猫。",
          "Afuera de la habitación hay un gatito.",
        ],
        ["陈天中", "我没看见。它在哪儿？", "No lo vi. ¿Dónde está?"],
        ["白家月", "在桌子下。", "Debajo de la mesa."],
        ["陈天中", "这只小猫真漂亮！", "¡Qué lindo este gatito!"],
      ],
    },
    {
      titulo: "Frente a la librería",
      contexto: "Después de clase, Bai Jiayue llama a Li Wen.",
      lineas: [
        ["白家月", "我们在哪儿见？", "¿Dónde nos vemos?"],
        [
          "李文",
          "在学校书店前见吧。",
          "Veámonos frente a la librería de la escuela.",
        ],
        [
          "白家月",
          "好。下午两点你能到吗？",
          "Bueno. ¿Podés llegar a las dos de la tarde?",
        ],
        ["李文", "能。我在学校吃午饭。", "Sí. Almuerzo en la escuela."],
      ],
    },
    {
      titulo: "Mucho trabajo en el hospital",
      contexto: "En el hospital, Liu Ming charla con su colega, el doctor Hu.",
      lineas: [
        ["刘明", "小胡，你还没吃午饭吗？", "Xiao Hu, ¿todavía no almorzaste?"],
        ["胡医生", "没有。今天病人很多。", "No. Hoy hay muchos pacientes."],
        [
          "刘明",
          "大医院病人多。",
          "En los hospitales grandes hay muchos pacientes.",
        ],
        [
          "胡医生",
          "是。我爸爸也在医院工作，他也是医生。",
          "Sí. Mi papá también trabaja en un hospital, también es médico.",
        ],
      ],
    },
  ],
};
module.exports = T;
