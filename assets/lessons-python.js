/* شرح — منهج بايثون: 25 فصل بنفس ترتيب كيرو (شرح + محطات مراجعة الفهم) */
window.PY_UNITS = [
 {
  "id": "p1",
  "title": "مقدمة",
  "subtitle": "الفصل 1",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyc1",
    "ch": 1,
    "title": "ما هي البرمجة؟ (1)",
    "dros": [
     "ما هي البرمجة؟ (1)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "البرمجة أوامر مكتوبة بالترتيب، والكمبيوتر بينفذها واحدة ورا التانية.",
     "أول أمر في بايثون هو <code>print()</code> وبيطبع اللي جواه على الشاشة.",
     "النص لازم يكون بين علامتي تنصيص <code>\"\"</code>."
    ],
    "example": "print(\"مرحباً\")\nprint(\"أنا بتعلم بايثون\")",
    "task": "اطبع اسمك في سطر، وتحتيه «بدأت أتعلم بايثون».",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "علي\nبدأت أتعلم بايثون",
    "hints": [
     "كل print في سطر لوحده.",
     "print(\"علي\")\nprint(\"بدأت أتعلم بايثون\")"
    ]
   },
   {
    "id": "pyr1b",
    "ch": 1,
    "title": "ما هي البرمجة؟ (2)",
    "dros": [
     "ما هي البرمجة؟ (2)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "البرنامج سطور متتالية، والترتيب هو اللي بيحدد الناتج.",
     "لو قدّمت سطر على سطر، الناتج بيتغير.",
     "الكمبيوتر مش بيخمّن، بينفذ اللي مكتوب بالظبط."
    ],
    "example": "print(\"أول\")\nprint(\"تاني\")",
    "task": "اطبع الأرقام 1 و2 و3 كل واحد في سطر.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "1\n2\n3",
    "hints": [
     "الأرقام بدون تنصيص.",
     "print(1)\nprint(2)\nprint(3)"
    ]
   },
   {
    "id": "pyr1c",
    "ch": 1,
    "title": "كيفية استخدام المحرر",
    "dros": [
     "كيفية استخدام المحرر"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "بتكتب الكود في المحرر، وبعدها بتضغط تشغيل.",
     "كل سطر أمر مستقل، والناتج بيظهر في وحدة التحكم.",
     "لو فيه خطأ، بايثون بيقولك رقم السطر."
    ],
    "example": "print(\"Hello\")\nprint(\"World\")",
    "task": "اكتب برنامج يطبع كلمة «جاهز» مرتين.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "جاهز\nجاهز",
    "hints": [
     "نفس الأمر مرتين.",
     "print(\"جاهز\")\nprint(\"جاهز\")"
    ]
   },
   {
    "id": "pyr1d",
    "ch": 1,
    "title": "وحدة التحكم",
    "dros": [
     "وحدة التحكم"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "وحدة التحكم هي الشاشة اللي بتعرض ناتج البرنامج.",
     "كل <code>print</code> بيضيف سطر جديد.",
     "الفرق بين <code>print(5)</code> و<code>print(\"5\")</code>: الأول رقم والتاني نص، والناتج شكله واحد."
    ],
    "example": "print(\"النتيجة\")\nprint(5)",
    "task": "اطبع النص «5» والرقم 5 في سطرين.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "5\n5",
    "hints": [
     "الأول بين تنصيص والتاني لأ.",
     "print(\"5\")\nprint(5)"
    ]
   },
   {
    "id": "pyr1e",
    "ch": 1,
    "title": "تعليق",
    "dros": [
     "تعليق"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "التعليق بيبدأ بـ <code>#</code> وبايثون بيتجاهله تمامًا.",
     "بيتكتب عشان يشرح الكود لأي حد يقراه.",
     "ممكن يكون في سطر لوحده أو بعد الكود."
    ],
    "example": "# ده تعليق مش بيتنفذ\nprint(\"شغال\")  # وتعليق تاني هنا",
    "task": "اكتب سطر تعليق، وبعده أمر يطبع «تمام».",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "تمام",
    "hints": [
     "# في أول السطر.",
     "# تعليقي\nprint(\"تمام\")"
    ]
   },
   {
    "id": "pyr1f",
    "ch": 1,
    "title": "التعليق لتعطيل التنفيذ",
    "dros": [
     "التعليق لتعطيل التنفيذ"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "لو حطيت <code>#</code> قبل أمر، الأمر مش بيتنفذ.",
     "ده مفيد لما تجرب وتشيل سطر مؤقتًا.",
     "التعطيل مش بيمسح الكود، بيسيبه موجود بس متجاهل."
    ],
    "example": "print(\"سطر 1\")\n# print(\"سطر 2\")\nprint(\"سطر 3\")",
    "task": "عطّل السطر التاني بتعليق عشان يطبع 1 و3 بس.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "1\n3",
    "hints": [
     "حط # قبل print(2).",
     "print(1)\n# print(2)\nprint(3)"
    ]
   },
   {
    "id": "pyr1g",
    "ch": 1,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "اتعلمنا الطباعة والتعليق والترتيب.",
     "<code>print</code> بيطبع، و<code>#</code> بيعطّل.",
     "الترتيب من فوق لتحت هو اللي بيحدد الناتج."
    ],
    "example": "# مراجعة الفصل الأول\nprint(\"اسمي علي\")\nprint(2 + 3)",
    "task": "اطبع جملة فيها اسمك، وبعدها ناتج 4 + 6.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "اسمي سارة\n10",
    "hints": [
     "جملة نصية وبعدها حساب.",
     "print(\"اسمي سارة\")\nprint(4 + 6)"
    ]
   }
  ]
 },
 {
  "id": "p2",
  "title": "الحسابات والنصوص",
  "subtitle": "الفصل 2",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyc2",
    "ch": 2,
    "title": "طريقة الطباعة في وحدة التحكم",
    "dros": [
     "طريقة الطباعة في وحدة التحكم"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>print()</code> بيطبع اللي بين الأقواس.",
     "النص بين تنصيص، والرقم بدون.",
     "كل طباعة بتبدأ سطر جديد."
    ],
    "example": "print(\"أهلاً\")\nprint(\"بيك\")",
    "task": "اطبع «مرحبا» و«بالعالم» في سطرين.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "مرحبا\nبالعالم",
    "hints": [
     "print لكل كلمة.",
     "print(\"مرحبا\")\nprint(\"بالعالم\")"
    ]
   },
   {
    "id": "pyr2b",
    "ch": 2,
    "title": "طريقة الحساب",
    "dros": [
     "طريقة الحساب"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "العمليات: <code>+</code> و<code>-</code> و<code>*</code> و<code>/</code>.",
     "الأقواس بتحدد الترتيب.",
     "الناتج رقم، ولو حطيته جوه تنصيص يبقى نص."
    ],
    "example": "print(7 + 5)\nprint(7 * 5)\nprint(10 / 2)",
    "task": "اطبع ناتج 9 + 3 وناتج 9 * 3 في سطرين.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "12\n27",
    "hints": [
     "جمع وبعدها ضرب.",
     "print(9 + 3)\nprint(9 * 3)"
    ]
   },
   {
    "id": "pyr2c",
    "ch": 2,
    "title": "ربط النصوص والصيغ الحسابية (1)",
    "dros": [
     "ربط النصوص والصيغ الحسابية (1)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>+</code> بين نصين بتلزقهم: <code>\"أهلاً \" + \"علي\"</code>.",
     "بين رقمين بتجمعهم.",
     "لو عايز تلزق رقم في نص، حوّله بـ <code>str()</code> الأول."
    ],
    "example": "print(\"أهلاً \" + \"علي\")\nprint(\"مجموع: \" + str(3 + 4))",
    "task": "اطبع «السن: » ملزوقة بالرقم 15.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "السن: 15",
    "hints": [
     "str(15) بتحول الرقم لنص.",
     "print(\"السن: \" + str(15))"
    ]
   },
   {
    "id": "pyr2d",
    "ch": 2,
    "title": "ربط النصوص والصيغ الحسابية (2)",
    "dros": [
     "ربط النصوص والصيغ الحسابية (2)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "ضرب النص في رقم بيكرره: <code>\"ها\" * 3</code>.",
     "ممكن تلزق أكتر من نص بـ +.",
     "الترتيب من الشمال لليمين."
    ],
    "example": "print(\"ها\" * 3)\nprint(\"أ\" + \"ب\" + \"ج\")",
    "task": "اطبع «لا» 4 مرات في سطر واحد.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "لالالالا",
    "hints": [
     "استخدم * مش +.",
     "print(\"لا\" * 4)"
    ]
   },
   {
    "id": "pyr2e",
    "ch": 2,
    "title": "اختلاف أنواع البيانات",
    "dros": [
     "اختلاف أنواع البيانات"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>int</code> رقم صحيح، <code>str</code> نص، <code>float</code> رقم عشري.",
     "<code>type()</code> بتقولك النوع.",
     "جمع نص مع رقم من غير تحويل بيطلع خطأ."
    ],
    "example": "print(type(15))\nprint(type(\"15\"))\nprint(type(1.5))",
    "task": "اطبع نوع الرقم 7 ونوع النص \"7\".",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "<class 'int'>\n<class 'str'>",
    "hints": [
     "واحد بدون تنصيص والتاني بين تنصيص.",
     "print(type(7))\nprint(type(\"7\"))"
    ]
   },
   {
    "id": "pyr2f",
    "ch": 2,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الفصل ده جمع الطباعة والحساب وربط النصوص والأنواع.",
     "<code>str()</code> بتحول الرقم لنص عشان تلزقه.",
     "<code>type()</code> بتوريك النوع."
    ],
    "example": "print(\"المجموع: \" + str(8 + 2))\nprint(\"با\" * 2)",
    "task": "اطبع «الناتج: » ملزوقة بناتج 6 × 7، وبعدها نوع النص \"بايثون\".",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "الناتج: 42\n<class 'str'>",
    "hints": [
     "str للرقم وtype للنص.",
     "print(\"الناتج: \" + str(6 * 7))\nprint(type(\"بايثون\"))"
    ]
   }
  ]
 },
 {
  "id": "p3",
  "title": "المتغيرات",
  "subtitle": "الفصل 3",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyc3",
    "ch": 3,
    "title": "إسناد القيم إلى المتغيرات",
    "dros": [
     "إسناد القيم إلى المتغيرات"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "المتغير اسم بيشاور على قيمة مخزنة.",
     "<code>=</code> إسناد مش مقارنة.",
     "بتستخدم المتغير باسمه من غير تنصيص."
    ],
    "example": "name = \"علي\"\nage = 16\nprint(name)\nprint(age)",
    "task": "اعمل متغير city فيه «الجيزة» واطبعه.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "الجيزة",
    "hints": [
     "النص بين تنصيص وقت الإسناد.",
     "city = \"الجيزة\"\nprint(city)"
    ]
   },
   {
    "id": "pyr3b",
    "ch": 3,
    "title": "التدرب على المتغيرات",
    "dros": [
     "التدرب على المتغيرات"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "ممكن تغيّر قيمة المتغير في أي سطر.",
     "والحساب على المتغير بيستخدم قيمته الحالية.",
     "الطباعة بعد التغيير بتوريك القيمة الجديدة."
    ],
    "example": "x = 5\nx = x + 2\nprint(x)",
    "task": "اعمل price = 20 وزوّد عليه 5 واطبع الناتج.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "25",
    "hints": [
     "price = price + 5.",
     "price = 20\nprice = price + 5\nprint(price)"
    ]
   },
   {
    "id": "pyr3c",
    "ch": 3,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "المتغير بيخزن قيمة، والقيمة بتتغير بالسطر.",
     "الأسماء في بايثون حساسة لحالة الحروف.",
     "ممكن تجمع متغيرين في عملية واحدة."
    ],
    "example": "a = 3\nb = 4\nprint(a + b)",
    "task": "اعمل متغيرين a = 5 و b = 7 واطبع مجموعهما.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "12",
    "hints": [
     "جمع المتغيرين جوه print.",
     "a = 5\nb = 7\nprint(a + b)"
    ]
   }
  ]
 },
 {
  "id": "p4",
  "title": "مراجعة الفهم — الفصل 4",
  "subtitle": "الفصل 4",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyr4a",
    "ch": 4,
    "title": "مراجعة الدروس 1 إلى 3",
    "dros": [
     "مراجعة الدروس 1 إلى 3"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "أول تلات فصول كانوا عن الطباعة والتعليق والمتغيرات والحساب والنصوص.",
     "الطباعة بـ <code>print()</code>، والتعليق بـ <code>#</code> ومش بيتنفذ.",
     "الفرق المهم: <code>print(7 + 5)</code> بيطبع 12، و<code>print(\"7 + 5\")</code> بيطبع 7 + 5 زي ما هي."
    ],
    "example": "name = \"علي\"\nage = 16\nprint(\"اسمي \" + name)\nprint(\"عمري \" + str(age))\n# السطر ده تعليق ومش بيتنفذ\nprint(age + 4)",
    "task": "اكتب برنامج فيه اسمك وسنك في متغيرين، واطبع جملة واحدة فيهم الاسم والسن، وبعدها اطبع سنك بعد 5 سنين.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "اسمي سارة وعمري 15\n20",
    "hints": [
     "السن رقم، فلازم str(age) عشان تلزقه في نص.",
     "name = \"سارة\"\nage = 15\nprint(\"اسمي \" + name + \" وعمري \" + str(age))\nprint(age + 5)"
    ]
   },
   {
    "id": "pyr4b",
    "ch": 4,
    "title": "اختبار منتصف الطريق",
    "dros": [
     "مراجعة الدروس 1 إلى 3",
     "اختبار منتصف الطريق"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "السؤال المتكرر: إيه اللي بيحصل لو جمعت نص ورقم على طول؟",
     "بايثون بيرفض: <code>\"المجموع: \" + 15</code> بيطلع خطأ لأن الأنواع مختلفة.",
     "الحل إنك تحوّل الرقم لنص بـ <code>str()</code> الأول."
    ],
    "example": "print(\"المجموع: \" + str(10 + 5))\nprint(\"الفرق: \" + str(10 - 5))",
    "task": "اطبع جملة فيها حاصل ضرب 6 × 7 مع كلمة «الناتج» في نفس السطر.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "الناتج: 42",
    "hints": [
     "str(6 * 7) بتحول الناتج لنص قبل اللزق.",
     "print(\"الناتج: \" + str(6 * 7))"
    ]
   }
  ]
 },
 {
  "id": "p5",
  "title": "جملة if",
  "subtitle": "الفصل 5",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyc5",
    "ch": 5,
    "title": "عبارة if",
    "dros": [
     "عبارة if"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>if</code> بتنفذ الكود اللي جواها لو الشرط صح.",
     "بعد الشرط نقطتين <code>:</code>، والكود جواها بمسافة.",
     "لو الشرط غلط، الكود اللي جوه بيتطنش."
    ],
    "example": "age = 20\nif age >= 18:\n    print(\"بالغ\")",
    "task": "لو الرقم 10 أكبر من 5 اطبع «أكبر».",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "أكبر",
    "hints": [
     "الشرط n > 5.",
     "n = 10\nif n > 5:\n    print(\"أكبر\")"
    ]
   },
   {
    "id": "pyr5b",
    "ch": 5,
    "title": "التدرب على عبارة if",
    "dros": [
     "التدرب على عبارة if"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "ممكن تكتب أكتر من if في نفس البرنامج.",
     "كل if بتتفحص لوحدها.",
     "مش لازم كل if يكون ليها else."
    ],
    "example": "x = 7\nif x > 5:\n    print(\"كبير\")\nif x > 6:\n    print(\"أكبر من 6\")",
    "task": "لو الرقم 3 أصغر من 5 اطبع «صغير»، ولو أصغر من 10 اطبع «أصغر من 10».",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "صغير\nأصغر من 10",
    "hints": [
     "اتنين if ورا بعض.",
     "n = 3\nif n < 5:\n    print(\"صغير\")\nif n < 10:\n    print(\"أصغر من 10\")"
    ]
   },
   {
    "id": "pyr5c",
    "ch": 5,
    "title": "آلية عمل عبارة if",
    "dros": [
     "آلية عمل عبارة if"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الشرط بيتحول لـ True أو False.",
     "لو False، اللي جوه بيتطنش والبرنامج بيكمل.",
     "الكود اللي بعد if برة المسافة بيتنفذ دايمًا."
    ],
    "example": "x = 2\nif x > 5:\n    print(\"جوه\")\nprint(\"برة\")",
    "task": "اكتب if على 4 > 5 تطبع «صح»، وبعدها اطبع «خلصنا» برة الشرط.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "خلصنا",
    "hints": [
     "«خلصنا» بدون مسافة.",
     "if 4 > 5:\n    print(\"صح\")\nprint(\"خلصنا\")"
    ]
   },
   {
    "id": "pyr5d",
    "ch": 5,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "اتعلمنا if والشرط والمسافة.",
     "الشرط بيقارن قيمتين ويرجع True/False.",
     "<code>%</code> بترجع باقي القسمة وبتفيد في الزوجي والفردي."
    ],
    "example": "n = 8\nif n % 2 == 0:\n    print(\"زوجي\")",
    "task": "لو الرقم 8 زوجي اطبع «زوجي».",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "زوجي",
    "hints": [
     "n % 2 == 0.",
     "n = 8\nif n % 2 == 0:\n    print(\"زوجي\")"
    ]
   }
  ]
 },
 {
  "id": "p6",
  "title": "جمل if - else",
  "subtitle": "الفصل 6",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyc6",
    "ch": 6,
    "title": "التفرع الشرطي (عبارة if-else)",
    "dros": [
     "التفرع الشرطي (عبارة if-else)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>if</code> بتنفذ لما الشرط صح، و<code>else</code> لما يبقى غلط.",
     "واحدة بس من الاتنين بتتنفذ، مش الاتنين.",
     "<code>else</code> بتتكتب من غير شرط وبعدها نقطتين."
    ],
    "example": "age = 20\nif age >= 18:\n    print(\"بالغ\")\nelse:\n    print(\"صغير\")",
    "task": "لو الرقم 7 زوجي اطبع «زوجي» وغير كده «فردي».",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "فردي",
    "hints": [
     "n % 2 == 0 في if والبقية في else.",
     "n = 7\nif n % 2 == 0:\n    print(\"زوجي\")\nelse:\n    print(\"فردي\")"
    ]
   },
   {
    "id": "pyr6b",
    "ch": 6,
    "title": "التدرب على عبارة if-else",
    "dros": [
     "التدرب على عبارة if-else"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "كل if-else بتاخد قرار واحد.",
     "تقدر تكررها على أكتر من متغير.",
     "الشرط بيتكتب بعد if وقبل النقطتين."
    ],
    "example": "mark = 40\nif mark >= 50:\n    print(\"ناجح\")\nelse:\n    print(\"راسب\")",
    "task": "لو الرقم 12 أكبر من 10 اطبع «كبير» وغير كده «صغير».",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "كبير",
    "hints": [
     "الشرط n > 10.",
     "n = 12\nif n > 10:\n    print(\"كبير\")\nelse:\n    print(\"صغير\")"
    ]
   },
   {
    "id": "pyr6c",
    "ch": 6,
    "title": "معاملات المقارنة (1)",
    "dros": [
     "معاملات المقارنة (1)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>==</code> بتسأل هل القيمتين متساويين.",
     "<code>&gt;</code> أكبر من، و<code>&lt;</code> أصغر من.",
     "نتيجة المقارنة True أو False."
    ],
    "example": "print(5 == 5)\nprint(5 > 3)\nprint(2 < 1)",
    "task": "اطبع نتيجة 4 == 4 ونتيجة 4 > 9.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "True\nFalse",
    "hints": [
     "الأولى True والتانية False.",
     "print(4 == 4)\nprint(4 > 9)"
    ]
   },
   {
    "id": "pyr6d",
    "ch": 6,
    "title": "معاملات المقارنة (2)",
    "dros": [
     "معاملات المقارنة (2)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>&gt;=</code> أكبر من أو يساوي، و<code>&lt;=</code> أصغر من أو يساوي.",
     "التساوي داخل المقارنة بيفرق في الحالات الحدودية.",
     "مفيدة في درجات النجاح والسن."
    ],
    "example": "print(18 >= 18)\nprint(17 >= 18)",
    "task": "اطبع نتيجة 10 <= 10 ونتيجة 11 <= 10.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "True\nFalse",
    "hints": [
     "الأولى True.",
     "print(10 <= 10)\nprint(11 <= 10)"
    ]
   },
   {
    "id": "pyr6e",
    "ch": 6,
    "title": "عدم التساوي",
    "dros": [
     "عدم التساوي"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>!=</code> معناها: مختلفين؟",
     "بترجع True لو القيمتين مختلفين.",
     "عكس <code>==</code> بالظبط."
    ],
    "example": "print(3 != 4)\nprint(3 != 3)",
    "task": "اطبع نتيجة 7 != 7.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "False",
    "hints": [
     "متساويين يعني False.",
     "print(7 != 7)"
    ]
   },
   {
    "id": "pyr6f",
    "ch": 6,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الفصل ده كله مقارنات وقرارين: if وelse.",
     "خد بالك من الفرق بين = و==.",
     "المقارنة بترجع bool."
    ],
    "example": "x = 10\nif x == 10:\n    print(\"عشرة\")\nelse:\n    print(\"مش عشرة\")",
    "task": "لو الرقم 5 لا يساوي 6 اطبع «مختلفين».",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "مختلفين",
    "hints": [
     "استخدم !=.",
     "if 5 != 6:\n    print(\"مختلفين\")"
    ]
   }
  ]
 },
 {
  "id": "p7",
  "title": "جمل elif",
  "subtitle": "الفصل 7",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyc7",
    "ch": 7,
    "title": "elif",
    "dros": [
     "elif"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>elif</code> بتتفحص لو اللي قبلها غلط.",
     "تقدر تحط أكتر من elif ورا بعض.",
     "أول شرط صح بيوقف الباقي."
    ],
    "example": "score = 75\nif score >= 90:\n    print(\"ممتاز\")\nelif score >= 70:\n    print(\"جيد\")\nelse:\n    print(\"محتاج تحسين\")",
    "task": "لو الدرجة 50: اطبع «ناجح» لو 50 أو أكتر و«راسب» غير كده — باستخدام if/else بس.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "ناجح",
    "hints": [
     "حالة واحدة كفاية.",
     "mark = 50\nif mark >= 50:\n    print(\"ناجح\")\nelse:\n    print(\"راسب\")"
    ]
   },
   {
    "id": "pyr7b",
    "ch": 7,
    "title": "التدرب على elif (1)",
    "dros": [
     "التدرب على elif (1)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "elif بتغطي الحالات الوسط بين if وelse.",
     "الترتيب من الأكبر للأصغر بيمنع التداخل.",
     "كل elif ليها شرطها."
    ],
    "example": "temp = 24\nif temp > 30:\n    print(\"حار\")\nelif temp >= 20:\n    print(\"معتدل\")\nelse:\n    print(\"بارد\")",
    "task": "لو درجة الحرارة 12 اطبع «بارد» (أقل من 20)، و«معتدل» لو من 20 لـ 30، و«حار» لو أكبر من 30.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "بارد",
    "hints": [
     "ابدأ بالأكبر.",
     "temp = 12\nif temp > 30:\n    print(\"حار\")\nelif temp >= 20:\n    print(\"معتدل\")\nelse:\n    print(\"بارد\")"
    ]
   },
   {
    "id": "pyr7c",
    "ch": 7,
    "title": "التدرب على elif (2)",
    "dros": [
     "التدرب على elif (2)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "تقدر تحط 3 مستويات أو أكتر.",
     "كل مستوى بيغطي نطاق.",
     "else آخر حل لو مفيش شرط صح."
    ],
    "example": "n = 0\nif n > 0:\n    print(\"موجب\")\nelif n < 0:\n    print(\"سالب\")\nelse:\n    print(\"صفر\")",
    "task": "لو الرقم -5 اطبع «سالب» بنفس الشكل.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "سالب",
    "hints": [
     "-5 أصغر من صفر.",
     "n = -5\nif n > 0:\n    print(\"موجب\")\nelif n < 0:\n    print(\"سالب\")\nelse:\n    print(\"صفر\")"
    ]
   },
   {
    "id": "pyr7d",
    "ch": 7,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "elif بتخلي القرار متعدد المستويات.",
     "الترتيب مهم: أول شرط صح بيكسب.",
     "لو كل الشروط غلط بيتنفذ else."
    ],
    "example": "grade = 65\nif grade >= 85:\n    print(\"A\")\nelif grade >= 65:\n    print(\"B\")\nelse:\n    print(\"C\")",
    "task": "لو الدرجة 90 اطبع التقدير بنفس القواعد.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "A",
    "hints": [
     "90 أكبر من 85.",
     "grade = 90\nif grade >= 85:\n    print(\"A\")\nelif grade >= 65:\n    print(\"B\")\nelse:\n    print(\"C\")"
    ]
   }
  ]
 },
 {
  "id": "p8",
  "title": "مراجعة الفهم — الفصل 8",
  "subtitle": "الفصل 8",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyr8a",
    "ch": 8,
    "title": "مراجعة الفصول 5 إلى 7",
    "dros": [
     "مراجعة الفصول من 5 إلى 7",
     "اختبار منتصف الطريق"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الفصول 5 و6 و7 كلها قرارات: <code>if</code> لو الشرط صح، <code>elif</code> لشرط تاني، <code>else</code> لو مفيش حاجة منهم.",
     "الشرط بيتكتب بعد نقطتين <code>:</code> والجملة اللي جواه بتتزحزح 4 مسافات.",
     "بايثون بيقف عند أول شرط صح وبعدها بيطنش الباقي."
    ],
    "example": "score = 72\nif score >= 80:\n    print(\"امتياز\")\nelif score >= 65:\n    print(\"جيد\")\nelif score >= 50:\n    print(\"ناجح\")\nelse:\n    print(\"راسب\")",
    "task": "اكتب برنامج بياخد رقم في متغير اسمه temp، ويطبع «حار» لو أكبر من 30، و«معتدل» لو من 20 لـ 30، و«بارد» لو أقل من 20.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "معتدل",
    "hints": [
     "ابدأ بالأكبر: if temp > 30، وبعدها elif temp >= 20، وبعدها else.",
     "temp = 24\nif temp > 30:\n    print(\"حار\")\nelif temp >= 20:\n    print(\"معتدل\")\nelse:\n    print(\"بارد\")"
    ]
   },
   {
    "id": "pyr8b",
    "ch": 8,
    "title": "اختبار منتصف الطريق",
    "dros": [
     "مراجعة الفصول من 5 إلى 7",
     "اختبار منتصف الطريق"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "معاملات المقارنة: <code>==</code> يساوي، <code>!=</code> مش يساوي، <code>&gt;</code> و<code>&lt;</code> و<code>&gt;=</code> و<code>&lt;=</code>.",
     "خد بالك: <code>=</code> إسناد، و<code>==</code> مقارنة.",
     "الشرط اللي ناتجه False بيتنفذ معاه else."
    ],
    "example": "a = 8\nb = 5\nif a != b:\n    print(\"مختلفين\")\nif a > b:\n    print(\"a أكبر\")",
    "task": "اكتب برنامج بيقارن رقمين ويطبع الأكبر فيهم، ولو متساويين يطبع «متساويين».",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "متساويين",
    "hints": [
     "غالبًا محتاج elif عشان الحالة التالتة.",
     "x = 12\ny = 12\nif x > y:\n    print(x)\nelif y > x:\n    print(y)\nelse:\n    print(\"متساويين\")"
    ]
   }
  ]
 },
 {
  "id": "p9",
  "title": "العامل المنطقي",
  "subtitle": "الفصل 9",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyc9",
    "ch": 9,
    "title": "المعامل المنطقي",
    "dros": [
     "المعامل المنطقي"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>and</code> بتحتاج الشرطين صح.",
     "<code>or</code> بتكفي واحد صح.",
     "النتيجة دايمًا True أو False."
    ],
    "example": "print(True and False)\nprint(True or False)",
    "task": "اطبع نتيجة False and True.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "False",
    "hints": [
     "and بتحتاج الاتنين.",
     "print(False and True)"
    ]
   },
   {
    "id": "pyr9b",
    "ch": 9,
    "title": "استخدام المعاملات المنطقية",
    "dros": [
     "استخدام المعاملات المنطقية"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "تقدر تدمج شرطين في if واحدة.",
     "<code>not</code> بتعكس القيمة.",
     "المعاملات بتوفر تداخل الشروط."
    ],
    "example": "age = 16\nhas_id = True\nif age >= 15 and has_id:\n    print(\"مسموح\")",
    "task": "لو العمر 20 وفيه تصريح: اطبع «مسموح» باستخدام and.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "مسموح",
    "hints": [
     "شرطين بـ and.",
     "age = 20\nhas_id = True\nif age >= 15 and has_id:\n    print(\"مسموح\")"
    ]
   },
   {
    "id": "pyr9c",
    "ch": 9,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "المعاملات المنطقية بتربط الشروط.",
     "and أصعب من or في التحقق.",
     "not بتقلب النتيجة."
    ],
    "example": "x = 5\nif x > 0 and x < 10:\n    print(\"جوه\")\nprint(not False)",
    "task": "اطبع نتيجة not True.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "False",
    "hints": [
     "not بتعكس.",
     "print(not True)"
    ]
   }
  ]
 },
 {
  "id": "p10",
  "title": "العملية التكرارية",
  "subtitle": "الفصل 10",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyc10",
    "ch": 10,
    "title": "فواصل الأسطر في البرنامج",
    "dros": [
     "فواصل الأسطر في البرنامج"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "كل <code>print</code> بينتهي بسطر جديد تلقائيًا.",
     "<code>print()</code> الفاضية بتطبع سطر فاضي.",
     "تقدر تتحكم في الشكل بسطور فاضية."
    ],
    "example": "print(\"أول\")\nprint()\nprint(\"تالت\")",
    "task": "اطبع «أ» و«ب» وبينهم سطر فاضي.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "أ\n\nب",
    "hints": [
     "print() لوحدها.",
     "print(\"أ\")\nprint()\nprint(\"ب\")"
    ]
   },
   {
    "id": "pyr10b",
    "ch": 10,
    "title": "التكرار (الحلقات)",
    "dros": [
     "التكرار (الحلقات)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>for</code> بتكرر نفس السطور عدد مرات.",
     "<code>range(3)</code> بتلف 3 مرات بالقيم 0 و1 و2.",
     "اللي جوه الحلقة بيتكتب بمسافة."
    ],
    "example": "for i in range(3):\n    print(i)",
    "task": "اطبع الأرقام 1 و2 و3 باستخدام for.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "1\n2\n3",
    "hints": [
     "range(1, 4).",
     "for i in range(1, 4):\n    print(i)"
    ]
   },
   {
    "id": "pyr10c",
    "ch": 10,
    "title": "التدرب على عبارة for (1)",
    "dros": [
     "التدرب على عبارة for (1)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>range(2, 6)</code> بتبدأ من 2 وتقف قبل 6.",
     "القيمة الأخيرة مش بتتحسب.",
     "ممكن تستخدم i في الطباعة أو الحساب."
    ],
    "example": "for i in range(2, 6):\n    print(i)",
    "task": "اطبع الأرقام من 5 لـ 8 باستخدام range.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "5\n6\n7\n8",
    "hints": [
     "النهاية 9 عشان 8 تتحسب.",
     "for i in range(5, 9):\n    print(i)"
    ]
   },
   {
    "id": "pyr10d",
    "ch": 10,
    "title": "التدرب على عبارة for (2)",
    "dros": [
     "التدرب على عبارة for (2)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>range(start, stop, step)</code> بتحدد الخطوة.",
     "الخطوة 2 بتديك الأرقام الزوجية.",
     "ممكن تعكس الترتيب بخطوة سالبة."
    ],
    "example": "for i in range(0, 10, 2):\n    print(i)",
    "task": "اطبع الأرقام من 1 لـ 9 بخطوة 2 (الفردية).",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "1\n3\n5\n7\n9",
    "hints": [
     "ابدأ من 1 بخطوة 2.",
     "for i in range(1, 10, 2):\n    print(i)"
    ]
   },
   {
    "id": "pyr10e",
    "ch": 10,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الحلقة بتعيد التنفيذ، وrange بتحدد العدد.",
     "المتغير i بيتغير في كل لفة.",
     "المسافة هي اللي بتحدد اللي جوه الحلقة."
    ],
    "example": "total = 0\nfor i in range(1, 4):\n    total = total + i\nprint(total)",
    "task": "اجمع الأرقام من 1 لـ 3 واطبع الناتج.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "6",
    "hints": [
     "1+2+3 = 6.",
     "total = 0\nfor i in range(1, 4):\n    total = total + i\nprint(total)"
    ]
   }
  ]
 },
 {
  "id": "p11",
  "title": "مراجعة الفهم — الفصل 11",
  "subtitle": "الفصل 11",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyr11a",
    "ch": 11,
    "title": "مراجعة الفصلين 9 و10",
    "dros": [
     "مراجعة الفصلين 9 و10",
     "اختبار منتصف الطريق"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "العامل المنطقي <code>and</code> لازم الشرطين يبقوا صح، و<code>or</code> يكفي واحد، و<code>not</code> بيعكس.",
     "التكرار <code>for i in range(3)</code> بيلف 3 مرات والقيم 0 و1 و2.",
     "<code>range(1, 4)</code> بيبدأ من 1 ويقف قبل 4."
    ],
    "example": "age = 16\nhas_id = True\nif age >= 15 and has_id:\n    print(\"مسموح\")\nfor i in range(1, 4):\n    print(i)",
    "task": "اطبع الأرقام من 1 لـ 5 بس لو الرقم أكبر من 3، باستخدام for وif جوه بعض.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "4\n5",
    "hints": [
     "الـ if بتتكتب جوه الـ for وبمسافة زيادة.",
     "for i in range(1, 6):\n    if i > 3:\n        print(i)"
    ]
   },
   {
    "id": "pyr11b",
    "ch": 11,
    "title": "اختبار منتصف الطريق",
    "dros": [
     "مراجعة الفصلين 9 و10",
     "اختبار منتصف الطريق"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>range(2, 11, 2)</code> بيمشي بخطوة 2 فيطلع الأرقام الزوجية.",
     "ممكن تجمع في متغير جوه الحلقة: <code>total = total + i</code>.",
     "المتغير اللي برة الحلقة بيفضل شايل آخر قيمة."
    ],
    "example": "total = 0\nfor i in range(1, 6):\n    total = total + i\nprint(total)",
    "task": "اجمع الأرقام الزوجية من 2 لـ 10 واطبع الناتج.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "30",
    "hints": [
     "range(2, 11, 2) بتديك 2 و4 و6 و8 و10.",
     "total = 0\nfor i in range(2, 11, 2):\n    total = total + i\nprint(total)"
    ]
   }
  ]
 },
 {
  "id": "p12",
  "title": "الدالة (1)",
  "subtitle": "الفصل 12",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyc12",
    "ch": 12,
    "title": "ما هي الدالة؟",
    "dros": [
     "ما هي الدالة؟"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الدالة مجموعة أوامر مجمعة تحت اسم واحد.",
     "بتنفذ لما تنده عليها باسمها.",
     "ممكن تاخد قيم وممكن ترجع نتيجة."
    ],
    "example": "print(len(\"بايثون\"))\nprint(max(3, 9))",
    "task": "اطبع طول كلمة \"برمجة\" باستخدام len.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "5",
    "hints": [
     "len بترجع عدد الحروف.",
     "print(len(\"برمجة\"))"
    ]
   },
   {
    "id": "pyr12b",
    "ch": 12,
    "title": "التدرب على استخدام الدوال",
    "dros": [
     "التدرب على استخدام الدوال"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الدوال الجاهزة زي <code>len</code> و<code>max</code> و<code>min</code> و<code>abs</code>.",
     "كل واحدة ليها شغل محدد.",
     "بترجع قيمة تقدر تطبعها أو تخزنها."
    ],
    "example": "print(max(5, 2, 8))\nprint(min(5, 2, 8))",
    "task": "اطبع أصغر رقم في 4 و9 و1 باستخدام min.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "1",
    "hints": [
     "min بترجع الأصغر.",
     "print(min(4, 9, 1))"
    ]
   },
   {
    "id": "pyr12c",
    "ch": 12,
    "title": "كيفية استخدام الدوال",
    "dros": [
     "كيفية استخدام الدوال"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الدالة بتتنادى باسمها وأقواس فيها القيم.",
     "لو مفيش قيم، الأقواس بتفضل فاضية.",
     "النتيجة بترجع للمكان اللي ندهت منه."
    ],
    "example": "name = \"علي\"\nprint(len(name))",
    "task": "خزّن كلمة \"بايثون\" في متغير واطبع طولها.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "6",
    "hints": [
     "len على المتغير.",
     "word = \"بايثون\"\nprint(len(word))"
    ]
   },
   {
    "id": "pyr12d",
    "ch": 12,
    "title": "التدرب على استخدام الدوال (2)",
    "dros": [
     "التدرب على استخدام الدوال (2)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "ممكن تخزن نتيجة الدالة في متغير.",
     "وممكن تستخدمها جوه حساب.",
     "الدالة مش بتطبع، بترجع قيمة."
    ],
    "example": "n = len(\"مرحبا\")\nprint(n + 1)",
    "task": "اطبع ضعف طول كلمة \"كود\" (اضرب الناتج في 2).",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "6",
    "hints": [
     "خزّن len وبعدها اضرب.",
     "n = len(\"كود\")\nprint(n * 2)"
    ]
   },
   {
    "id": "pyr12e",
    "ch": 12,
    "title": "التدرب على استخدام الدوال (3)",
    "dros": [
     "التدرب على استخدام الدوال (3)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "تقدر تدمج أكتر من دالة في سطر واحد.",
     "الترتيب من الداخل للخارج.",
     "<code>abs</code> بتشيل الإشارة السالبة."
    ],
    "example": "print(abs(-9))\nprint(len(\"abc\") + len(\"de\"))",
    "task": "اطبع ناتج abs(-4) + 3.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "7",
    "hints": [
     "abs بترجع 4.",
     "print(abs(-4) + 3)"
    ]
   },
   {
    "id": "pyr12f",
    "ch": 12,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الدوال الجاهزة بتوفر وقت.",
     "كل دالة ليها وسائط ونتيجة.",
     "تقدر تخزن النتيجة أو تطبعها."
    ],
    "example": "print(max(len(\"علي\"), len(\"سارة\")))",
    "task": "اطبع أكبر رقم في 3 و7 و5.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "7",
    "hints": [
     "max بترجع الأكبر.",
     "print(max(3, 7, 5))"
    ]
   }
  ]
 },
 {
  "id": "p13",
  "title": "الدالة (2)",
  "subtitle": "الفصل 13",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyc13",
    "ch": 13,
    "title": "تدريب على إنشاء الدوال (1)",
    "dros": [
     "تدريب على إنشاء الدوال (1)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "بتعرّف دالتك بـ <code>def</code> وبعدها الاسم والأقواس.",
     "<code>return</code> بترجع القيمة.",
     "اللي جوه الدالة بمسافة."
    ],
    "example": "def add(a, b):\n    return a + b\nprint(add(2, 3))",
    "task": "اعمل دالة اسمها sub ترجع الفرق بين رقمين، واطبع sub(9, 4).",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "5",
    "hints": [
     "return a - b.",
     "def sub(a, b):\n    return a - b\nprint(sub(9, 4))"
    ]
   },
   {
    "id": "pyr13b",
    "ch": 13,
    "title": "كيفية إنشاء دالة",
    "dros": [
     "كيفية إنشاء دالة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "اسم الدالة بيبدأ بحرف أو _ ومفيهوش مسافات.",
     "الوسائط بتتكتب بين الأقواس.",
     "الدالة لازم تتنادى بعد تعريفها."
    ],
    "example": "def greet(name):\n    return \"أهلاً \" + name\nprint(greet(\"علي\"))",
    "task": "اعمل دالة اسمها double ترجع ضعف الرقم، واطبع double(7).",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "14",
    "hints": [
     "return n * 2.",
     "def double(n):\n    return n * 2\nprint(double(7))"
    ]
   },
   {
    "id": "pyr13c",
    "ch": 13,
    "title": "تدريب على إنشاء الدوال (2)",
    "dros": [
     "تدريب على إنشاء الدوال (2)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "ممكن الدالة تطبع بدل ما ترجع.",
     "لو مفيش return بترجع None.",
     "الأفضل ترجع القيمة وتطبع برة."
    ],
    "example": "def show(n):\n    print(\"الرقم: \" + str(n))\nshow(5)",
    "task": "اعمل دالة اسمها square تطبع مربع الرقم، وناديها على 4.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "16",
    "hints": [
     "الطباعة جوه الدالة.",
     "def square(n):\n    print(n * n)\nsquare(4)"
    ]
   },
   {
    "id": "pyr13d",
    "ch": 13,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الدالة بتجمع منطق متكرر في مكان واحد.",
     "return بترجع، print بتطبع.",
     "الوسائط بتدخل القيم."
    ],
    "example": "def avg(a, b):\n    return (a + b) / 2\nprint(avg(10, 20))",
    "task": "اعمل دالة اسمها area ترجع مساحة مستطيل (الطول × العرض)، واطبع area(4, 5).",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "20",
    "hints": [
     "return w * h.",
     "def area(w, h):\n    return w * h\nprint(area(4, 5))"
    ]
   }
  ]
 },
 {
  "id": "p14",
  "title": "مراجعة الفهم — الفصل 14",
  "subtitle": "الفصل 14",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyr14a",
    "ch": 14,
    "title": "مراجعة الفصلين 12 و13",
    "dros": [
     "مراجعة الفصلين 12 و13",
     "اختبار منتصف الطريق"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الدالة الجاهزة بتتنده باسمها زي <code>len()</code> و<code>max()</code> و<code>min()</code>.",
     "الدالة اللي بتعملها بنفسك بتتعرف بـ <code>def</code> وبترجع قيمة بـ <code>return</code>.",
     "اللي جوه الدالة مش بيظهر برة إلا لو رجعته بـ return."
    ],
    "example": "def area(w, h):\n    return w * h\nprint(area(4, 5))\nprint(max(3, 9, 2))",
    "task": "اعمل دالة اسمها half بتاخد رقم وترجع نصه، واطبع half(20).",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "10.0",
    "hints": [
     "return n / 2 جوه الدالة، والطباعة برة.",
     "def half(n):\n    return n / 2\nprint(half(20))"
    ]
   },
   {
    "id": "pyr14b",
    "ch": 14,
    "title": "اختبار منتصف الطريق",
    "dros": [
     "مراجعة الفصلين 12 و13",
     "اختبار منتصف الطريق"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الدالة ممكن تاخد أكتر من وسيط: <code>def add(a, b)</code>.",
     "الترتيب مهم: أول قيمة بتروح لأول وسيط.",
     "لو نسيت return الدالة بترجع None."
    ],
    "example": "def add(a, b):\n    return a + b\nprint(add(3, 7))",
    "task": "اعمل دالة اسمها avg بتاخد رقمين وترجع المتوسط، واطبع avg(10, 20).",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "15.0",
    "hints": [
     "المتوسط = (الأول + التاني) ÷ 2.",
     "def avg(a, b):\n    return (a + b) / 2\nprint(avg(10, 20))"
    ]
   }
  ]
 },
 {
  "id": "p15",
  "title": "المصفوفة (1)",
  "subtitle": "الفصل 15",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyc15",
    "ch": 15,
    "title": "ما هي القائمة؟",
    "dros": [
     "ما هي القائمة؟"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "القائمة بتخزن أكتر من قيمة في متغير واحد.",
     "بتتكتب بين أقواس مربعة وبينها فاصلة.",
     "العناصر بتتوصل بالفهرس اللي يبدأ من 0."
    ],
    "example": "nums = [10, 20, 30]\nprint(nums[0])\nprint(nums[2])",
    "task": "اعمل قائمة فيها \"أ\" و\"ب\" واطبع أول عنصر.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "أ",
    "hints": [
     "الفهرس 0.",
     "items = [\"أ\", \"ب\"]\nprint(items[0])"
    ]
   },
   {
    "id": "pyr15b",
    "ch": 15,
    "title": "تمرين القائمة (1)",
    "dros": [
     "تمرين القائمة (1)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "ممكن تعدل عنصر بفهرسه.",
     "<code>append</code> بتضيف في الآخر.",
     "القائمة بتحفظ الترتيب."
    ],
    "example": "nums = [1, 2, 3]\nnums.append(4)\nprint(nums)",
    "task": "اعمل قائمة [5, 6] وزوّد عليها 7 واطبعها.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "[5, 6, 7]",
    "hints": [
     "append بتضيف في الآخر.",
     "nums = [5, 6]\nnums.append(7)\nprint(nums)"
    ]
   },
   {
    "id": "pyr15c",
    "ch": 15,
    "title": "القوائم وعبارة for",
    "dros": [
     "القوائم وعبارة for"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>for x in list</code> بيلف على العناصر نفسها.",
     "مش محتاج فهرس لو عايز القيم.",
     "اللي جوه الحلقة بيتنفذ لكل عنصر."
    ],
    "example": "nums = [2, 4, 6]\nfor n in nums:\n    print(n)",
    "task": "اطبع كل عنصر في القائمة [\"أ\", \"ب\"] في سطر.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "أ\nب",
    "hints": [
     "for على القائمة.",
     "items = [\"أ\", \"ب\"]\nfor x in items:\n    print(x)"
    ]
   },
   {
    "id": "pyr15d",
    "ch": 15,
    "title": "تمرين القائمة (2)",
    "dros": [
     "تمرين القائمة (2)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "ممكن تجمع عناصر القائمة في متغير.",
     "وممكن تطبع عنصر مضروب في رقم.",
     "الحلقة بتشتغل على أي عدد عناصر."
    ],
    "example": "nums = [1, 2, 3]\ntotal = 0\nfor n in nums:\n    total = total + n\nprint(total)",
    "task": "عندك [2, 4, 6] اطبع كل عنصر مضروب في 2.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "4\n8\n12",
    "hints": [
     "n * 2 جوه الحلقة.",
     "nums = [2, 4, 6]\nfor n in nums:\n    print(n * 2)"
    ]
   },
   {
    "id": "pyr15e",
    "ch": 15,
    "title": "طول القائمة",
    "dros": [
     "طول القائمة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>len(nums)</code> بترجع عدد العناصر.",
     "آخر فهرس = len - 1.",
     "ممكن تستخدم len في range عشان تلف بالفهارس."
    ],
    "example": "nums = [3, 6, 9]\nprint(len(nums))\nprint(nums[len(nums) - 1])",
    "task": "اطبع طول القائمة [1, 2, 3, 4, 5].",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "5",
    "hints": [
     "len بترجع العدد.",
     "nums = [1, 2, 3, 4, 5]\nprint(len(nums))"
    ]
   },
   {
    "id": "pyr15f",
    "ch": 15,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "القوائم بتخزن مجموعة قيم.",
     "الفهرس من 0، وlen بترجع العدد.",
     "for بتلف على العناصر."
    ],
    "example": "nums = [4, 8]\nnums[1] = 10\nprint(nums)\nprint(len(nums))",
    "task": "اعمل قائمة [1, 2] واطبع مجموعها.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "3",
    "hints": [
     "اجمع بالفهرس.",
     "nums = [1, 2]\nprint(nums[0] + nums[1])"
    ]
   }
  ]
 },
 {
  "id": "p16",
  "title": "المصفوفة (2)",
  "subtitle": "الفصل 16",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyc16",
    "ch": 16,
    "title": "ما هي المصفوفة؟",
    "dros": [
     "ما هي المصفوفة؟"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "المصفوفة في بايثون نوع من القوائم بنوع واحد إجباري.",
     "بتتعمل بـ <code>array.array('i', [...])</code> بعد <code>import array</code>.",
     "بتشتغل بنفس الفهرس وlen."
    ],
    "example": "import array\na = array.array(\"i\", [3, 4, 5])\nprint(a[0])\nprint(len(a))",
    "task": "اعمل مصفوفة فيها 7 و8 واطبع أول عنصر.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "7",
    "hints": [
     "import array الأول.",
     "import array\na = array.array(\"i\", [7, 8])\nprint(a[0])"
    ]
   },
   {
    "id": "pyr16b",
    "ch": 16,
    "title": "تدريب على المصفوفات",
    "dros": [
     "تدريب على المصفوفات"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الحرف <code>'i'</code> معناه أرقام صحيحة.",
     "الفهرس والطول زي القائمة.",
     "ممكن تلف عليها بـ for."
    ],
    "example": "import array\na = array.array(\"i\", [1, 2, 3])\nfor n in a:\n    print(n)",
    "task": "اعمل مصفوفة فيها 2 و4 واطبع مجموعها.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "6",
    "hints": [
     "اجمع بالفهرس.",
     "import array\na = array.array(\"i\", [2, 4])\nprint(a[0] + a[1])"
    ]
   },
   {
    "id": "pyr16c",
    "ch": 16,
    "title": "حول المصفوفات الأخرى",
    "dros": [
     "حول المصفوفات الأخرى"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>array</code> بيدعم أنواع مختلفة زي <code>'f'</code> للأرقام العشرية.",
     "<code>'i'</code> للأعداد الصحيحة.",
     "لو حاولت تحط نوع غلط بيطلع خطأ."
    ],
    "example": "import array\na = array.array(\"i\", [1, 2])\na.append(3)\nprint(len(a))",
    "task": "زوّد 9 على مصفوفة فيها 5 واطبع الطول.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "2",
    "hints": [
     "append بتضيف.",
     "import array\na = array.array(\"i\", [5])\na.append(9)\nprint(len(a))"
    ]
   },
   {
    "id": "pyr16d",
    "ch": 16,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "المصفوفة والقائمة متشابهين في الاستخدام.",
     "المصفوفة بتفرض نوع واحد.",
     "len والفهرس شغالين في الاتنين."
    ],
    "example": "import array\na = array.array(\"i\", [10, 20])\nprint(a[1])\nprint(len(a))",
    "task": "اعمل مصفوفة فيها 6 و7 و8 واطبع آخر عنصر.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "8",
    "hints": [
     "آخر فهرس 2.",
     "import array\na = array.array(\"i\", [6, 7, 8])\nprint(a[2])"
    ]
   }
  ]
 },
 {
  "id": "p17",
  "title": "مراجعة الفهم — الفصل 17",
  "subtitle": "الفصل 17",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyr17a",
    "ch": 17,
    "title": "مراجعة الفصلين 15 و16",
    "dros": [
     "مراجعة الفصلين 15 و16",
     "اختبار منتصف الطريق"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "القائمة بتتكتب بين أقواس مربعة: <code>nums = [10, 20, 30]</code>.",
     "الفهرس يبدأ من 0، و<code>len(nums)</code> بيرجع عدد العناصر.",
     "<code>array.array('i', [...])</code> مصفوفة أرقام صحيحة ولازم <code>import array</code>."
    ],
    "example": "nums = [10, 20, 30]\nprint(nums[0])\nprint(len(nums))\nprint(nums[1] + nums[2])",
    "task": "اعمل قائمة فيها 5 و10 و15، واطبع أول عنصر وآخر عنصر.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "5\n15",
    "hints": [
     "آخر عنصر في قائمة من 3 عناصر فهرسه 2.",
     "nums = [5, 10, 15]\nprint(nums[0])\nprint(nums[2])"
    ]
   },
   {
    "id": "pyr17b",
    "ch": 17,
    "title": "اختبار منتصف الطريق",
    "dros": [
     "مراجعة الفصلين 15 و16",
     "اختبار منتصف الطريق"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "تقدر تعدل عنصر في القائمة: <code>nums[1] = 99</code>.",
     "<code>sum(nums)</code> بتجمع عناصر القائمة.",
     "المصفوفة array بتشتغل بنفس الفهرس."
    ],
    "example": "nums = [1, 2, 3]\nnums[1] = 9\nprint(nums)\nprint(sum(nums))",
    "task": "اعمل قائمة [2, 4, 6] واطبع مجموعها بعد ما تغيّر أول عنصر لـ 10.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "20",
    "hints": [
     "غيّر nums[0] الأول وبعدها sum.",
     "nums = [2, 4, 6]\nnums[0] = 10\nprint(sum(nums))"
    ]
   }
  ]
 },
 {
  "id": "p18",
  "title": "bool",
  "subtitle": "الفصل 18",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyc18",
    "ch": 18,
    "title": "المتغيرات وقيم bool",
    "dros": [
     "المتغيرات وقيم bool"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "bool نوع بيانات قيمته True أو False بس.",
     "المتغير ممكن يشيل قيمة bool.",
     "المقارنة بترجع bool."
    ],
    "example": "is_ready = True\nprint(is_ready)",
    "task": "اعمل متغير is_open فيه False واطبعه.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "False",
    "hints": [
     "False بحرف كبير.",
     "is_open = False\nprint(is_open)"
    ]
   },
   {
    "id": "pyr18b",
    "ch": 18,
    "title": "bool",
    "dros": [
     "bool"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>True</code> و<code>False</code> لازم أول حرف كابيتال.",
     "<code>type(True)</code> بيرجع bool.",
     "أي مقارنة ناتجها bool."
    ],
    "example": "print(5 > 3)\nprint(type(5 > 3))",
    "task": "اطبع نوع القيمة True.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "<class 'bool'>",
    "hints": [
     "type(True).",
     "print(type(True))"
    ]
   },
   {
    "id": "pyr18c",
    "ch": 18,
    "title": "إسناد قيم bool",
    "dros": [
     "إسناد قيم bool"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "ممكن تسند نتيجة مقارنة لمتغير.",
     "القيمة بتتحسب مرة واحدة وقت الإسناد.",
     "لو تغيرت الأرقام، المتغير مش بيتحدث لوحده."
    ],
    "example": "x = 10\ny = 5\nbigger = x > y\nprint(bigger)",
    "task": "اعمل متغير ok يساوي 7 > 9 واطبعه.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "False",
    "hints": [
     "7 > 9 غلط يعني False.",
     "ok = 7 > 9\nprint(ok)"
    ]
   },
   {
    "id": "pyr18d",
    "ch": 18,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "bool بيستخدم في الشروط.",
     "<code>if</code> بتتعامل مع True وFalse.",
     "and/or/not شغالين على bool."
    ],
    "example": "a = True\nb = False\nprint(a and b)\nprint(a or b)",
    "task": "اطبع نتيجة not False.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "True",
    "hints": [
     "not بتعكس.",
     "print(not False)"
    ]
   }
  ]
 },
 {
  "id": "p19",
  "title": "الدوال (3)",
  "subtitle": "الفصل 19",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyc19",
    "ch": 19,
    "title": "دوال جاهزة",
    "dros": [
     "دوال جاهزة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "المكتبات بتوفر دوال جاهزة.",
     "<code>math</code> فيها sqrt وfloor.",
     "<code>random</code> فيها randint."
    ],
    "example": "import math\nprint(math.sqrt(25))\nprint(math.floor(4.9))",
    "task": "اطبع الجذر التربيعي لـ 49.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "7.0",
    "hints": [
     "math.sqrt.",
     "import math\nprint(math.sqrt(49))"
    ]
   },
   {
    "id": "pyr19b",
    "ch": 19,
    "title": "مراجعة import",
    "dros": [
     "مراجعة import"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>import math</code> بتجيب المكتبة كلها.",
     "بعدها بتستخدم <code>math.اسم_الدالة</code>.",
     "الاستيراد لازم يكون قبل الاستخدام."
    ],
    "example": "import math\nprint(math.floor(7.8))\nprint(abs(-3))",
    "task": "استخدم math عشان تطبع 2 أس 3 (pow).",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "8.0",
    "hints": [
     "math.pow(2, 3).",
     "import math\nprint(math.pow(2, 3))"
    ]
   },
   {
    "id": "pyr19c",
    "ch": 19,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الدوال الجاهزة بتسرّع الشغل.",
     "كل مكتبة ليها دوالها.",
     "import مرة واحدة في أول البرنامج."
    ],
    "example": "import math\nprint(math.sqrt(16))\nprint(round(3.6))",
    "task": "اطبع تقريب 3.2 باستخدام round.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "3",
    "hints": [
     "round بتقرب.",
     "print(round(3.2))"
    ]
   }
  ]
 },
 {
  "id": "p20",
  "title": "مراجعة الفهم — الفصل 20",
  "subtitle": "الفصل 20",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyr20a",
    "ch": 20,
    "title": "مراجعة الفصلين 18 و19",
    "dros": [
     "مراجعة الفصلين 18-19",
     "اختبار منتصف الطريق"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "قيم bool نوعين بس: <code>True</code> و<code>False</code>.",
     "أي مقارنة بترجع bool: <code>5 &gt; 3</code> ناتجها True.",
     "المكتبات بتتجاب بـ <code>import</code> زي <code>math</code> و<code>random</code>."
    ],
    "example": "is_ready = 5 > 3\nprint(is_ready)\nprint(type(is_ready))\nimport math\nprint(math.sqrt(16))",
    "task": "اعمل متغيرين bool واحد True وواحد False، واطبع ناتج and بينهم.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "False",
    "hints": [
     "and بترجع True بس لو الاتنين True.",
     "a = True\nb = False\nprint(a and b)"
    ]
   },
   {
    "id": "pyr20b",
    "ch": 20,
    "title": "اختبار منتصف الطريق",
    "dros": [
     "مراجعة الفصلين 18-19",
     "اختبار منتصف الطريق"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>math.floor(4.9)</code> بتنزل لأقرب صحيح تحت، و<code>round(4.9)</code> بتقرب.",
     "<code>abs(-7)</code> بتشيل الإشارة.",
     "<code>random.randint(1, 6)</code> بترجع رقم عشوائي بين 1 و6."
    ],
    "example": "import math\nprint(math.floor(4.9))\nprint(abs(-7))\nprint(round(4.4))",
    "task": "استخدم math عشان تطبع الجذر التربيعي لـ 81.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "9.0",
    "hints": [
     "math.sqrt هي دالة الجذر.",
     "import math\nprint(math.sqrt(81))"
    ]
   }
  ]
 },
 {
  "id": "p21",
  "title": "مراجعة الفهم — الفصل 21",
  "subtitle": "الفصل 21",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyr21a",
    "ch": 21,
    "title": "مراجعة الشروط",
    "dros": [
     "مراجعة الشروط"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الشرط بيقارن قيمتين، ولو الناتج True الكود اللي جوه بيتنفذ.",
     "<code>elif</code> بتتفحص بالترتيب، وأول شرط صح بيوقف الباقي.",
     "<code>else</code> بتتنفذ لو كل الشروط اللي فوقها غلط."
    ],
    "example": "mark = 48\nif mark >= 50:\n    print(\"ناجح\")\nelse:\n    print(\"راسب\")",
    "task": "اكتب برنامج فيه متغير mark = 48، واطبع «ناجح» لو 50 أو أكتر و«راسب» غير كده.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "راسب",
    "hints": [
     "if mark >= 50 الأول، وبعدها else.",
     "mark = 48\nif mark >= 50:\n    print(\"ناجح\")\nelse:\n    print(\"راسب\")"
    ]
   },
   {
    "id": "pyr21b",
    "ch": 21,
    "title": "التدرب على المعاملات",
    "dros": [
     "التدرب على المعاملات"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>==</code> بيسأل: القيمتين متساويين؟",
     "<code>!=</code> بيسأل: مختلفين؟",
     "<code>&gt;=</code> و<code>&lt;=</code> بيقارنوا مع التساوي."
    ],
    "example": "a = 4\nb = 9\nprint(a < b)\nprint(a == b)",
    "task": "اطبع نتيجة المقارنة 5 >= 5، وبعدها نتيجة 3 != 3، كل واحدة في سطر.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "True\nFalse",
    "hints": [
     "كل مقارنة بترجع True أو False.",
     "print(5 >= 5)\nprint(3 != 3)"
    ]
   },
   {
    "id": "pyr21c",
    "ch": 21,
    "title": "استخدام المتغيرات في عبارات if",
    "dros": [
     "استخدام المتغيرات في عبارات if"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "تقدر تستخدم أي متغير في الشرط بدل ما تكتب الرقم بنفسك.",
     "لو غيّرت قيمة المتغير، نتيجة الشرط بتتغير معاه.",
     "ده اللي بيخلي البرنامج يتعامل مع أي قيمة مش قيمة واحدة."
    ],
    "example": "temp = 35\nif temp > 30:\n    print(\"حار\")\nelse:\n    print(\"معتدل\")",
    "task": "اكتب برنامج فيه speed = 90، واطبع «سرعة عالية» لو أكبر من 80، و«سرعة عادية» غير كده.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "سرعة عالية",
    "hints": [
     "الشرط على المتغير نفسه.",
     "speed = 90\nif speed > 80:\n    print(\"سرعة عالية\")\nelse:\n    print(\"سرعة عادية\")"
    ]
   },
   {
    "id": "pyr21d",
    "ch": 21,
    "title": "الشروط المتداخلة",
    "dros": [
     "الشروط المتداخلة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الشرط المتداخل معناه if جوه if: الداخلي بيتفحص بس لو الخارجي صح.",
     "كل مستوى تداخل بياخد 4 مسافات زيادة.",
     "لو الشرط الخارجي غلط، اللي جواه بيتطنش خالص."
    ],
    "example": "age = 20\nhas_ticket = True\nif age >= 18:\n    if has_ticket:\n        print(\"ادخل\")\n    else:\n        print(\"هات تذكرة\")\nelse:\n    print(\"ممنوع\")",
    "task": "اكتب برنامج: لو الرقم أكبر من 0، جواه لو باقي القسمة على 2 صفر اطبع «زوجي»، وغير كده «فردي».",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "فردي",
    "hints": [
     "n % 2 == 0 بيعرفك الزوجي.",
     "n = 7\nif n > 0:\n    if n % 2 == 0:\n        print(\"زوجي\")\n    else:\n        print(\"فردي\")\nelse:\n    print(\"مش موجب\")"
    ]
   },
   {
    "id": "pyr21e",
    "ch": 21,
    "title": "تدرب على عبارات if المتداخلة",
    "dros": [
     "تدرب على عبارات if المتداخلة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "التداخل بيسمح بقرارين ورا بعض: الأول يفتح الباب، والتاني يختار.",
     "المسافات هي اللي بتحدد مين جوه مين.",
     "ممكن تتداخل أكتر من مستوى، بس كل مستوى بياخد مسافة."
    ],
    "example": "n = 12\nif n > 0:\n    if n % 2 == 0:\n        print(\"موجب زوجي\")\n    else:\n        print(\"موجب فردي\")",
    "task": "اكتب برنامج: لو الرقم 12 موجب وبيتقبل القسمة على 3 اطبع «موجب ويقبل القسمة على 3».",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "موجب ويقبل القسمة على 3",
    "hints": [
     "الشرط الداخلي n % 3 == 0.",
     "n = 12\nif n > 0:\n    if n % 3 == 0:\n        print(\"موجب ويقبل القسمة على 3\")"
    ]
   },
   {
    "id": "pyr21f",
    "ch": 21,
    "title": "مراجعة معالجة التكرار",
    "dros": [
     "مراجعة معالجة التكرار"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "التكرار بيعيد نفس السطور عدد مرات من غير ما تكررها بنفسك.",
     "<code>for i in range(3)</code> بيلف 3 مرات: 0 و1 و2.",
     "كل لفة بتنفذ اللي جوه الحلقة بالمسافة."
    ],
    "example": "for i in range(3):\n    print(\"لفة\")",
    "task": "اطبع الأرقام 1 و2 و3 باستخدام for.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "1\n2\n3",
    "hints": [
     "range(1, 4) بتدي 1 و2 و3.",
     "for i in range(1, 4):\n    print(i)"
    ]
   },
   {
    "id": "pyr21g",
    "ch": 21,
    "title": "نطاق المتغيرات في عبارة for",
    "dros": [
     "نطاق المتغيرات في عبارة for"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "المتغير i بيفضل موجود بعد الحلقة وبيكون شايل آخر قيمة.",
     "المتغير اللي بتعمله قبل الحلقة ممكن تتجمع فيه جواها.",
     "الحلقة مش بتعمل نطاق منفصل زي الدالة."
    ],
    "example": "total = 0\nfor i in range(1, 6):\n    total = total + i\nprint(total)",
    "task": "اجمع الأرقام من 1 لـ 4 في متغير total واطبع الناتج.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "10",
    "hints": [
     "ابدأ total = 0 وجمع جوه الحلقة.",
     "total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)"
    ]
   },
   {
    "id": "pyr21h",
    "ch": 21,
    "title": "تداخل عبارة for وعبارة if",
    "dros": [
     "تداخل عبارة for وعبارة if"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "ممكن تحط if جوه for عشان تفلتر عناصر.",
     "الشرط بيتفحص في كل لفة لوحده.",
     "الترتيب: for الأول وبعدها if جواها."
    ],
    "example": "for i in range(1, 6):\n    if i % 2 == 1:\n        print(i)",
    "task": "اطبع الأرقام من 1 لـ 10 اللي بتقبل القسمة على 3.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "3\n6\n9",
    "hints": [
     "i % 3 == 0 معناه بيقبل القسمة على 3.",
     "for i in range(1, 11):\n    if i % 3 == 0:\n        print(i)"
    ]
   },
   {
    "id": "pyr21i",
    "ch": 21,
    "title": "التدرب على التداخل",
    "dros": [
     "التدرب على التداخل"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "التداخل بيساعدك تعالج حالات مركبة بسطور قليلة.",
     "كل ما تزود مستوى، تزود مسافة.",
     "لو نسيت المسافة بايثون بيرمي IndentationError."
    ],
    "example": "for i in range(1, 11):\n    if i % 5 == 0:\n        print(i)",
    "task": "اطبع الأرقام من 1 لـ 12 اللي بتقبل القسمة على 4.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "4\n8\n12",
    "hints": [
     "i % 4 == 0.",
     "for i in range(1, 13):\n    if i % 4 == 0:\n        print(i)"
    ]
   },
   {
    "id": "pyr21j",
    "ch": 21,
    "title": "كيفية كتابة المعامل",
    "dros": [
     "كيفية كتابة المعامل"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "المعامل المنطقي بيربط شرطين: <code>and</code> لازم الاتنين، <code>or</code> يكفي واحد.",
     "<code>not</code> بتعكس النتيجة.",
     "تقدر تدمج أكتر من معامل في نفس الشرط."
    ],
    "example": "x = 5\nif x > 0 and x < 10:\n    print(\"جوه\")",
    "task": "لو الرقم 7 بين 1 و9 اطبع «جوه» باستخدام and.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "جوه",
    "hints": [
     "الشرطين بينهم and.",
     "x = 7\nif x > 1 and x < 9:\n    print(\"جوه\")"
    ]
   },
   {
    "id": "pyr21k",
    "ch": 21,
    "title": "مراجعة: كيفية إنشاء الدوال",
    "dros": [
     "مراجعة: كيفية إنشاء الدوال"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الدالة بتتجمع في اسم واحد وتتنادى وقت ما تحتاجها.",
     "بتتعرف بـ <code>def</code> وبترجع بـ <code>return</code>.",
     "الوسائط بتتكتب بين الأقواس."
    ],
    "example": "def double(n):\n    return n * 2\nprint(double(5))",
    "task": "اعمل دالة اسمها square ترجع مربع الرقم، واطبع square(6).",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "36",
    "hints": [
     "return n * n.",
     "def square(n):\n    return n * n\nprint(square(6))"
    ]
   },
   {
    "id": "pyr21l",
    "ch": 21,
    "title": "نطاق المتغير في الدالة",
    "dros": [
     "نطاق المتغير في الدالة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "المتغير اللي بيتعمل جوه الدالة ملكها هي بس (نطاق محلي).",
     "المتغير اللي برة الدالة ممكن تتقرا جواها.",
     "لو حاولت تطبع متغير محلي برة الدالة هيطلع خطأ."
    ],
    "example": "x = 5\ndef show():\n    y = 10\n    print(x + y)\nshow()",
    "task": "اعمل دالة بدون وسائط اسمها hello بتطبع «أهلاً»، ونده عليها.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "أهلاً",
    "hints": [
     "الدالة بدون وسائط أقواسها فاضية.",
     "def hello():\n    print(\"أهلاً\")\nhello()"
    ]
   },
   {
    "id": "pyr21m",
    "ch": 21,
    "title": "دالة بدون وسائط",
    "dros": [
     "دالة بدون وسائط"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الدالة بدون وسائط بتتعرف بـ <code>def name():</code> وبتتنادى بـ <code>name()</code>.",
     "مفيدة لما الشغل ثابت ومش محتاج قيم من برة.",
     "ممكن جواها تستخدم متغيرات عامة."
    ],
    "example": "def welcome():\n    print(\"أهلاً بيك\")\nwelcome()",
    "task": "اعمل دالة اسمها bye بتطبع «سلام» ونده عليها مرتين.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "سلام\nسلام",
    "hints": [
     "نده مرتين = سطرين نداء.",
     "def bye():\n    print(\"سلام\")\nbye()\nbye()"
    ]
   },
   {
    "id": "pyr21n",
    "ch": 21,
    "title": "دالة بوسائط متعددة",
    "dros": [
     "دالة بوسائط متعددة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الدالة ممكن تاخد أكتر من وسيط بالترتيب.",
     "النداء لازم يبعت نفس العدد.",
     "ممكن ترجع مجموع أو ناتج أي عملية."
    ],
    "example": "def add3(a, b, c):\n    return a + b + c\nprint(add3(1, 2, 3))",
    "task": "اعمل دالة اسمها mult ترجع حاصل ضرب رقمين، واطبع mult(6, 7).",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "42",
    "hints": [
     "return a * b.",
     "def mult(a, b):\n    return a * b\nprint(mult(6, 7))"
    ]
   },
   {
    "id": "pyr21o",
    "ch": 21,
    "title": "لنراجع",
    "dros": [
     "لنراجع"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "أغلب أسئلة المراجعة بتجمع دالة + شرط.",
     "الدالة بترجع نتيجة، والشرط بيختار النتيجة.",
     "المسافات هي الفرق بين «جوه الدالة» و«برة الدالة»."
    ],
    "example": "def check(n):\n    if n % 2 == 0:\n        return \"زوجي\"\n    return \"فردي\"\nprint(check(8))",
    "task": "اعمل دالة check بترجع «زوجي» لو الرقم زوجي و«فردي» غير كده، واطبع check(9).",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "فردي",
    "hints": [
     "return جوه if وجوه else مش لازم.",
     "def check(n):\n    if n % 2 == 0:\n        return \"زوجي\"\n    return \"فردي\"\nprint(check(9))"
    ]
   },
   {
    "id": "pyr21p",
    "ch": 21,
    "title": "اختبار منتصف الطريق",
    "dros": [
     "اختبار منتصف الطريق"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الاختبار بيسأل في التكرار والحساب جوه الحلقة.",
     "<code>i * i</code> بتربع قيمة i في كل لفة.",
     "اتأكد إن الطباعة جوه الحلقة."
    ],
    "example": "for i in range(1, 4):\n    print(i * i)",
    "task": "اطبع مربعات الأرقام من 1 لـ 3 باستخدام for.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "1\n4\n9",
    "hints": [
     "i * i جوه الحلقة.",
     "for i in range(1, 4):\n    print(i * i)"
    ]
   }
  ]
 },
 {
  "id": "p22",
  "title": "مراجعة الفهم — الفصل 22",
  "subtitle": "الفصل 22",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyr22a",
    "ch": 22,
    "title": "كيفية تكرار العمليات الحسابية",
    "dros": [
     "كيفية تكرار العمليات الحسابية"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "التكرار بيسمح تجمع أو تحسب على مجموعة أرقام بسطور قليلة.",
     "المتغير اللي برة الحلقة هو اللي بيتجمع فيه.",
     "<code>total = total + i</code> معناها: زوّد الجديد على القديم."
    ],
    "example": "total = 0\nfor i in range(1, 4):\n    total = total + i\nprint(total)",
    "task": "اجمع الأرقام من 1 لـ 4 واطبع الناتج.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "10",
    "hints": [
     "range(1, 5) بتدي 1 لـ 4.",
     "total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)"
    ]
   },
   {
    "id": "pyr22b",
    "ch": 22,
    "title": "تدرب على تكرار الحساب",
    "dros": [
     "تدرب على تكرار الحساب"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>range(start, stop, step)</code> بتحدد بداية ونهاية وخطوة.",
     "الخطوة بتخليك تعد بالمضاعفات.",
     "النهاية مش بتتحسب."
    ],
    "example": "for i in range(2, 11, 2):\n    print(i)",
    "task": "اطبع مضاعفات 4 من 4 لـ 16 باستخدام range بخطوة.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "4\n8\n12\n16",
    "hints": [
     "البداية 4 والنهاية 17 والخطوة 4.",
     "for i in range(4, 17, 4):\n    print(i)"
    ]
   },
   {
    "id": "pyr22c",
    "ch": 22,
    "title": "استخدام i في عبارة for",
    "dros": [
     "استخدام i في عبارة for"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>i</code> بتتغير في كل لفة، فتقدر تستخدمها في الحساب.",
     "<code>for i in range(1, 4)</code> بتديك 1 و2 و3.",
     "تقدر تطبع جدول ضرب بسطرين."
    ],
    "example": "for i in range(1, 4):\n    print(i * 5)",
    "task": "اطبع جدول ضرب 3 من 1 لـ 4.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "3\n6\n9\n12",
    "hints": [
     "خلّي 3 ثابتة وi هي المتغيرة.",
     "for i in range(1, 5):\n    print(3 * i)"
    ]
   },
   {
    "id": "pyr22d",
    "ch": 22,
    "title": "مراجعة القوائم",
    "dros": [
     "مراجعة القوائم"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "القائمة بتتجمع بين أقواس مربعة: <code>[3, 6, 9]</code>.",
     "الفهرس يبدأ من 0، و<code>len</code> بترجع العدد.",
     "تقدر توصل لأي عنصر بفهرسه."
    ],
    "example": "nums = [3, 6, 9]\nprint(len(nums))\nprint(nums[2])",
    "task": "اعمل قائمة [3, 6, 9] واطبع عدد عناصرها وآخر عنصر فيها.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "3\n9",
    "hints": [
     "آخر عنصر في 3 عناصر فهرسه 2.",
     "nums = [3, 6, 9]\nprint(len(nums))\nprint(nums[2])"
    ]
   },
   {
    "id": "pyr22e",
    "ch": 22,
    "title": "الجمع بين التكرار والقوائم",
    "dros": [
     "الجمع بين التكرار والقوائم"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>for x in nums</code> بيلف على عناصر القائمة واحد واحد.",
     "ممكن تجمع العناصر في متغير جوه الحلقة.",
     "وممكن تضيف شرط جوه الحلقة تفلتر بيه."
    ],
    "example": "nums = [4, 9, 12]\ntotal = 0\nfor n in nums:\n    total = total + n\nprint(total)",
    "task": "عندك قائمة [5, 12, 8]، اطبع مجموع الأرقام الأكبر من 7 بس.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "20",
    "hints": [
     "الشرط جوه الحلقة قبل الجمع.",
     "nums = [5, 12, 8]\ntotal = 0\nfor n in nums:\n    if n > 7:\n        total = total + n\nprint(total)"
    ]
   },
   {
    "id": "pyr22f",
    "ch": 22,
    "title": "استخدام عدد القيم في قائمة",
    "dros": [
     "استخدام عدد القيم في قائمة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>len(nums)</code> بتديك عدد العناصر.",
     "ممكن تستخدمها في <code>range(len(nums))</code> عشان تلف بالفهارس.",
     "الفهارس من 0 لـ len - 1."
    ],
    "example": "nums = [10, 20, 30]\nfor i in range(len(nums)):\n    print(i)",
    "task": "عندك قائمة فيها 4 عناصر، اطبع عددها.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "4",
    "hints": [
     "len بترجع العدد.",
     "nums = [1, 2, 3, 4]\nprint(len(nums))"
    ]
   },
   {
    "id": "pyr22g",
    "ch": 22,
    "title": "القوائم والتكرار والشروط",
    "dros": [
     "القوائم والتكرار والشروط"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "أقوى تركيبة: for تلف، وif تفلتر، والقائمة هي البيانات.",
     "الشرط بيتفحص لكل عنصر.",
     "تقدر تجمع أو تعد في نفس اللحظة."
    ],
    "example": "nums = [3, 8, 5, 12]\nfor n in nums:\n    if n > 5:\n        print(n)",
    "task": "عندك [1, 2, 3, 4]، اطبع مجموع الأرقام الزوجية بس.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "6",
    "hints": [
     "n % 2 == 0 للزوجي.",
     "nums = [1, 2, 3, 4]\ntotal = 0\nfor n in nums:\n    if n % 2 == 0:\n        total = total + n\nprint(total)"
    ]
   },
   {
    "id": "pyr22h",
    "ch": 22,
    "title": "لنراجع",
    "dros": [
     "لنراجع"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "المراجعة بتجمع القوائم والتكرار والشروط في تمرين واحد.",
     "ابدأ بالقائمة والمتغير اللي هتجمع فيه.",
     "بعدها الحلقة والشرط جواها."
    ],
    "example": "nums = [2, 5, 8]\ntotal = 0\nfor n in nums:\n    if n > 4:\n        total = total + n\nprint(total)",
    "task": "عندك [2, 4, 6, 8]، اطبع مجموع الأرقام الأكبر من 4.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "14",
    "hints": [
     "6 + 8 = 14.",
     "nums = [2, 4, 6, 8]\ntotal = 0\nfor n in nums:\n    if n > 4:\n        total = total + n\nprint(total)"
    ]
   },
   {
    "id": "pyr22i",
    "ch": 22,
    "title": "اختبار منتصف الطريق",
    "dros": [
     "اختبار منتصف الطريق"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الاختبار بيسأل عن اللف على القوائم مع len.",
     "ممكن تطبع كل عنصر مع طوله.",
     "<code>len(name)</code> بترجع عدد حروف الاسم."
    ],
    "example": "names = [\"علي\", \"سارة\"]\nfor n in names:\n    print(n)\n    print(len(n))",
    "task": "عندك أسماء [\"علي\", \"منى\"]، اطبع كل اسم وطوله في سطرين لكل اسم.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "علي\n3\nمنى\n3",
    "hints": [
     "len جوه الحلقة.",
     "names = [\"علي\", \"منى\"]\nfor n in names:\n    print(n)\n    print(len(n))"
    ]
   }
  ]
 },
 {
  "id": "p23",
  "title": "جملة for والمصفوفة",
  "subtitle": "الفصل 23",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyc23",
    "ch": 23,
    "title": "مراجعة معالجة التكرار",
    "dros": [
     "مراجعة معالجة التكرار"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الحلقة بتكرر سطور بعدد معروف.",
     "<code>range</code> بتحدد العدد.",
     "المتغير بيتغير في كل لفة."
    ],
    "example": "for i in range(3):\n    print(\"مرة\")",
    "task": "اطبع «مرة» 4 مرات باستخدام for.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "مرة\nمرة\nمرة\nمرة",
    "hints": [
     "range(4).",
     "for i in range(4):\n    print(\"مرة\")"
    ]
   },
   {
    "id": "pyr23b",
    "ch": 23,
    "title": "التكرار باستخدام القوائم",
    "dros": [
     "التكرار باستخدام القوائم"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "<code>for x in list</code> بيلف على العناصر.",
     "مش محتاج range لو عايز القيم.",
     "الطول مش لازم يكون معروف."
    ],
    "example": "fruits = [\"تفاح\", \"موز\"]\nfor f in fruits:\n    print(f)",
    "task": "اطبع كل عنصر في [10, 20] في سطر.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "10\n20",
    "hints": [
     "for على القائمة.",
     "nums = [10, 20]\nfor n in nums:\n    print(n)"
    ]
   },
   {
    "id": "pyr23c",
    "ch": 23,
    "title": "تدرب على استخدام for والقوائم",
    "dros": [
     "تدرب على استخدام for والقوائم"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "ممكن تجمع أو تعدل عناصر القائمة في الحلقة.",
     "ممكن تفلتر بشرط.",
     "النتيجة بتتجمع في متغير برة الحلقة."
    ],
    "example": "nums = [1, 2, 3]\ntotal = 0\nfor n in nums:\n    total = total + n\nprint(total)",
    "task": "اجمع [5, 10, 15] واطبع الناتج.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "30",
    "hints": [
     "المجموع 30.",
     "nums = [5, 10, 15]\ntotal = 0\nfor n in nums:\n    total = total + n\nprint(total)"
    ]
   },
   {
    "id": "pyr23d",
    "ch": 23,
    "title": "مراجعة",
    "dros": [
     "مراجعة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "for بتشتغل على range والقوائم.",
     "المسافات بتحدد اللي جوه الحلقة.",
     "تقدر تدمج for مع if."
    ],
    "example": "nums = [2, 4, 6]\nfor n in nums:\n    if n > 3:\n        print(n)",
    "task": "اطبع الأرقام الأكبر من 10 في [8, 12, 15].",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "12\n15",
    "hints": [
     "شرط جوه الحلقة.",
     "nums = [8, 12, 15]\nfor n in nums:\n    if n > 10:\n        print(n)"
    ]
   }
  ]
 },
 {
  "id": "p24",
  "title": "مراجعة الفهم — الفصل 24",
  "subtitle": "الفصل 24",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyr24a",
    "ch": 24,
    "title": "مراجعة الشروط",
    "dros": [
     "مراجعة الشروط"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الشروط بتقارن، والقرار بيتبني على نتيجة المقارنة.",
     "<code>elif</code> بتغطي الحالات الوسط.",
     "<code>else</code> آخر حل."
    ],
    "example": "score = 85\nif score >= 90:\n    print(\"ممتاز\")\nelif score >= 70:\n    print(\"جيد\")\nelse:\n    print(\"محتاج تحسين\")",
    "task": "لو الدرجة 85، اطبع «ممتاز» لو 90 أو أكتر، و«جيد» لو 70 أو أكتر، وغير كده «محتاج تحسين».",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "جيد",
    "hints": [
     "ابدأ بالأعلى.",
     "score = 85\nif score >= 90:\n    print(\"ممتاز\")\nelif score >= 70:\n    print(\"جيد\")\nelse:\n    print(\"محتاج تحسين\")"
    ]
   },
   {
    "id": "pyr24b",
    "ch": 24,
    "title": "الحسابات في العبارات الشرطية",
    "dros": [
     "الحسابات في العبارات الشرطية"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "ممكن الشرط نفسه يكون فيه حساب: <code>if total * 2 &gt; 100</code>.",
     "بايثون بيحسب الحساب الأول وبعدها يقارن.",
     "ده بيوفر متغير زيادة."
    ],
    "example": "qty = 3\nprice = 20\nif qty * price > 50:\n    print(\"فاتورة كبيرة\")\nelse:\n    print(\"فاتورة صغيرة\")",
    "task": "عندك عدد 4 وسعر 15: اطبع «خصم» لو الإجمالي أكبر من 50، وغير كده «مفيش خصم».",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "خصم",
    "hints": [
     "احسب qty * price جوه الشرط.",
     "qty = 4\nprice = 15\nif qty * price > 50:\n    print(\"خصم\")\nelse:\n    print(\"مفيش خصم\")"
    ]
   },
   {
    "id": "pyr24c",
    "ch": 24,
    "title": "الشروط المتداخلة المتقدمة",
    "dros": [
     "الشروط المتداخلة المتقدمة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "التداخل بيسمح بشروط مركبة: لازم الأول والتاني يبقوا صح.",
     "تقدر تستخدم and بدل التداخل لو الشرطين على نفس المستوى.",
     "الترتيب بيفرق في القراءة مش في النتيجة."
    ],
    "example": "score = 85\nattendance = 90\nif score >= 80:\n    if attendance >= 80:\n        print(\"ممتاز\")\n    else:\n        print(\"درجة عالية وحضور ضعيف\")\nelse:\n    print(\"محتاج تحسين\")",
    "task": "لو الدرجة 90 والحضور 70: اطبع «ممتاز» لو الاتنين 80 أو أكتر، و«حضور ضعيف» لو الدرجة عالية بس.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "حضور ضعيف",
    "hints": [
     "التداخل بيغطي الحالتين.",
     "score = 90\nattendance = 70\nif score >= 80:\n    if attendance >= 80:\n        print(\"ممتاز\")\n    else:\n        print(\"حضور ضعيف\")"
    ]
   },
   {
    "id": "pyr24d",
    "ch": 24,
    "title": "ممارسة الشروط المتداخلة",
    "dros": [
     "ممارسة الشروط المتداخلة"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "كل شرط داخلي بيغطي حالة فرعية.",
     "اكتب الشروط من الأكبر للأصغر.",
     "جرّب القيم الحدودية (زي 18 بالظبط)."
    ],
    "example": "age = 19\nhas_license = False\nif age >= 18:\n    if has_license:\n        print(\"يقدر يسوق\")\n    else:\n        print(\"محتاج رخصة\")",
    "task": "نفس المثال بس خلّي has_license = True واطبع النتيجة.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "يقدر يسوق",
    "hints": [
     "غيّر القيمة بس.",
     "age = 19\nhas_license = True\nif age >= 18:\n    if has_license:\n        print(\"يقدر يسوق\")\n    else:\n        print(\"محتاج رخصة\")"
    ]
   },
   {
    "id": "pyr24e",
    "ch": 24,
    "title": "لنراجع",
    "dros": [
     "لنراجع"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "المراجعة بتجمع حساب وشرط متداخل.",
     "احسب الإجمالي الأول وبعدها قرر.",
     "الحالة الفرعية بتتكتب جوه الحالة الكبيرة."
    ],
    "example": "qty = 5\nprice = 30\ntotal = qty * price\nif total > 100:\n    if qty >= 5:\n        print(\"خصم 20%\")\n    else:\n        print(\"خصم 10%\")\nelse:\n    print(\"مفيش خصم\")",
    "task": "لو qty = 3 و price = 30: اطبع «خصم 10%» لو الإجمالي أكبر من 50 والكمية أقل من 5، و«مفيش خصم» غير كده.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "خصم 10%",
    "hints": [
     "total = 90 أكبر من 50 والكمية 3.",
     "qty = 3\nprice = 30\ntotal = qty * price\nif total > 50:\n    if qty >= 5:\n        print(\"خصم 20%\")\n    else:\n        print(\"خصم 10%\")\nelse:\n    print(\"مفيش خصم\")"
    ]
   },
   {
    "id": "pyr24f",
    "ch": 24,
    "title": "اختبار منتصف الطريق",
    "dros": [
     "اختبار منتصف الطريق"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الاختبار بيسأل عن أكبر رقم من تلاتة.",
     "قارن الأول بالتاني وخد الأكبر في متغير.",
     "بعدها قارن الأكبر بالثالث."
    ],
    "example": "a = 5\nb = 9\nc = 7\nbig = a\nif b > big:\n    big = b\nif c > big:\n    big = c\nprint(big)",
    "task": "استخدم نفس الطريقة مع a = 12 و b = 4 و c = 20 واطبع الأكبر.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "20",
    "hints": [
     "big بتتحدث في كل مرة.",
     "a = 12\nb = 4\nc = 20\nbig = a\nif b > big:\n    big = b\nif c > big:\n    big = c\nprint(big)"
    ]
   }
  ]
 },
 {
  "id": "p25",
  "title": "مراجعة الفهم — الفصل 25",
  "subtitle": "الفصل 25",
  "emoji": "🐍",
  "color": "#3E7DBB",
  "lessons": [
   {
    "id": "pyr25a",
    "ch": 25,
    "title": "دالة بقيمتين",
    "dros": [
     "دالة بقيمتين"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الدالة بتاخد قيمتين وترجع ناتج واحد.",
     "الترتيب مهم: أول قيمة لأول وسيط.",
     "النداء لازم يبعت قيمتين."
    ],
    "example": "def mult(a, b):\n    return a * b\nprint(mult(6, 7))",
    "task": "اعمل دالة اسمها diff ترجع الفرق بين رقمين، واطبع diff(10, 4).",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "6",
    "hints": [
     "الفرق = الأول ناقص التاني.",
     "def diff(a, b):\n    return a - b\nprint(diff(10, 4))"
    ]
   },
   {
    "id": "pyr25b",
    "ch": 25,
    "title": "دالة بثلاث قيم(1)",
    "dros": [
     "دالة بثلاث قيم(1)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "التلات قيم بتتوزع على تلات وسائط بالترتيب.",
     "ممكن ترجع مجموع أو متوسط.",
     "القسمة في بايثون بترجع كسر لو محتاجة."
    ],
    "example": "def total(a, b, c):\n    return a + b + c\nprint(total(2, 3, 4))",
    "task": "اعمل دالة اسمها avg3 ترجع متوسط 3 أرقام، واطبع avg3(6, 9, 12).",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "9.0",
    "hints": [
     "اجمع التلاتة واقسم على 3.",
     "def avg3(a, b, c):\n    return (a + b + c) / 3\nprint(avg3(6, 9, 12))"
    ]
   },
   {
    "id": "pyr25c",
    "ch": 25,
    "title": "دالة بثلاث قيم(2)",
    "dros": [
     "دالة بثلاث قيم(2)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "نفس الفكرة بس بترتيب مختلف للعمليات.",
     "ممكن تستخدم القيم في حساب مركب.",
     "return بترجع الناتج النهائي بس."
    ],
    "example": "def total3(a, b, c):\n    return a * b + c\nprint(total3(2, 3, 4))",
    "task": "اعمل دالة اسمها mix ترجع (الأول + التاني) × التالت، واطبع mix(1, 2, 3).",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "9",
    "hints": [
     "الأقواس بتحدد الترتيب.",
     "def mix(a, b, c):\n    return (a + b) * c\nprint(mix(1, 2, 3))"
    ]
   },
   {
    "id": "pyr25d",
    "ch": 25,
    "title": "الشروط والحسابات",
    "dros": [
     "الشروط والحسابات"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "تقدر تجمع بين الحساب والشرط والدالة في برنامج واحد.",
     "الدالة ممكن جواها شرط وترجع نتيجتين مختلفتين.",
     "ده شكل أغلب أسئلة الامتحان."
    ],
    "example": "def grade(score):\n    if score >= 50:\n        return \"ناجح\"\n    return \"راسب\"\nprint(grade(65))\nprint(grade(40))",
    "task": "اعمل دالة check بترجع «موجب» لو أكبر من صفر و«سالب» لو أصغر، و«صفر» لو صفر — واطبع check(-3).",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "سالب",
    "hints": [
     "elif n < 0 وبعدها return \"صفر\".",
     "def check(n):\n    if n > 0:\n        return \"موجب\"\n    elif n < 0:\n        return \"سالب\"\n    return \"صفر\"\nprint(check(-3))"
    ]
   },
   {
    "id": "pyr25e",
    "ch": 25,
    "title": "مخطط انسيابي (1)",
    "dros": [
     "مخطط انسيابي (1)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "المخطط الانسيابي بيرسم البرنامج: كل قرار معيّن، وكل مخرج سهم.",
     "كل if في المخطط بتتحول لسطر شرط في الكود.",
     "كل «اطبع» في المخطط بيبقى <code>print()</code>."
    ],
    "example": "num = 8\nif num % 2 == 0:\n    print(\"زوجي\")\nelse:\n    print(\"فردي\")",
    "task": "حوّل المخطط ده لكود: خد رقم، لو أكبر من 10 اطبع «كبير»، وغير كده اطبع «صغير» (استخدم num = 12).",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "كبير",
    "hints": [
     "قرار واحد معناه if وelse.",
     "num = 12\nif num > 10:\n    print(\"كبير\")\nelse:\n    print(\"صغير\")"
    ]
   },
   {
    "id": "pyr25f",
    "ch": 25,
    "title": "مخطط انسيابي (2)",
    "dros": [
     "مخطط انسيابي (2)"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "المخطط ممكن يكون فيه قرارين ورا بعض.",
     "القرار التاني بيتفرع من مسار واحد.",
     "حوّل كل سهم لكود بالترتيب."
    ],
    "example": "num = 25\nif num > 10:\n    if num > 20:\n        print(\"كبير جدا\")\n    else:\n        print(\"كبير\")\nelse:\n    print(\"صغير\")",
    "task": "نفس المخطط بس بـ num = 15، اطبع النتيجة.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "كبير",
    "hints": [
     "15 أكبر من 10 وأقل من 20.",
     "num = 15\nif num > 10:\n    if num > 20:\n        print(\"كبير جدا\")\n    else:\n        print(\"كبير\")\nelse:\n    print(\"صغير\")"
    ]
   },
   {
    "id": "pyr25g",
    "ch": 25,
    "title": "لنراجع",
    "dros": [
     "لنراجع"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "المراجعة بتجمع دالة + تكرار.",
     "الدالة ممكن تطبع أو ترجع.",
     "الحلقة جوه الدالة بتلف بعدد الوسيط."
    ],
    "example": "def show(n):\n    for i in range(1, n + 1):\n        print(i)\nshow(3)",
    "task": "اعمل دالة اسمها count بتبدأ من 1 لحد n واطبع count(4).",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "1\n2\n3\n4",
    "hints": [
     "range(1, n + 1) بتوصل لـ n.",
     "def count(n):\n    for i in range(1, n + 1):\n        print(i)\ncount(4)"
    ]
   },
   {
    "id": "pyr25h",
    "ch": 25,
    "title": "اختبار منتصف الطريق",
    "dros": [
     "اختبار منتصف الطريق"
    ],
    "emoji": "📘",
    "lang": "python",
    "xp": 10,
    "intro": [
     "الاختبار بيسأل عن دالة فيها شرط وتكرار.",
     "ارجع بالقيمة من الدالة بـ return.",
     "جرّب أكتر من قيمة."
    ],
    "example": "def biggest(nums):\n    big = nums[0]\n    for n in nums:\n        if n > big:\n            big = n\n    return big\nprint(biggest([4, 9, 2]))",
    "task": "استخدم نفس الدالة على [15, 3, 22] واطبع النتيجة.",
    "starter": "# اكتب الحل هنا\n",
    "mode": "output",
    "expected": "22",
    "hints": [
     "22 هو الأكبر.",
     "def biggest(nums):\n    big = nums[0]\n    for n in nums:\n        if n > big:\n            big = n\n    return big\nprint(biggest([15, 3, 22]))"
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
