// Genera seed/ejercicios-libro.json: 15 unidades x 16 ejercicios, alineados a 《新HSK教程 1》.
const fs = require("fs");
const path = require("path");
const FECHA = "2026-12-12";
// Cada unidad: título del libro, vocabulario nuevo (para validar que no se adelante vocabulario),
// om = opción múltiple [consigna, [correcta, ...distractores], explicación],
// un = 4 grupos de pares "hanzi:pinyin", or = ordenar [español, tokens en orden, explicación],
// es = escuchar [audio, [correcta, ...], explicación].
const U = [
  {
    n: 1,
    t: "AI小语，你好!",
    es_t: "¡Hola, AI Xiaoyu!",
    vocab: "你 好 您 老师 大家 们 学生 同学 谢谢 不客气 再见 王 小语",
    om: [
      [
        "¿Qué significa 您好?",
        ["Hola (con respeto)", "Gracias", "Chau", "De nada"],
        "您 es la forma respetuosa de 你. Se usa con el profe o con gente mayor.",
      ],
      [
        "Si te dicen «谢谢», ¿cómo respondés «de nada»?",
        ["不客气", "再见", "你好", "老师"],
        "A 谢谢 se responde 不客气: «de nada».",
      ],
      [
        "Tu profe saluda a la clase con «大家好». ¿Cómo le devolvés el saludo con respeto?",
        ["老师，您好", "不客气", "谢谢", "同学们，再见"],
        "大家好 saluda a todo el grupo. Para saludar al profe con respeto, usá 老师，您好.",
      ],
      [
        "¿Cuándo se usa 您 en vez de 你?",
        [
          "Con gente mayor o a quien respetás",
          "Con amigos de tu edad",
          "Para hablar de muchas personas",
          "Para despedirte",
        ],
        "您 es el «usted» chino: respeto.",
      ],
    ],
    un: [
      ["你好:nǐ hǎo", "老师:lǎoshī", "谢谢:xièxie", "再见:zàijiàn"],
      ["您:nín", "你们:nǐmen", "大家:dàjiā", "学生:xuésheng"],
      ["不客气:bú kèqi", "同学:tóngxué", "您好:nín hǎo", "小语:Xiǎoyǔ"],
      ["你:nǐ", "好:hǎo", "再:zài", "们:men"],
    ],
    or: [
      [
        "¡Hola, profe! (con respeto)",
        ["老师", "您", "好"],
        "老师，您好: primero a quién saludás, después 您好.",
      ],
      [
        "¡Hola, profesor Wang!",
        ["王", "老师", "你", "好"],
        "En chino el apellido va antes del cargo: 王老师.",
      ],
      [
        "¡Chau, compañeros!",
        ["同学", "们", "再见"],
        "们 hace plural a las personas: 同学们.",
      ],
      [
        "¡Hola, Xiaoyu!",
        ["小语", "你", "好"],
        "Primero el nombre y después el saludo.",
      ],
    ],
    es: [
      [
        "老师，您好！",
        [
          "¡Hola, profe! (con respeto)",
          "¡Chau, profe!",
          "¡Gracias, profe!",
          "¡Hola a todos!",
        ],
        "老师，您好: saludo respetuoso al profe.",
      ],
      [
        "大家好！",
        ["¡Hola a todos!", "¡Hola, profe!", "¡Chau a todos!", "De nada"],
        "大家 = todos.",
      ],
      [
        "谢谢！",
        ["¡Gracias!", "¡De nada!", "¡Chau!", "¡Hola!"],
        "谢谢 (xièxie) = gracias.",
      ],
      [
        "同学们，再见！",
        [
          "¡Chau, compañeros!",
          "¡Hola, compañeros!",
          "¡Gracias, profe!",
          "¡Hola a todos!",
        ],
        "再见 = chau, nos vemos.",
      ],
    ],
  },
  {
    n: 2,
    t: "我叫李文",
    es_t: "Me llamo Li Wen",
    vocab:
      "请问 叫 什么 名字 我 是 不 对不起 没关系 没事 很 高兴 认识 也 陈天中 白家月 安妮 李文 王一飞",
    om: [
      [
        "¿Qué te preguntan con «请问，你叫什么名字？»?",
        ["¿Cómo te llamás?", "¿De dónde sos?", "¿Cómo estás?", "¿Sos alumno?"],
        "请问 = «disculpá, una pregunta»; 叫什么名字 = cómo te llamás.",
      ],
      [
        "Alguien se disculpa con «对不起». ¿Cómo le decís que no pasa nada?",
        ["没关系", "谢谢", "再见", "你好"],
        "A 对不起 se responde 没关系 o 没事.",
      ],
      [
        "Completá: 我 ___ 李文。 (Me llamo Li Wen.)",
        ["叫", "不", "很", "也"],
        "叫 + nombre: así te presentás.",
      ],
      [
        "¿Qué significa 很高兴认识你?",
        [
          "Mucho gusto en conocerte",
          "Perdón, no te conozco",
          "Me llamo Li Wen",
          "Chau, nos vemos",
        ],
        "很高兴认识你 se usa al conocer a alguien por primera vez.",
      ],
    ],
    un: [
      ["请问:qǐngwèn", "叫:jiào", "什么:shénme", "名字:míngzi"],
      ["对不起:duìbuqǐ", "没关系:méi guānxi", "没事:méishì", "认识:rènshi"],
      ["我:wǒ", "是:shì", "不:bù", "也:yě"],
      [
        "李文:Lǐ Wén",
        "白家月:Bái Jiāyuè",
        "陈天中:Chén Tiānzhōng",
        "安妮:Ānní",
      ],
    ],
    or: [
      [
        "Me llamo Li Wen.",
        ["我", "叫", "李文"],
        "Orden básico: sujeto + verbo + objeto.",
      ],
      [
        "¿Cómo te llamás?",
        ["你", "叫", "什么", "名字"],
        "La palabra interrogativa 什么 queda donde iría la respuesta.",
      ],
      [
        "No soy Annie, soy Bai Jiayue.",
        ["我", "不是", "安妮", "我", "是", "白家月"],
        "不 va antes del verbo: 不是.",
      ],
      [
        "Mucho gusto en conocerte.",
        ["很", "高兴", "认识", "你"],
        "很高兴认识你: estoy muy contento de conocerte.",
      ],
    ],
    es: [
      [
        "对不起。",
        ["Perdón.", "Gracias.", "De nada.", "Hola."],
        "对不起 = perdón.",
      ],
      [
        "没关系。",
        ["No pasa nada.", "Perdón.", "Mucho gusto.", "¿Cómo te llamás?"],
        "没关系 = no hay problema.",
      ],
      [
        "你叫什么名字？",
        ["¿Cómo te llamás?", "Me llamo Li Wen.", "Perdón.", "Mucho gusto."],
        "什么 = qué; 名字 = nombre.",
      ],
      [
        "认识你我也很高兴。",
        [
          "Yo también estoy contento de conocerte.",
          "No te conozco.",
          "Yo también me llamo Li Wen.",
          "Perdón, no soy Annie.",
        ],
        "也 = también, va antes del verbo/adjetivo.",
      ],
    ],
  },
  {
    n: 3,
    t: "我是中国人",
    es_t: "Soy chino",
    vocab:
      "中国 人 法国 中文 的 吗 这 谁 女朋友 哪 国 泰国 她 他 喂 姐姐 工作 还 忙 对 我们 想 王一雪",
    om: [
      [
        "Una persona dice «我是中国人». ¿De dónde es?",
        ["De China", "De Francia", "De Tailandia", "No lo dice"],
        "中国人 = persona de China.",
      ],
      [
        "¿Cómo decís «Soy francesa» en chino?",
        ["我是法国人。", "我是中国人。", "我是泰国人。", "我叫法国人。"],
        "País + 人 = nacionalidad.",
      ],
      [
        "Señalás a una chica en una foto. ¿Cómo preguntás quién es?",
        ["这是谁？", "你叫什么名字？", "你是哪国人？", "你忙吗？"],
        "谁 = quién.",
      ],
      [
        "Completá: 你也很忙 ___？",
        ["吗", "的", "是", "谁"],
        "吗 al final convierte la oración en pregunta de sí o no.",
      ],
    ],
    un: [
      ["中国:Zhōngguó", "法国:Fǎguó", "泰国:Tàiguó", "中文:Zhōngwén"],
      ["谁:shéi", "哪:nǎ", "吗:ma", "的:de"],
      ["姐姐:jiějie", "工作:gōngzuò", "女朋友:nǚpéngyou", "我们:wǒmen"],
      ["忙:máng", "还:hái", "想:xiǎng", "喂:wéi"],
    ],
    or: [
      ["Soy chino.", ["我", "是", "中国人"], "Oración con 是: A 是 B."],
      [
        "Mi profe de chino también es china.",
        ["我的", "中文", "老师", "也", "是", "中国人"],
        "的 marca posesión; 也 va antes de 是.",
      ],
      [
        "¿De qué país es tu novia?",
        ["你", "女朋友", "是", "哪国人"],
        "Con familia o pareja el 的 se puede omitir: 你女朋友.",
      ],
      [
        "¿Tu hermana mayor sigue con mucho trabajo?",
        ["姐姐", "工作", "还", "忙", "吗"],
        "还 significa «todavía». Con 吗 al final preguntás si tu hermana sigue ocupada.",
      ],
    ],
    es: [
      [
        "她是法国人。",
        [
          "Ella es francesa.",
          "Ella es china.",
          "Él es tailandés.",
          "Ella es profesora.",
        ],
        "她 = ella; 法国人 = francés/a.",
      ],
      [
        "这是谁？",
        [
          "¿Quién es?",
          "¿Cómo te llamás?",
          "¿De qué país sos?",
          "¿Estás ocupado?",
        ],
        "这 = esto/este; 谁 = quién.",
      ],
      [
        "我也想你们。",
        [
          "Yo también los extraño.",
          "Yo también estoy ocupado.",
          "Yo también soy chino.",
          "Nosotros también trabajamos.",
        ],
        "想 + persona = extrañar.",
      ],
      [
        "你是他的中文老师吗？",
        [
          "¿Sos su profe de chino?",
          "Él es mi profe de chino.",
          "¿De dónde es tu profe?",
          "No soy profe.",
        ],
        "他的 = de él.",
      ],
    ],
  },
  {
    n: 4,
    t: "我有两个孩子",
    es_t: "Tengo dos hijos",
    vocab:
      "有 没 两 个 孩子 多少 一 二 三 四 五 六 七 八 九 十 百 千 万 零 哥哥 妹妹 几 口 家 爸爸 妈妈 和 呢 儿子 女儿 多大 岁 今年 刘明 杨同乐",
    om: [
      [
        "¿Cómo decís «Tengo dos hijos» en chino?",
        ["我有两个孩子。", "我有二个孩子。", "我是两个孩子。", "我没有孩子。"],
        "Antes de un clasificador se usa 两, no 二.",
      ],
      [
        "Para preguntarle la edad a un nene de 8 años, ¿qué usás?",
        ["你几岁？", "你多大？", "你多少？", "你几口人？"],
        "Con menores de 10 se pregunta 几岁; con mayores, 多大.",
      ],
      [
        "¿Cuántas personas forman la familia de quien dice «我家有四口人»?",
        ["Cuatro", "Dos", "Tres", "Diez"],
        "口 es el clasificador para los miembros de la familia.",
      ],
      [
        "¿Cómo se escribe 22 en chino?",
        ["二十二", "两十二", "二二十", "十二二"],
        "Decenas + 十 + unidades: 二十二.",
      ],
    ],
    un: [
      ["孩子:háizi", "哥哥:gēge", "妹妹:mèimei", "儿子:érzi"],
      ["两:liǎng", "几:jǐ", "岁:suì", "口:kǒu"],
      ["多少:duōshao", "今年:jīnnián", "女儿:nǚ'ér", "没有:méiyǒu"],
      ["爸爸:bàba", "妈妈:māma", "二十:èrshí", "一百:yìbǎi"],
    ],
    or: [
      [
        "Tengo dos hijos.",
        ["我", "有", "两", "个", "孩子"],
        "Número + clasificador + sustantivo: 两个孩子.",
      ],
      [
        "En mi familia somos cuatro.",
        ["我", "家", "有", "四", "口", "人"],
        "家有 + número + 口人.",
      ],
      [
        "Tengo dos hermanos mayores, ¿y vos?",
        ["我", "有", "两个", "哥哥", "你", "呢"],
        "…，你呢? = ¿y vos?",
      ],
      [
        "Mi hija tiene doce años este año.",
        ["我", "女儿", "今年", "十二", "岁"],
        "Edad sin verbo: oración de predicado nominal.",
      ],
    ],
    es: [
      [
        "她有二十个学生。",
        [
          "Tiene veinte alumnos.",
          "Tiene doce alumnos.",
          "Tiene dos hijos.",
          "Tiene veinte años.",
        ],
        "二十 = 20.",
      ],
      [
        "您女儿多大？",
        [
          "¿Cuántos años tiene su hija?",
          "¿Cuántos hijos tiene?",
          "¿Cómo se llama su hija?",
          "¿Su hija es alumna?",
        ],
        "多大 se usa con mayores de 10.",
      ],
      [
        "我没有哥哥。",
        [
          "No tengo hermanos mayores.",
          "Tengo dos hermanos mayores.",
          "No tengo hermanas menores.",
          "Mi hermano no tiene hijos.",
        ],
        "La negación de 有 es 没有.",
      ],
      ["九百九十九", ["999", "919", "990", "99"], "九百 = 900, 九十九 = 99."],
    ],
  },
  {
    n: 5,
    t: "今天我休息",
    es_t: "Hoy descanso",
    vocab:
      "今天 天 号 月 日 星期 休息 年 明天 会 做 饭 面条儿 饺子 一些 菜 上班 下班 新 电脑 喜欢 它 好看",
    om: [
      [
        "¿Qué quiere saber alguien que pregunta «今天几号？»?",
        [
          "Qué fecha es hoy",
          "Qué día de la semana es",
          "Cuántos años tenés",
          "Qué hora es",
        ],
        "几号 = qué número de día.",
      ],
      [
        "¿En qué orden se dice una fecha en chino?",
        [
          "año → mes → día → día de la semana",
          "día → mes → año",
          "día de la semana → día → mes → año",
          "mes → día → año",
        ],
        "De lo más grande a lo más chico: 年 月 日 星期.",
      ],
      [
        "¿Qué significa 会 en «我会做面条儿»?",
        ["Saber hacer algo (lo aprendió)", "Querer", "Tener", "Ir"],
        "会 + verbo = habilidad aprendida.",
      ],
      [
        "¿Cuál es otra forma de decir 星期日?",
        ["星期天", "星期一", "星期六", "今天"],
        "星期日 y 星期天 son lo mismo: domingo.",
      ],
    ],
    un: [
      ["今天:jīntiān", "明天:míngtiān", "星期:xīngqī", "休息:xiūxi"],
      ["月:yuè", "号:hào", "年:nián", "会:huì"],
      ["做饭:zuò fàn", "面条儿:miàntiáor", "饺子:jiǎozi", "菜:cài"],
      ["电脑:diànnǎo", "喜欢:xǐhuan", "好看:hǎokàn", "下班:xiàbān"],
    ],
    or: [
      [
        "Hoy descanso.",
        ["今天", "我", "休息"],
        "今天 puede ir antes o después de 我. Tanto 今天我休息 como 我今天休息 significan «Hoy descanso».",
      ],
      [
        "Sé hacer fideos.",
        ["我", "会", "做", "面条儿"],
        "会 va antes del verbo.",
      ],
      [
        "¿Esta es tu computadora nueva?",
        ["这", "是", "你的", "新", "电脑", "吗"],
        "你的新电脑 significa «tu computadora nueva». Con 吗 preguntás si es la suya.",
      ],
      [
        "Mañana es domingo.",
        ["明天", "是", "星期天"],
        "También se puede decir sin 是: 明天星期天.",
      ],
    ],
    es: [
      [
        "今天星期日。",
        [
          "Hoy es domingo.",
          "Hoy es lunes.",
          "Mañana es domingo.",
          "Hoy es sábado.",
        ],
        "星期日 = domingo.",
      ],
      [
        "我不会做菜。",
        [
          "No sé cocinar platos.",
          "Sé cocinar.",
          "Me gustan los platos.",
          "Hoy no trabajo.",
        ],
        "不会 = no saber hacer.",
      ],
      [
        "我也很喜欢它。",
        [
          "A mí también me gusta mucho.",
          "No me gusta.",
          "Es muy linda.",
          "Es nueva.",
        ],
        "它 = eso/ello (cosas y animales).",
      ],
      [
        "明天几号？",
        [
          "¿Qué fecha es mañana?",
          "¿Qué día es hoy?",
          "¿Qué hacés mañana?",
          "¿Cuántos años tenés?",
        ],
        "明天 = mañana.",
      ],
    ],
  },
  {
    n: 6,
    t: "你的手机号是多少?",
    es_t: "¿Cuál es tu número de celular?",
    vocab:
      "手机 电话 去 哪儿 超市 买 东西 牛奶 吃 晚饭 饭店 包子 好吃 非常 那边 米饭 怎么 坐 出租车 西安饭店 刘小雪 刘小明",
    om: [
      [
        "¿Cómo le preguntás a alguien su número de celular?",
        [
          "你的手机号是多少？",
          "你叫什么名字？",
          "你是哪国人？",
          "你家有几口人？",
        ],
        "Para números de teléfono se pregunta con 多少.",
      ],
      [
        "Al dictar un número de celular, ¿cómo se lee el 1?",
        ["yāo", "yī", "qī", "èr"],
        "En teléfonos el 1 se dice yāo para no confundirlo con 七.",
      ],
      [
        "Completá: 我想去超市 ___ 东西。",
        ["买", "坐", "想", "吃"],
        "去超市买东西: ir al súper a comprar (verbos en serie).",
      ],
      [
        "«我们坐出租车去。» ¿Cómo van al restaurante?",
        ["En taxi", "En colectivo", "En tren", "A pie"],
        "坐出租车去 = ir en taxi.",
      ],
    ],
    un: [
      ["手机:shǒujī", "电话:diànhuà", "超市:chāoshì", "东西:dōngxi"],
      ["牛奶:niúnǎi", "米饭:mǐfàn", "包子:bāozi", "晚饭:wǎnfàn"],
      ["去:qù", "买:mǎi", "吃:chī", "坐:zuò"],
      ["哪儿:nǎr", "怎么:zěnme", "非常:fēicháng", "出租车:chūzūchē"],
    ],
    or: [
      [
        "Quiero ir al súper a comprar cosas.",
        ["我", "想", "去", "超市", "买", "东西"],
        "Verbos en serie: el segundo dice para qué.",
      ],
      [
        "¿Cómo vamos?",
        ["我们", "怎么", "去"],
        "怎么 + verbo pregunta la manera.",
      ],
      [
        "Vamos en taxi al restaurante Xi'an.",
        ["我们", "坐", "出租车", "去", "西安饭店"],
        "Primero el medio (坐出租车), después la acción (去).",
      ],
      [
        "Mamá, quiero comer arroz.",
        ["妈妈", "我", "想", "吃", "米饭"],
        "想吃 significa «querer comer». El alimento va después de 吃.",
      ],
    ],
    es: [
      [
        "你去超市买什么？",
        [
          "¿Qué vas a comprar al súper?",
          "¿Cuándo vas al súper?",
          "¿Cómo vas al súper?",
          "¿Querés ir al súper?",
        ],
        "买什么 = comprar qué.",
      ],
      [
        "那边的包子非常好吃。",
        [
          "Los baozi de ahí son riquísimos.",
          "Los baozi de acá son caros.",
          "No me gustan los baozi.",
          "Quiero comprar baozi.",
        ],
        "非常 = muy, re.",
      ],
      [
        "我不想吃包子。",
        [
          "No quiero comer baozi.",
          "Quiero comer baozi.",
          "No sé hacer baozi.",
          "Los baozi son ricos.",
        ],
        "不想 = no querer.",
      ],
      [
        "我想买些牛奶。",
        [
          "Quiero comprar un poco de leche.",
          "Quiero comprar fideos.",
          "No quiero leche.",
          "Quiero ir al súper.",
        ],
        "些 = algo de, un poco.",
      ],
    ],
  },
  {
    n: 7,
    t: "我晚上六点半下班",
    es_t: "Salgo del trabajo a las 6:30 de la tarde",
    vocab:
      "现在 点 分 半 上午 中午 下午 晚上 课 吧 电影 电影院 有事 事 在 店 里 买菜 分钟 后 看",
    om: [
      [
        "¿Cómo se dice 10:10?",
        ["十点十分", "十点十", "十分十点", "十点半"],
        "Cuando son «diez minutos», 分 no se puede omitir.",
      ],
      [
        "¿Cómo proponés encontrarse a las dos de la tarde?",
        [
          "我们下午两点见吧。",
          "我们两点下午见吧。",
          "下午我们见两点吧。",
          "我们见下午两点吧。",
        ],
        "Primero la franja (下午), después la hora, y todo antes del verbo.",
      ],
      [
        "¿Qué expresa 吧 en 我们去西安饭店吃晚饭吧?",
        ["Una sugerencia", "Una pregunta de sí o no", "Pasado", "Posesión"],
        "吧 al final propone o sugiere algo.",
      ],
      [
        "«我晚上六点半下班。» ¿A qué hora sale del trabajo quien habla?",
        ["18:30", "6:30", "16:30", "18:00"],
        "晚上六点半 = 6 y media de la tarde-noche.",
      ],
    ],
    un: [
      ["现在:xiànzài", "点:diǎn", "分:fēn", "半:bàn"],
      ["上午:shàngwǔ", "中午:zhōngwǔ", "下午:xiàwǔ", "晚上:wǎnshang"],
      ["上课:shàngkè", "下课:xiàkè", "电影:diànyǐng", "电影院:diànyǐngyuàn"],
      ["吧:ba", "见:jiàn", "有事:yǒu shì", "分钟:fēnzhōng"],
    ],
    or: [
      [
        "Salgo del trabajo a las seis y media de la tarde.",
        ["我", "晚上", "六点半", "下班"],
        "La hora va antes del verbo.",
      ],
      [
        "Nos vemos a las dos de la tarde.",
        ["我们", "下午", "两点", "见", "吧"],
        "Con 吧 es una propuesta.",
      ],
      [
        "A la tarde todavía tengo cosas que hacer.",
        ["我", "下午", "还", "有事"],
        "下午 indica cuándo. 还有事 significa que todavía tenés algo que hacer.",
      ],
      [
        "¿Dónde estás?",
        ["你", "在", "哪儿", "呢"],
        "在哪儿 pregunta por la ubicación de alguien. 你在哪儿呢 significa «¿Dónde estás?».",
      ],
    ],
    es: [
      [
        "现在几点？",
        ["¿Qué hora es?", "¿Qué fecha es?", "¿Dónde estás?", "¿Tenés clase?"],
        "几点 = qué hora.",
      ],
      [
        "我上午十点十分有课。",
        [
          "Tengo clase a las 10:10 de la mañana.",
          "Tengo clase a las 10:30.",
          "Salgo de clase a las 10.",
          "Tengo clase a las 2 de la tarde.",
        ],
        "有课 = tener clase.",
      ],
      [
        "我四点半下课。",
        [
          "Salgo de clase a las 4:30.",
          "Entro a clase a las 4:30.",
          "Salgo del trabajo a las 4:30.",
          "Tengo clase a las 4.",
        ],
        "下课 = terminar la clase.",
      ],
      [
        "好，我十分钟后去。",
        [
          "Bueno, voy en diez minutos.",
          "Bueno, voy a las diez.",
          "Bueno, voy mañana.",
          "No puedo ir.",
        ],
        "十分钟后 = dentro de diez minutos.",
      ],
    ],
  },
  {
    n: 8,
    t: "我爸爸也在医院工作",
    es_t: "Mi papá también trabaja en el hospital",
    vocab:
      "小猫 猫 只 房间 外 看见 桌子 上 下 前 漂亮 真 书店 书 学校 到 能 午饭 医院 医生 病人 多 大 胡医生",
    om: [
      [
        "Ves un gatito afuera de la habitación. ¿Cómo lo decís?",
        [
          "房间外有一只小猫。",
          "房间外有一口小猫。",
          "小猫有一只房间外。",
          "房间外是小猫一只。",
        ],
        "只 es el clasificador de muchos animales.",
      ],
      [
        "¿Dónde va 在 + lugar en la oración?",
        [
          "Antes del verbo",
          "Al final",
          "Antes del sujeto",
          "Después del objeto",
        ],
        "我在学校吃午饭: 在学校 va antes de 吃.",
      ],
      [
        "Le preguntan a Li Wen «下午两点你能到吗？». ¿Qué quieren saber?",
        [
          "Si Li Wen puede llegar a las 2 de la tarde",
          "Qué hora es",
          "Dónde está la librería",
          "Si quiere almorzar",
        ],
        "能 = poder (tener posibilidad).",
      ],
      [
        "«我爸爸也在医院工作。» ¿Dónde trabaja el papá de quien habla?",
        ["En un hospital", "En una escuela", "En una librería", "En casa"],
        "医院 = hospital.",
      ],
    ],
    un: [
      ["小猫:xiǎomāo", "房间:fángjiān", "桌子:zhuōzi", "漂亮:piàoliang"],
      ["书店:shūdiàn", "学校:xuéxiào", "医院:yīyuàn", "医生:yīshēng"],
      ["能:néng", "到:dào", "真:zhēn", "看见:kànjiàn"],
      ["午饭:wǔfàn", "病人:bìngrén", "外:wài", "前:qián"],
    ],
    or: [
      [
        "Este gatito es muy lindo.",
        ["这只", "小猫", "真", "漂亮"],
        "真 + adjetivo = ¡qué…!",
      ],
      [
        "Almuerzo en la escuela.",
        ["我", "在", "学校", "吃", "午饭"],
        "在 + lugar antes del verbo.",
      ],
      [
        "Veámonos frente a la librería de la escuela.",
        ["在", "学校", "书店", "前", "见", "吧"],
        "Lugar + 前 = delante de.",
      ],
      [
        "Mi papá también trabaja en el hospital.",
        ["我", "爸爸", "也", "在", "医院", "工作"],
        "也 va antes de 在 + lugar.",
      ],
    ],
    es: [
      [
        "小雪的手机在桌子上呢。",
        [
          "El celular de Xiaoxue está sobre la mesa.",
          "El celular de Xiaoxue está debajo de la mesa.",
          "Xiaoxue está en la habitación.",
          "Xiaoxue no tiene celular.",
        ],
        "桌子上 = sobre la mesa.",
      ],
      [
        "我没看见。",
        ["No lo vi.", "Lo vi.", "No sé.", "No quiero ir."],
        "没 + verbo = no pasó.",
      ],
      [
        "大医院病人多。",
        [
          "En los hospitales grandes hay muchos pacientes.",
          "El hospital es chico.",
          "Hay pocos médicos.",
          "Mi papá es médico.",
        ],
        "病人 = paciente.",
      ],
      [
        "我不能去学校吃午饭。",
        [
          "No puedo ir a almorzar a la escuela.",
          "Almuerzo en la escuela.",
          "Quiero almorzar en casa.",
          "Puedo ir a la escuela.",
        ],
        "不能 = no poder.",
      ],
    ],
  },
  {
    n: 9,
    t: "我明天上午在学校学习",
    es_t: "Mañana a la mañana estudio en la escuela",
    vocab:
      "前边 家 那个 外边 椅子 本 第 学习 小狗 狗 电视 唱歌 歌 好听 白天 读书 读 朋友 玩",
    om: [
      [
        "«学校前边有一家电影院». ¿Qué hay delante de la escuela?",
        ["Un cine", "Un súper", "Una librería", "Un hospital"],
        "Oración existencial: lugar + 有 + cosa.",
      ],
      [
        "¿Cómo decís «Nos vemos a las siete afuera del cine»?",
        [
          "我们七点在电影院外边见。",
          "我们在电影院外边七点见。",
          "在电影院外边我们见七点。",
          "我们见七点在电影院外边。",
        ],
        "Tiempo antes que lugar, y los dos antes del verbo.",
      ],
      [
        "«这是我的第二本中文书。» ¿Qué libro está mostrando esta persona?",
        [
          "Su segundo libro de chino",
          "Dos libros de chino",
          "Un libro de chino viejo",
          "El libro de Bai Jiayue",
        ],
        "第 + número = ordinal.",
      ],
      [
        "Una persona escucha cantar a otra y le dice «你唱歌很好听». ¿Qué le está diciendo?",
        [
          "Que canta muy lindo",
          "Que canta muy fuerte",
          "Que no sabe cantar",
          "Que cante mañana",
        ],
        "好听 = lindo de escuchar.",
      ],
    ],
    un: [
      ["前边:qiánbian", "外边:wàibian", "椅子:yǐzi", "那个:nàge"],
      ["学习:xuéxí", "读书:dú shū", "唱歌:chàng gē", "玩:wán"],
      ["小狗:xiǎogǒu", "电视:diànshì", "朋友:péngyou", "白天:báitiān"],
      ["第:dì", "本:běn", "好听:hǎotīng", "书:shū"],
    ],
    or: [
      [
        "Mañana a la mañana estudio en la escuela.",
        ["我", "明天", "上午", "在", "学校", "学习"],
        "Tiempo antes que lugar: 明天上午在学校.",
      ],
      [
        "Sobre la silla hay un libro de chino.",
        ["椅子上", "有", "一本", "中文书"],
        "本 es el clasificador de libros.",
      ],
      [
        "Delante de la escuela hay un cine.",
        ["学校", "前边", "有", "一家", "电影院"],
        "家 sirve de clasificador de negocios.",
      ],
      [
        "A la noche voy con amigos a cantar afuera.",
        ["晚上", "和", "朋友们", "去", "外边", "唱歌"],
        "晚上 indica cuándo y 和朋友们 indica con quién salís a cantar.",
      ],
    ],
    es: [
      [
        "明天星期六，你做什么？",
        [
          "Mañana es sábado, ¿qué hacés?",
          "Hoy es sábado, ¿qué hacés?",
          "Mañana es domingo.",
          "¿Qué hiciste el sábado?",
        ],
        "做什么 = qué hacés.",
      ],
      [
        "我在家里做饭、看电视。",
        [
          "Cocino y miro tele en casa.",
          "Miro tele en la escuela.",
          "No cocino en casa.",
          "Juego con el perro.",
        ],
        "在家里 = en casa.",
      ],
      [
        "椅子上的书是谁的？",
        [
          "¿De quién es el libro de la silla?",
          "¿Dónde está la silla?",
          "¿Es tu libro de chino?",
          "El libro es mío.",
        ],
        "谁的 = de quién.",
      ],
      [
        "电影院前边是一家超市。",
        [
          "Delante del cine hay un súper.",
          "Detrás del cine hay un súper.",
          "El súper está lejos.",
          "Delante del súper hay un cine.",
        ],
        "También se usa 是 para decir qué hay en un lugar.",
      ],
    ],
  },
  {
    n: 10,
    t: "这儿的苹果真便宜!",
    es_t: "¡Las manzanas de acá son muy baratas!",
    vocab:
      "这儿 杯子 售货员 这边 这些 那些 钱 块 水果 苹果 斤 便宜 衣服 件 商店 穿 女 男 贵 怎么样 元 毛",
    om: [
      [
        "Estás comprando vasos. ¿Cómo preguntás cuánto sale cada uno?",
        ["多少钱一个？", "几个钱？", "多大一个？", "一个几岁？"],
        "多少钱 = cuánto cuesta.",
      ],
      [
        "¿Cómo se dice ¥3,50 hablando?",
        ["三块五", "三毛五", "五块三", "三元五元"],
        "Hablando: 块 (yuan) y 毛 (décimos). El último se puede omitir.",
      ],
      [
        "¿Para qué sirve 怎么样?",
        [
          "Para pedir opinión o preguntar cómo está algo",
          "Para preguntar el precio",
          "Para preguntar la hora",
          "Para negar",
        ],
        "这件衣服怎么样? = ¿qué tal esta ropa?",
      ],
      [
        "«这些是女孩子穿的衣服». ¿Qué ropa es?",
        ["Ropa de nena", "Ropa de nene", "Ropa cara", "Ropa nueva"],
        "女孩子 = nena; 男孩子 = nene.",
      ],
    ],
    un: [
      ["杯子:bēizi", "钱:qián", "块:kuài", "便宜:piányi"],
      ["苹果:píngguǒ", "水果:shuǐguǒ", "斤:jīn", "贵:guì"],
      ["衣服:yīfu", "件:jiàn", "穿:chuān", "商店:shāngdiàn"],
      ["售货员:shòuhuòyuán", "怎么样:zěnmeyàng", "这儿:zhèr", "元:yuán"],
    ],
    or: [
      [
        "Las manzanas de acá son muy baratas.",
        ["这儿的", "苹果", "真", "便宜"],
        "Adjetivo como predicado, sin 是.",
      ],
      [
        "Estos cuestan cinco yuanes cada uno.",
        ["这些", "五块钱", "一个"],
        "五块钱一个 indica el precio por unidad, cinco yuanes cada uno.",
      ],
      [
        "¿Qué tal esta ropa?",
        ["这件", "衣服", "怎么样"],
        "件 es el clasificador de la ropa.",
      ],
      [
        "Mi habitación no es grande.",
        ["我的", "房间", "不", "大"],
        "Con adjetivos, 不 va directo antes.",
      ],
    ],
    es: [
      [
        "苹果三块五一斤。",
        [
          "Las manzanas salen 3,50 el jin.",
          "Las manzanas salen 5,30 el jin.",
          "Compro tres manzanas.",
          "Las manzanas son caras.",
        ],
        "一斤 = medio kilo.",
      ],
      [
        "这件一百。",
        [
          "Esta prenda sale cien.",
          "Esta prenda sale diez.",
          "Quiero comprar una.",
          "Es muy barata.",
        ],
        "一百 = 100.",
      ],
      [
        "这个杯子怎么样？",
        [
          "¿Qué tal este vaso?",
          "¿Cuánto sale este vaso?",
          "No me gusta este vaso.",
          "¿Dónde hay vasos?",
        ],
        "怎么样 = qué tal.",
      ],
      [
        "男孩子的衣服在那儿。",
        [
          "La ropa de nene está allá.",
          "La ropa de nena está acá.",
          "No hay ropa de nene.",
          "Esa ropa es cara.",
        ],
        "那儿 = allá.",
      ],
    ],
  },
  {
    n: 11,
    t: "我读大学呢",
    es_t: "Estoy en la universidad",
    vocab:
      "什么时候 时候 知道 正在 找 后边 开车 开 车 大学 大学生 学医 起床 睡觉 睡 那里 哪里 昨天 问 说 要 小朋友 弟弟",
    om: [
      [
        "¿Qué tipo de pregunta es «你开车没开车？»?",
        [
          "Afirmativa-negativa: ¿manejaste o no?",
          "Una orden",
          "Una sugerencia",
          "Una pregunta con 吗",
        ],
        "Verbo + 没/不 + verbo = pregunta afirmativa-negativa.",
      ],
      [
        "¿Qué significa «我读大学呢»?",
        [
          "Estoy estudiando en la universidad.",
          "Leí un libro.",
          "Quiero ir a la universidad.",
          "Soy profesor.",
        ],
        "Verbo + 呢 = acción en curso.",
      ],
      [
        "Completá: 学生们 ___ 上课呢。",
        ["正在", "要", "没", "吗"],
        "正在 + verbo (+ 呢) = estar haciendo algo.",
      ],
      [
        "El hermanito todavía está durmiendo. ¿Cuál es correcta?",
        ["他还在睡觉呢。", "他在还睡觉。", "他睡觉还在呢。", "他还睡觉在。"],
        "还 + 在 + verbo + 呢.",
      ],
    ],
    un: [
      ["知道:zhīdào", "正在:zhèngzài", "找:zhǎo", "开车:kāi chē"],
      ["大学:dàxué", "大学生:dàxuéshēng", "读:dú", "后边:hòubian"],
      ["起床:qǐchuáng", "睡觉:shuìjiào", "昨天:zuótiān", "弟弟:dìdi"],
      ["问:wèn", "说:shuō", "要:yào", "小朋友:xiǎopéngyou"],
    ],
    or: [
      [
        "Estoy estudiando en la universidad.",
        ["我", "读", "大学", "呢"],
        "读大学 significa «estudiar en la universidad». 呢 indica que esa situación continúa.",
      ],
      [
        "¿Está detrás del súper?",
        ["它", "是不是", "在", "超市", "后边"],
        "是不是 = pregunta afirmativa-negativa.",
      ],
      [
        "Hoy quiere jugar con amiguitos.",
        ["他", "今天", "要", "和", "小朋友", "玩"],
        "要 + verbo = querer/planear hacer.",
      ],
      [
        "Todavía no sé, lo estoy buscando.",
        ["还", "不", "知道", "正在", "找", "呢"],
        "还不知道 significa «todavía no sé». 正在找呢 indica que la búsqueda sigue en curso.",
      ],
    ],
    es: [
      [
        "你什么时候能到饭店？",
        [
          "¿Cuándo podés llegar al restaurante?",
          "¿Dónde está el restaurante?",
          "¿Vas en auto al restaurante?",
          "Ya llegué al restaurante.",
        ],
        "什么时候 = cuándo.",
      ],
      [
        "我没开车，坐车呢。",
        [
          "No vine manejando, voy en transporte.",
          "Estoy manejando.",
          "No tengo auto.",
          "Voy a pie.",
        ],
        "坐车 = ir en un vehículo como pasajero.",
      ],
      [
        "弟弟起床没起床？",
        [
          "¿El hermanito se levantó o no?",
          "¿El hermanito está durmiendo?",
          "¿El hermanito va al súper?",
          "El hermanito se levantó.",
        ],
        "起床 = levantarse.",
      ],
      [
        "我学医，我们的课很多。",
        [
          "Estudio medicina, tenemos muchas clases.",
          "Soy médico, trabajo mucho.",
          "Estudio chino, tengo pocas clases.",
          "No tengo clases.",
        ],
        "学医 = estudiar medicina.",
      ],
    ],
  },
  {
    n: 12,
    t: "昨天下雪了",
    es_t: "Ayer nevó",
    vocab:
      "天气 雪 雨 了 有点儿 觉得 冷 公司 来 生病 病 看病 太 热 药 半天 再 水 喝 回家 回 这里 一点儿",
    om: [
      [
        "¿Cómo preguntás qué tal está el tiempo hoy?",
        ["今天天气怎么样？", "今天几号？", "今天星期几？", "今天你忙吗？"],
        "天气 = clima; 怎么样 = qué tal.",
      ],
      [
        "En 下雪了, ¿qué indica 了?",
        [
          "Un cambio: empezó a nevar",
          "Una pregunta",
          "Una sugerencia",
          "Posesión",
        ],
        "了 al final marca una situación nueva.",
      ],
      [
        "¿Cómo exclamás que hizo muchísimo frío?",
        ["太冷了！", "太冷！", "冷太了！", "太了冷！"],
        "太 + adjetivo + 了 = ¡demasiado…!",
      ],
      [
        "El médico te dice «回家后再喝些热水». ¿Qué te recomienda?",
        [
          "Tomar agua caliente al volver a casa",
          "Ir a trabajar",
          "Tomar leche fría",
          "Comer fideos",
        ],
        "En China se recomienda tomar agua caliente cuando estás enfermo.",
      ],
    ],
    un: [
      ["天气:tiānqì", "下雪:xià xuě", "下雨:xià yǔ", "冷:lěng"],
      ["觉得:juéde", "有点儿:yǒudiǎnr", "生病:shēngbìng", "看病:kànbìng"],
      ["公司:gōngsī", "来:lái", "药:yào", "热水:rèshuǐ"],
      ["热:rè", "喝:hē", "回家:huí jiā", "半天:bàntiān"],
    ],
    or: [
      [
        "Ayer nevó.",
        ["昨天", "下雪", "了"],
        "昨天 indica cuándo ocurrió. 下雪了 significa que nevó.",
      ],
      [
        "Ayer fui al hospital a que me vean.",
        ["我", "昨天", "去", "医院", "看病", "了"],
        "去医院 indica el destino y 看病 el motivo de la visita.",
      ],
      [
        "Este vaso es demasiado chico.",
        ["这个", "杯子", "太", "小", "了"],
        "太…了 = demasiado.",
      ],
      [
        "Me parece que hace mucho frío.",
        ["我", "觉得", "很", "冷"],
        "觉得 = me parece, siento.",
      ],
    ],
    es: [
      [
        "雨大吗？",
        ["¿Llueve fuerte?", "¿Nieva?", "¿Hace frío?", "¿Hace calor?"],
        "雨 = lluvia; 大 = fuerte.",
      ],
      [
        "你昨天没来公司。",
        [
          "Ayer no viniste a la empresa.",
          "Ayer viniste a la empresa.",
          "Hoy no vengo a la empresa.",
          "Ayer fuiste al hospital.",
        ],
        "没来 = no vino.",
      ],
      [
        "医生，我病了。",
        [
          "Doctor, estoy enfermo.",
          "Doctor, estoy bien.",
          "Doctor, tengo calor.",
          "Doctor, gracias.",
        ],
        "病了 = me enfermé.",
      ],
      [
        "吃一点儿药，今天休息半天吧。",
        [
          "Tomá un poco de remedio y hoy descansá medio día.",
          "Hoy trabajá medio día.",
          "No tomes remedios.",
          "Mañana volvé al hospital.",
        ],
        "半天 = medio día.",
      ],
    ],
  },
  {
    n: 13,
    t: "请给我一杯茶",
    es_t: "Por favor, dame una taza de té",
    vocab:
      "请 给 杯 茶 可以 问题 卖 打电话 打 一下 服务员 早饭 面包 鸡蛋 一半 先生 坐",
    om: [
      [
        "Estás en un café. ¿Cómo pedís una taza de té con cortesía?",
        [
          "请给我一杯茶。",
          "请我给一杯茶。",
          "给请我一杯茶。",
          "请给一杯我茶。",
        ],
        "Doble objeto: 给 + persona + cosa.",
      ],
      [
        "¿Qué expresa 可以 en «我可以再问您一个问题吗？»?",
        ["Pedir permiso: ¿puedo…?", "Saber hacer algo", "Querer", "Pasado"],
        "可以 = poder (permiso).",
      ],
      [
        "«你可以打电话问一下». ¿Qué agrega 一下?",
        [
          "Que es algo breve, «un toque»",
          "Que es una orden",
          "Que pasó ayer",
          "Que es una pregunta",
        ],
        "Verbo + 一下 = hacerlo un ratito.",
      ],
      [
        "Pedís un jin de ravioles chinos. Te dicen «一斤有四十个» y respondés «太多了，我要一半吧». ¿Por qué pedís la mitad?",
        [
          "Porque un jin era demasiado",
          "Porque no le gustan",
          "Porque son caros",
          "Porque quiere arroz",
        ],
        "太多了 significa «es demasiado». Con 我要一半吧 pedís la mitad de la porción.",
      ],
    ],
    un: [
      ["请:qǐng", "给:gěi", "茶:chá", "杯:bēi"],
      ["可以:kěyǐ", "问题:wèntí", "卖:mài", "一下:yíxià"],
      ["服务员:fúwùyuán", "面包:miànbāo", "鸡蛋:jīdàn", "早饭:zǎofàn"],
      ["一半:yíbàn", "先生:xiānsheng", "打电话:dǎ diànhuà", "再:zài"],
    ],
    or: [
      [
        "Por favor, dame una taza de té.",
        ["请", "给", "我", "一杯", "茶"],
        "请 hace más cortés el pedido. Después de 给 va la persona que recibe el té y luego lo que se pide.",
      ],
      [
        "¿Puedo hacerle una pregunta más?",
        ["我", "可以", "再", "问", "您", "一个", "问题", "吗"],
        "问 + persona + pregunta (doble objeto).",
      ],
      [
        "Déjeme mirar un momento.",
        ["我", "看", "一下"],
        "看一下 significa «echar un vistazo». 一下 indica que la acción es breve.",
      ],
      [
        "Quiero un jin de dumplings.",
        ["我", "要", "一斤", "饺子"],
        "要 = pedir/querer algo.",
      ],
    ],
    es: [
      [
        "请坐，您喝什么？",
        [
          "Siéntese, ¿qué va a tomar?",
          "Siéntese, ¿qué va a comer?",
          "Gracias, chau.",
          "¿Quiere té?",
        ],
        "请坐 = siéntese, por favor.",
      ],
      [
        "那个小店卖不卖手机？",
        [
          "¿Ese negocito vende celulares?",
          "¿Dónde compro un celular?",
          "Ese negocio es chico.",
          "No tengo celular.",
        ],
        "卖 = vender (买 = comprar).",
      ],
      [
        "我还没吃早饭。",
        [
          "Todavía no desayuné.",
          "Ya desayuné.",
          "No quiero desayunar.",
          "Desayuno pan.",
        ],
        "还没 = todavía no.",
      ],
      [
        "请给我一杯牛奶。",
        [
          "Por favor, deme un vaso de leche.",
          "Por favor, deme un té.",
          "No quiero leche.",
          "¿Tiene leche?",
        ],
        "一杯 = un vaso/taza.",
      ],
    ],
  },
  {
    n: 14,
    t: "我看了一个电影",
    es_t: "Vi una película",
    vocab:
      "火车 有些 有的 汉语 写 汉字 字 都 听 听见 不要 说话 话 明年 上学 小学 中学 小学生 中学生 晚 哪些",
    om: [
      [
        "¿Qué indica 了 en «我看了一个电影»?",
        [
          "Que la acción ya ocurrió",
          "Que va a ocurrir",
          "Una pregunta",
          "Una sugerencia",
        ],
        "Verbo + 了 = acción completada.",
      ],
      [
        "¿Cuál es la negación correcta de «Ayer fui al negocio»?",
        [
          "我昨天没去商店。",
          "我昨天没去商店了。",
          "我昨天不去了商店。",
          "我没昨天去商店了。",
        ],
        "En la negación se usa 没 y desaparece el 了.",
      ],
      [
        "Hablás de los caracteres de la clase. ¿Cómo decís «Ya todos sabemos escribirlos»?",
        [
          "我们都会写了。",
          "都我们会写了。",
          "我们会都写了。",
          "我们会写了都。",
        ],
        "都 va después de quiénes y antes del verbo.",
      ],
      [
        "¿Cómo pide un docente que todos dejen de hablar?",
        ["请大家不要说话！", "大家说话吧！", "请大家说汉语！", "大家好！"],
        "不要 + verbo = no hagan…",
      ],
    ],
    un: [
      ["火车:huǒchē", "看见:kànjiàn", "有些:yǒuxiē", "都:dōu"],
      ["汉语:Hànyǔ", "汉字:Hànzì", "写:xiě", "字:zì"],
      ["听:tīng", "听见:tīngjiàn", "说话:shuōhuà", "不要:búyào"],
      ["明年:míngnián", "上学:shàngxué", "小学:xiǎoxué", "中学:zhōngxué"],
    ],
    or: [
      [
        "Vi una película.",
        ["我", "看了", "一个", "电影"],
        "En 看了一个电影, 了 indica que ya viste la película.",
      ],
      [
        "Todos sabemos escribirlos ya.",
        ["我们", "都", "会", "写", "了"],
        "都 incluye a todo el grupo. 会写了 indica que ya saben escribir.",
      ],
      [
        "Profe, no escucho.",
        ["老师", "我", "听不见"],
        "听不见 = no llego a escuchar.",
      ],
      [
        "El año que viene nuestra hija empieza la secundaria.",
        ["明年", "女儿", "上", "中学"],
        "上中学 = empezar la secundaria.",
      ],
    ],
    es: [
      [
        "你们上火车后看见王老师了吗？",
        [
          "¿Vieron al profe Wang después de subir al tren?",
          "¿Fueron en tren?",
          "¿El profe Wang subió al tren?",
          "¿Dónde está el tren?",
        ],
        "上火车 = subir al tren.",
      ],
      [
        "有些人睡觉了。",
        [
          "Algunos se durmieron.",
          "Todos se durmieron.",
          "Nadie durmió.",
          "Quiero dormir.",
        ],
        "有些 = algunos.",
      ],
      [
        "你们会说汉语了。",
        [
          "Ya saben hablar chino.",
          "No saben hablar chino.",
          "Quieren hablar chino.",
          "Hablen chino.",
        ],
        "会…了 = ahora ya saben.",
      ],
      [
        "太晚了，睡觉吧。",
        [
          "Es muy tarde, vamos a dormir.",
          "Es temprano, vamos a jugar.",
          "Ya me levanté.",
          "Estoy muy cansado.",
        ],
        "太晚了 = es demasiado tarde.",
      ],
    ],
  },
  {
    n: 15,
    t: "大兴机场见!",
    es_t: "¡Nos vemos en el aeropuerto de Daxing!",
    vocab:
      "爱 去年 男朋友 好玩儿 西安 北京 飞机 小时 家人 时间 机场 接 住 那 大兴机场 早",
    om: [
      [
        "¿Qué quiere saber alguien que pregunta «你们爱吃哪个菜？»?",
        [
          "Qué plato les gusta",
          "Si saben cocinar",
          "Cuánto cuesta el plato",
          "Si tienen hambre",
        ],
        "爱吃 = encantar comer.",
      ],
      [
        "Elegí la oración «Me gusta este, y también aquel».",
        [
          "我喜欢这个，也喜欢那个。",
          "我喜欢这个，那个也喜欢我。",
          "我也喜欢这个那个。",
          "这个喜欢我，也那个。",
        ],
        "Estructura «…，也…»: dos cláusulas paralelas.",
      ],
      [
        "«坐飞机去北京，要九个小时。» ¿Cuánto dura este vuelo a Beijing?",
        ["Nueve horas", "Dos horas", "Ocho horas", "Doce horas"],
        "九个小时 significa «nueve horas». En esta frase 要 indica cuánto tiempo lleva el viaje.",
      ],
      [
        "«那我们大兴机场见！» ¿Dónde acuerdan encontrarse?",
        [
          "En el aeropuerto de Daxing",
          "En la casa de Li Wen",
          "En Xi'an",
          "En la escuela",
        ],
        "大兴机场见! = ¡nos vemos en el aeropuerto de Daxing!",
      ],
    ],
    un: [
      ["北京:Běijīng", "西安:Xī'ān", "飞机:fēijī", "机场:jīchǎng"],
      ["去年:qùnián", "男朋友:nánpéngyou", "好玩儿:hǎowánr", "爱:ài"],
      ["小时:xiǎoshí", "时间:shíjiān", "家人:jiārén", "接:jiē"],
      ["住:zhù", "早:zǎo", "那:nà", "中国菜:Zhōngguócài"],
    ],
    or: [
      [
        "Me encanta comer comida china, y también me gusta cocinarla.",
        ["我", "爱吃", "中国菜", "也", "喜欢", "做"],
        "也 introduce la segunda actividad que te gusta, cocinar.",
      ],
      [
        "El año pasado fui a Xi'an con mi novio.",
        ["去年", "我", "和", "男朋友", "去了", "西安"],
        "去年 sitúa el viaje el año pasado. 和男朋友 indica con quién viajaste.",
      ],
      [
        "Nos vemos en el aeropuerto de Daxing.",
        ["我们", "在", "大兴机场", "见", "吧"],
        "在 + lugar + 见.",
      ],
      [
        "Toda mi familia está en Beijing.",
        ["我", "家人", "都", "在", "北京"],
        "都 va antes de 在 y expresa que toda la familia está en Beijing.",
      ],
    ],
    es: [
      [
        "这些菜都好吃，还很好看。",
        [
          "Todos estos platos son ricos y además lindos.",
          "Estos platos no son ricos.",
          "Quiero cocinar estos platos.",
          "Estos platos son caros.",
        ],
        "…，还… = y además.",
      ],
      [
        "大家多吃点儿。",
        [
          "Coman más, todos.",
          "Coman menos.",
          "Todos comieron.",
          "Vamos a comer afuera.",
        ],
        "En China invitar a comer más es hospitalidad.",
      ],
      [
        "今年我也想去北京。",
        [
          "Este año yo también quiero ir a Beijing.",
          "El año pasado fui a Beijing.",
          "Este año no voy a Beijing.",
          "Vivo en Beijing.",
        ],
        "今年 = este año.",
      ],
      [
        "你们的飞机到北京要几个小时？",
        [
          "¿Cuántas horas tarda su avión a Beijing?",
          "¿A qué hora sale su avión?",
          "¿Llegan a Beijing el domingo?",
          "¿Dónde está el aeropuerto?",
        ],
        "要 + tiempo = tardar.",
      ],
    ],
  },
];

