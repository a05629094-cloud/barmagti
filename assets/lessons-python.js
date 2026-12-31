/* برمجتي — منهج بايثون */
window.PY_UNITS = [
  {
    id: "p1",
    title: "أول خطوة في بايثون",
    subtitle: "اطبع وخلّي البرنامج يتكلم",
    emoji: "🐍",
    color: "#3E7DBB",
    lessons: [
      {
        id: "py1-1",
        title: "أول أمر print",
        emoji: "👋",
        lang: "python",
        xp: 10,
        intro: [
          "بايثون لغة سهلة وقريبة من الكلام. أول أمر فيها هو <code>print</code> — معناه «اطبع».",
          "بتكتب <code>print</code> وبعدها قوسين، وجوه القوسين اللي عايز تطبعه.",
          "دوس <b>شغّل</b> وشوف النتيجة. أول مرة ممكن تاخد ثواني عشان بايثون تحمّل."
        ],
        example: 'print("أهلاً يا عالم")',
        task: 'اطبع الجملة: <b>أنا أتعلم بايثون</b>',
        starter: "# اكتب الأمر هنا\n",
        mode: "output",
        expected: "أنا أتعلم بايثون",
        hints: [
          "اكتب print ثم قوسين وحط الجملة بين علامتي تنصيص.",
          'print("أنا أتعلم بايثون")'
        ]
      },
      {
        id: "py1-2",
        title: "أكتر من سطر",
        emoji: "💬",
        lang: "python",
        xp: 10,
        intro: [
          "كل أمر print في سطر لوحده.",
          "بايثون مش محتاجة فاصلة منقوطة في آخر السطر زي لغات تانية.",
          "المسافة في أول السطر ليها معنى في بايثون، فمتسيبهاش في أول السطر إلا جوه الشروط والحلقات."
        ],
        example: 'print("اسمي علي")\nprint("أنا بحب بايثون")',
        task: "اطبع سطرين: <b>اسمي علي</b> وبعده <b>أنا بحب بايثون</b>",
        starter: "# اطبع السطرين\n",
        mode: "output",
        expected: "اسمي علي\nأنا بحب بايثون",
        hints: [
          "سطرين، كل واحد فيه print.",
          'print("اسمي علي")\nprint("أنا بحب بايثون")'
        ]
      },
      {
        id: "py1-3",
        title: "الأرقام في بايثون",
        emoji: "🔢",
        lang: "python",
        xp: 10,
        intro: [
          "من غير علامات تنصيص، بايثون بيحسب الأرقام ويطبع الناتج.",
          "<code>7 + 5</code> بتطلع 12، و<code>10 * 3</code> بتطلع 30.",
          "علامة الضرب في بايثون نجمة <code>*</code>."
        ],
        example: "print(7 + 5)\nprint(10 * 3)",
        task: "اطبع ناتج <b>7 + 5</b>",
        starter: "# اطبع الناتج\n",
        mode: "output",
        expected: "12",
        hints: [
          "من غير تنصيص عشان يحسب.",
          "print(7 + 5)"
        ]
      }
    ]
  },
  {
    id: "p2",
    title: "المتغيرات",
    subtitle: "صناديق بتحفظ القيم",
    emoji: "📦",
    color: "#2F9E8F",
    lessons: [
      {
        id: "py2-1",
        title: "اعمل متغير",
        emoji: "🎁",
        lang: "python",
        xp: 10,
        intro: [
          "في بايثون المتغير بيتكتب ببساطة: الاسم ثم <code>=</code> ثم القيمة.",
          "مش محتاج كلمة let زي جافا سكريبت.",
          "بعد ما تعرّفه، اطبعه بالاسم."
        ],
        example: 'name = "علي"\nprint(name)',
        task: "اعمل متغير <b>age</b> فيه <b>16</b> واطبعه",
        starter: "# اعمل المتغير واطبعه\n",
        mode: "output",
        expected: "16",
        hints: [
          "age = 16",
          "print(age)"
        ]
      },
      {
        id: "py2-2",
        title: "غيّر القيمة",
        emoji: "🔄",
        lang: "python",
        xp: 10,
        intro: [
          "تقدر تغيّر قيمة المتغير في أي وقت.",
          "<code>score = score + 10</code> معناها: خد القيمة القديمة وزوّد عليها 10.",
          "في بايثون فيه اختصار: <code>score += 10</code> بنفس المعنى."
        ],
        example: "score = 0\nscore += 10\nprint(score)",
        task: "خلي <b>score</b> يبدأ من 5، زوّد عليه 15، واطبع النتيجة",
        starter: "score = 5\n# زوّد واطبع\n",
        mode: "output",
        expected: "20",
        hints: [
          "score += 15",
          "print(score)"
        ]
      },
      {
        id: "py2-3",
        title: "نص + متغير",
        emoji: "🧩",
        lang: "python",
        xp: 10,
        intro: [
          "تدمج نص مع متغير بعلامة <code>+</code>.",
          "وفي بايثون فيه طريقة أحلى بـ f-string: <code>f\"أهلاً {name}\"</code>.",
          "الطريقتين شغالين، جرّب اللي تحبه."
        ],
        example: 'name = "علي"\nprint("أهلاً " + name)',
        task: 'اعمل متغير <b>name</b> فيه اسمك واطبع: <b>أهلاً </b> ثم الاسم',
        starter: 'name = "علي"\n# اطبع التحية\n',
        mode: "output",
        expected: "أهلاً علي",
        hints: [
          'print("أهلاً " + name)',
          "خد بالك من المسافة بعد أهلاً."
        ]
      }
    ]
  },
  {
    id: "p3",
    title: "الشروط والتكرار",
    subtitle: "خلي البرنامج يقرر ويلف",
    emoji: "🔁",
    color: "#B45CFF",
    lessons: [
      {
        id: "py3-1",
        title: "لو حصل كذا",
        emoji: "🚦",
        lang: "python",
        xp: 10,
        intro: [
          "الشرط في بايثون: <code>if</code> ثم الشرط ثم نقطتين <code>:</code>.",
          "الأوامر اللي جوه الشرط لازم تكون متزحزحة لليمين (4 مسافات).",
          "الزحزحة دي هي اللي بتقول لبايثون إن الأوامر تابعة للشرط."
        ],
        example: 'age = 16\nif age >= 13:\n    print("مراهق")',
        task: 'اعمل <b>age = 16</b>، ولو 13 أو أكتر اطبع <b>مراهق</b>',
        starter: "age = 16\n# اكتب الشرط\n",
        mode: "output",
        expected: "مراهق",
        hints: [
          "if age >= 13: وبعدها سطر متزحزح",
          '    print("مراهق")'
        ]
      },
      {
        id: "py3-2",
        title: "لف بالأرقام",
        emoji: "🔂",
        lang: "python",
        xp: 10,
        intro: [
          "الحلقة في بايثون أبسط من غيرها: <code>for i in range(1, 6):</code>",
          "<code>range(1, 6)</code> بتدي الأرقام من 1 لحد 5 (6 مش داخلة).",
          "جوه الحلقة اطبع العداد."
        ],
        example: "for i in range(1, 4):\n    print(i)",
        task: "اطبع الأرقام من <b>1</b> لـ <b>5</b>، كل رقم في سطر",
        starter: "# اكتب الحلقة\n",
        mode: "output",
        expected: "1\n2\n3\n4\n5",
        hints: [
          "range(1, 6) بتدي 1 لحد 5",
          "for i in range(1, 6):\n    print(i)"
        ]
      },
      {
        id: "py3-3",
        title: "while والجمع",
        emoji: "🧮",
        lang: "python",
        xp: 15,
        intro: [
          "<code>while</code> بتلف طول ما الشرط صح.",
          "لازم تزوّد العداد جوه الحلقة، وإلا هتفضل تلف للأبد.",
          "المجموع بنجمعه في متغير بيبدأ من صفر."
        ],
        example: "i = 1\ntotal = 0\nwhile i <= 3:\n    total = total + i\n    i += 1\nprint(total)",
        task: "اجمع الأرقام من <b>1</b> لـ <b>10</b> بـ while واطبع الناتج",
        starter: "i = 1\ntotal = 0\n# اكتب الحلقة\n",
        mode: "output",
        expected: "55",
        hints: [
          "while i <= 10:",
          "جوه الحلقة: total = total + i ثم i += 1"
        ]
      }
    ]
  },
  {
    id: "p4",
    title: "الدوال",
    subtitle: "أوامر جاهزة تعيد استخدامها",
    emoji: "⚙️",
    color: "#F2A03D",
    lessons: [
      {
        id: "py4-1",
        title: "أول دالة",
        emoji: "🛠️",
        lang: "python",
        xp: 10,
        intro: [
          "الدالة في بايثون: <code>def</code> ثم الاسم ثم قوسين ونقطتين.",
          "الأوامر جواها متزحزحة.",
          "تناديها بكتابة اسمها بعدين قوسين."
        ],
        example: 'def greet():\n    print("أهلاً")\n\ngreet()',
        task: 'اعمل دالة اسمها <b>greet</b> تطبع <b>أهلاً</b>، وبعدين ناديها',
        starter: "# اكتب الدالة\n",
        mode: "output",
        expected: "أهلاً",
        hints: [
          "def greet(): وبعدها سطر متزحزح",
          '    print("أهلاً")\nثم greet()'
        ]
      },
      {
        id: "py4-2",
        title: "دالة بترجّع قيمة",
        emoji: "🎯",
        lang: "python",
        xp: 15,
        intro: [
          "<code>return</code> بترجّع قيمة من الدالة.",
          "تقدر تخزنها في متغير أو تطبعها.",
          "بعد return الدالة بتقف."
        ],
        example: "def add(a, b):\n    return a + b\n\nprint(add(3, 4))",
        task: "اعمل دالة <b>add</b> بتاخد رقمين وترجّع مجموعهم، واطبع <b>add(3, 4)</b>",
        starter: "def add(a, b):\n    # ارجع المجموع\n\nprint(add(3, 4))",
        mode: "output",
        expected: "7",
        hints: [
          "جوه الدالة: return a + b",
          "الطباعة بره الدالة."
        ]
      },
      {
        id: "py4-3",
        title: "دالة مربع الرقم",
        emoji: "⬛",
        lang: "python",
        xp: 15,
        intro: [
          "هنا التصحيح بيجرب الدالة على أرقام مختلفة، مش على رقم واحد.",
          "المطلوب دالة <b>square</b> بترجّع مربع أي رقم.",
          "متكتبش رقم ثابت جواها."
        ],
        example: "def double(n):\n    return n * 2",
        task: "اكتب دالة <b>square</b> بترجّع مربع أي رقم تبعته",
        starter: "def square(n):\n    # ارجع مربع الرقم\n",
        mode: "tests",
        tests: [
          { call: "square(4)", expect: 16, label: "square(4) = 16" },
          { call: "square(7)", expect: 49, label: "square(7) = 49" },
          { call: "square(0)", expect: 0, label: "square(0) = 0" }
        ],
        hints: [
          "مربع الرقم = n * n",
          "return n * n"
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
