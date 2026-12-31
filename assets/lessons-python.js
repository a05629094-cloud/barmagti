/* شرح — منهج بايثون: نفس فصول ودروس كتاب بايثون بالترتيب */
window.PY_UNITS = [
  {
    id: "p1",
    title: "أول برنامج: الطباعة والتعليق",
    subtitle: "الوحدة الأولى · الفصل 1",
    emoji: "🐍",
    color: "#3E7DBB",
    lessons: [
      {
        id: "pyc1",
        ch: 1,
        title: "مقدمة",
        dros: ["ما هي البرمجة؟ (1)", "ما هي البرمجة؟ (2)", "كيفية استخدام المحرر", "وحدة التحكم", "تعليق", "التعليق لتعطيل التنفيذ"],
        emoji: "👋",
        lang: "python",
        xp: 10,
        intro: [
          "البرنامج مجموعة أوامر مكتوبة بالترتيب، والكمبيوتر بينفذها واحد ورا التاني من فوق لتحت — مش بيرتب، ومش بيصلّح، ومش بيخمّن.",
          "أول أمر في بايثون هو <code>print</code>: معناه «اطبع اللي جوه القوسين على الشاشة». بيتكتب بحروف صغيرة كلها، ولو كتبته <code>Print</code> بايثون مش هيعرفه.",
          "أي سطر بيبدأ بـ <code>#</code> بايثون بيتجاهله — ده <b>التعليق</b>، بتستخدمه عشان تشرح كودك أو تعطّل سطر من غير ما تمسحه."
        ],
        example: 'print("Hello")\nprint("أنا بتعلم بايثون")\n# السطر ده تعليق، بايثون مش بيقراه\nprint(3 + 4)',
        task: 'اطبع سطرين: <b>Hello</b> وبعده <b>أنا بتعلم بايثون</b>',
        starter: "# اكتب الأمرين هنا\n",
        mode: "output",
        expected: "Hello\nأنا بتعلم بايثون",
        hints: [
          "كل أمر print في سطر لوحده، من غير فاصلة منقوطة.",
          'print("Hello")\nprint("أنا بتعلم بايثون")'
        ]
      }
    ]
  },
  {
    id: "p2",
    title: "الحساب والنصوص والمتغيرات",
    subtitle: "الوحدة التانية · الفصول 2 و 3",
    emoji: "🧮",
    color: "#2F9E8F",
    lessons: [
      {
        id: "pyc2",
        ch: 2,
        title: "الحسابات والنصوص",
        dros: ["طريقة الطباعة في وحدة التحكم", "طريقة الحساب", "ربط النصوص والصيغ الحسابية (1)", "ربط النصوص والصيغ الحسابية (2)", "اختلاف أنواع البيانات"],
        emoji: "➕",
        lang: "python",
        xp: 10,
        intro: [
          "لو الحاجة بين علامتي تنصيص فهي <b>نص</b>، ولو مش بينهم فهي <b>رقم</b> بيتحسب: <code>print(7 + 5)</code> بيطلع 12، و<code>print(\"7 + 5\")</code> بيطلع 7 + 5.",
          "الجمع بين نصين بيلزقهم: <code>\"أهلاً \" + \"علي\"</code> بيطلع <b>أهلاً علي</b>.",
          "لو عايز تلزق رقم على نص لازم تحوّله الأول بـ <code>str()</code>، و<code>type()</code> بيقولك نوع أي قيمة."
        ],
        example: 'print(7 + 5)\nprint("7 + 5")\nprint("أهلاً " + "علي")\nprint("السن: " + str(15))\nprint(type(15))',
        task: 'اطبع سطر فيه <b>السن: 15</b> — اعمل متغير <code>age = 15</code> واستخدم <code>str()</code>',
        starter: "# اكتب الحل هنا\n",
        mode: "output",
        expected: "السن: 15",
        hints: [
          "الرقم لازم يتحوّل لنص قبل ما تلزقه على نص.",
          'age = 15\nprint("السن: " + str(age))'
        ]
      },
      {
        id: "pyc3",
        ch: 3,
        title: "المتغيرات",
        dros: ["إسناد القيم إلى المتغيرات", "التدرب على المتغيرات"],
        emoji: "📦",
        lang: "python",
        xp: 10,
        intro: [
          "المتغير اسم بيشاور على قيمة: <code>apples = 10</code> معناها احسب اليمين الأول، وبعدين خزّن الناتج في الشمال.",
          "القيمة بتتغير بالسطر: <code>apples = apples + 3</code> بتخلي apples بقت 13.",
          "الفرق بين المتغير والنص: <code>print(apples)</code> بيطبع القيمة، و<code>print(\"apples\")</code> بيطبع الكلمة نفسها."
        ],
        example: 'apples = 10\napples = apples + 3\nprint(apples)\nprint("apples")',
        task: 'اعمل متغير <b>price</b> بـ 20، وزوّد عليه 5، واطبع الناتج',
        starter: "# اكتب الحل هنا\n",
        mode: "output",
        expected: "25",
        hints: [
          "الزيادة بتتكتب price = price + 5.",
          "price = 20\nprice = price + 5\nprint(price)"
        ]
      }
    ]
  },
  {
    id: "p3",
    title: "الشروط: البرنامج ياخد قرار",
    subtitle: "الوحدة التالتة · الفصول 5 و 6 و 7",
    emoji: "🔀",
    color: "#7C5CFF",
    lessons: [
      {
        id: "pyc5",
        ch: 5,
        title: "جملة if",
        dros: ["عبارة if", "التدرب على عبارة if", "آلية عمل عبارة if"],
        emoji: "❓",
        lang: "python",
        xp: 10,
        intro: [
          "<code>if</code> بتخلي البرنامج ياخد قرار: لو الشرط صح بيتنفذ اللي جوه، ولو غلط بيتخطاه خالص.",
          "الشرط بيتكتب بعد if وبعده نقطتين <code>:</code>، والأوامر اللي جوه بتتزحزح 4 مسافات بالظبط.",
          "المقارنة بـ <code>==</code> مش <code>=</code>: الأولى بتسأل، والتانية بتخزّن."
        ],
        example: 'score = 80\nif score == 80:\n    print("تمام")\nprint("خلصنا")',
        task: 'اعمل متغير <code>x = 5</code>، ولو <code>x == 5</code> اطبع <b>خمسة</b>',
        starter: "# اكتب الحل هنا\n",
        mode: "output",
        expected: "خمسة",
        hints: [
          "الشرط بعد if، وبعده نقطتين، والأمر جواه متزحزح 4 مسافات.",
          'x = 5\nif x == 5:\n    print("خمسة")'
        ]
      },
      {
        id: "pyc6",
        ch: 6,
        title: "جمل if - else",
        dros: ["التفرع الشرطي (عبارة if-else)", "التدرب على عبارة if-else", "معاملات المقارنة (1)", "معاملات المقارنة (2)", "عدم التساوي"],
        emoji: "⚖️",
        lang: "python",
        xp: 10,
        intro: [
          "<code>else</code> بتضمن إن فيه طريق تاني: لو الشرط غلط بيتنفذ اللي بعد else.",
          "معاملات المقارنة: <code>==</code> يساوي، <code>!=</code> مش يساوي، <code>&gt;</code> أكبر، <code>&lt;</code> أصغر، و<code>&gt;=</code> و<code>&lt;=</code>.",
          "else ملهاش شرط — مفيش بعدها غير نقطتين."
        ],
        example: 'degree = 45\nif degree >= 50:\n    print("ناجح")\nelse:\n    print("راسب")',
        task: 'اعمل متغير <code>n = 3</code>: لو أكبر من 5 اطبع <b>كبير</b>، وإلا اطبع <b>صغير</b>',
        starter: "# اكتب الحل هنا\n",
        mode: "output",
        expected: "صغير",
        hints: [
          "الشرط n > 5، والحالة التانية في else.",
          'n = 3\nif n > 5:\n    print("كبير")\nelse:\n    print("صغير")'
        ]
      },
      {
        id: "pyc7",
        ch: 7,
        title: "جمل elif",
        dros: ["التدرب على (elif) 1", "التدرب على (elif) 2"],
        emoji: "🪜",
        lang: "python",
        xp: 10,
        intro: [
          "<code>elif</code> بتضيف شرط تاني بعد الأول: بايثون بيسأل بالترتيب، وأول شرط صح هو اللي بيتنفذ والباقي بيتخطى كله.",
          "الترتيب مهم: لو حطيت الشرط الأوسع الأول، الشروط اللي بعده مش هتوصلها.",
          "<code>else</code> في الآخر بتمسك أي حالة تانية."
        ],
        example: 'degree = 75\nif degree >= 90:\n    print("A")\nelif degree >= 75:\n    print("B")\nelse:\n    print("C")',
        task: 'متغير <code>grade = 75</code> — اطبع <b>B</b> بالقواعد دي: 90 وأكثر A، و75 وأكثر B، وغير كده C',
        starter: "# اكتب الحل هنا\n",
        mode: "output",
        expected: "B",
        hints: [
          "ابدأ بالشرط الأعلى، وبعده elif، وبعدهم else.",
          'grade = 75\nif grade >= 90:\n    print("A")\nelif grade >= 75:\n    print("B")\nelse:\n    print("C")'
        ]
      }
    ]
  },
  {
    id: "p4",
    title: "العوامل المنطقية والتكرار",
    subtitle: "الوحدة الرابعة · الفصول 9 و 10",
    emoji: "🔁",
    color: "#E0793A",
    lessons: [
      {
        id: "pyc9",
        ch: 9,
        title: "العامل المنطقي",
        dros: ["المعامل المنطقي", "استخدام العوامل المنطقية", "مراجعة"],
        emoji: "🔗",
        lang: "python",
        xp: 10,
        intro: [
          "<code>and</code> لازم الاتنين صح، و<code>or</code> واحد يكفي.",
          "كل جزء في الشرط لازم يكون مقارنة كاملة بمتغيرها: <code>age &gt;= 18 and age &lt;= 60</code>.",
          "متكتبش <code>18 &lt;= age &lt;= 60</code> — اكتب الشرطين كاملين."
        ],
        example: 'age = 20\nif age >= 18 and age <= 60:\n    print("داخل")\nelse:\n    print("برة")',
        task: 'متغير <code>n = 7</code> — اطبع <b>جوه</b> لو n بين 5 و10 (بما فيهم)، وغير كده <b>برة</b>',
        starter: "# اكتب الحل هنا\n",
        mode: "output",
        expected: "جوه",
        hints: [
          "استخدم and بين الشرطين، وكل شرط كامل لوحده.",
          'n = 7\nif n >= 5 and n <= 10:\n    print("جوه")\nelse:\n    print("برة")'
        ]
      },
      {
        id: "pyc10",
        ch: 10,
        title: "العملية التكرارية",
        dros: ["فواصل الأسطر في البرنامج", "التكرار (الحلقات)", "التدرب على عبارة for (1)", "التدرب على عبارة for (2)", "مراجعة"],
        emoji: "🔄",
        lang: "python",
        xp: 10,
        intro: [
          "<code>for i in range(3):</code> بتكرر اللي جواها 3 مرات، وi بياخد 0 ثم 1 ثم 2.",
          "<code>range(start, stop)</code> من start لحد قبل stop، و<code>range(n)</code> من 0 لحد قبل n.",
          "المسافة البادئة (4 مسافات) هي اللي بتحدد إيه اللي بيتكرر."
        ],
        example: 'for i in range(3):\n    print(i)\nfor i in range(1, 4):\n    print(i)',
        task: 'اطبع الأرقام من 1 لـ 3، كل رقم في سطر (استخدم <code>for</code> و<code>range</code>)',
        starter: "# اكتب الحل هنا\n",
        mode: "output",
        expected: "1\n2\n3",
        hints: [
          "range(1, 4) بيدي 1 و2 و3.",
          "for i in range(1, 4):\n    print(i)"
        ]
      }
    ]
  },
  {
    id: "p5",
    title: "الدوال: من الجاهز للي بتعمله بنفسك",
    subtitle: "الوحدة الخامسة · الفصول 12 و 13",
    emoji: "🧩",
    color: "#3E9E5B",
    lessons: [
      {
        id: "pyc12",
        ch: 12,
        title: "الدالة (1)",
        dros: ["ما هي الدالة؟", "التدرب على استخدام الدوال", "كيفية استخدام الدوال", "التدرب على استخدام الدوال (2)", "التدرب على استخدام الدوال (3)", "مراجعة"],
        emoji: "🔧",
        lang: "python",
        xp: 10,
        intro: [
          "الدالة = اسم + أقواس + قيم جواها. <code>print()</code> نفسها دالة.",
          "لو الدالة جوه مكتبة، اكتب <code>import</code> الأول واستخدم <code>اسم_المكتبة.اسم_الدالة</code>.",
          "<code>len()</code> بترجع عدد الحروف في النص، و<code>math.floor</code> بترجع العدد الصحيح اللي تحت."
        ],
        example: 'import math\nprint(len("بايثون"))\nprint(math.floor(4.9))\nprint(abs(-7))',
        task: 'اطبع عدد حروف كلمة <b>programming</b> (استخدم <code>len</code>)',
        starter: "# اكتب الحل هنا\n",
        mode: "output",
        expected: "11",
        hints: [
          "len بترجع عدد الحروف في النص.",
          'print(len("programming"))'
        ]
      },
      {
        id: "pyc13",
        ch: 13,
        title: "الدالة (2)",
        dros: ["تدريب على إنشاء الدوال (1)", "كيفية إنشاء دالة", "تدريب على إنشاء الدوال (2)", "مراجعة"],
        emoji: "🛠️",
        lang: "python",
        xp: 10,
        intro: [
          "بتعمل دالتك بـ <code>def</code>، وبتنادي عليها باسمها.",
          "الدالة بتاخد وسائط بعدد محدد، وبترجّع قيمة بـ <code>return</code>.",
          "الكود اللي جوه الدالة مش بيتنفذ غير لما تنادي عليها."
        ],
        example: 'def square(n):\n    return n * n\n\nprint(square(4))',
        task: 'اعمل دالة اسمها <b>add</b> بتاخد رقمين وبترجع مجموعهم، واطبع <code>add(3, 4)</code>',
        starter: "# اكتب الحل هنا\n",
        mode: "output",
        expected: "7",
        hints: [
          "def add(a, b): وجواها return a + b.",
          "def add(a, b):\n    return a + b\n\nprint(add(3, 4))"
        ]
      }
    ]
  },
  {
    id: "p6",
    title: "القوائم والمصفوفات",
    subtitle: "الوحدة السادسة · الفصول 15 و 16",
    emoji: "📋",
    color: "#B4539E",
    lessons: [
      {
        id: "pyc15",
        ch: 15,
        title: "المصفوفة (1)",
        dros: ["ما هي القائمة؟", "تمرين القائمة (1)", "القوائم وجملة for", "تمرين القائمة (2)", "طول القائمة", "مراجعة"],
        emoji: "📚",
        lang: "python",
        xp: 10,
        intro: [
          "القائمة بتشيل كذا قيمة في متغير واحد: <code>nums = [10, 20, 30]</code>.",
          "فهرس أول عنصر 0، وفهرس آخر عنصر len ناقص 1، و<code>len()</code> بترجع عدد العناصر.",
          "المجموع بيتحسب بمتغير بيبدأ من 0 وحلقة بتضيف عنصر كل لفة."
        ],
        example: 'nums = [10, 20, 30]\nprint(nums[0])\nprint(len(nums))\ntotal = 0\nfor n in nums:\n    total = total + n\nprint(total)',
        task: 'قائمة <code>[5, 10, 15]</code> — اطبع مجموعها باستخدام حلقة',
        starter: "# اكتب الحل هنا\n",
        mode: "output",
        expected: "30",
        hints: [
          "ابدأ total = 0 وزوّد عليه كل عنصر جوه الحلقة.",
          "nums = [5, 10, 15]\ntotal = 0\nfor n in nums:\n    total = total + n\nprint(total)"
        ]
      },
      {
        id: "pyc16",
        ch: 16,
        title: "المصفوفة (2)",
        dros: ["ما هي المصفوفة؟", "تدريب على المصفوفات", "حول المصفوفات الأخرى", "مراجعة"],
        emoji: "🧱",
        lang: "python",
        xp: 10,
        intro: [
          "المصفوفة في بايثون قائمة بنوع واحد إجباري، وبتتعمل بـ <code>array.array('i', [...])</code> بعد <code>import array</code>.",
          "الفهرس و<code>len</code> زي القائمة بالظبط.",
          "الحرف <code>'i'</code> معناه أرقام صحيحة."
        ],
        example: "import array\na = array.array('i', [3, 4, 5])\nprint(a[1])\nprint(len(a))",
        task: "اعمل مصفوفة <code>array.array('i', [1, 2, 3, 4])</code> واطبع مجموعها",
        starter: "# اكتب الحل هنا\n",
        mode: "output",
        expected: "10",
        hints: [
          "import array الأول، وبعدها array.array('i', [...])",
          "import array\na = array.array('i', [1, 2, 3, 4])\ntotal = 0\nfor n in a:\n    total = total + n\nprint(total)"
        ]
      }
    ]
  },
  {
    id: "p7",
    title: "bool والعشري والعشوائي",
    subtitle: "الوحدة السابعة · الفصول 18 و 19",
    emoji: "✅",
    color: "#C9A227",
    lessons: [
      {
        id: "pyc18",
        ch: 18,
        title: "bool",
        dros: ["المتغيرات وقيم bool", "إسناد قيم bool", "مراجعة"],
        emoji: "🔘",
        lang: "python",
        xp: 10,
        intro: [
          "<code>True</code> و<code>False</code> قيم من غير تنصيص — لو حطيتهم بين علامتي تنصيص بقوا نص.",
          "أي نص غير فاضي بيتعامل كـ True في الشرط.",
          "القرار اللي هتحتاجه أكتر من مرة خزّنه في متغير."
        ],
        example: 'is_ready = True\nif is_ready:\n    print("جاهز")\nelse:\n    print("مش جاهز")',
        task: 'متغير <code>logged = False</code> — اطبع <b>داخل</b> لو logged بـ True، وغير كده <b>برة</b>',
        starter: "# اكتب الحل هنا\n",
        mode: "output",
        expected: "برة",
        hints: [
          "if logged: مش محتاجة == True.",
          'logged = False\nif logged:\n    print("داخل")\nelse:\n    print("برة")'
        ]
      },
      {
        id: "pyc19",
        ch: 19,
        title: "الدوال (3)",
        dros: ["دوال جاهزة", "مراجعة import", "مراجعة"],
        emoji: "🎲",
        lang: "python",
        xp: 10,
        intro: [
          "<code>math.floor</code> بترجع العدد الصحيح اللي تحت، و<code>round</code> بتقرّب لأقرب عدد صحيح.",
          "<code>random.random()</code> بترجع رقم من 0 لأقل من 1.",
          "كل مستوى تداخل بيزوّد 4 مسافات."
        ],
        example: 'import math\nimport random\nprint(math.floor(3.9))\nprint(round(3.5))\nprint(random.random() < 1)',
        task: 'اطبع نتيجة <code>math.floor(7.8)</code>',
        starter: "# اكتب الحل هنا\n",
        mode: "output",
        expected: "7",
        hints: [
          "import math الأول.",
          "import math\nprint(math.floor(7.8))"
        ]
      }
    ]
  },
  {
    id: "p8",
    title: "for والمصفوفة",
    subtitle: "الوحدة التامنة · الفصل 23",
    emoji: "🎯",
    color: "#5B8DEF",
    lessons: [
      {
        id: "pyc23",
        ch: 23,
        title: "جملة for والمصفوفة",
        dros: ["مراجعة معالجة التكرار", "التكرار باستخدام القوائم", "تدرب على استخدام for والقوائم", "مراجعة"],
        emoji: "🏁",
        lang: "python",
        xp: 10,
        intro: [
          "عايز العناصر بس؟ <code>for x in list</code>. عايز الفهرس؟ <code>for i in range(len(list))</code>.",
          "الاتنين بيلفوا نفس اللفات، والفرق في اللي بيوصلك في كل لفة.",
          "المخطط الانسيابي بيتحول لكود سطر بسطر: كل قرار <code>if</code>، وكل مخرج <code>print</code>، وكل ما تنزل مستوى تزوّد 4 مسافات."
        ],
        example: 'names = ["علي", "سارة", "محمود"]\nfor n in names:\n    print(n)\nfor i in range(len(names)):\n    print(i)',
        task: 'قائمة <code>[2, 4, 6]</code> — اطبع كل عنصر مضروب في 2، كل واحد في سطر',
        starter: "# اكتب الحل هنا\n",
        mode: "output",
        expected: "4\n8\n12",
        hints: [
          "for x in nums: ثم print(x * 2)",
          "nums = [2, 4, 6]\nfor x in nums:\n    print(x * 2)"
        ]
      }
    ]
  }
];

window.COURSES = [
  {
    id: "js",
    title: "JavaScript",
    subtitle: "اللغة اللي بتشغّل الويب",
    emoji: "🟨",
    color: "#F2B233",
    lang: "js",
    units: window.UNITS || []
  },
  {
    id: "py",
    title: "Python",
    subtitle: "لغة الذكاء الاصطناعي والبيانات",
    emoji: "🐍",
    color: "#3E7DBB",
    lang: "python",
    units: window.PY_UNITS || []
  }
];
