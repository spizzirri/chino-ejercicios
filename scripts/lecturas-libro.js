// Lecturas (comprension_lectora) por unidad: [título, párrafo, [[pregunta, [correcta, ...]], ...], traducción]
const L = {
  1: [
    [
      "Saludo en el aula",
      "王老师：“大家好！”学生们：“老师，您好！”王老师：“同学们好！”",
      [
        [
          "¿Quién saluda primero?",
          ["El profe Wang", "Los alumnos", "Xiaoyu", "Nadie"],
        ],
        [
          "¿Cómo contestan los alumnos?",
          [
            "Con respeto, usando 您",
            "Diciendo gracias",
            "Despidiéndose",
            "No contestan",
          ],
        ],
        [
          "¿Cómo saluda el profe al final?",
          ["¡Hola, chicos!", "Chau", "Gracias", "Perdón"],
        ],
      ],
      "Profe Wang: «¡Hola a todos!» Alumnos: «¡Hola, profe!» Profe Wang: «¡Hola, chicos!»",
    ],
    [
      "Xiaoyu y el profe",
      "小语：“王老师，你好！”王老师：“小语，你好！谢谢！”小语：“不客气。老师，再见！”王老师：“再见！”",
      [
        [
          "¿Qué le dice el profe a Xiaoyu después de saludarla?",
          ["Gracias", "Perdón", "Mucho gusto", "De nada"],
        ],
        [
          "¿Cómo termina el diálogo?",
          [
            "Se despiden",
            "Se piden perdón",
            "Se presentan",
            "Se saludan otra vez",
          ],
        ],
        [
          "¿Quién habla primero?",
          ["Xiaoyu", "El profe Wang", "Los alumnos", "Nadie"],
        ],
      ],
      "Xiaoyu: «¡Hola, profe Wang!» Profe: «¡Hola, Xiaoyu! ¡Gracias!» Xiaoyu: «De nada. ¡Chau, profe!» Profe: «¡Chau!»",
    ],
  ],
  2: [
    [
      "Me presento",
      "我叫李文。我是学生，我不是老师。我认识白家月，我很高兴。",
      [
        ["¿Cómo se llama?", ["Li Wen", "Bai Jiayue", "Wang Yifei", "Annie"]],
        [
          "¿Es profesor?",
          ["No, es alumno", "Sí, es profesor", "No lo dice", "Es médico"],
        ],
        [
          "¿A quién conoce?",
          ["A Bai Jiayue", "A Annie", "Al profe", "A nadie"],
        ],
      ],
      "Me llamo Li Wen. Soy alumno, no soy profesor. Conozco a Bai Jiayue y estoy muy contento.",
    ],
    [
      "¡Me confundiste!",
      "陈天中：“你好，安妮！”白家月：“我不是安妮，我是白家月。”陈天中：“对不起！”白家月：“没关系。”",
      [
        [
          "¿Con quién confunde Chen Tianzhong a Bai Jiayue?",
          ["Con Annie", "Con Li Wen", "Con la profe", "Con Xiaoyu"],
        ],
        [
          "¿Qué contesta ella al 对不起?",
          ["No pasa nada", "Gracias", "Chau", "Mucho gusto"],
        ],
        [
          "¿Quién pide perdón?",
          ["Chen Tianzhong", "Bai Jiayue", "Annie", "Li Wen"],
        ],
      ],
      "Chen: «¡Hola, Annie!» Bai: «No soy Annie, soy Bai Jiayue.» Chen: «¡Perdón!» Bai: «No pasa nada.»",
    ],
  ],
  3: [
    [
      "¿De dónde somos?",
      "我叫李文，我是中国人。白家月是法国人。我们的中文老师是王老师，他也是中国人。",
      [
        [
          "¿De dónde es Bai Jiayue?",
          ["De Francia", "De China", "De Tailandia", "No lo dice"],
        ],
        [
          "¿Quién es el profe de chino?",
          [
            "El profe Wang, que es chino",
            "Li Wen",
            "Bai Jiayue",
            "Un profe francés",
          ],
        ],
        [
          "¿De dónde es Li Wen?",
          ["De China", "De Francia", "De Tailandia", "No lo dice"],
        ],
      ],
      "Me llamo Li Wen, soy chino. Bai Jiayue es francesa. Nuestro profe de chino es el profe Wang; él también es chino.",
    ],
    [
      "La foto del celular",
      "这是陈天中的女朋友。她不是中国人，她是泰国人。陈天中也是泰国人。他们是学生。",
      [
        [
          "¿De qué país es la novia de Chen Tianzhong?",
          ["De Tailandia", "De China", "De Francia", "No lo dice"],
        ],
        [
          "¿Chen Tianzhong es chino?",
          ["No, es tailandés", "Sí, es chino", "Es francés", "Es profesor"],
        ],
        [
          "¿Qué son ellos?",
          ["Estudiantes", "Profesores", "Médicos", "No lo dice"],
        ],
      ],
      "Esta es la novia de Chen Tianzhong. No es china, es tailandesa. Chen Tianzhong también es tailandés. Son estudiantes.",
    ],
  ],
  4: [
    [
      "La familia de Yang Tongle",
      "我叫杨同乐。我家有四口人：爸爸、妈妈、妹妹和我。我没有哥哥。我妹妹今年十二岁。",
      [
        ["¿Cuántos son en su familia?", ["Cuatro", "Tres", "Cinco", "Dos"]],
        [
          "¿Cuántos años tiene su hermana menor?",
          ["Doce", "Diez", "Veinte", "Dos"],
        ],
        [
          "¿Tiene hermanos mayores?",
          ["No", "Sí, uno", "Sí, dos", "No lo dice"],
        ],
      ],
      "Me llamo Yang Tongle. En mi familia somos cuatro: papá, mamá, mi hermana menor y yo. No tengo hermanos mayores. Mi hermana tiene doce años.",
    ],
    [
      "Los hijos de Wang Yixue",
      "王一雪有两个孩子，一个儿子，一个女儿。她女儿今年十二岁，她儿子今年五岁。王一雪的姐姐是老师，她有二十个学生。",
      [
        [
          "¿Cuántos hijos tiene Wang Yixue?",
          ["Dos: un hijo y una hija", "Uno", "Tres", "Ninguno"],
        ],
        [
          "¿Cuántos alumnos tiene su hermana?",
          ["Veinte", "Doce", "Dos", "Cinco"],
        ],
        ["¿Cuántos años tiene el hijo?", ["Cinco", "Doce", "Veinte", "Dos"]],
      ],
      "Wang Yixue tiene dos hijos, un varón y una nena. La hija tiene 12 y el hijo 5. Su hermana mayor es profe y tiene veinte alumnos.",
    ],
  ],
  5: [
    [
      "Mi domingo",
      "今天五月十号，星期日。今天我不上班，我休息。我会做饭，我做面条儿。明天星期一，我上班。",
      [
        [
          "¿Qué día de la semana es hoy?",
          ["Domingo", "Lunes", "Sábado", "Viernes"],
        ],
        ["¿Qué cocina hoy?", ["Fideos", "Dumplings", "Arroz", "Nada"]],
        [
          "¿Qué hace mañana?",
          ["Trabaja", "Descansa", "Cocina fideos", "Va al súper"],
        ],
      ],
      "Hoy es 10 de mayo, domingo. Hoy no trabajo, descanso. Sé cocinar: hago fideos. Mañana es lunes y trabajo.",
    ],
    [
      "La compu nueva",
      "杨同乐有一个新电脑。他很喜欢它，它很好看。杨同乐会做饺子，也会做一些菜。星期天他也做饭。",
      [
        [
          "¿Qué tiene nuevo Yang Tongle?",
          ["Una computadora", "Un celular", "Un perro", "Un auto"],
        ],
        [
          "¿Qué sabe cocinar?",
          ["Dumplings y algunos platos", "Solo fideos", "Nada", "Solo arroz"],
        ],
        [
          "¿Cuándo cocina también?",
          ["Los domingos", "Los lunes", "Nunca", "Solo de noche"],
        ],
      ],
      "Yang Tongle tiene una computadora nueva. Le gusta mucho, es linda. Sabe hacer dumplings y algunos platos. Los domingos también cocina.",
    ],
  ],
  6: [
    [
      "Al súper",
      "明天白家月想去超市买东西。她想买些牛奶。陈天中也想去超市，他想买面条儿。",
      [
        [
          "¿Qué quiere comprar Bai Jiayue?",
          ["Leche", "Fideos", "Arroz", "Baozi"],
        ],
        [
          "¿Qué quiere comprar Chen Tianzhong?",
          ["Fideos", "Leche", "Un celular", "Nada"],
        ],
        [
          "¿Adónde quieren ir mañana?",
          ["Al súper", "Al cine", "Al hospital", "A la escuela"],
        ],
      ],
      "Mañana Bai Jiayue quiere ir al súper a comprar cosas: un poco de leche. Chen Tianzhong también quiere ir: quiere comprar fideos.",
    ],
    [
      "Cena en el restaurante Xi'an",
      "星期天刘明一家人去西安饭店吃晚饭。那边的包子非常好吃。刘小雪想吃包子，刘小明不想吃包子，他想吃米饭。他们坐出租车去。",
      [
        [
          "¿Qué quiere comer Liu Xiaoming?",
          ["Arroz", "Baozi", "Fideos", "Dumplings"],
        ],
        [
          "¿Cómo van al restaurante?",
          ["En taxi", "A pie", "En tren", "En avión"],
        ],
        [
          "¿Qué quiere comer Liu Xiaoxue?",
          ["Baozi", "Arroz", "Fideos", "Dumplings"],
        ],
      ],
      "El domingo la familia de Liu Ming va a cenar al restaurante Xi'an. Los baozi de ahí son riquísimos. Liu Xiaoxue quiere baozi; Liu Xiaoming no, quiere arroz. Van en taxi.",
    ],
  ],
  7: [
    [
      "Una cita",
      "现在上午九点。白家月十点十分有课。下午两点她和安妮见。",
      [
        [
          "¿A qué hora tiene clase Bai Jiayue?",
          ["A las 10:10", "A las 9:00", "A las 2:00", "A las 10:30"],
        ],
        [
          "¿Con quién se ve a las 2 de la tarde?",
          ["Con Annie", "Con Li Wen", "Con el profe", "Con nadie"],
        ],
        [
          "¿Qué hora es ahora?",
          ["Las 9 de la mañana", "Las 10:10", "Las 2 de la tarde", "Las 4:30"],
        ],
      ],
      "Son las 9 de la mañana. Bai Jiayue tiene clase a las 10:10. A las 2 de la tarde se ve con Annie.",
    ],
    [
      "¿Vamos al cine?",
      "李文下午想去电影院看电影。白家月下午有事，不想去。她明天下午两点还上课呢，四点半下课。",
      [
        [
          "¿Qué quiere hacer Li Wen a la tarde?",
          ["Ir al cine", "Ir al súper", "Estudiar", "Trabajar"],
        ],
        [
          "¿A qué hora sale de clase Bai Jiayue mañana?",
          ["A las 4:30", "A las 2:00", "A las 6:30", "A las 10:10"],
        ],
        [
          "¿Por qué Bai Jiayue no quiere ir?",
          [
            "Tiene cosas que hacer",
            "Está enferma",
            "No le gusta el cine",
            "Trabaja",
          ],
        ],
      ],
      "Li Wen quiere ir al cine a la tarde. Bai Jiayue tiene cosas que hacer y no quiere ir. Mañana a las 2 todavía tiene clase y sale a las 4:30.",
    ],
    [
      "Después del trabajo",
      "王一雪晚上六点半下班。刘明在家里。王一雪：“你去店里买些菜吧。”刘明：“好，我十分钟后去。”",
      [
        [
          "¿A qué hora sale del trabajo Wang Yixue?",
          ["A las 18:30", "A las 16:30", "A las 6:00", "A las 10:00"],
        ],
        [
          "¿Cuándo va Liu Ming a comprar verduras?",
          ["En diez minutos", "Mañana", "A las diez", "No va"],
        ],
        [
          "¿Dónde está Liu Ming?",
          ["En casa", "En el negocio", "En el trabajo", "En el súper"],
        ],
      ],
      "Wang Yixue sale del trabajo a las 18:30. Liu Ming está en casa. Ella le dice: «Andá al negocio a comprar verduras». Él: «Bueno, voy en diez minutos».",
    ],
  ],
  8: [
    [
      "El gatito",
      "白家月和陈天中在王一飞家。房间外有一只小猫。小猫在桌子下。陈天中：“这只小猫真漂亮！”",
      [
        [
          "¿Dónde está el gatito?",
          [
            "Debajo de la mesa",
            "Sobre la mesa",
            "En la escuela",
            "En el hospital",
          ],
        ],
        [
          "¿Qué dice Chen Tianzhong del gatito?",
          ["Que es muy lindo", "Que es chico", "Que no lo ve", "Que es de él"],
        ],
        [
          "¿En casa de quién están?",
          ["De Wang Yifei", "De Li Wen", "De Chen Tianzhong", "De Bai Jiayue"],
        ],
      ],
      "Bai Jiayue y Chen Tianzhong están en la casa de Wang Yifei. Afuera de la habitación hay un gatito, debajo de la mesa. Chen dice: «¡Qué lindo este gatito!»",
    ],
    [
      "Nos vemos en la librería",
      "白家月和李文下午在学校书店前见。李文中午在学校吃午饭，下午两点能到。",
      [
        [
          "¿Dónde se encuentran?",
          [
            "Frente a la librería de la escuela",
            "En el hospital",
            "En casa de Li Wen",
            "En el súper",
          ],
        ],
        [
          "¿Dónde almuerza Li Wen?",
          ["En la escuela", "En casa", "En un restaurante", "No almuerza"],
        ],
        [
          "¿A qué hora puede llegar Li Wen?",
          ["A las 2", "Al mediodía", "A las 4", "A las 10"],
        ],
      ],
      "Bai Jiayue y Li Wen se ven a la tarde frente a la librería de la escuela. Li Wen almuerza en la escuela y puede llegar a las 2.",
    ],
    [
      "Médicos",
      "刘明是医生，他在大医院工作。大医院病人多，医生非常忙。胡医生的爸爸也是医生，他也在医院工作。",
      [
        [
          "¿Dónde trabaja Liu Ming?",
          [
            "En un hospital grande",
            "En una escuela",
            "En una librería",
            "En casa",
          ],
        ],
        [
          "¿Quién más es médico?",
          [
            "El papá del doctor Hu",
            "La hermana de Liu Ming",
            "Bai Jiayue",
            "Nadie",
          ],
        ],
        [
          "¿Cómo están los médicos?",
          ["Muy ocupados", "De vacaciones", "En casa", "Poco ocupados"],
        ],
      ],
      "Liu Ming es médico y trabaja en un hospital grande. Hay muchos pacientes y los médicos están muy ocupados. El papá del doctor Hu también es médico.",
    ],
  ],
  9: [
    [
      "Al cine",
      "学校前边有一家电影院。李文和白家月晚上去那个电影院看电影。他们七点在电影院外边见。",
      [
        [
          "¿Qué hay delante de la escuela?",
          ["Un cine", "Un súper", "Un hospital", "Una librería"],
        ],
        [
          "¿A qué hora se ven?",
          ["A las siete", "A las dos", "A las nueve", "A las cinco"],
        ],
        [
          "¿Quiénes van al cine?",
          ["Li Wen y Bai Jiayue", "Chen y Annie", "El profe", "Nadie"],
        ],
      ],
      "Delante de la escuela hay un cine. Li Wen y Bai Jiayue van a la noche. Se ven a las 7 afuera del cine.",
    ],
    [
      "El libro de la silla",
      "椅子上有一本中文书。那是陈天中的书，是他的第二本中文书。陈天中明天上午在学校学习。",
      [
        [
          "¿De quién es el libro?",
          ["De Chen Tianzhong", "De Bai Jiayue", "Del profe", "De Li Wen"],
        ],
        [
          "¿Qué libro de chino es para él?",
          ["El segundo", "El primero", "El tercero", "No dice"],
        ],
        [
          "¿Dónde está el libro?",
          [
            "Sobre la silla",
            "Sobre la mesa",
            "En la escuela",
            "Debajo de la silla",
          ],
        ],
      ],
      "Sobre la silla hay un libro de chino. Es de Chen Tianzhong, su segundo libro de chino. Mañana a la mañana estudia en la escuela.",
    ],
    [
      "El sábado",
      "明天星期六。杨同乐白天在家里读书，晚上和朋友们去外边唱歌。王一雪在家里做饭、看电视，和孩子们、小狗玩。",
      [
        [
          "¿Qué hace Yang Tongle a la noche?",
          ["Va a cantar con amigos", "Mira tele", "Estudia", "Cocina"],
        ],
        [
          "¿Con quién juega Wang Yixue?",
          [
            "Con sus hijos y el perrito",
            "Con un gatito",
            "Con amigos",
            "Con nadie",
          ],
        ],
        [
          "¿Qué hace Yang Tongle de día?",
          ["Lee en casa", "Canta", "Cocina", "Trabaja"],
        ],
      ],
      "Mañana es sábado. Yang Tongle de día lee en casa y a la noche sale a cantar con amigos. Wang Yixue cocina, mira tele y juega con los chicos y el perrito.",
    ],
  ],
  10: [
    [
      "Los vasos",
      "王一雪想买杯子。售货员：“这些五块钱一个，那些十块钱一个。”王一雪：“我买这个吧。”",
      [
        [
          "¿Cuánto cuestan «estos» vasos?",
          ["5 yuanes cada uno", "10 yuanes cada uno", "3,50", "100"],
        ],
        [
          "¿Qué quiere comprar Wang Yixue?",
          ["Un vaso", "Manzanas", "Ropa", "Leche"],
        ],
        [
          "¿Cuánto cuestan aquellos vasos?",
          ["10 yuanes cada uno", "5 yuanes cada uno", "3,50", "100"],
        ],
      ],
      "Wang Yixue quiere comprar vasos. El vendedor: «Estos salen 5 cada uno; aquellos, 10». Ella: «Me llevo este».",
    ],
    [
      "Las manzanas",
      "这儿的水果真不少。苹果三块五一斤，真便宜！王一雪想买一些苹果。",
      [
        [
          "¿Cuánto salen las manzanas?",
          ["3,50 el jin", "5 el jin", "10 cada una", "35"],
        ],
        [
          "¿Las manzanas son caras?",
          ["No, son baratas", "Sí, muy caras", "No dice", "No hay manzanas"],
        ],
        [
          "¿Qué quiere comprar Wang Yixue?",
          ["Algunas manzanas", "Un vaso", "Ropa", "Leche"],
        ],
      ],
      "Acá hay mucha fruta. Las manzanas salen 3,50 el jin, ¡baratísimas! Wang Yixue quiere comprar algunas.",
    ],
    [
      "Ropa para los chicos",
      "刘明和王一雪在商店买衣服。这件衣服一百块，小雪能穿。这些是女孩子穿的衣服，男孩子的衣服在那儿。",
      [
        [
          "¿Cuánto cuesta esta prenda?",
          ["100 yuanes", "10 yuanes", "5 yuanes", "3,50"],
        ],
        ["¿Dónde está la ropa de nene?", ["Allá", "Acá", "No hay", "En casa"]],
        [
          "¿A quién le va esta prenda?",
          ["A Xiaoxue", "A Xiaoming", "A Liu Ming", "A nadie"],
        ],
      ],
      "Liu Ming y Wang Yixue compran ropa. Esta prenda sale 100 y le va a Xiaoxue. Esta es ropa de nena; la de nene está allá.",
    ],
  ],
  11: [
    [
      "Buscando el restaurante",
      "李文正在找饭店。王一飞问他：“你什么时候能到？”李文说：“还不知道。”饭店在超市后边。李文没开车，他坐车呢。",
      [
        [
          "¿Dónde está el restaurante?",
          [
            "Detrás del súper",
            "Delante de la escuela",
            "En el hospital",
            "No dice",
          ],
        ],
        [
          "¿Li Wen fue manejando?",
          ["No, va en transporte", "Sí, manejó", "Va a pie", "No dice"],
        ],
        [
          "¿Qué le pregunta Wang Yifei?",
          ["Cuándo llega", "Dónde está el súper", "Si manejó", "Qué hora es"],
        ],
      ],
      "Li Wen está buscando el restaurante. Wang Yifei le pregunta: «¿Cuándo llegás?». Li Wen: «Todavía no sé». El restaurante está detrás del súper. Li Wen no manejó, va en transporte.",
    ],
    [
      "Universitario",
      "李文还在读大学，他是大学生。他学医，他们的课很多，学习非常忙。",
      [
        ["¿Qué estudia Li Wen?", ["Medicina", "Chino", "Música", "Nada"]],
        [
          "¿Cómo está con el estudio?",
          [
            "Muy ocupado, tiene muchas clases",
            "Tiene pocas clases",
            "Ya terminó",
            "No estudia",
          ],
        ],
        [
          "¿Li Wen ya terminó la universidad?",
          ["No, todavía estudia", "Sí", "No estudia", "Es profesor"],
        ],
      ],
      "Li Wen todavía está en la universidad. Estudia medicina; tienen muchas clases y está muy ocupado.",
    ],
    [
      "El hermanito dormilón",
      "星期六上午，刘明要去医院。弟弟没起床，还在睡觉呢。弟弟今天不去超市，他要和小朋友玩。",
      [
        [
          "¿Qué está haciendo el hermanito?",
          [
            "Está durmiendo",
            "Está en el súper",
            "Está comiendo",
            "Está en la escuela",
          ],
        ],
        [
          "¿Qué quiere hacer hoy?",
          ["Jugar con amiguitos", "Ir al súper", "Ir al hospital", "Estudiar"],
        ],
        [
          "¿Adónde va Liu Ming el sábado?",
          ["Al hospital", "Al súper", "A la escuela", "A casa"],
        ],
      ],
      "El sábado a la mañana Liu Ming va al hospital. El hermanito no se levantó, sigue durmiendo. Hoy no va al súper: quiere jugar con amiguitos.",
    ],
  ],
  12: [
    [
      "El clima",
      "王一飞那儿昨天下雪了，今天下雨了。雨有点儿大，他觉得很冷。",
      [
        [
          "¿Qué pasó ayer donde está Wang Yifei?",
          ["Nevó", "Llovió", "Hizo calor", "Nada"],
        ],
        [
          "¿Cómo se siente él?",
          ["Tiene mucho frío", "Tiene calor", "Está enfermo", "Está contento"],
        ],
        [
          "¿Qué pasa hoy donde está Wang Yifei?",
          ["Llueve", "Nieva", "Hace calor", "Nada"],
        ],
      ],
      "Donde está Wang Yifei ayer nevó y hoy llueve. La lluvia es algo fuerte y él siente mucho frío.",
    ],
    [
      "Yang Tongle faltó",
      "杨同乐昨天没来公司。他生病了，去医院看病了。今天他来公司了。",
      [
        [
          "¿Por qué no fue a la empresa ayer?",
          [
            "Porque estaba enfermo",
            "Porque nevó",
            "Porque descansó",
            "Porque viajó",
          ],
        ],
        [
          "¿Adónde fue ayer?",
          ["Al hospital", "Al súper", "Al cine", "A la escuela"],
        ],
        ["¿Vino hoy a la empresa?", ["Sí", "No", "No lo dice", "Fue al cine"]],
      ],
      "Ayer Yang Tongle no vino a la empresa: se enfermó y fue al médico. Hoy sí vino.",
    ],
    [
      "Consejos del doctor Hu",
      "胡医生说：“吃一点儿药，今天休息半天吧。回家后再喝些热水。”杨同乐说：“好的，谢谢医生！”",
      [
        [
          "¿Cuánto tiene que descansar?",
          ["Medio día", "Todo el día", "Una semana", "Nada"],
        ],
        [
          "¿Qué tiene que tomar al volver a casa?",
          ["Agua caliente", "Té frío", "Leche", "Nada"],
        ],
        [
          "¿Qué tiene que hacer primero?",
          [
            "Tomar un poco de remedio",
            "Tomar agua caliente",
            "Ir al súper",
            "Nada",
          ],
        ],
      ],
      "El doctor Hu: «Tomá un poco de remedio y hoy descansá medio día. Al volver a casa tomá agua caliente». Yang Tongle: «Bueno, ¡gracias, doctor!»",
    ],
  ],
  13: [
    [
      "Una pregunta más",
      "白家月问王老师：“我可以再问您一个问题吗？那个小店卖不卖手机？”王老师说：“我不知道，你可以打电话问一下。”",
      [
        [
          "¿Qué quiere saber Bai Jiayue?",
          [
            "Si el negocito vende celulares",
            "Dónde está el profe",
            "Cuánto sale el té",
            "Qué hora es",
          ],
        ],
        [
          "¿Qué le recomienda el profe?",
          [
            "Llamar por teléfono y preguntar",
            "Ir al súper",
            "Comprar un celular",
            "Nada",
          ],
        ],
        [
          "¿Quién hace la pregunta?",
          ["Bai Jiayue", "El profe Wang", "Li Wen", "Annie"],
        ],
      ],
      "Bai Jiayue le pregunta al profe Wang: «¿Puedo hacerle otra pregunta? ¿Ese negocito vende celulares?». El profe Wang: «No sé; podés llamar por teléfono para preguntar».",
    ],
    [
      "Desayuno en el café",
      "王一雪还没吃早饭。她对服务员说：“请给我一杯茶。”她还要一个面包和鸡蛋。",
      [
        ["¿Qué toma Wang Yixue?", ["Té", "Leche", "Agua", "Nada"]],
        ["¿Qué come?", ["Pan y huevo", "Dumplings", "Arroz", "Baozi"]],
        ["¿Ya desayunó?", ["Todavía no", "Sí", "No come", "No lo dice"]],
      ],
      "Wang Yixue todavía no desayunó. Le dice al mozo: «Un té, por favor». También pide un pan y huevo.",
    ],
    [
      "Dumplings",
      "刘明在饭店吃饭。服务员说：“一斤饺子很多。”刘明说：“太多了，我要一半吧，再要一杯茶。”",
      [
        [
          "¿Cuántos dumplings pide al final Liu Ming?",
          ["Medio jin", "Un jin", "Dos jin", "Ninguno"],
        ],
        ["¿Qué toma?", ["Una taza de té", "Leche", "Agua caliente", "Nada"]],
        [
          "¿Qué dice el mozo de un jin de dumplings?",
          ["Que es mucho", "Que es poco", "Que es barato", "Que no hay"],
        ],
      ],
      "Liu Ming come en un restaurante. El mozo: «Un jin de dumplings es mucho». Liu Ming: «Es demasiado, quiero la mitad, y además un té».",
    ],
  ],
  14: [
    [
      "En el tren",
      "上火车后，有些人睡觉了，有些人看书。陈天中看了一个电影，他没看见王老师。",
      [
        [
          "¿Qué hizo Chen Tianzhong en el tren?",
          ["Vio una película", "Durmió", "Leyó un libro", "Habló con el profe"],
        ],
        ["¿Vio al profe Wang?", ["No", "Sí", "No dice", "Sí, en el cine"]],
        [
          "¿Qué hicieron algunos en el tren?",
          ["Se durmieron o leyeron", "Cantaron", "Cocinaron", "Bajaron"],
        ],
      ],
      "Después de subir al tren, algunos se durmieron y otros leyeron. Chen Tianzhong vio una película y no vio al profe Wang.",
    ],
    [
      "En la clase",
      "同学们都会说汉语了，也会写汉字了。王老师说：“请大家不要说话！”陈天中会写很多字。",
      [
        [
          "¿Qué saben hacer ya los compañeros?",
          [
            "Hablar chino y escribir hanzi",
            "Solo hablar chino",
            "Nada",
            "Cantar",
          ],
        ],
        [
          "¿Qué pide el profe Wang?",
          ["Que no hablen", "Que hablen más", "Que escriban", "Que se vayan"],
        ],
        [
          "¿Qué sabe escribir Chen Tianzhong?",
          ["Muchos caracteres", "Nada", "Solo su nombre", "Francés"],
        ],
      ],
      "Los compañeros ya saben hablar chino y escribir caracteres. El profe pide: «¡Por favor, no hablen!» Chen Tianzhong sabe escribir muchos caracteres.",
    ],
    [
      "Nuevos estudiantes",
      "明年刘明的女儿上中学，儿子上小学。他们家有了一个中学生，还有了一个小学生。上学后，孩子们都忙了。",
      [
        [
          "¿Qué empieza la hija el año que viene?",
          ["La secundaria", "La primaria", "La universidad", "A trabajar"],
        ],
        [
          "¿Cómo van a estar los chicos al empezar?",
          ["Ocupados", "Aburridos", "Enfermos", "De vacaciones"],
        ],
        [
          "¿Qué empieza el hijo el año que viene?",
          ["La primaria", "La secundaria", "La universidad", "A trabajar"],
        ],
      ],
      "El año que viene la hija de Liu Ming empieza la secundaria y el hijo la primaria. Van a tener una alumna de secundaria y un alumno de primaria, y los dos van a estar ocupados.",
    ],
  ],
  15: [
    [
      "Comida china",
      "李文爱吃中国菜，也喜欢做。白家月喜欢这个菜，也喜欢那个菜。陈天中说这些菜都好吃，还很好看。",
      [
        [
          "¿Qué le gusta a Li Wen?",
          [
            "Comer y cocinar comida china",
            "Solo comer",
            "Ir al cine",
            "Viajar",
          ],
        ],
        [
          "¿Qué dice Chen Tianzhong de los platos?",
          [
            "Que son ricos y lindos",
            "Que son caros",
            "Que no le gustan",
            "Que son pocos",
          ],
        ],
        [
          "¿A quién le gusta este plato y aquel?",
          ["A Bai Jiayue", "A Li Wen", "A Chen Tianzhong", "A nadie"],
        ],
      ],
      "A Li Wen le encanta la comida china y también cocinarla. A Bai Jiayue le gusta este plato y también aquel. Chen dice que todos son ricos y además lindos.",
    ],
    [
      "Viajes",
      "去年安妮和男朋友去了西安。白家月前几年去了西安，非常好玩儿。今年她们都想去北京。",
      [
        [
          "¿Adónde fue Annie el año pasado?",
          ["A Xi'an", "A Beijing", "A Francia", "A Tailandia"],
        ],
        [
          "¿Adónde quieren ir este año?",
          ["A Beijing", "A Xi'an", "A casa", "No dice"],
        ],
        [
          "¿Con quién fue Annie el año pasado?",
          ["Con su novio", "Con Bai Jiayue", "Con el profe", "Sola"],
        ],
      ],
      "El año pasado Annie fue a Xi'an con su novio. Bai Jiayue fue hace unos años y fue muy divertido. Este año las dos quieren ir a Beijing.",
    ],
    [
      "Llegada a Beijing",
      "白家月和安妮坐飞机去北京，要九个小时。王老师的家人都在北京。星期天她姐姐有时间，可以去大兴机场接她们，她们也可以住王老师家。",
      [
        ["¿Cuántas horas tarda el avión?", ["Nueve", "Dos", "Doce", "Cinco"]],
        [
          "¿Quién las va a buscar al aeropuerto?",
          ["La hermana del profe Wang", "Li Wen", "El profe Wang", "Nadie"],
        ],
        [
          "¿Dónde está la familia del profe Wang?",
          ["En Beijing", "En Xi'an", "En Daxing", "En Francia"],
        ],
      ],
      "Bai Jiayue y Annie van en avión a Beijing: son nueve horas. La familia del profe Wang está en Beijing. El domingo su hermana puede buscarlas en el aeropuerto de Daxing y pueden quedarse en su casa.",
    ],
  ],
};
// Unidades 11–15: 5 párrafos cada una (2 extra, dic 2026 v5).
const EXTRA5 = {
  11: [
    [
      "¿Dónde está el celular?",
      "陈天中正在找他的手机。他问妈妈：“我的手机在哪里？”妈妈说：“我不知道。是不是在你的房间里？”陈天中说：“不在那里。”妈妈说：“你看，在桌子下边呢！”",
      [
        [
          "¿Qué está buscando Chen Tianzhong?",
          ["Su celular", "Un libro", "A su mamá", "Las llaves"],
        ],
        [
          "¿Dónde estaba al final?",
          [
            "Debajo de la mesa",
            "En su cuarto",
            "En la escuela",
            "Arriba de la mesa",
          ],
        ],
        [
          "¿A quién le pregunta por el celular?",
          ["A su mamá", "A su papá", "Al profe", "A un amigo"],
        ],
      ],
      "Chen Tianzhong está buscando su celular. Le pregunta a su mamá: «¿Dónde está mi celular?». La mamá: «No sé. ¿No estará en tu cuarto?». Chen: «Ahí no está». La mamá: «¡Mirá, está debajo de la mesa!»",
    ],
    [
      "Mi hermanito",
      "我弟弟今年六岁，他很喜欢玩。星期天他九点起床，下午和小朋友去外边玩，晚上九点睡觉。我问他：“你什么时候学习？”他说：“明天！”",
      [
        [
          "¿A qué hora se levanta el domingo?",
          ["A las nueve", "A las seis", "A las siete", "Al mediodía"],
        ],
        [
          "¿Cuándo dice que va a estudiar?",
          ["Mañana", "Hoy a la tarde", "Nunca", "El sábado"],
        ],
        [
          "¿Cuántos años tiene el hermanito?",
          ["Seis", "Nueve", "Siete", "Cinco"],
        ],
      ],
      "Mi hermanito tiene seis años y le encanta jugar. El domingo se levanta a las nueve, a la tarde sale a jugar afuera con amiguitos y a las nueve de la noche se duerme. Le pregunto: «¿Cuándo estudiás?». Me dice: «¡Mañana!»",
    ],
  ],
  12: [
    [
      "Un día de calor",
      "今天天气太热了！王一雪下班后没回家，她去超市买了一些水果和水。回家后，她喝了很多水，吃了两个苹果。",
      [
        [
          "¿Qué tiempo hace hoy?",
          ["Mucho calor", "Mucho frío", "Nieva", "Llueve"],
        ],
        [
          "¿Qué compró en el súper?",
          ["Fruta y agua", "Leche y pan", "Un remedio", "Nada"],
        ],
        ["¿Cuántas manzanas comió?", ["Dos", "Una", "Tres", "Ninguna"]],
      ],
      "¡Hoy hace muchísimo calor! Al salir del trabajo, Wang Yixue no volvió a casa: fue al súper y compró fruta y agua. Al llegar a casa tomó mucha agua y se comió dos manzanas.",
    ],
    [
      "Bai Jiayue en China",
      "白家月来中国三个月了。她觉得这里的天气有点儿冷，星期一下雪了，星期三下雨了。她没生病，她很喜欢这里。",
      [
        [
          "¿Cuánto hace que Bai Jiayue está en China?",
          ["Tres meses", "Tres años", "Una semana", "Tres días"],
        ],
        [
          "¿Se enfermó?",
          [
            "No, y le gusta mucho el lugar",
            "Sí, fue al hospital",
            "Sí, por el frío",
            "No dice",
          ],
        ],
        ["¿Qué día nevó?", ["El lunes", "El miércoles", "El domingo", "Hoy"]],
      ],
      "Bai Jiayue vino a China hace tres meses. Le parece que acá el clima es algo frío: el lunes nevó y el miércoles llovió. No se enfermó y le gusta mucho este lugar.",
    ],
  ],
  13: [
    [
      "Comprando manzanas",
      "王先生去商店买水果。他问售货员：“苹果多少钱一斤？”售货员说：“六块。”王先生说：“请给我两斤。可以便宜一点儿吗？”售货员说：“可以，十块吧。”",
      [
        [
          "¿Cuánto sale el jin de manzanas?",
          ["Seis yuanes", "Diez yuanes", "Dos yuanes", "Doce yuanes"],
        ],
        [
          "¿Cuánto paga al final por los dos jin?",
          ["Diez yuanes", "Doce yuanes", "Seis yuanes", "No paga"],
        ],
        ["¿Cuántos jin pide?", ["Dos", "Uno", "Seis", "Diez"]],
      ],
      "El señor Wang va a un negocio a comprar fruta. Le pregunta al vendedor: «¿A cuánto el jin de manzanas?». El vendedor: «Seis yuanes». El señor Wang: «Deme dos jin, por favor. ¿Me lo deja un poco más barato?». El vendedor: «Sí, diez yuanes».",
    ],
    [
      "Llamada a mamá",
      "刘小雪给妈妈打电话：“妈妈，我今天中午不回家吃饭了，我在学校吃。”妈妈说：“好的。晚上你想吃什么？”小雪说：“我想吃饺子！”",
      [
        [
          "¿Dónde almuerza hoy Xiaoxue?",
          ["En la escuela", "En casa", "En un restaurante", "No almuerza"],
        ],
        [
          "¿Qué quiere comer a la noche?",
          ["Dumplings", "Fideos", "Baozi", "Arroz"],
        ],
        [
          "¿A quién llama?",
          ["A su mamá", "A su papá", "Al profe", "A un amigo"],
        ],
      ],
      "Liu Xiaoxue llama a su mamá: «Mamá, hoy al mediodía no vuelvo a casa a comer, como en la escuela». La mamá: «Bueno. ¿Qué querés comer a la noche?». Xiaoxue: «¡Quiero dumplings!»",
    ],
  ],
  14: [
    [
      "El hijo de Yang Tongle",
      "杨同乐的儿子今年七岁，上小学了。他会写一些汉字了，还会唱汉语歌。杨同乐问他：“你会写哪些字？”儿子说：“我会写‘大’、‘小’、‘人’和‘口’！”",
      [
        [
          "¿A qué escuela va el hijo?",
          [
            "A la primaria",
            "A la secundaria",
            "A la universidad",
            "Todavía no va",
          ],
        ],
        [
          "¿Qué más sabe hacer?",
          ["Cantar canciones en chino", "Manejar", "Cocinar", "Hablar francés"],
        ],
        ["¿Cuántos años tiene el hijo?", ["Siete", "Cinco", "Doce", "Tres"]],
      ],
      "El hijo de Yang Tongle tiene siete años y ya va a la primaria. Ya sabe escribir algunos caracteres y también cantar canciones en chino. Yang Tongle le pregunta: «¿Qué caracteres sabés escribir?». El hijo: «¡Sé escribir 大, 小, 人 y 口!»",
    ],
    [
      "De noche en el tren",
      "昨天晚上，王一飞坐火车回家。火车上有的人在说话，有的人在睡觉。王一飞听见有人唱歌，他觉得很好听。火车晚上十一点到，太晚了！",
      [
        [
          "¿Cómo volvió a casa Wang Yifei?",
          ["En tren", "En avión", "En taxi", "Manejando"],
        ],
        [
          "¿Qué escuchó en el tren?",
          [
            "Alguien cantando, y le gustó",
            "Un celular",
            "Al profe Wang",
            "Nada",
          ],
        ],
        [
          "¿A qué hora llegó el tren?",
          [
            "A las once de la noche",
            "A las nueve",
            "Al mediodía",
            "A las siete",
          ],
        ],
      ],
      "Anoche Wang Yifei volvió a casa en tren. En el tren algunos charlaban y otros dormían. Wang Yifei escuchó a alguien cantar y le pareció muy lindo. El tren llegó a las once de la noche: ¡re tarde!",
    ],
  ],
  15: [
    [
      "Visita a Beijing",
      "王一飞的家人都住在北京。今年他没有时间回家，他的爸爸妈妈想坐飞机来看他。王一飞说：“太好了！我去机场接你们。”",
      [
        [
          "¿Dónde vive la familia de Wang Yifei?",
          ["En Beijing", "En Xi'an", "En Francia", "Con él"],
        ],
        [
          "¿Qué va a hacer Wang Yifei?",
          ["Buscarlos al aeropuerto", "Viajar a Beijing", "Trabajar", "Nada"],
        ],
        [
          "¿Cómo quieren venir sus papás?",
          ["En avión", "En tren", "En taxi", "A pie"],
        ],
      ],
      "Toda la familia de Wang Yifei vive en Beijing. Este año él no tiene tiempo de volver a casa, así que su papá y su mamá quieren venir en avión a verlo. Wang Yifei: «¡Genial! Los voy a buscar al aeropuerto».",
    ],
    [
      "Annie y Xi'an",
      "安妮很爱中国。去年她在西安住了三个月，她觉得那里非常好玩儿，也很喜欢吃那里的面条儿。明年她想早一点儿去北京，在那儿学习汉语。",
      [
        [
          "¿Cuánto tiempo vivió Annie en Xi'an?",
          ["Tres meses", "Tres años", "Una semana", "Un año"],
        ],
        [
          "¿Qué quiere hacer el año que viene?",
          [
            "Ir a Beijing a estudiar chino",
            "Volver a Xi'an",
            "Trabajar en Francia",
            "Aprender a cocinar fideos",
          ],
        ],
        [
          "¿Qué le gustó comer en Xi'an?",
          ["Los fideos", "Los dumplings", "El arroz", "El té"],
        ],
      ],
      "Annie ama China. El año pasado vivió tres meses en Xi'an; le pareció un lugar muy divertido y le encantaron los fideos de ahí. El año que viene quiere ir a Beijing un poco antes para estudiar chino.",
    ],
  ],
};
for (const u in EXTRA5) L[u].push(...EXTRA5[u]);
module.exports = L;
