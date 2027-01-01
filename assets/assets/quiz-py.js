/* شرح — بنك أسئلة بايثون (5 أسئلة لكل فصل، من محتوى الكتاب) */
(function () {
  var PY = {
    "pyc1": [
      ["إيه الأمر اللي بيطبع في بايثون؟", ["print", "console.log", "echo", "write"], 0],
      ["إيه اللي بيطبعه: print(\"Hello\") ؟", ["Hello", "\"Hello\"", "خطأ", "print"], 0],
      ["إزاي تكتب تعليق في بايثون؟", ["# في أول السطر", "// في أول السطر", "-- في أول السطر", "<!-- -->"], 0],
      ["لو كتبت Print بحرف كابيتال، إيه اللي يحصل؟", ["بايثون مش هيعرفه وبيطلع خطأ", "بيشتغل عادي", "بيطبع Print", "بيتجاهله وخلاص"], 0],
      ["الكمبيوتر بينفذ أوامر البرنامج إزاي؟", ["بالترتيب من فوق لتحت", "بالعكس من تحت لفوق", "الأوامر الأقصر الأول", "عشوائي"], 0]
    ],
    "pyc2": [
      ["إيه اللي بيطبعه: print(7 + 5) ؟", ["12", "75", "7 + 5", "خطأ"], 0],
      ["إيه اللي بيطبعه: print(\"7 + 5\") ؟", ["7 + 5", "12", "خطأ", "75"], 0],
      ["إيه اللي بيطبعه: print(\"أهلاً \" + \"علي\") ؟", ["أهلاً علي", "أهلاً + علي", "خطأ", "علي"], 0],
      ["إزاي تلزق رقم على نص؟", ["تحوّل الرقم بـ str() الأول", "تلزقهم على طول بـ +", "تستخدم print مرتين", "مينفعش خالص"], 0],
      ["إيه اللي بيطبعه: print(type(15)) ؟", ["<class 'int'>", "<class 'str'>", "15", "خطأ"], 0]
    ],
    "pyc3": [
      ["إيه اللي بيطبعه: apples = 10 ثم print(apples) ؟", ["10", "apples", "\"10\"", "خطأ"], 0],
      ["إيه اللي بيطبعه: apples = 10 ثم apples = apples + 3 ثم print(apples) ؟", ["13", "10", "3", "خطأ"], 0],
      ["إيه اللي بيطبعه: print(\"apples\") ؟", ["الكلمة apples نفسها", "قيمة المتغير", "خطأ", "ولا حاجة"], 0],
      ["علامة = في بايثون معناها إيه؟", ["خزّن القيمة دي في المتغير", "مقارنة بين قيمتين", "طباعة", "تعليق"], 0],
      ["في السطر price = price + 5، إيه اللي بيتحسب الأول؟", ["اليمين (price + 5) وبعدين يتخزن في الشمال", "الشمال الأول", "الاتنين في نفس اللحظة", "مفيش ترتيب"], 0]
    ],
    "pyc5": [
      ["لو شرط if طلع غلط، إيه اللي بيتنفذ؟", ["ولا حاجة — بيتخطى اللي جوه", "اللي جوه برضه", "بيطلع خطأ", "بيرجع لأول البرنامج"], 0],
      ["إزاي بيتكتب الشرط بعد if؟", ["بين قوسين وبعده نقطتين :", "من غير أي علامة", "بعده فاصلة منقوطة ;", "بعده ="], 0],
      ["الأوامر اللي جوه if لازم تكون متزحزحة كام مسافة؟", ["4 مسافات", "مسافة واحدة", "8 مسافات", "مش مهم"], 0],
      ["إيه الفرق بين = و == ؟", ["= بتخزّن، و == بتقارن", "الاتنين بيساووا نفس الحاجة", "= بتقارن، و == بتخزّن", "== للطباعة"], 0],
      ["إيه اللي بيطبعه: x = 3 ثم if x == 5: print(\"أ\") ؟", ["ولا حاجة", "أ", "خطأ", "5"], 0]
    ],
    "pyc6": [
      ["إيه اللي بيطبعه: degree = 45 ثم if degree >= 50: print(\"ناجح\") else: print(\"راسب\") ؟", ["راسب", "ناجح", "خطأ", "ولا حاجة"], 0],
      ["إيه معنى >= ؟", ["أكبر من أو يساوي", "أصغر من أو يساوي", "مش يساوي", "يساوي بالظبط"], 0],
      ["إيه اللي بيطبعه: 7 != 7 ؟", ["False", "True", "7", "خطأ"], 0],
      ["else بتحتاج شرط بعدها؟", ["لأ، نقطتين وبس", "آه، شرط زي if", "آه، بس شرط واحد بس", "حسب النسخة"], 0],
      ["لو عايز تطبع حاجة في حالة إن الشرط صح وحاجة تانية لو غلط، تستخدم إيه؟", ["if مع else", "if لوحدها", "for", "print مرتين"], 0]
    ],
    "pyc7": [
      ["إيه اللي بيطبعه: degree = 75 ثم if degree >= 90: print(\"A\") elif degree >= 75: print(\"B\") else: print(\"C\") ؟", ["B", "A", "C", "خطأ"], 0],
      ["لو أكتر من شرط elif طلع صح، إيه اللي بيتنفذ؟", ["أول شرط صح بس", "كل الشروط اللي صح", "آخر شرط صح", "اللي بعد else"], 0],
      ["إيه الفرق بين elif و else؟", ["elif ليها شرط، و else ملهاش شرط", "الاتنين زي بعض", "else ليها شرط، و elif ملهاش", "elif بتتكتب جوه for"], 0],
      ["ليه الترتيب مهم في سلسلة elif؟", ["لأن الشرط الأوسع الأول بيمنع اللي بعده", "مش مهم خالص", "لأن بايثون بيختار الأصعب", "لأن الأرقام بتترتب لوحدها"], 0],
      ["لو الشرط الأول صح، بايثون بيعمل إيه في الباقي؟", ["بيتخطاه كله", "بيجربه برضه", "بيطبعه", "بيطلع خطأ"], 0]
    ],
    "pyc9": [
      ["إيه اللي بيطبعه: True and False ؟", ["False", "True", "خطأ", "ولا حاجة"], 0],
      ["إيه اللي بيطبعه: True or False ؟", ["True", "False", "خطأ", "ولا حاجة"], 0],
      ["إيه اللي بيطبعه: n = 7 ثم if n >= 5 and n <= 10: print(\"جوه\") else: print(\"برة\") ؟", ["جوه", "برة", "خطأ", "ولا حاجة"], 0],
      ["إزاي تكتب شرط «بين 5 و10» صح؟", ["n >= 5 and n <= 10", "5 <= n <= 10", "n >= 5 or n <= 10", "n = 5 and 10"], 0],
      ["and محتاجة كام شرط صح عشان تطلع True؟", ["الاتنين لازم صح", "واحد يكفي", "ولا واحد", "تلاتة"], 0]
    ],
    "pyc10": [
      ["إيه اللي بيطبعه: for i in range(3): print(i) ؟", ["0 ثم 1 ثم 2", "1 ثم 2 ثم 3", "3", "0 ثم 1 ثم 2 ثم 3"], 0],
      ["range(1, 4) بيطلع إيه؟", ["1 و2 و3", "1 و2 و3 و4", "0 و1 و2 و3", "4"], 0],
      ["إيه اللي بيحدد الأوامر اللي بتتكرر جوه for؟", ["المسافة البادئة (4 مسافات)", "الأقواس", "النقطتين", "رقم range"], 0],
      ["إزاي تطبع الأرقام من 1 لـ 3؟", ["for i in range(1, 4): print(i)", "for i in range(1, 3): print(i)", "for i in range(3): print(i + 1)", "print(1, 2, 3)"], 0],
      ["range(n) بيبدأ من كام؟", ["من 0", "من 1", "من n", "من -1"], 0]
    ],
    "pyc12": [
      ["إيه اللي بيطبعه: print(len(\"بايثون\")) ؟", ["6", "5", "7", "خطأ"], 0],
      ["إيه اللي بيطبعه: print(math.floor(4.9)) بعد import math ؟", ["4", "5", "4.9", "خطأ"], 0],
      ["لو الدالة جوه مكتبة، تعمل إيه الأول؟", ["import للمكتبة", "print للمكتبة", "def للمكتبة", "مفيش حاجة"], 0],
      ["إيه اللي بيطبعه: print(abs(-7)) ؟", ["7", "-7", "0", "خطأ"], 0],
      ["إزاي تنادي على دالة floor من مكتبة math؟", ["math.floor(4.9)", "floor.math(4.9)", "math->floor(4.9)", "floor(4.9) من غير math"], 0]
    ],
    "pyc13": [
      ["إزاي تعمل دالة في بايثون؟", ["def اسم_الدالة():", "function اسم_الدالة()", "daf اسم_الدالة():", "اسم_الدالة = def"], 0],
      ["إيه اللي بيطبعه: def square(n): return n * n ثم print(square(4)) ؟", ["16", "8", "4", "خطأ"], 0],
      ["إيه وظيفة return؟", ["بترجّع قيمة من الدالة", "بتطبع القيمة", "بتوقف البرنامج كله", "بتعمل متغير جديد"], 0],
      ["إمتى الكود اللي جوه الدالة بيتنفذ؟", ["لما تنادي على الدالة", "أول ما البرنامج يبدأ", "لما تعمل def", "كل مرة تطبع"], 0],
      ["الدالة بتاخد قيم جواها — إيه اسمها؟", ["وسائط (parameters)", "متغيرات عامة", "أوامر", "تعليقات"], 0]
    ],
    "pyc15": [
      ["فهرس أول عنصر في القائمة إيه؟", ["0", "1", "-1", "len"], 0],
      ["إيه اللي بيطبعه: nums = [10, 20, 30] ثم print(nums[1]) ؟", ["20", "10", "30", "خطأ"], 0],
      ["إيه اللي بيطبعه: print(len([10, 20, 30])) ؟", ["3", "2", "30", "خطأ"], 0],
      ["فهرس آخر عنصر في قائمة طولها 3؟", ["2", "3", "0", "-3"], 0],
      ["عشان تجمع عناصر قائمة بحلقة، المتغير اللي بتجمع فيه بيبدأ من كام؟", ["0", "1", "أول عنصر في القائمة", "len"], 0]
    ],
    "pyc16": [
      ["إزاي تعمل مصفوفة أرقام صحيحة في بايثون؟", ["array.array('i', [1, 2, 3])", "array('i', [1, 2, 3]) من غير import", "[1, 2, 3] بس", "array.list(1, 2, 3)"], 0],
      ["إيه اللي بيطبعه: a = array.array('i', [3, 4, 5]) ثم print(a[1]) ؟", ["4", "3", "5", "خطأ"], 0],
      ["المصفوفة بتشيل عناصر من نوع إيه؟", ["نوع واحد إجباري", "أي نوع مع بعض", "نصوص بس", "أرقام عشرية بس"], 0],
      ["إيه اللي بيطبعه: print(len(array.array('i', [3, 4, 5]))) ؟", ["3", "2", "5", "خطأ"], 0],
      ["قبل استخدام array لازم تعمل إيه؟", ["import array", "def array", "print array", "مفيش حاجة"], 0]
    ],
    "pyc18": [
      ["إزاي تكتب قيمة منطقية صح في بايثون؟", ["True من غير تنصيص", "\"True\" بين تنصيص", "true بحروف صغيرة", "TRUE كابيتال"], 0],
      ["إيه اللي بيطبعه: print(True) ؟", ["True", "\"True\"", "1", "خطأ"], 0],
      ["إيه اللي بيطبعه: logged = False ثم if logged: print(\"داخل\") else: print(\"برة\") ؟", ["برة", "داخل", "خطأ", "ولا حاجة"], 0],
      ["أي نص غير فاضي في الشرط بيتعامل إزاي؟", ["كأنه True", "كأنه False", "بيطلع خطأ", "بيتحول لرقم"], 0],
      ["إيه اللي بيطبعه: print(type(True)) ؟", ["<class 'bool'>", "<class 'int'>", "<class 'str'>", "خطأ"], 0]
    ],
    "pyc19": [
      ["إيه اللي بيطبعه: print(math.floor(7.8)) ؟", ["7", "8", "7.8", "خطأ"], 0],
      ["إيه اللي بيطبعه: print(round(3.5)) ؟", ["4", "3", "3.5", "خطأ"], 0],
      ["random.random() بترجع رقم من كام لكام؟", ["من 0 لأقل من 1", "من 1 لـ 10", "من 0 لـ 100", "أي رقم صحيح"], 0],
      ["إيه الفرق بين math.floor و round؟", ["floor بتنزل للعدد اللي تحت، و round بتقرّب لأقرب عدد", "الاتنين نفس الحاجة", "floor بتقرّب، و round بتنزل", "round للأرقام الكبيرة بس"], 0],
      ["كل مستوى تداخل في بايثون بيزوّد كام مسافة؟", ["4 مسافات", "مسافة واحدة", "مسافتين", "8 مسافات"], 0]
    ],
    "pyc23": [
      ["إزاي تلف على عناصر القائمة نفسها؟", ["for x in list", "for i in len(list)", "for x in range(list)", "while list"], 0],
      ["إزاي تلف على الفهارس؟", ["for i in range(len(list))", "for i in list", "for list in i", "for i in len(list)"], 0],
      ["إيه اللي بيطبعه: nums = [2, 4, 6] ثم for x in nums: print(x * 2) ؟", ["4 ثم 8 ثم 12", "2 ثم 4 ثم 6", "12", "خطأ"], 0],
      ["في المخطط الانسيابي، كل قرار بيتحول لكود إيه؟", ["if", "print", "for", "def"], 0],
      ["كل ما تنزل مستوى في المخطط، الكود بياخد كام مسافة زيادة؟", ["4 مسافات", "مسافة واحدة", "8 مسافات", "مفيش"], 0]
    ]
  };
  var bank = window.QUESTION_BANK || (window.QUESTION_BANK = {});
  Object.keys(PY).forEach(function (k) { bank[k] = PY[k]; });
})();