// Vocabulario permitido acumulado (por carácter) para no adelantar palabras de unidades siguientes.
const EXTRA = {
  1: "AI，。！？、",
  4: "是的",
  6: "号 些",
  7: "见 还",
  13: "斤 饺子",
};
let semilla = 12345;
function rnd() {
  semilla = (semilla * 1103515245 + 12345) % 2147483648;
  return semilla / 2147483648;
}
function mezclar(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const out = [];
for (const u of U) {
  const tema = "Unidad " + u.n + " · " + u.t;
  const id = (t, i) =>
    "u" + String(u.n).padStart(2, "0") + "-" + t + "-" + (i + 1);
  const base = { tema, fecha: FECHA, unidad: u.n };
  u.om.forEach(([c, o, x], i) =>
    out.push({
      id: id("om", i),
      tipo: "opcion_multiple",
      consigna: c,
      opciones: mezclar(o),
      respuesta: o[0],
      explicacion: x,
      ...base,
    }),
  );
  u.un.forEach((g, i) => {
    const pares = g.map((s) => {
      const k = s.indexOf(":");
      return { hanzi: s.slice(0, k), pinyin: s.slice(k + 1) };
    });
    out.push({
      id: id("un", i),
      tipo: "unir_hanzi_pinyin",
      consigna: "Uní cada hanzi con su pinyin.",
      opciones: pares,
      respuesta: Object.fromEntries(pares.map((p) => [p.hanzi, p.pinyin])),
      explicacion: pares.map((p) => p.hanzi + " = " + p.pinyin).join(" · "),
      ...base,
    });
  });
  u.or.forEach(([esp, toks, x], i) =>
    out.push({
      id: id("or", i),
      tipo: "ordenar_oracion",
      consigna: "Ordená los caracteres para decir: «" + esp + "»",
      opciones: mezclar(toks),
      respuesta: toks,
      explicacion: x,
      ...base,
    }),
  );
  u.es.forEach(([a, o, x], i) =>
    out.push({
      id: id("es", i),
      tipo: "escuchar_elegir",
      consigna:
        i % 2
          ? "Escuchá y elegí qué significa."
          : "Escuchá la frase y elegí su significado.",
      audio: a,
      opciones: mezclar(o),
      respuesta: o[0],
      explicacion: x,
      ...base,
    }),
  );
}
// Comprensión lectora: párrafos con el vocabulario visto hasta la unidad (2 en U1–6, 3 en U7–10, 5 en U11–15). Cada párrafo lleva de 3 a 5 preguntas.
const LECTURAS = require("./lecturas-libro.js");
let pinyinDe = null;
try {
  pinyinDe =
    require("/workspace/chino-ejercicios-tools/node_modules/pinyin-pro").pinyin;
} catch {}
const arreglarPinyin = (s) =>
  s
    .replace(/ ér/g, "r")
    .replace(/s+([，。！？：、“”])/g, "$1")
    .replace(/([，。！？：、“”])s+/g, "$1 ");
for (const u of U) {
  (LECTURAS[u.n] || []).forEach(([titulo, texto, preguntas, traduccion], i) => {
    const op = {
      texto,
      preguntas: preguntas.map(([pregunta, ops]) => ({
        pregunta,
        opciones: mezclar(ops),
      })),
    };
    if (pinyinDe) op.pinyin = arreglarPinyin(pinyinDe(texto));
    out.push({
      id: "u" + String(u.n).padStart(2, "0") + "-cl-" + (i + 1),
      tipo: "comprension_lectora",
      consigna: "Leé el párrafo y respondé: " + titulo,
      audio: texto,
      opciones: op,
      respuesta: preguntas.map((p) => p[1][0]),
      explicacion: "Traducción: " + traduccion,
      tema: "Unidad " + u.n + " · " + u.t,
      fecha: FECHA,
      unidad: u.n,
    });
  });
}
module.exports = { U, EXTRA, LECTURAS, out };
if (require.main === module) {
  fs.writeFileSync(
    path.join(__dirname, "..", "seed", "ejercicios-libro.json"),
    JSON.stringify(out, null, 2) + "\n",
  );
  console.log("ok", out.length);
}
