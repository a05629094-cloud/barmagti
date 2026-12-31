/* برمجتي — منهج الدروس (JavaScript) */
window.UNITS = [
  {
    id: "u1",
    title: "أول خطوة",
    subtitle: "خلي البرنامج يتكلم",
    emoji: "🚀",
    color: "#7C5CFF",
    lessons: [
      {
        id: "u1l1",
        title: "أول أمر في الدنيا",
        emoji: "👋",
        xp: 10,
        intro: [
          "الكمبيوتر ما بيعملش حاجة لوحده. انت اللي بتقوله يعمل إيه، والأوامر دي اسمها <b>كود</b>.",
          "أشهر أمر في البداية هو <code>console.log</code>: معناها «اطبع اللي جوا الأقواس على الشاشة».",
          "بص على المثال اللي تحت، دوس <b>شغّل</b> وشوف النتيجة بنفسك."
        ],
        example: 'console.log("أهلاً يا عالم");',
        task: 'اطبع الجملة: <b>أنا أتعلم البرمجة</b>',
        starter: '// اكتب الأمر بتاعك تحت السطر ده\n\n',
        mode: "output",
        expected: "أنا أتعلم البرمجة",
        hints: [
          "اكتب console.log ثم قوسين ( ) وحط الجملة بين علامتي تنصيص \" \".",
          'الكود بالظبط: console.log("أنا أتعلم البرمجة");'
        ]
      },
      {
        id: "u1l2",
        title: "النصوص والاقتباسات",
        emoji: "💬",
        xp: 10,
        intro: [
          "الجملة اللي بين علامتي التنصيص اسمها <b>نص</b> (String).",
          "لو نسيت علامة تنصيص، البرنامج بيفتكر الكلام ده كود وبيغلط.",
          "تقدر تطبع أكتر من جملة، كل أمر في سطر لوحده."
        ],
        example: 'console.log("اسمي علي");\nconsole.log("أنا بحب البرمجة");',
        task: "اطبع سطرين: <b>اسمي علي</b> وبعده <b>أنا بحب البرمجة</b>",
        starter: '// اطبع السطرين\n\n',
        mode: "output",
        expected: "اسمي علي\nأنا بحب البرمجة",
        hints: [
          "كل جملة ليها أمر console.log لوحده.",
          'اكتب سطرين: console.log("اسمي علي"); وسطر تحته console.log("أنا بحب البرمجة");'
        ]
      },
      {
        id: "u1l3",
        title: "الأرقام بتتحسب لوحدها",
        emoji: "🔢",
        xp: 10,
        intro: [
          "البرنامج مش بس بيطبع كلام، هو <b>آلة حساب</b> سريعة جدًا.",
          "لو كتبت <code>7 + 5</code> من غير علامات تنصيص، البرنامج بيحسبها ويطلع 12.",
          "لو حطيتهم بين تنصيص، هيطبعهم كلام: 7 + 5."
        ],
        example: "console.log(7 + 5);\nconsole.log(10 * 3);",
        task: "اطبع ناتج <b>7 + 5</b> (يعني لازم يطلع 12)",
        starter: "// اطبع ناتج الجمع\n\n",
        mode: "output",
        expected: "12",
        hints: [
          "من غير علامات تنصيص، عشان البرنامج يحسب مش يطبع الكلام.",
          "console.log(7 + 5);"
        ]
      }
    ]
  },
  {
    id: "u2",
    title: "المتغيرات",
    subtitle: "صناديق بتحفظ القيم",
    emoji: "📦",
    color: "#FF8A3D",
    lessons: [
      {
        id: "u2l1",
        title: "اعمل صندوقك الأول",
        emoji: "🎁",
        xp: 10,
        intro: [
          "المتغير زي صندوق عليه اسم، بتحط فيه قيمة وتستخدمه بعدين.",
          "بنكتبه بـ <code>let</code>: كلمة <code>let</code> ثم الاسم ثم <code>=</code> ثم القيمة.",
          "الاسم الإنجليزي مينفعش يبدأ برقم أو يكون فيه مسافة."
        ],
        example: 'let name = "علي";\nconsole.log(name);',
        task: "اعمل متغير اسمه <b>age</b> وحط فيه <b>16</b> واطبعه",
        starter: "// اعمل المتغير واطبعه\n\n",
        mode: "output",
        expected: "16",
        hints: [
          "let age = 16; وبعدين console.log(age);",
          "console.log(age); من غير تنصيص، عشان يطبع القيمة اللي جوه الصندوق."
        ]
      },
      {
        id: "u2l2",
        title: "غيّر القيمة",
        emoji: "🔄",
        xp: 10,
        intro: [
          "المتغير معمول عشان يتغير. تقدر تحطله قيمة جديدة في أي وقت.",
          "ولو كتبت <code>score = score + 10</code> معناها: خد القيمة القديمة، زوّد عليها 10، وحطها تاني في نفس الصندوق."
        ],
        example: "let score = 0;\nscore = score + 10;\nconsole.log(score);",
        task: "خلي <b>score</b> يبدأ من 5، وبعدين زوّد عليه 15 واطبع النتيجة (المفروض 20)",
        starter: "let score = 5;\n// زوّد 15 واطبع\n\n",
        mode: "output",
        expected: "20",
        hints: [
          "score = score + 15;",
          "بعد التعديل اكتب console.log(score);"
        ]
      },
      {
        id: "u2l3",
        title: "نص + متغير",
        emoji: "🧩",
        xp: 10,
        intro: [
          "تقدر تلزق نص مع متغير بعلامة <code>+</code>.",
          'يعني <code>"أهلاً " + name</code> هيطلع: أهلاً علي.',
          "خد بالك من المسافة في آخر النص، هي اللي بتفصل الكلمتين."
        ],
        example: 'let name = "علي";\nconsole.log("أهلاً " + name);',
        task: 'اعمل متغير <b>name</b> فيه اسمك، واطبع: <b>أهلاً </b> ثم الاسم',
        starter: 'let name = "علي";\n// اطبع التحية\n\n',
        mode: "output",
        expected: "أهلاً علي",
        hints: [
          'console.log("أهلاً " + name);',
          "لو نسيت المسافة هتطلع الكلمتين ملزوقين."
        ]
      }
    ]
  },
  {
    id: "u3",
    title: "الحساب",
    subtitle: "الآلة الحاسبة بتاعتك",
    emoji: "➗",
    color: "#2FB8A8",
    lessons: [
      {
        id: "u3l1",
        title: "الأربع عمليات",
        emoji: "➕",
        xp: 10,
        intro: [
          "العمليات الأساسية: <code>+</code> جمع، <code>-</code> طرح، <code>*</code> ضرب، <code>/</code> قسمة.",
          "خد بالك: الضرب علامته نجمة <code>*</code> مش حرف x.",
          "اطبع كل ناتج في سطر لوحده عشان تشوف الفرق."
        ],
        example: "console.log(10 + 5);\nconsole.log(10 - 5);",
        task: "اطبع ناتج: 10+5، بعدين 10-5، بعدين 10*5، بعدين 10/5 (كل واحد في سطر)",
        starter: "// أربع سطور\n\n",
        mode: "output",
        expected: "15\n5\n50\n2",
        hints: [
          "أربع أوامر console.log، كل واحد فيه عملية.",
          "console.log(10 * 5); للضرب، و console.log(10 / 5); للقسمة."
        ]
      },
      {
        id: "u3l2",
        title: "باقي القسمة %",
        emoji: "🍰",
        xp: 10,
        intro: [
          "علامة <code>%</code> معناها: باقي القسمة.",
          "مثال: 17 على 5 = 3 والباقي 2، فـ <code>17 % 5</code> بتطلع 2.",
          "أشهر استخدام ليها: تعرف إذا كان الرقم زوجي (باقي القسمة على 2 = صفر)."
        ],
        example: "console.log(17 % 5);",
        task: "اطبع باقي قسمة <b>17</b> على <b>5</b>",
        starter: "// اطبع الباقي\n\n",
        mode: "output",
        expected: "2",
        hints: [
          "استخدم علامة % بين الرقمين.",
          "console.log(17 % 5);"
        ]
      },
      {
        id: "u3l3",
        title: "مين الأول؟ الأقواس",
        emoji: "🧮",
        xp: 10,
        intro: [
          "البرنامج بيحسب الضرب والقسمة قبل الجمع والطرح.",
          "لو عايز ترتيب مختلف، حط الأقواس <code>( )</code>.",
          "<code>2 + 3 * 4</code> بتطلع 14، لكن <code>(2 + 3) * 4</code> بتطلع 20."
        ],
        example: "console.log(2 + 3 * 4);\nconsole.log((2 + 3) * 4);",
        task: "اطبع ناتج <b>2 + 3 * 4</b> في سطر، وناتج <b>(2 + 3) * 4</b> في السطر اللي بعده",
        starter: "// سطرين\n\n",
        mode: "output",
        expected: "14\n20",
        hints: [
          "اكتب العملية زي ما هي جوه console.log.",
          "السطر التاني فيه أقواس حوالي 2 + 3."
        ]
      }
    ]
  },
  {
    id: "u4",
    title: "الشروط",
    subtitle: "خلي البرنامج يقرر",
    emoji: "🤔",
    color: "#FF5C8A",
    lessons: [
      {
        id: "u4l1",
        title: "لو حصل كذا…",
        emoji: "🚦",
        xp: 10,
        intro: [
          "الشروط هي اللي بتخلي البرنامج ياخد قرار.",
          "بنكتب: <code>if (شرط) { الأوامر }</code>. لو الشرط صح، الأوامر اللي جوه الأقواس بتتنفذ.",
          "الشرط بيتكتب بين قوسين، والأوامر بين <code>{ }</code>."
        ],
        example: "let age = 16;\nif (age >= 13) {\n  console.log(\"مراهق\");\n}",
        task: 'اعمل متغير <b>age = 16</b>، ولو أكبر من أو يساوي 13 اطبع <b>مراهق</b>',
        starter: "let age = 16;\n// اكتب الشرط\n\n",
        mode: "output",
        expected: "مراهق",
        hints: [
          "الشرط: if (age >= 13) { ... }",
          "الأمر جوه الأقواس: console.log(\"مراهق\");"
        ]
      },
      {
        id: "u4l2",
        title: "وإلا…",
        emoji: "🔀",
        xp: 10,
        intro: [
          "<code>else</code> معناها: لو الشرط ماحصلش، اعمل الحاجة التانية.",
          "لازم تيجي بعد قوس قفل <code>if</code> على طول.",
          "كده عندك طريقين: واحد لو الشرط صح، وواحد لو غلط."
        ],
        example: "let score = 40;\nif (score >= 50) {\n  console.log(\"ناجح\");\n} else {\n  console.log(\"حاول تاني\");\n}",
        task: 'اعمل متغير <b>score = 40</b>، ولو 50 أو أكتر اطبع <b>ناجح</b>، غير كده اطبع <b>حاول تاني</b>',
        starter: "let score = 40;\n// اكتب if و else\n\n",
        mode: "output",
        expected: "حاول تاني",
        hints: [
          "الشكل: if (score >= 50) { ... } else { ... }",
          "score = 40 يعني الشرط غلط، فهيتنفذ اللي في else."
        ]
      },
      {
        id: "u4l3",
        title: "أكتر من احتمال",
        emoji: "🎚️",
        xp: 15,
        intro: [
          "لو عندك أكتر من حالتين، استخدم <code>else if</code>.",
          "البرنامج بيجرب الشروط بالترتيب، وأول شرط يطلع صح هو اللي بيتنفذ.",
          "الترتيب مهم: من الأعلى للأقل."
        ],
        example: 'let grade = 85;\nif (grade >= 90) {\n  console.log("ممتاز");\n} else if (grade >= 75) {\n  console.log("جيد جدًا");\n} else {\n  console.log("محتاج تحسّن");\n}',
        task: 'اعمل <b>grade = 85</b>، واطبع: <b>ممتاز</b> لو 90+، <b>جيد جدًا</b> لو 75+، غير كده <b>محتاج تحسّن</b>',
        starter: "let grade = 85;\n// اكتب الشروط\n\n",
        mode: "output",
        expected: "جيد جدًا",
        hints: [
          "استخدم else if بين الـ if والـ else.",
          "85 أقل من 90 وأكبر من 75، فهيطبع جيد جدًا."
        ]
      }
    ]
  },
  {
    id: "u5",
    title: "التكرار",
    subtitle: "خلي البرنامج يلف ويرجع",
    emoji: "🔁",
    color: "#4C8DFF",
    lessons: [
      {
        id: "u5l1",
        title: "حلقة for",
        emoji: "🔂",
        xp: 10,
        intro: [
          "بدل ما تكتب نفس الأمر 5 مرات، استخدم حلقة.",
          "<code>for</code> بتتكون من 3 أجزاء: من فين تبدأ، لحد فين، وكل مرة تزيد كام.",
          "مثال: <code>for (let i = 1; i <= 5; i++)</code> معناها: ابدأ من 1، ولف طول ما i أصغر من أو يساوي 5، وزوّد 1 كل مرة."
        ],
        example: "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",
        task: "اطبع الأرقام من <b>1</b> لـ <b>5</b>، كل رقم في سطر",
        starter: "// اكتب الحلقة\n\n",
        mode: "output",
        expected: "1\n2\n3\n4\n5",
        hints: [
          "for (let i = 1; i <= 5; i++) { console.log(i); }",
          "خد بالك من i++ في الآخر، هي اللي بتزوّد العداد."
        ]
      },
      {
        id: "u5l2",
        title: "عد تنازلي",
        emoji: "🚀",
        xp: 10,
        intro: [
          "الحلقة تقدر تعد بالعكس كمان: تبدأ من رقم كبير وتنقص.",
          "بدل <code>i++</code> (زيادة)، نكتب <code>i--</code> (نقصان).",
          "والشرط بيبقى <code>i >= 1</code>."
        ],
        example: "for (let i = 3; i >= 1; i--) {\n  console.log(i);\n}",
        task: 'اطبع العد التنازلي من <b>5</b> لـ <b>1</b>، وبعدها اطبع <b>انطلق!</b>',
        starter: "// العد التنازلي\n\n",
        mode: "output",
        expected: "5\n4\n3\n2\n1\nانطلق!",
        hints: [
          "for (let i = 5; i >= 1; i--) { console.log(i); }",
          'بعد الحلقة اكتب console.log("انطلق!");'
        ]
      },
      {
        id: "u5l3",
        title: "while والجمع",
        emoji: "🧮",
        xp: 15,
        intro: [
          "<code>while</code> بتلف طول ما الشرط صح.",
          "استخدمناها كتير مع متغير بيتجمع: نبدأ من صفر، وكل لفة نزوّد عليه.",
          "لو نسيت تزوّد العداد جوه الحلقة، هتفضل تلف للأبد!"
        ],
        example: "let i = 1;\nlet total = 0;\nwhile (i <= 3) {\n  total = total + i;\n  i++;\n}\nconsole.log(total);",
        task: "اجمع الأرقام من <b>1</b> لـ <b>10</b> بـ <code>while</code> واطبع الناتج (المفروض 55)",
        starter: "let i = 1;\nlet total = 0;\n// اكتب الحلقة\n\n",
        mode: "output",
        expected: "55",
        hints: [
          "جوه الـ while: total = total + i; وبعدها i++;",
          "بعد الحلقة اطبع console.log(total);"
        ]
      }
    ]
  },
  {
    id: "u6",
    title: "الدوال",
    subtitle: "أوامر جاهزة تعيد استخدامها",
    emoji: "⚙️",
    color: "#F2B233",
    lessons: [
      {
        id: "u6l1",
        title: "أول دالة",
        emoji: "🛠️",
        xp: 10,
        intro: [
          "الدالة مجموعة أوامر ليها اسم، بتكتبها مرة وتستخدمها كتير.",
          "الشكل: <code>function name() { ... }</code>.",
          "لازم تناديها باسمها عشان تشتغل: <code>name()</code>."
        ],
        example: 'function greet() {\n  console.log("أهلاً");\n}\ngreet();',
        task: 'اعمل دالة اسمها <b>greet</b> تطبع <b>أهلاً</b>، وبعدين ناديها',
        starter: "// اكتب الدالة تحت\n\n",
        mode: "output",
        expected: "أهلاً",
        hints: [
          "function greet() { console.log(\"أهلاً\"); }",
          "بعد القوس الأخير اكتب greet(); عشان تنفذها."
        ]
      },
      {
        id: "u6l2",
        title: "الدالة بتاخد قيمة",
        emoji: "📨",
        xp: 10,
        intro: [
          "تقدر تبعت للدالة قيمة، اسمها <b>باراميتر</b>، بين الأقواس.",
          "كل مرة تنادي الدالة، تبعت قيمة مختلفة، وهي بتتعامل معاها.",
          "ده اللي بيخلي الدالة مرنة وتشتغل مع أي اسم."
        ],
        example: 'function greet(name) {\n  console.log("أهلاً " + name);\n}\ngreet("سارة");',
        task: 'اعمل دالة <b>greet</b> بتاخد اسم وتطبع «أهلاً » + الاسم، وناديها بـ <b>سارة</b>',
        starter: "function greet(name) {\n  // اكتب الأمر\n}\ngreet(\"سارة\");",
        mode: "output",
        expected: "أهلاً سارة",
        hints: [
          "جوه الدالة: console.log(\"أهلاً \" + name);",
          "خد بالك من المسافة بعد أهلاً."
        ]
      },
      {
        id: "u6l3",
        title: "return — رجّع النتيجة",
        emoji: "🎯",
        xp: 15,
        intro: [
          "<code>return</code> بترجّع قيمة من الدالة، وتقدر تخزنها في متغير أو تطبعها.",
          "الفرق بينها وبين console.log: الطباعة بتشوفها انت، أما return فالقيمة بترجع للبرنامج.",
          "بعد return الدالة بتقف."
        ],
        example: "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(3, 4));",
        task: "اعمل دالة <b>add</b> بتاخد رقمين وترجّع مجموعهم، واطبع ناتج <b>add(3, 4)</b>",
        starter: "function add(a, b) {\n  // ارجع المجموع\n}\nconsole.log(add(3, 4));",
        mode: "output",
        expected: "7",
        hints: [
          "اكتب return a + b; جوه الدالة.",
          "الطباعة بره الدالة: console.log(add(3, 4));"
        ]
      }
    ]
  },
  {
    id: "u7",
    title: "المصفوفات",
    subtitle: "قوايم من القيم",
    emoji: "🗂️",
    color: "#6BCB4B",
    lessons: [
      {
        id: "u7l1",
        title: "قايمة في متغير",
        emoji: "📋",
        xp: 10,
        intro: [
          "المصفوفة (Array) قايمة قيم بين قوسين مربعة <code>[ ]</code>.",
          "كل عنصر ليه رقم مكان، بيبدأ من <b>0</b> مش 1.",
          "يعني أول عنصر مكانه 0، والتاني مكانه 1."
        ],
        example: 'let fruits = ["تفاح", "موز", "عنب"];\nconsole.log(fruits[1]);',
        task: 'اعمل مصفوفة <b>colors</b> فيها: أحمر، أخضر، أزرق — واطبع العنصر التاني (أخضر)',
        starter: 'let colors = ["أحمر", "أخضر", "أزرق"];\n// اطبع التاني\n\n',
        mode: "output",
        expected: "أخضر",
        hints: [
          "العنصر التاني مكانه 1.",
          "console.log(colors[1]);"
        ]
      },
      {
        id: "u7l2",
        title: "الطول والزيادة",
        emoji: "➕",
        xp: 15,
        intro: [
          "<code>length</code> بتقولك عدد العناصر في المصفوفة.",
          "<code>push</code> بتضيف عنصر جديد في الآخر.",
          "بعد الإضافة، الطول بيكبر طبعًا."
        ],
        example: 'let arr = ["أ", "ب"];\nconsole.log(arr.length);\narr.push("ج");\nconsole.log(arr.length);',
        task: "اطبع طول مصفوفة فيها 3 عناصر، وبعدين ضيف عنصر بـ push واطبع الطول تاني",
        starter: 'let colors = ["أحمر", "أخضر", "أزرق"];\n// اطبع الطول، ضيف، اطبع الطول\n\n',
        mode: "output",
        expected: "3\n4",
        hints: [
          "console.log(colors.length);",
          'بعدها colors.push("أصفر"); وبعدها اطبع الطول تاني.'
        ]
      },
      {
        id: "u7l3",
        title: "لف على المصفوفة",
        emoji: "🔁",
        xp: 15,
        intro: [
          "أقوى استخدام للمصفوفة: تلف عليها بـ <code>for</code> وتطبع كل عنصر.",
          "بنستخدم <code>arr.length</code> في شرط الحلقة بدل رقم ثابت.",
          "كده لو المصفوفة كبرت، الحلقة بتشتغل صح من غير تعديل."
        ],
        example: 'let arr = ["أ", "ب"];\nfor (let i = 0; i < arr.length; i++) {\n  console.log(arr[i]);\n}',
        task: "اطبع كل عناصر المصفوفة <b>names</b> سطر ورا سطر",
        starter: 'let names = ["سارة", "محمد", "نور"];\n// لف واطبع\n\n',
        mode: "output",
        expected: "سارة\nمحمد\nنور",
        hints: [
          "for (let i = 0; i < names.length; i++) { ... }",
          "جوه الحلقة: console.log(names[i]);"
        ]
      }
    ]
  },
  {
    id: "u8",
    title: "مشاريع صغيرة",
    subtitle: "دوال بتحل مسائل حقيقية",
    emoji: "🏆",
    color: "#B45CFF",
    lessons: [
      {
        id: "u8l1",
        title: "مربع الرقم",
        emoji: "⬛",
        xp: 15,
        intro: [
          "هنا هنكتب دوال، والتصحيح بيتأكد إن الدالة بترجّع القيمة الصح لأي رقم.",
          "المطلوب دالة بتاخد رقم وترجّع مربعه (الرقم × نفسه).",
          "الاختبارات هتجرب الدالة على أرقام مختلفة."
        ],
        example: "function double(n) {\n  return n * 2;\n}\nconsole.log(double(5));",
        task: "اكتب دالة <b>square</b> بترجّع مربع أي رقم تبعته",
        starter: "function square(n) {\n  // ارجع مربع الرقم\n}\n",
        mode: "tests",
        tests: [
          { call: "square(4)", expect: 16, label: "square(4) = 16" },
          { call: "square(7)", expect: 49, label: "square(7) = 49" },
          { call: "square(0)", expect: 0, label: "square(0) = 0" }
        ],
        hints: [
          "مربع الرقم = n * n",
          "return n * n;"
        ]
      },
      {
        id: "u8l2",
        title: "الأكبر من الاتنين",
        emoji: "🥇",
        xp: 15,
        intro: [
          "دالة بتاخد رقمين وترجّع الأكبر فيهم.",
          "هتستخدم شرط <code>if</code> جوه الدالة، أو الطريقة الأقصر بعلامة <code>?</code>.",
          "الاختبارات هتجرب حالات مختلفة، فمتكتبش قيمة ثابتة."
        ],
        example: "function min(a, b) {\n  if (a < b) {\n    return a;\n  }\n  return b;\n}",
        task: "اكتب دالة <b>biggest</b> بترجّع الرقم الأكبر من الاتنين",
        starter: "function biggest(a, b) {\n  // ارجع الأكبر\n}\n",
        mode: "tests",
        tests: [
          { call: "biggest(3, 8)", expect: 8, label: "biggest(3, 8) = 8" },
          { call: "biggest(10, 2)", expect: 10, label: "biggest(10, 2) = 10" },
          { call: "biggest(5, 5)", expect: 5, label: "biggest(5, 5) = 5" }
        ],
        hints: [
          "قارن الاتنين بـ if، وارجّع الأكبر.",
          "if (a > b) { return a; } return b;"
        ]
      },
      {
        id: "u8l3",
        title: "متوسط الدرجات",
        emoji: "📊",
        xp: 20,
        intro: [
          "دالة بتاخد مصفوفة درجات وترجّع المتوسط.",
          "هتجمع كل الدرجات بحلقة، وتقسم على عددهم <code>.length</code>.",
          "دي نفس فكرة البرامج اللي بتحسب درجاتك في المدرسة."
        ],
        example: "function sum(arr) {\n  let total = 0;\n  for (let i = 0; i < arr.length; i++) {\n    total = total + arr[i];\n  }\n  return total;\n}",
        task: "اكتب دالة <b>average</b> بتاخد مصفوفة درجات وترجّع المتوسط",
        starter: "function average(scores) {\n  // اجمع الدرجات واقسم على العدد\n}\n",
        mode: "tests",
        tests: [
          { call: "average([10, 20, 30])", expect: 20, label: "average([10,20,30]) = 20" },
          { call: "average([5, 5])", expect: 5, label: "average([5,5]) = 5" },
          { call: "average([80, 90, 100, 90])", expect: 90, label: "average([80,90,100,90]) = 90" }
        ],
        hints: [
          "اجمع بقيمة تبدأ من صفر وتلف على المصفوفة.",
          "return total / scores.length;"
        ]
      }
    ]
  }
];