/* شرح — أسئلة كود بايثون (أكمل / صلّح / توقّع الناتج / اختار الكود / اكتب الكود كله) */
(function () {
  var CODE = {
    "pyc1": [
      { type: "write", q: "اكتب برنامج يطبع تلات سطور بالترتيب: Hello وبعدها World وبعدها Bye", out: "Hello\nWorld\nBye", must: ["print"], accept: ['print("Hello")\nprint("World")\nprint("Bye")'], answer: 'print("Hello")\nprint("World")\nprint("Bye")', why: "كل أمر print في سطر لوحده، والتنفيذ من فوق لتحت." },
      { type: "fix", q: "الكود ده بيعمل خطأ في علامة التنصيص. صلّحه عشان يطبع Hello", code: 'print("Hello)', tmpl: 'print("Hello)', out: "Hello", accept: ['print("Hello")'], answer: 'print("Hello")', why: "القوس اللي بيتفتح لازم يتقفل، وعلامة التنصيص لازم تكون مزدوجة." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: 'print("2 + 3")', out: "2 + 3", why: "بين علامتي تنصيص يبقى نص، فبيتطبع زي ما هو مش بيتحسب." },
      { type: "pickcode", q: "أنهي كود يطبع كلمة Done؟", opts: ['print("Done")', "print(Done)", 'Print("Done")', 'echo("Done")'], a: 0, why: "print بحروف صغيرة، والكلام بين تنصيص." }
    ],
    "pyc2": [
      { type: "write", q: "اطبع ناتج 12 * 3 (الرقم نفسه)", out: "36", must: ["print"], accept: ["print(12 * 3)", "print(12*3)"], answer: "print(12 * 3)", why: "من غير تنصيص بايثون بيحسب." },
      { type: "fill", q: "كمّل الفراغ عشان يطبع: السعر: 50", code: 'price = 50\nprint("السعر: " + ____(price))', tmpl: 'price = 50\nprint("السعر: " + str(price))', out: "السعر: 50", must: ["str"], accept: ['price = 50\nprint("السعر: " + str(price))'], answer: 'price = 50\nprint("السعر: " + str(price))', why: "لازم تحوّل الرقم لنص بـ str() قبل اللزق." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: 'print("5" + "3")', out: "53", why: "الاتنين نصوص، فالجمع بيلزقهم." },
      { type: "fix", q: "الكود ده بيعمل خطأ لأن فيه رقم ملزوق على نص. صلّحه يطبع: المجموع: 7", code: 'print("المجموع: " + 7)', tmpl: 'print("المجموع: " + 7)', out: "المجموع: 7", must: ["str"], accept: ['print("المجموع: " + str(7))'], answer: 'print("المجموع: " + str(7))', why: "الرقم لازم يتحوّل بـ str() الأول." }
    ],
    "pyc3": [
      { type: "write", q: "اعمل متغير اسمه count يبدأ بـ 5، وزوّد عليه 3، واطبع قيمته", out: "8", must: ["count"], accept: ["count = 5\ncount = count + 3\nprint(count)", "count = 5\ncount += 3\nprint(count)"], answer: "count = 5\ncount = count + 3\nprint(count)", why: "الزيادة بتتحسب من اليمين وتتخزن في نفس المتغير." },
      { type: "fill", q: "كمّل الفراغ عشان يطبع 15", code: "x = 10\nx = x ____ 5\nprint(x)", tmpl: "x = 10\nx = x + 5\nprint(x)", out: "15", accept: ["x = 10\nx = x + 5\nprint(x)"], answer: "x = 10\nx = x + 5\nprint(x)", why: "x = x + 5 بتخلي القيمة 15." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: "x = 4\ny = x\nx = 9\nprint(y)", out: "4", why: "y خد القيمة وقت الإسناد، فتغيّر x بعدها مش بيأثر عليه." }
    ],
    "pyc5": [
      { type: "write", q: "اعمل متغير age = 20، ولو age أكبر من أو يساوي 18 اطبع: بالغ", out: "بالغ", must: ["if"], accept: ['age = 20\nif age >= 18:\n    print("بالغ")'], answer: 'age = 20\nif age >= 18:\n    print("بالغ")', why: "الشرط بعد if، والأمر جواه متزحزح 4 مسافات." },
      { type: "fill", q: "كمّل الفراغ عشان يطبع: سبعة", code: 'n = 7\nif n ___ 7:\n    print("سبعة")', tmpl: 'n = 7\nif n == 7:\n    print("سبعة")', out: "سبعة", accept: ['n = 7\nif n == 7:\n    print("سبعة")'], answer: 'n = 7\nif n == 7:\n    print("سبعة")', why: "المقارنة بـ == مش =." },
      { type: "fix", q: "الكود ده غلط في علامة المقارنة. صلّحه عشان يطبع: صح", code: 'x = 3\nif x = 3:\n    print("صح")', tmpl: 'x = 3\nif x = 3:\n    print("صح")', out: "صح", accept: ['x = 3\nif x == 3:\n    print("صح")'], answer: 'x = 3\nif x == 3:\n    print("صح")', why: "= بتخزّن، و == بتقارن." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: 'x = 5\nif x == 4:\n    print("أ")\nprint("ب")', out: "ب", why: "الشرط غلط فاتخطى اللي جوه، والطباعة اللي برة if بتنفذ عادي." }
    ],
    "pyc6": [
      { type: "write", q: "اعمل متغير score = 40: لو score أكبر من أو يساوي 50 اطبع ناجح، وإلا اطبع راسب", out: "راسب", must: ["if", "else"], accept: ['score = 40\nif score >= 50:\n    print("ناجح")\nelse:\n    print("راسب")'], answer: 'score = 40\nif score >= 50:\n    print("ناجح")\nelse:\n    print("راسب")', why: "else بتمسك الحالة التانية." },
      { type: "fill", q: "كمّل الفراغ عشان يطبع: صغير", code: 'n = 3\nif n > 5:\n    print("كبير")\n____:\n    print("صغير")', tmpl: 'n = 3\nif n > 5:\n    print("كبير")\nelse:\n    print("صغير")', out: "صغير", must: ["else"], accept: ['n = 3\nif n > 5:\n    print("كبير")\nelse:\n    print("صغير")'], answer: 'n = 3\nif n > 5:\n    print("كبير")\nelse:\n    print("صغير")', why: "else ملهاش شرط، نقطتين وبس." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: "print(10 != 10)", out: "False", why: "!= معناها مش يساوي، و10 يساوي 10 فالنتيجة False." },
      { type: "pickcode", q: "أنهي كود يطبع «زوجي» لو الرقم 4 زوجي؟", opts: ['n = 4\nif n % 2 == 0:\n    print("زوجي")', 'n = 4\nif n % 2 == 1:\n    print("زوجي")', 'n = 4\nif n = 0:\n    print("زوجي")', 'n = 4\nif n > 0:\n    print("زوجي")'], a: 0, why: "باقي القسمة على 2 بصفر معناه الرقم زوجي." }
    ],
    "pyc7": [
      { type: "write", q: "متغير grade = 60: لو 90 أو أكتر اطبع A، ولو 60 أو أكتر اطبع B، وغير كده اطبع C", out: "B", must: ["elif"], accept: ['grade = 60\nif grade >= 90:\n    print("A")\nelif grade >= 60:\n    print("B")\nelse:\n    print("C")'], answer: 'grade = 60\nif grade >= 90:\n    print("A")\nelif grade >= 60:\n    print("B")\nelse:\n    print("C")', why: "أول شرط صح بيتنفذ والباقي بيتخطى." },
      { type: "fill", q: "كمّل الفراغ عشان يطبع: متوسط", code: 'x = 15\nif x > 20:\n    print("كبير")\n____ x > 10:\n    print("متوسط")\nelse:\n    print("صغير")', tmpl: 'x = 15\nif x > 20:\n    print("كبير")\nelif x > 10:\n    print("متوسط")\nelse:\n    print("صغير")', out: "متوسط", must: ["elif"], accept: ['x = 15\nif x > 20:\n    print("كبير")\nelif x > 10:\n    print("متوسط")\nelse:\n    print("صغير")'], answer: 'x = 15\nif x > 20:\n    print("كبير")\nelif x > 10:\n    print("متوسط")\nelse:\n    print("صغير")', why: "elif بتضيف شرط تاني بعد الأول." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: 'x = 5\nif x > 1:\n    print("أ")\nelif x > 2:\n    print("ب")', out: "أ", why: "أول شرط صح هو اللي بيتنفذ، والـ elif بيتخطى." }
    ],
    "pyc9": [
      { type: "write", q: "متغير age = 25: اطبع مسموح لو age بين 18 و60 (بما فيهم)", out: "مسموح", must: ["and"], accept: ['age = 25\nif age >= 18 and age <= 60:\n    print("مسموح")'], answer: 'age = 25\nif age >= 18 and age <= 60:\n    print("مسموح")', why: "and لازم الشرطين يتحققوا." },
      { type: "fill", q: "كمّل الفراغ عشان يطبع: جوه", code: 'n = 7\nif n > 5 ____ n < 10:\n    print("جوه")', tmpl: 'n = 7\nif n > 5 and n < 10:\n    print("جوه")', out: "جوه", must: ["and"], accept: ['n = 7\nif n > 5 and n < 10:\n    print("جوه")'], answer: 'n = 7\nif n > 5 and n < 10:\n    print("جوه")', why: "كل جزء لازم يكون مقارنة كاملة، وand بينهم." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: "print(True and False)", out: "False", why: "and محتاجة الاتنين صح." }
    ],
    "pyc10": [
      { type: "write", q: "اكتب برنامج يطبع الأرقام من 1 لـ 10، كل رقم في سطر", out: "1\n2\n3\n4\n5\n6\n7\n8\n9\n10", must: ["for", "range"], accept: ["for i in range(1, 11):\n    print(i)"], answer: "for i in range(1, 11):\n    print(i)", why: "range(1, 11) بيدي 1 لحد 10." },
      { type: "fill", q: "كمّل الفراغ عشان يطبع 1 و2 و3", code: "for i in ____(1, 4):\n    print(i)", tmpl: "for i in range(1, 4):\n    print(i)", out: "1\n2\n3", must: ["range"], accept: ["for i in range(1, 4):\n    print(i)"], answer: "for i in range(1, 4):\n    print(i)", why: "range(start, stop) من start لحد قبل stop." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: 'for i in range(2):\n    print("مرحبا")', out: "مرحبا\nمرحبا", why: "range(2) بيلف مرتين." },
      { type: "fix", q: "الكود ده ناقصه النقطتين بعد for. صلّحه يطبع 0 و1 و2", code: "for i in range(3)\n    print(i)", tmpl: "for i in range(3)\n    print(i)", out: "0\n1\n2", accept: ["for i in range(3):\n    print(i)"], answer: "for i in range(3):\n    print(i)", why: "for و if لازم بعدهم نقطتين." }
    ],
    "pyc12": [
      { type: "write", q: "اطبع عدد حروف كلمة python", out: "6", must: ["len"], accept: ['print(len("python"))'], answer: 'print(len("python"))', why: "len بترجع عدد الحروف." },
      { type: "fill", q: "كمّل الفراغ عشان يطبع 2", code: "import math\nprint(math.____(2.7))", tmpl: "import math\nprint(math.floor(2.7))", out: "2", must: ["floor"], accept: ["import math\nprint(math.floor(2.7))"], answer: "import math\nprint(math.floor(2.7))", why: "floor بتنزل للعدد الصحيح اللي تحت." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: 'print(len("abc"))', out: "3", why: "عدد الحروف 3." }
    ],
    "pyc13": [
      { type: "write", q: "اعمل دالة اسمها add بتاخد رقمين وبترجع مجموعهم، واطبع add(2, 3)", out: "5", must: ["def", "return"], accept: ["def add(a, b):\n    return a + b\n\nprint(add(2, 3))"], answer: "def add(a, b):\n    return a + b\n\nprint(add(2, 3))", why: "def للتعريف، وreturn بترجع القيمة." },
      { type: "fill", q: "كمّل الفراغ عشان يطبع 9", code: "def square(n):\n    ____ n * n\n\nprint(square(3))", tmpl: "def square(n):\n    return n * n\n\nprint(square(3))", out: "9", must: ["return"], accept: ["def square(n):\n    return n * n\n\nprint(square(3))"], answer: "def square(n):\n    return n * n\n\nprint(square(3))", why: "من غير return الدالة مش هترجع قيمة." },
      { type: "fix", q: "الكود ده ناقصه النقطتين بعد def. صلّحه يطبع 3", code: "def add(a, b)\n    return a + b\n\nprint(add(1, 2))", tmpl: "def add(a, b)\n    return a + b\n\nprint(add(1, 2))", out: "3", accept: ["def add(a, b):\n    return a + b\n\nprint(add(1, 2))"], answer: "def add(a, b):\n    return a + b\n\nprint(add(1, 2))", why: "def لازم بعدها نقطتين." }
    ],
    "pyc15": [
      { type: "write", q: "قائمة فيها 3 و6 و9 — اطبع مجموعها", out: "18", must: ["for"], accept: ["nums = [3, 6, 9]\ntotal = 0\nfor n in nums:\n    total = total + n\nprint(total)"], answer: "nums = [3, 6, 9]\ntotal = 0\nfor n in nums:\n    total = total + n\nprint(total)", why: "متغير بيبدأ من 0 وحلقة بتضيف كل عنصر." },
      { type: "fill", q: "كمّل الفراغ عشان يطبع 30", code: "nums = [10, 20, 30]\nprint(nums[____])", tmpl: "nums = [10, 20, 30]\nprint(nums[2])", out: "30", accept: ["nums = [10, 20, 30]\nprint(nums[2])"], answer: "nums = [10, 20, 30]\nprint(nums[2])", why: "فهرس أول عنصر 0، فالتالت فهرسه 2." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: "nums = [1, 2, 3]\nprint(len(nums))", out: "3", why: "len بترجع عدد العناصر." }
    ],
    "pyc16": [
      { type: "write", q: "اعمل مصفوفة فيها 5 و5 و5 واطبع مجموعها", out: "15", must: ["array"], accept: ["import array\na = array.array('i', [5, 5, 5])\ntotal = 0\nfor n in a:\n    total = total + n\nprint(total)"], answer: "import array\na = array.array('i', [5, 5, 5])\ntotal = 0\nfor n in a:\n    total = total + n\nprint(total)", why: "المصفوفة بتتعمل بـ array.array('i', [...]) بعد import array." },
      { type: "fill", q: "كمّل الفراغ عشان يطبع 8", code: "import array\na = array.array(____, [7, 8])\nprint(a[1])", tmpl: "import array\na = array.array('i', [7, 8])\nprint(a[1])", out: "8", must: ["'i'"], accept: ["import array\na = array.array('i', [7, 8])\nprint(a[1])"], answer: "import array\na = array.array('i', [7, 8])\nprint(a[1])", why: "'i' معناه أرقام صحيحة." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: "import array\na = array.array('i', [3, 4, 5])\nprint(len(a))", out: "3", why: "len زي القائمة بالظبط." }
    ],
    "pyc18": [
      { type: "write", q: "اعمل متغير ready = True، ولو ready اطبع: يلا بينا", out: "يلا بينا", must: ["if"], accept: ['ready = True\nif ready:\n    print("يلا بينا")'], answer: 'ready = True\nif ready:\n    print("يلا بينا")', why: "if على قيمة منطقية مش محتاجة == True." },
      { type: "fill", q: "كمّل الفراغ بقيمة منطقية صح عشان يطبع: تمام", code: 'ok = ____\nif ok:\n    print("تمام")', tmpl: 'ok = True\nif ok:\n    print("تمام")', out: "تمام", must: ["True"], accept: ['ok = True\nif ok:\n    print("تمام")'], answer: 'ok = True\nif ok:\n    print("تمام")', why: "True من غير تنصيص." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: "print(5 > 3)", out: "True", why: "المقارنة بترجع قيمة منطقية." }
    ],
    "pyc19": [
      { type: "write", q: "اطبع math.floor(9.99)", out: "9", must: ["floor"], accept: ["import math\nprint(math.floor(9.99))"], answer: "import math\nprint(math.floor(9.99))", why: "floor بتنزل للعدد اللي تحت." },
      { type: "fill", q: "كمّل الفراغ عشان يطبع True", code: "import random\nprint(random.random() < ____)", tmpl: "import random\nprint(random.random() < 1)", out: "True", accept: ["import random\nprint(random.random() < 1)"], answer: "import random\nprint(random.random() < 1)", why: "random.random() من 0 لأقل من 1، فأقل من 1 دايمًا True." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: "import math\nprint(round(2.4))", out: "2", why: "round بتقرّب لأقرب عدد صحيح." }
    ],
    "pyc23": [
      { type: "write", q: "قائمة فيها \"أ\" و\"ب\" — اطبع كل عنصر في سطر", out: "أ\nب", must: ["for"], accept: ['items = ["أ", "ب"]\nfor x in items:\n    print(x)'], answer: 'items = ["أ", "ب"]\nfor x in items:\n    print(x)', why: "for x in list بيلف على العناصر نفسها." },
      { type: "fill", q: "كمّل الفراغ عشان يطبع 4 و8 و12", code: "nums = [2, 4, 6]\nfor x in ____:\n    print(x * 2)", tmpl: "nums = [2, 4, 6]\nfor x in nums:\n    print(x * 2)", out: "4\n8\n12", accept: ["nums = [2, 4, 6]\nfor x in nums:\n    print(x * 2)"], answer: "nums = [2, 4, 6]\nfor x in nums:\n    print(x * 2)", why: "بنلف على القائمة نفسها." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: "nums = [1, 2]\nfor i in range(len(nums)):\n    print(i)", out: "0\n1", why: "range(len(nums)) بيدي الفهارس." }
    ]
  };
  var bank = window.QUESTION_BANK || (window.QUESTION_BANK = {});
  Object.keys(CODE).forEach(function (k) { bank[k] = (bank[k] || []).concat(CODE[k]); });
})();

