const T = {};
T[9] = {
  objetivos: [
    "Decir qué hay en un lugar (存现句): 学校前边有一家电影院.",
    "Ordenar tiempo y lugar antes del verbo.",
    "Contar ordinales con 第.",
    "Hablar de planes de fin de semana.",
  ],
  lecciones: [
    {
      titulo: "¿Qué hay delante de la escuela?",
      descripcion: "Lugar + 有 + cosa: 前边, 外边, 那个, 家 como clasificador.",
      claves: "前边 家 那个 外边 电影院 有",
    },
    {
      titulo: "Mi segundo libro de chino",
      descripcion: "椅子, 本, 第 y tiempo + lugar: 我明天上午在学校学习.",
      claves: "椅子 本 第 学习 书 第二",
    },
    {
      titulo: "El sábado",
      descripcion: "小狗, 电视, 唱歌, 好听, 读书, 朋友 y 玩.",
      claves: "小狗 狗 电视 唱歌 歌 好听 白天 读书 读 朋友 玩",
    },
  ],
  vocab: [
    ["前边", "qiánbian", "delante"],
    ["家", "jiā", "clasificador de negocios"],
    ["那个", "nàge", "ese, aquel"],
    ["外边", "wàibian", "afuera"],
    ["椅子", "yǐzi", "silla"],
    ["本", "běn", "clasificador de libros"],
    ["第", "dì", "prefijo de ordinal"],
    ["学习", "xuéxí", "estudiar"],
    ["小狗", "xiǎogǒu", "perrito"],
    ["狗", "gǒu", "perro"],
    ["电视", "diànshì", "televisión"],
    ["唱歌", "chàng gē", "cantar"],
    ["歌", "gē", "canción"],
    ["好听", "hǎotīng", "lindo (de oír)"],
    ["白天", "báitiān", "de día"],
    ["读书", "dú shū", "leer, estudiar"],
    ["读", "dú", "leer"],
    ["朋友", "péngyou", "amigo"],
    ["玩", "wán", "jugar, divertirse"],
  ],
  gramatica: [
    {
      titulo: "小语讲堂 · Oraciones de existencia (1)",
      explicacion:
        "Para decir qué hay en un lugar, el lugar va primero: Lugar + 有 + número + clasificador + cosa. Con 是 decís qué es lo que está ahí.",
      estructura: "Lugar + 有 / 是 + Cosa",
      ejemplos: [
        ["学校前边有一家电影院。", "Delante de la escuela hay un cine."],
        ["椅子上有一本中文书。", "Sobre la silla hay un libro de chino."],
        ["电影院前边是一家超市。", "Delante del cine está un súper."],
      ],
    },
    {
      titulo: "小语讲堂 · Tiempo y lugar juntos",
      explicacion:
        "Si aparecen los dos antes del verbo, primero va el tiempo y después el lugar.",
      estructura: "Sujeto + Tiempo + 在 + Lugar + Verbo",
      ejemplos: [
        ["我明天上午在学校学习。", "Mañana a la mañana estudio en la escuela."],
        ["我们七点在电影院外边见。", "Nos vemos a las 7 afuera del cine."],
      ],
    },
    {
      titulo: "小语讲堂 · Ordinales con 第",
      explicacion:
        "第 + número forma ordinales: 第一 (primero), 第二 (segundo). Con sustantivo lleva clasificador.",
      estructura: "第 + Número + Clasificador + Sustantivo",
      ejemplos: [
        ["这是我的第二本中文书。", "Este es mi segundo libro de chino."],
        ["第一个", "el primero"],
      ],
    },
  ],
  dialogos: [
    {
      titulo: "Un cine delante de la escuela",
      contexto: "En el campus, Li Wen y Bai Jiayue charlan.",
      lineas: [
        [
          "李文",
          "学校前边有一家电影院。",
          "Delante de la escuela hay un cine.",
        ],
        [
          "白家月",
          "是吗？我们晚上去看电影吧。",
          "¿En serio? Vamos a ver una peli a la noche.",
        ],
        [
          "李文",
          "好，我们七点在电影院外边见。",
          "Dale, nos vemos a las 7 afuera del cine.",
        ],
      ],
    },
    {
      titulo: "¿De quién es el libro?",
      contexto: "Bai Jiayue encuentra un libro sobre una silla.",
      lineas: [
        [
          "白家月",
          "椅子上有一本中文书，那是谁的书？",
          "Sobre la silla hay un libro de chino, ¿de quién es?",
        ],
        [
          "陈天中",
          "是我的书，谢谢！这是我的第二本中文书。",
          "Es mío, ¡gracias! Es mi segundo libro de chino.",
        ],
        [
          "白家月",
          "不客气。你明天上午在哪儿？",
          "De nada. ¿Dónde vas a estar mañana a la mañana?",
        ],
        [
          "陈天中",
          "我明天上午在学校学习。",
          "Mañana a la mañana estudio en la escuela.",
        ],
      ],
    },
    {
      titulo: "El sábado",
      contexto: "Wang Yixue y Yang Tongle hablan del fin de semana.",
      lineas: [
        ["王一雪", "明天星期六，你做什么？", "Mañana es sábado, ¿qué hacés?"],
        [
          "杨同乐",
          "白天我在家读书，晚上和朋友们去外边唱歌。",
          "De día leo en casa y a la noche salgo a cantar con amigos.",
        ],
        ["王一雪", "你唱歌很好听。", "Cantás muy lindo."],
        ["杨同乐", "谢谢！你做什么？", "¡Gracias! ¿Y vos qué hacés?"],
        [
          "王一雪",
          "我在家做饭、看电视，和小狗玩。",
          "Cocino en casa, miro tele y juego con el perrito.",
        ],
      ],
    },
  ],
};
T[10] = {
  objetivos: [
    "Decir precios: 元/块, 角/毛, 分.",
    "Describir con adjetivos sin 是 (这儿的苹果很便宜).",
    "Pedir opinión con 怎么样.",
    "Comprar en un negocio o en el mercado.",
  ],
  lecciones: [
    {
      titulo: "¿Cuánto sale?",
      descripcion: "钱, 块, 元, 毛: precios y comprar un vaso.",
      claves: "这儿 杯子 售货员 这边 这些 那些 钱 块 元 毛 多少钱",
    },
    {
      titulo: "En el mercado",
      descripcion: "水果, 苹果, 斤, 便宜 / 贵 y el predicado adjetivo.",
      claves: "水果 苹果 斤 便宜 贵",
    },
    {
      titulo: "¿Qué te parece la ropa?",
      descripcion: "衣服, 件, 商店, 穿, 女 / 男 y 怎么样.",
      claves: "衣服 件 商店 穿 女 男 怎么样 女孩子 男孩子",
    },
  ],
  vocab: [
    ["这儿", "zhèr", "acá"],
    ["杯子", "bēizi", "vaso, taza"],
    ["售货员", "shòuhuòyuán", "vendedor/a"],
    ["这边", "zhèbiān", "de este lado"],
    ["这些", "zhèxiē", "estos"],
    ["那些", "nàxiē", "esos"],
    ["钱", "qián", "plata, dinero"],
    ["块", "kuài", "yuan (oral)"],
    ["水果", "shuǐguǒ", "fruta"],
    ["苹果", "píngguǒ", "manzana"],
    ["斤", "jīn", "medio kilo"],
    ["便宜", "piányi", "barato"],
    ["衣服", "yīfu", "ropa"],
    ["件", "jiàn", "clasificador de ropa"],
    ["商店", "shāngdiàn", "negocio, tienda"],
    ["穿", "chuān", "ponerse, vestir"],
    ["女", "nǚ", "femenino"],
    ["男", "nán", "masculino"],
    ["贵", "guì", "caro"],
    ["怎么样", "zěnmeyàng", "qué tal"],
    ["元", "yuán", "yuan (escrito)"],
    ["毛", "máo", "décimo de yuan (oral)"],
  ],
  gramatica: [
    {
      titulo: "小语讲堂 · Cómo decir precios",
      explicacion:
        "Escrito: 元 / 角 / 分. Hablando: 块 / 毛 / 分. La última unidad se puede omitir: 三块五 = ¥3,50. Para preguntar: 多少钱？",
      estructura: "Número + 块 + Número (+毛)",
      ejemplos: [
        ["苹果三块五一斤。", "Las manzanas salen 3,50 el jin."],
        ["这个杯子多少钱？", "¿Cuánto sale este vaso?"],
        ["这些五块钱一个。", "Estos salen cinco yuanes cada uno."],
      ],
    },
    {
      titulo: "小语讲堂 · Predicado adjetivo",
      explicacion:
        "Con adjetivos NO va 是: se usa 很 (casi sin significado) o 真, 非常. Sin 很 suena a comparación.",
      estructura: "Sujeto + 很/真/不 + Adjetivo",
      ejemplos: [
        ["这儿的苹果真便宜！", "¡Las manzanas de acá son muy baratas!"],
        ["这件衣服不贵。", "Esta ropa no es cara."],
        ["我的房间不大。", "Mi habitación no es grande."],
      ],
    },
    {
      titulo: "小语讲堂 · El pronombre 怎么样",
      explicacion:
        "怎么样 al final pide una opinión o el estado de algo: ¿qué tal?",
      estructura: "Algo + 怎么样？",
      ejemplos: [
        ["这件衣服怎么样？", "¿Qué tal esta ropa?"],
        ["这个杯子怎么样？", "¿Qué te parece este vaso?"],
      ],
    },
  ],
  dialogos: [
    {
      titulo: "Comprar un vaso",
      contexto: "En un negocio, Wang Yixue compra un vaso.",
      lineas: [
        ["王一雪", "这个杯子多少钱？", "¿Cuánto sale este vaso?"],
        [
          "售货员",
          "这边的杯子五块钱一个。",
          "Los vasos de este lado salen cinco yuanes.",
        ],
        ["王一雪", "我买这个吧。", "Me llevo este."],
      ],
    },
    {
      titulo: "Manzanas baratas",
      contexto: "En el mercado, Wang Yixue compra fruta.",
      lineas: [
        ["王一雪", "苹果多少钱一斤？", "¿Cuánto sale el jin de manzanas?"],
        ["售货员", "苹果三块五一斤。", "3,50 el jin."],
        ["王一雪", "这儿的苹果真便宜！", "¡Las manzanas acá son muy baratas!"],
      ],
    },
    {
      titulo: "¿Qué tal esta ropa?",
      contexto: "Wang Yixue y Liu Ming compran ropa para los chicos.",
      lineas: [
        [
          "王一雪",
          "这个商店的衣服真多！这件衣服怎么样？",
          "¡Cuánta ropa hay en este negocio! ¿Qué tal esta?",
        ],
        ["刘明", "很好看，也不贵。", "Muy linda, y no es cara."],
        [
          "王一雪",
          "小雪能穿。我们买一件吧。",
          "Le va a Xiaoxue. Compremos una.",
        ],
        ["刘明", "好。小明能穿吗？", "Dale. ¿Le va a Xiaoming?"],
        ["王一雪", "不能，这些是女孩子穿的衣服。", "No, esta es ropa de nena."],
      ],
    },
  ],
};
T[11] = {
  objetivos: [
    "Preguntar con la forma afirmativa-negativa (是不是, 开车没开车).",
    "Decir que algo está pasando ahora con 在 / 正在…呢.",
    "Expresar intención con 要.",
    "Hablar de la facultad y la rutina (起床, 睡觉).",
  ],
  lecciones: [
    {
      titulo: "¿Estás manejando?",
      descripcion: "Preguntas afirmativo-negativas, 什么时候, 知道, 找, 开车.",
      claves: "什么时候 时候 知道 正在 找 后边 开车 开 车 是不是",
    },
    {
      titulo: "Estoy en la universidad",
      descripcion: "在 / 正在 + verbo + 呢: 我读大学呢, 学医.",
      claves: "大学 大学生 学医 读 在 正在 呢",
    },
    {
      titulo: "¿Ya se levantó tu hermano?",
      descripcion: "起床, 睡觉, 昨天, 问, 说 y 要 + verbo.",
      claves: "起床 睡觉 睡 那里 哪里 昨天 问 说 要 小朋友 弟弟",
    },
  ],
  vocab: [
    ["什么时候", "shénme shíhou", "cuándo"],
    ["时候", "shíhou", "momento"],
    ["知道", "zhīdào", "saber (un dato)"],
    ["正在", "zhèngzài", "estar (haciendo algo)"],
    ["找", "zhǎo", "buscar"],
    ["后边", "hòubian", "detrás"],
    ["开车", "kāi chē", "manejar"],
    ["开", "kāi", "manejar; abrir"],
    ["车", "chē", "auto"],
    ["大学", "dàxué", "universidad"],
    ["大学生", "dàxuéshēng", "universitario/a"],
    ["学医", "xué yī", "estudiar medicina"],
    ["起床", "qǐ chuáng", "levantarse"],
    ["睡觉", "shuì jiào", "dormir"],
    ["睡", "shuì", "dormir"],
    ["那里", "nàli", "allá"],
    ["哪里", "nǎli", "dónde"],
    ["昨天", "zuótiān", "ayer"],
    ["问", "wèn", "preguntar"],
    ["说", "shuō", "decir, hablar"],
    ["要", "yào", "querer, ir a"],
    ["小朋友", "xiǎopéngyou", "nene/a, amiguito"],
    ["弟弟", "dìdi", "hermano menor"],
  ],
  gramatica: [
    {
      titulo: "小语讲堂 · Preguntas afirmativo-negativas",
      explicacion:
        "En vez de 吗, ponés el verbo o adjetivo en positivo y en negativo seguidos. Para acciones pasadas: V + 没 + V.",
      estructura: "V + 不 + V？ · V + 没 + V？",
      ejemplos: [
        ["它是不是在超市后边？", "¿Está atrás del súper?"],
        ["你开车没开车？", "¿Viniste manejando o no?"],
        ["你去不去超市？", "¿Vas al súper o no?"],
      ],
    },
    {
      titulo: "小语讲堂 · 在 / 正在: acción en curso",
      explicacion:
        "在 o 正在 antes del verbo (y muchas veces 呢 al final) dicen que la acción está pasando ahora. Para negar: 没(在).",
      estructura: "Sujeto + (正)在 + Verbo + (呢)",
      ejemplos: [
        ["我正在找呢。", "Lo estoy buscando."],
        ["我读大学呢。", "Estoy en la universidad."],
        ["学生们在上课呢。", "Los alumnos están en clase."],
      ],
    },
    {
      titulo: "小语讲堂 · El verbo modal 要",
      explicacion:
        "要 + verbo = querer hacer o tener planeado hacer algo. La negación habitual es 不想.",
      estructura: "Sujeto + 要 + Verbo",
      ejemplos: [
        ["他今天要和小朋友玩。", "Hoy va a jugar con sus amiguitos."],
        ["我要去超市。", "Voy a ir al súper."],
      ],
    },
  ],
  dialogos: [
    {
      titulo: "¿Cuándo llegás?",
      contexto: "Li Wen busca el restaurante y Wang Yifei lo llama.",
      lineas: [
        [
          "王一飞",
          "你好，李文！你什么时候能到饭店？",
          "¡Hola, Li Wen! ¿Cuándo llegás al restaurante?",
        ],
        [
          "李文",
          "还不知道，我正在找呢。它是不是在超市后边？",
          "Todavía no sé, lo estoy buscando. ¿Está atrás del súper?",
        ],
        ["王一飞", "是。你开车没开车？", "Sí. ¿Venís manejando?"],
        ["李文", "我没开车，坐车呢。", "No manejo, voy en auto con alguien."],
      ],
    },
    {
      titulo: "Estudio medicina",
      contexto: "Wang Yifei charla con Li Wen sobre la facultad.",
      lineas: [
        ["王一飞", "你还读大学呢？", "¿Seguís en la facultad?"],
        ["李文", "是，我是大学生。", "Sí, soy universitario."],
        ["王一飞", "学习忙吗？", "¿Estás con mucho estudio?"],
        [
          "李文",
          "很忙。我学医，我们的课很多。",
          "Muy ocupado. Estudio medicina y tenemos muchas clases.",
        ],
      ],
    },
    {
      titulo: "Todavía duerme",
      contexto: "Antes de irse al hospital, Liu Ming habla con su hija.",
      lineas: [
        ["刘明", "弟弟起床没起床？", "¿Tu hermano ya se levantó?"],
        ["刘小雪", "没起床，他还在睡觉呢。", "No, todavía está durmiendo."],
        ["刘明", "今天他要去超市吗？", "¿Hoy va a ir al súper?"],
        [
          "刘小雪",
          "我昨天问他，他说不去。他要和小朋友玩。",
          "Ayer le pregunté y dijo que no. Va a jugar con sus amiguitos.",
        ],
      ],
    },
  ],
};
T[12] = {
  objetivos: [
    "Hablar del clima con oraciones sin sujeto (下雨了).",
    "Marcar cambios y situaciones nuevas con 了.",
    "Decir cómo te sentís: 有点儿, 觉得, 冷 / 热.",
    "Ir al médico y seguir sus consejos.",
  ],
  lecciones: [
    {
      titulo: "¿Cómo está el tiempo?",
      descripcion: "天气, 下雨 / 下雪, 有点儿 y oraciones sin sujeto.",
      claves: "天气 雪 雨 下雨 下雪 有点儿 觉得 冷",
    },
    {
      titulo: "Ayer nevó",
      descripcion: "了 para cambios, 公司, 来, 生病 y 看病.",
      claves: "了 公司 来 生病 病 看病 太",
    },
    {
      titulo: "En el consultorio",
      descripcion: "热, 药, 半天, 再, 喝水, 回家 y 一点儿.",
      claves: "热 药 半天 再 水 喝 回家 回 这里 一点儿",
    },
  ],
  vocab: [
    ["天气", "tiānqì", "clima"],
    ["雪", "xuě", "nieve"],
    ["雨", "yǔ", "lluvia"],
    ["了", "le", "partícula de cambio / acción cumplida"],
    ["有点儿", "yǒudiǎnr", "un poco (algo negativo)"],
    ["觉得", "juéde", "sentir, parecer"],
    ["冷", "lěng", "frío"],
    ["公司", "gōngsī", "empresa"],
    ["来", "lái", "venir"],
    ["生病", "shēng bìng", "enfermarse"],
    ["病", "bìng", "enfermedad; enfermo"],
    ["看病", "kàn bìng", "ir al médico"],
    ["太", "tài", "demasiado"],
    ["热", "rè", "calor; caliente"],
    ["药", "yào", "remedio"],
    ["半天", "bàntiān", "medio día"],
    ["再", "zài", "después, otra vez"],
    ["水", "shuǐ", "agua"],
    ["喝", "hē", "tomar, beber"],
    ["回家", "huí jiā", "volver a casa"],
    ["回", "huí", "volver"],
    ["这里", "zhèli", "acá"],
    ["一点儿", "yìdiǎnr", "un poco"],
  ],
  gramatica: [
    {
      titulo: "小语讲堂 · Oraciones sin sujeto",
      explicacion:
        "Para fenómenos del clima no hace falta sujeto: 下雨 (llueve), 下雪 (nieva).",
      estructura: "下雨 / 下雪 (+了)",
      ejemplos: [
        ["下雨了。", "Está lloviendo (empezó a llover)."],
        ["昨天下雪了。", "Ayer nevó."],
      ],
    },
    {
      titulo: "小语讲堂 · La partícula 了 (1)",
      explicacion:
        "了 al final de la oración marca un cambio o algo nuevo. Para negar se usa 没 (sin 了).",
      estructura: "Oración + 了  ·  没 + Verbo",
      ejemplos: [
        ["我病了。", "Me enfermé."],
        ["我昨天去医院看病了。", "Ayer fui al médico."],
        ["你昨天没来公司。", "Ayer no viniste a la empresa."],
      ],
    },
    {
      titulo: "Nota · 有点儿 vs. 一点儿",
      explicacion:
        "有点儿 va ANTES del adjetivo y suele ser algo negativo (有点儿冷). 一点儿 va DESPUÉS del verbo o adjetivo: una cantidad chica (吃一点儿药).",
      estructura: "有点儿 + Adj · Verbo + 一点儿 + Sust.",
      ejemplos: [
        ["我觉得有点儿冷。", "Siento un poco de frío."],
        [
          "吃一点儿药，今天休息半天吧。",
          "Tomá un poco de remedio y hoy descansá medio día.",
        ],
      ],
    },
  ],
  dialogos: [
    {
      titulo: "¿Cómo está el tiempo?",
      contexto: "Wang Yixue llama a Wang Yifei.",
      lineas: [
        [
          "王一雪",
          "你那里今天天气怎么样？",
          "¿Cómo está el tiempo hoy por allá?",
        ],
        [
          "王一飞",
          "这里天气不好，下雨了。",
          "Acá no está lindo, está lloviendo.",
        ],
        ["王一雪", "雨大吗？", "¿Llueve fuerte?"],
        ["王一飞", "有点儿大，我觉得很冷。", "Bastante, y tengo mucho frío."],
      ],
    },
    {
      titulo: "Ayer nevó",
      contexto: "En la empresa, Wang Yixue charla con Yang Tongle.",
      lineas: [
        ["王一雪", "昨天下雪了。", "Ayer nevó."],
        ["杨同乐", "是，太冷了。", "Sí, hacía muchísimo frío."],
        [
          "王一雪",
          "你昨天没来公司，生病了吗？",
          "Ayer no viniste a la empresa, ¿te enfermaste?",
        ],
        ["杨同乐", "是，我昨天去医院看病了。", "Sí, ayer fui al médico."],
      ],
    },
    {
      titulo: "En el consultorio",
      contexto: "Yang Tongle va a ver al doctor Hu.",
      lineas: [
        ["杨同乐", "医生，我病了。", "Doctor, me enfermé."],
        ["胡医生", "我看一看。你觉得怎么样？", "A ver. ¿Cómo te sentís?"],
        ["杨同乐", "我觉得很冷。", "Tengo mucho frío."],
        [
          "胡医生",
          "吃一点儿药，今天休息半天吧。回家后再喝些热水。",
          "Tomá un poco de remedio y hoy descansá medio día. Al volver a casa, tomá agua caliente.",
        ],
      ],
    },
  ],
};
T[13] = {
  objetivos: [
    "Pedir permiso con 可以.",
    "Suavizar acciones con verbo + 一下.",
    "Pedir cosas con dos objetos: 请给我一杯茶.",
    "Pedir en un café o restaurante.",
  ],
  lecciones: [
    {
      titulo: "¿Puedo preguntarle algo?",
      descripcion: "可以, 问题, 一下 y 打电话: Bai Jiayue consulta al profe.",
      claves: "可以 问题 卖 打电话 打 一下",
    },
    {
      titulo: "Un vaso de leche, por favor",
      descripcion: "请给我…: doble objeto, 杯, 茶, 服务员, 早饭, 面包, 鸡蛋.",
      claves: "请 给 杯 茶 服务员 早饭 面包 鸡蛋 坐 请坐",
    },
    {
      titulo: "Pedir comida",
      descripcion: "斤, 饺子, 一半 y 先生 en el restaurante.",
      claves: "一半 先生 斤 饺子 要",
    },
  ],
  vocab: [
    ["请", "qǐng", "por favor; invitar"],
    ["给", "gěi", "dar"],
    ["杯", "bēi", "vaso (clasificador)"],
    ["茶", "chá", "té"],
    ["可以", "kěyǐ", "poder (permiso)"],
    ["问题", "wèntí", "pregunta, problema"],
    ["卖", "mài", "vender"],
    ["打电话", "dǎ diànhuà", "llamar por teléfono"],
    ["打", "dǎ", "hacer (una llamada)"],
    ["一下", "yíxià", "un poquito, un rato"],
    ["服务员", "fúwùyuán", "mozo/a"],
    ["早饭", "zǎofàn", "desayuno"],
    ["面包", "miànbāo", "pan"],
    ["鸡蛋", "jīdàn", "huevo"],
    ["一半", "yíbàn", "la mitad"],
    ["先生", "xiānsheng", "señor"],
    ["坐", "zuò", "sentarse"],
  ],
  gramatica: [
    {
      titulo: "小语讲堂 · El verbo modal 可以",
      explicacion:
        "可以 + verbo = poder, tener permiso. Para negar el permiso se usa 不能.",
      estructura: "Sujeto + 可以 + Verbo (+吗)？",
      ejemplos: [
        ["我可以再问您一个问题吗？", "¿Le puedo hacer otra pregunta?"],
        ["你可以打电话问一下。", "Podés llamar y preguntar."],
      ],
    },
    {
      titulo: "小语讲堂 · Verbo + 一下",
      explicacion:
        "一下 después del verbo hace la acción breve o más amable: «un toque».",
      estructura: "Verbo + 一下",
      ejemplos: [
        ["我看一下。", "Déjeme ver un momento."],
        ["你可以问一下老师。", "Podés preguntarle al profe."],
      ],
    },
    {
      titulo: "小语讲堂 · Doble objeto (1)",
      explicacion:
        "Algunos verbos (给, 问) llevan dos objetos: primero la persona y después la cosa.",
      estructura: "Sujeto + 给/问 + Persona + Cosa",
      ejemplos: [
        ["请给我一杯茶。", "Por favor, deme una taza de té."],
        ["请给我一杯牛奶。", "Por favor, deme un vaso de leche."],
        ["我问老师一个问题。", "Le hago una pregunta al profe."],
      ],
    },
  ],
  dialogos: [
    {
      titulo: "Una pregunta más",
      contexto: "Después de clase, Bai Jiayue le consulta al profe Wang.",
      lineas: [
        [
          "白家月",
          "王老师，我可以再问您一个问题吗？",
          "Profe Wang, ¿le puedo hacer otra pregunta?",
        ],
        ["王一飞", "可以。什么问题？", "Sí. ¿Qué pregunta?"],
        [
          "白家月",
          "那个小店卖不卖中文书？",
          "¿Ese negocito vende libros en chino?",
        ],
        [
          "王一飞",
          "我不知道。你可以打电话问一下。",
          "No sé. Podés llamar y preguntar.",
        ],
      ],
    },
    {
      titulo: "En el café",
      contexto: "Wang Yixue pide el desayuno.",
      lineas: [
        [
          "服务员",
          "请坐！您喝什么？",
          "¡Siéntese, por favor! ¿Qué va a tomar?",
        ],
        [
          "王一雪",
          "我看一下。请给我一杯牛奶。",
          "Déjeme ver. Un vaso de leche, por favor.",
        ],
        ["服务员", "好的。您还要什么？", "Bien. ¿Qué más quiere?"],
        [
          "王一雪",
          "我还没吃早饭，请给我面包和鸡蛋。",
          "Todavía no desayuné; pan y huevo, por favor.",
        ],
      ],
    },
    {
      titulo: "Medio jin de jiaozi",
      contexto: "En el restaurante, Liu Ming pide comida.",
      lineas: [
        ["服务员", "先生，您要什么？", "Señor, ¿qué va a pedir?"],
        ["刘明", "我要一斤饺子。", "Un jin de jiaozi."],
        ["服务员", "一斤有四十个。", "Un jin son cuarenta."],
        ["刘明", "太多了，我要一半吧。", "Es demasiado, deme la mitad."],
      ],
    },
  ],
};
T[14] = {
  objetivos: [
    "Contar acciones terminadas con V + 了 + objeto.",
    "Usar verbos separables (说话, 睡觉, 上课).",
    "Generalizar con 都.",
    "Hablar de la escuela de los chicos (小学, 中学).",
  ],
  lecciones: [
    {
      titulo: "Vi una película",
      descripcion: "了 (2) de acción cumplida, 火车, 有些 / 有的.",
      claves: "火车 有些 有的 看见 了 看了",
    },
    {
      titulo: "Ya escribimos hanzi",
      descripcion: "汉语, 写, 汉字, 都, 听见 y 不要说话.",
      claves: "汉语 写 汉字 字 都 听 听见 不要 说话 话 哪些",
    },
    {
      titulo: "La escuela de los chicos",
      descripcion: "明年, 上学, 小学, 中学 y 晚.",
      claves: "明年 上学 小学 中学 小学生 中学生 晚",
    },
  ],
  vocab: [
    ["火车", "huǒchē", "tren"],
    ["有些", "yǒuxiē", "algunos"],
    ["有的", "yǒude", "algunos"],
    ["汉语", "Hànyǔ", "idioma chino"],
    ["写", "xiě", "escribir"],
    ["汉字", "Hànzì", "caracteres chinos"],
    ["字", "zì", "carácter, letra"],
    ["都", "dōu", "todos, todo"],
    ["听", "tīng", "escuchar"],
    ["听见", "tīngjiàn", "oír"],
    ["不要", "búyào", "no (hagas)"],
    ["说话", "shuō huà", "hablar"],
    ["话", "huà", "palabras"],
    ["明年", "míngnián", "el año que viene"],
    ["上学", "shàng xué", "ir a la escuela"],
    ["小学", "xiǎoxué", "primaria"],
    ["中学", "zhōngxué", "secundaria"],
    ["小学生", "xiǎoxuéshēng", "alumno de primaria"],
    ["中学生", "zhōngxuéshēng", "alumno de secundaria"],
    ["晚", "wǎn", "tarde"],
    ["哪些", "nǎxiē", "cuáles"],
  ],
  gramatica: [
    {
      titulo: "小语讲堂 · 了 (2): acción cumplida",
      explicacion:
        "了 después del verbo dice que la acción se completó. Si hay objeto, suele llevar número + clasificador. Negación: 没 + verbo, sin 了.",
      estructura: "Sujeto + Verbo + 了 + (Núm+Clas) + Objeto",
      ejemplos: [
        ["我看了一个电影。", "Vi una película."],
        [
          "你们上火车后看见王老师了吗？",
          "Cuando subieron al tren, ¿vieron al profe Wang?",
        ],
        ["我昨天没去商店。", "Ayer no fui al negocio."],
      ],
    },
    {
      titulo: "小语讲堂 · Verbos separables (1)",
      explicacion:
        "Palabras como 说话, 睡觉, 上课, 下班 son verbo + objeto: no llevan otro objeto detrás y se pueden separar.",
      estructura: "说话 · 睡觉 · 上课",
      ejemplos: [
        ["大家不要说话！", "¡No hablen, todos!"],
        ["太晚了，睡觉吧。", "Es muy tarde, vamos a dormir."],
      ],
    },
    {
      titulo: "小语讲堂 · El adverbio 都",
      explicacion:
        "都 = todos / todo. Va antes del verbo y lo que generaliza va ANTES de 都.",
      estructura: "Sujeto (plural) + 都 + Verbo",
      ejemplos: [
        ["我们都会写了。", "Ya todos sabemos escribirlos."],
        ["这些菜都好吃。", "Todos estos platos son ricos."],
      ],
    },
  ],
  dialogos: [
    {
      titulo: "En el tren",
      contexto: "Chen Tianzhong cuenta su viaje.",
      lineas: [
        [
          "白家月",
          "你们上火车后看见王老师了吗？",
          "Cuando subieron al tren, ¿vieron al profe Wang?",
        ],
        [
          "陈天中",
          "看见了。有些人睡觉了，我看了一个电影。",
          "Sí. Algunos se durmieron y yo vi una película.",
        ],
      ],
    },
    {
      titulo: "¿Saben escribir hanzi?",
      contexto: "En clase, el profe Wang pregunta cómo van.",
      lineas: [
        [
          "王一飞",
          "你们会说汉语了，也会写汉字吗？",
          "Ya saben hablar chino, ¿también saben escribir hanzi?",
        ],
        ["白家月", "我们都会写了。", "Ya todos sabemos escribirlos."],
        ["陈天中", "老师，我听不见。", "Profe, no escucho."],
        [
          "王一飞",
          "大家不要说话！听我的问题。",
          "¡No hablen! Escuchen mi pregunta.",
        ],
      ],
    },
    {
      titulo: "La escuela de los chicos",
      contexto: "En casa, Liu Ming y Wang Yixue hablan de sus hijos.",
      lineas: [
        [
          "刘明",
          "明年女儿上中学。",
          "El año que viene nuestra hija empieza la secundaria.",
        ],
        ["王一雪", "对。儿子也上小学了。", "Sí. Y el nene empieza primaria."],
        [
          "刘明",
          "我们家有一个中学生和一个小学生了。",
          "Vamos a tener una de secundaria y uno de primaria.",
        ],
        ["王一雪", "是。太晚了，睡觉吧。", "Sí. Es muy tarde, vamos a dormir."],
      ],
    },
  ],
};
T[15] = {
  objetivos: [
    "Sumar ideas con «…，还/也…».",
    "Hablar de viajes y planes (去年, 今年, 明年).",
    "Decir cuánto tarda algo con 要 + tiempo.",
    "Organizar un encuentro en el aeropuerto.",
  ],
  lecciones: [
    {
      titulo: "La cena en lo de Li Wen",
      descripcion: "爱, 还/也 para sumar ideas y 大家多吃点儿.",
      claves: "爱 中国菜 还 也 都 点儿",
    },
    {
      titulo: "¿A dónde quieren viajar?",
      descripcion: "去年, 男朋友, 好玩儿, 西安 y 北京.",
      claves: "去年 男朋友 好玩儿 西安 北京 今年",
    },
    {
      titulo: "Nos vemos en Daxing",
      descripcion: "飞机, 小时, 时间, 机场, 接 y 住.",
      claves: "飞机 小时 家人 时间 机场 接 住 那 大兴机场 早",
    },
  ],
  vocab: [
    ["爱", "ài", "amar, encantar"],
    ["去年", "qùnián", "el año pasado"],
    ["男朋友", "nánpéngyou", "novio"],
    ["好玩儿", "hǎowánr", "divertido"],
    ["西安", "Xī'ān", "Xi'an"],
    ["北京", "Běijīng", "Beijing"],
    ["飞机", "fēijī", "avión"],
    ["小时", "xiǎoshí", "hora (duración)"],
    ["家人", "jiārén", "familia"],
    ["时间", "shíjiān", "tiempo"],
    ["机场", "jīchǎng", "aeropuerto"],
    ["接", "jiē", "ir a buscar"],
    ["住", "zhù", "vivir, alojarse"],
    ["那", "nà", "entonces; ese"],
    ["大兴机场", "Dàxīng Jīchǎng", "aeropuerto de Daxing"],
    ["早", "zǎo", "temprano"],
  ],
  gramatica: [
    {
      titulo: "小语讲堂 · «…，还/也…»",
      explicacion:
        "Dos ideas del mismo nivel se unen con 还 (además) o 也 (también) en la segunda parte, antes del verbo o adjetivo.",
      estructura: "A…，还/也 + B…",
      ejemplos: [
        [
          "这些菜都好吃，还很好看。",
          "Todos estos platos son ricos y además lindos.",
        ],
        ["我喜欢这个，也喜欢那个。", "Me gusta este y también aquel."],
        [
          "我爱吃中国菜，也喜欢做。",
          "Me encanta comer comida china y también cocinarla.",
        ],
      ],
    },
    {
      titulo: "Nota · 要 + tiempo: cuánto tarda",
      explicacion: "要 + duración dice cuánto tiempo hace falta.",
      estructura: "Viaje + 要 + Duración",
      ejemplos: [
        [
          "你们的飞机到北京要几个小时？",
          "¿Cuántas horas tarda su avión a Beijing?",
        ],
        ["要三个小时。", "Tarda tres horas."],
      ],
    },
  ],
  dialogos: [
    {
      titulo: "La cena en lo de Li Wen",
      contexto: "Li Wen invita a sus amigos a comer comida china.",
      lineas: [
        ["李文", "你们爱吃哪个菜？", "¿Qué plato les gusta más?"],
        [
          "白家月",
          "我喜欢这个，也喜欢那个。",
          "Me gusta este y también aquel.",
        ],
        [
          "陈天中",
          "这些菜都好吃，还很好看。",
          "Todos estos platos son ricos y además lindos.",
        ],
        [
          "李文",
          "我爱吃中国菜，也喜欢做。大家多吃点儿。",
          "Me encanta la comida china y también cocinarla. Coman más, todos.",
        ],
      ],
    },
    {
      titulo: "Planes de viaje",
      contexto: "En la casa de Li Wen hablan de las vacaciones.",
      lineas: [
        ["李文", "今年你们想去哪儿？", "¿A dónde quieren ir este año?"],
        ["安妮", "我和男朋友想去西安。", "Mi novio y yo queremos ir a Xi'an."],
        [
          "白家月",
          "我去年去了西安，非常好玩儿！今年我也想去北京。",
          "Fui a Xi'an el año pasado, ¡re divertido! Este año también quiero ir a Beijing.",
        ],
        [
          "李文",
          "我和王老师明年去北京。",
          "El profe Wang y yo vamos a Beijing el año que viene.",
        ],
      ],
    },
    {
      titulo: "Nos vemos en Daxing",
      contexto: "Hablan de los vuelos a Beijing.",
      lineas: [
        [
          "王一飞",
          "你们的飞机到北京要几个小时？",
          "¿Cuántas horas tarda su avión a Beijing?",
        ],
        ["白家月", "要三个小时。", "Tres horas."],
        [
          "王一飞",
          "我家人都在北京，我姐姐去机场接你们。",
          "Toda mi familia está en Beijing; mi hermana los va a buscar al aeropuerto.",
        ],
        [
          "白家月",
          "太好了！那我们大兴机场见！",
          "¡Genial! ¡Entonces nos vemos en Daxing!",
        ],
      ],
    },
  ],
};
module.exports = T;