/* أسئلة محطات المراجعة (الفصول 4، 8، 11، 14، 17، 20، 21، 22، 24، 25) */
(function () {
  var R = {
    "pyr4a": [
      { type: "mcq", q: "إيه اللي بيطبعه: print(7 + 5) ؟", opts: ["12", "75", "7 + 5", "خطأ"], a: 0, why: "بدون علامات تنصيص بايثون بيحسب." },
      { type: "mcq", q: "إيه اللي بيطبعه: print(\"7 + 5\") ؟", opts: ["7 + 5", "12", "خطأ", "75"], a: 0, why: "اللي بين علامات التنصيص نص زي ما هو." },
      { type: "mcq", q: "إزاي تلزق رقم في نص في نفس الـ print؟", opts: ["تحوّل الرقم بـ str() الأول", "تلزقهم على طول بـ +", "تستخدم print مرتين", "مينفعش خالص"], a: 0, why: "الجمع بين نص ورقم بيرمي خطأ." }
    ],
    "pyr8a": [
      { type: "mcq", q: "لو score = 72، إيه اللي بيطبعه برنامج الدرجات؟", opts: ["جيد", "امتياز", "ناجح", "راسب"], a: 0, why: "72 أكبر من 65 وأقل من 80." },
      { type: "mcq", q: "إيه اللي بيتنفذ لو كل الشروط اللي قبله غلط؟", opts: ["else", "if", "elif", "ولا حاجة"], a: 0, why: "else هي الحالة الأخيرة." },
      { type: "mcq", q: "إيه اللي بيطبعه: print(5 == 5) ؟", opts: ["True", "False", "5", "خطأ"], a: 0, why: "== مقارنة بترجع bool." }
    ],
    "pyr11a": [
      { type: "mcq", q: "إيه اللي بيطبعه: print(3 > 2 and 2 > 3) ؟", opts: ["False", "True", "3", "خطأ"], a: 0, why: "and بتحتاج الشرطين صح." },
      { type: "mcq", q: "range(1, 4) بتدي كام رقم؟", opts: ["3 أرقام: 1 و2 و3", "4 أرقام: 1 لـ 4", "رقم واحد", "5 أرقام"], a: 0, why: "range بتقف قبل الرقم الأخير." },
      { type: "mcq", q: "إيه اللي بيطبعه: print(not True) ؟", opts: ["False", "True", "None", "خطأ"], a: 0, why: "not بتعكس القيمة." }
    ],
    "pyr14a": [
      { type: "mcq", q: "الدالة بترجع قيمتها بـ إيه؟", opts: ["return", "print", "def", "input"], a: 0, why: "return بترجع القيمة للمكان اللي نداها." },
      { type: "mcq", q: "إيه اللي بيطبعه: print(len(\"بايثون\")) ؟", opts: ["6", "5", "7", "خطأ"], a: 0, why: "بايثون 6 حروف." },
      { type: "mcq", q: "إيه اللي بيطبعه: print(max(3, 9, 2)) ؟", opts: ["9", "3", "2", "14"], a: 0, why: "max بترجع الأكبر." }
    ],
    "pyr17a": [
      { type: "mcq", q: "nums = [10, 20, 30] — إيه اللي بيطبعه print(nums[1]) ؟", opts: ["20", "10", "30", "خطأ"], a: 0, why: "الفهرس يبدأ من 0، فـ 1 هو التاني." },
      { type: "mcq", q: "إيه اللي بيطبعه: print(len([5, 10, 15])) ؟", opts: ["3", "15", "30", "2"], a: 0, why: "len بترجع عدد العناصر." },
      { type: "mcq", q: "إيه اللي بيطبعه: print(sum([2, 4, 6])) ؟", opts: ["12", "246", "6", "3"], a: 0, why: "sum بتجمع العناصر." }
    ],
    "pyr20a": [
      { type: "mcq", q: "إيه اللي بيطبعه: print(5 > 3) ؟", opts: ["True", "False", "5", "3"], a: 0, why: "المقارنة ناتجها bool." },
      { type: "mcq", q: "إيه اللي بيطبعه: print(math.floor(4.9)) ؟", opts: ["4", "5", "4.9", "خطأ"], a: 0, why: "floor بتنزل لأقرب صحيح تحت." },
      { type: "mcq", q: "إيه اللي بيطبعه: print(math.sqrt(16)) ؟", opts: ["4.0", "8", "16", "2"], a: 0, why: "الجذر التربيعي لـ 16 هو 4." }
    ],
    "pyr21a": [
      { type: "mcq", q: "الشرط الداخلي في if المتداخلة بيتفحص إمتى؟", opts: ["لو الشرط الخارجي صح", "دايمًا", "لو الشرط الخارجي غلط", "مش بيتفحص خالص"], a: 0, why: "التداخل معناه الفحص بترتيب." },
      { type: "mcq", q: "دالة بدون وسائط اسمها hello — إزاي تنده عليها؟", opts: ["hello()", "hello", "def hello", "print hello"], a: 0, why: "النداء بالأقواس الفاضية." },
      { type: "mcq", q: "المتغير اللي بيتعمل جوه الدالة نطاقه إيه؟", opts: ["الدالة بس", "البرنامج كله", "الحلقة بس", "السطر بس"], a: 0, why: "ده النطاق المحلي." }
    ],
    "pyr22a": [
      { type: "mcq", q: "for i in range(1, 4): print(i * 5) — إيه اللي بيتطبع؟", opts: ["5 ثم 10 ثم 15", "5 ثم 5 ثم 5", "1 ثم 2 ثم 3", "15"], a: 0, why: "i بتتغير في كل لفة." },
      { type: "mcq", q: "for x in [4, 9, 12] — x بتاخد إيه في كل لفة؟", opts: ["عنصر من القائمة", "فهرس العنصر", "عدد العناصر", "صفر"], a: 0, why: "اللف على العناصر نفسها." },
      { type: "mcq", q: "قائمة [5, 12, 8] — مجموع الأكبر من 7؟", opts: ["20", "25", "12", "8"], a: 0, why: "12 + 8 = 20." }
    ],
    "pyr24a": [
      { type: "mcq", q: "لو qty = 3 و price = 20، إيه اللي بيتطبع؟", opts: ["فاتورة كبيرة", "فاتورة صغيرة", "خطأ", "ولا حاجة"], a: 0, why: "3 × 20 = 60 أكبر من 50." },
      { type: "mcq", q: "في if qty * price > 50 — الحساب بيحصل إمتى؟", opts: ["قبل المقارنة", "بعد المقارنة", "مش بيحصل", "في else"], a: 0, why: "بايثون بيحسب الأول وبعدها يقارن." },
      { type: "mcq", q: "الشروط المتداخلة محتاجة إيه زيادة؟", opts: ["مسافات زيادة للداخل", "أقواس مربعة", "فاصلة منقوطة", "لا شيء"], a: 0, why: "المسافات بتحدد المستوى." }
    ],
    "pyr25a": [
      { type: "mcq", q: "def total(a, b, c): return a + b + c — print(total(2, 3, 4)) بيطبع إيه؟", opts: ["9", "234", "3", "خطأ"], a: 0, why: "2 + 3 + 4 = 9." },
      { type: "mcq", q: "في المخطط الانسيابي، كل قرار بيتحول لكود إيه؟", opts: ["if", "print", "def", "import"], a: 0, why: "القرار = شرط." },
      { type: "mcq", q: "avg3 بتاخد 3 أرقام وترجع متوسطهم — avg3(6, 9, 12) = ؟", opts: ["9.0", "27", "6", "12"], a: 0, why: "(6 + 9 + 12) ÷ 3 = 9." }
    ]
  };
  var bank = window.QUESTION_BANK || (window.QUESTION_BANK = {});
  Object.keys(R).forEach(function (k) { bank[k] = (bank[k] || []).concat(R[k]); });
})();
