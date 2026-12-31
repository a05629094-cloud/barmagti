/* شرح — بنك أسئلة JavaScript (5 أسئلة لكل درس، من محتوى الدروس) */
window.QUESTION_BANK = {
  u1l1: [
    ["إيه الأمر اللي بيطبع حاجة على الشاشة في جافاسكريبت؟", ["console.log", "print", "echo", "log.console"], 0],
    ["إيه اللي بيطبعه: console.log(\"أهلاً\") ؟", ["أهلاً", "console.log", "خطأ", "ولا حاجة"], 0],
    ["نسيت تقفل القوس: console.log(\"أهلاً\" — إيه اللي بيحصل؟", ["البرنامج بيطلع خطأ", "بيطبع أهلاً", "بيطبع الأقواس", "بيشتغل عادي"], 0],
    ["إزاي تطبع كلمة «مرحبا»؟", ["console.log(\"مرحبا\");", "print(\"مرحبا\")", "console(مرحبا)", "log.console(\"مرحبا\")"], 0],
    ["إيه اللي بيطبعه: console.log(\"5\") ؟", ["5", "\"5\"", "خطأ", "5;"], 0]
  ],
  u1l2: [
    ["النص في جافاسكريبت بيتكتب بين إيه؟", ["علامتي تنصيص \" \"", "أقواس مربعة [ ]", "قوسين ( )", "نقطتين :"], 0],
    ["إيه اللي بيطبعه: console.log(\"أ\"); console.log(\"ب\"); ؟", ["أ في سطر وب في سطر تحته", "أب في سطر واحد", "خطأ", "أ بس"], 0],
    ["كتبت console.log(أهلاً) من غير تنصيص — إيه اللي بيحصل؟", ["خطأ لأن أهلاً مش نص ولا متغير معرّف", "بيطبع أهلاً", "بيطبع undefined", "بيطبع null"], 0],
    ["عايز تطبع «أنا بحب البرمجة» — إيه الصح؟", ["console.log(\"أنا بحب البرمجة\");", "console.log(أنا بحب البرمجة);", "console.log\"أنا بحب البرمجة\";", "console.log(\"أنا\" \"بحب\")"], 0],
    ["علامات التنصيص الفردية ' ' تنفع مع النصوص؟", ["آه تنفع زي المزدوجة", "لأ، المزدوجة بس", "لأ، الـ backtick بس", "تنفع في بايثون بس"], 0]
  ],
  u1l3: [
    ["إيه ناتج: console.log(7 + 5) ؟", ["12", "75", "7 + 5", "خطأ"], 0],
    ["إيه ناتج: console.log(10 * 3) ؟", ["30", "13", "103", "خطأ"], 0],
    ["لو كتبت console.log(\"7 + 5\") بين تنصيص، إيه اللي يطلع؟", ["7 + 5", "12", "خطأ", "75"], 0],
    ["علامة * معناها إيه؟", ["ضرب", "جمع", "قسمة", "أس"], 0],
    ["إيه ناتج: console.log(20 - 4) ؟", ["16", "24", "204", "-16"], 0]
  ],
  u2l1: [
    ["إيه الكلمة اللي بنعمل بيها متغير في جافاسكريبت؟", ["let", "make", "box", "set"], 0],
    ["إيه ناتج: let name = \"علي\"; console.log(name); ؟", ["علي", "name", "\"علي\"", "خطأ"], 0],
    ["لو كتبت console.log(name) من غير ما تعرّف name، إيه اللي بيحصل؟", ["خطأ: name is not defined", "بيطبع name", "بيطبع فاضي", "بيطبع null"], 0],
    ["إيه ناتج: let x = 5; console.log(x); ؟", ["5", "x", "خطأ", "\"5\""], 0],
    ["المتغير بيعمل إيه؟", ["بيحفظ قيمة باسم نستخدمه بعدين", "بيطبع على الشاشة", "بيمسح الكود", "بيعمل دالة"], 0]
  ],
  u2l2: [
    ["إيه ناتج: let score = 0; score = score + 10; console.log(score); ؟", ["10", "0", "20", "خطأ"], 0],
    ["let score = 5; وبعدها score = 8; — قيمة score بقت كام؟", ["8", "5", "13", "58"], 0],
    ["score = score + 10 معناها إيه؟", ["زوّد 10 على القيمة القديمة واحفظها في نفس المتغير", "اعمل متغير جديد اسمه score", "اطبع 10", "امسح score"], 0],
    ["إيه ناتج: let n = 3; n = n * 2; console.log(n); ؟", ["6", "3", "32", "خطأ"], 0],
    ["لما تغيّر قيمة متغير، القيمة القديمة بتروح فين؟", ["بتتبدل بالجديدة", "بتتحفظ لوحدها", "بتتطبع", "بتتحول نص"], 0]
  ],
  u2l3: [
    ["إيه ناتج: let name = \"علي\"; console.log(\"أهلاً \" + name); ؟", ["أهلاً علي", "أهلاًname", "علي", "خطأ"], 0],
    ["علامة + مع النصوص بتعمل إيه؟", ["بتلزق النصين ورا بعض", "بتجمع أرقام بس", "بتطرح", "بتطبع"], 0],
    ["إيه ناتج: let age = 12; console.log(\"عندي \" + age + \" سنة\"); ؟", ["عندي 12 سنة", "عندي age سنة", "12", "خطأ"], 0],
    ["إيه الفرق بين \"5\" و 5؟", ["الأول نص والتاني رقم", "مفيش فرق", "الأول رقم والتاني نص", "الاتنين أرقام"], 0],
    ["إيه الفرق بين console.log(5 + 5) و console.log(\"5\" + \"5\") ؟", ["الأول 10 والتاني 55", "الاتنين 10", "الاتنين 55", "الاتنين خطأ"], 0]
  ],
  u3l1: [
    ["إيه ناتج: console.log(10 - 5) ؟", ["5", "15", "105", "-5"], 0],
    ["علامة القسمة في جافاسكريبت إيه؟", ["/", "\\", ":", "÷"], 0],
    ["إيه ناتج: console.log(8 / 2) ؟", ["4", "6", "82", "16"], 0],
    ["إيه ناتج: console.log(6 * 7) ؟", ["42", "13", "67", "0"], 0],
    ["إيه ناتج: console.log(10 / 0) ؟", ["Infinity", "0", "خطأ", "10"], 0]
  ],
  u3l2: [
    ["إيه ناتج: console.log(17 % 5) ؟", ["2", "3", "12", "5"], 0],
    ["علامة % بتجيب إيه؟", ["باقي القسمة", "النسبة المئوية", "القسمة نفسها", "الضرب"], 0],
    ["إزاي تعرف إن الرقم زوجي؟", ["لو n % 2 === 0", "لو n / 2", "لو n % 2 === 1", "لو n + 2"], 0],
    ["إيه ناتج: console.log(10 % 2) ؟", ["0", "5", "2", "1"], 0],
    ["إيه ناتج: console.log(9 % 3) ؟", ["0", "3", "1", "9"], 0]
  ],
  u3l3: [
    ["إيه ناتج: console.log(2 + 3 * 4) ؟", ["14", "20", "24", "9"], 0],
    ["إيه ناتج: console.log((2 + 3) * 4) ؟", ["20", "14", "24", "9"], 0],
    ["الأقواس بتغيّر إيه؟", ["ترتيب الحساب", "لون النص", "عدد الأسطر", "نوع البيانات"], 0],
    ["الضرب والقسمة بيتحسبوا قبل الجمع والطرح؟", ["آه", "لأ", "بس لو فيه أقواس", "مش مهم"], 0],
    ["إيه ناتج: console.log(10 - 2 + 3) ؟", ["11", "5", "15", "8"], 0]
  ],
  u4l1: [
    ["إيه اللي بيطبعه: let age = 16; if (age >= 13) { console.log(\"مراهق\"); } ؟", ["مراهق", "ولا حاجة", "خطأ", "13"], 0],
    ["if بتعمل إيه؟", ["بتنفّذ الكود لو الشرط صح", "بتلف الكود", "بتطبع الشرط", "بتعمل متغير"], 0],
    ["علامة >= معناها إيه؟", ["أكبر من أو يساوي", "أصغر من", "يساوي", "لا يساوي"], 0],
    ["إيه اللي بيطبعه: let x = 5; if (x > 10) { console.log(\"كبير\"); } ؟", ["ولا حاجة", "كبير", "خطأ", "5"], 0],
    ["الشرط بيتكتب بين إيه؟", ["أقواس ( )", "أقواس مربعة [ ]", "علامات تنصيص", "نقطتين"], 0]
  ],
  u4l2: [
    ["إيه اللي بيطبعه: let score = 40; if (score >= 50) { console.log(\"ناجح\"); } else { console.log(\"حاول تاني\"); } ؟", ["حاول تاني", "ناجح", "الاتنين", "ولا حاجة"], 0],
    ["else بتتنفّذ إمتى؟", ["لما الشرط يطلع غلط", "دايماً", "لما الشرط صح", "عمرها ما بتتنفّذ"], 0],
    ["نفس الكود بس score = 70 — إيه اللي يطلع؟", ["ناجح", "حاول تاني", "الاتنين", "ولا حاجة"], 0],
    ["else بتيجي بعد إيه؟", ["القوس القافل بتاع if", "أول سطر في البرنامج", "آخر سطر في الملف", "جوه الشرط"], 0],
    ["ينفع else من غير if؟", ["لأ", "آه", "آه بس في بايثون", "حسب المتصفح"], 0]
  ],
  u4l3: [
    ["إيه اللي بيطبعه: let grade = 85; if (grade >= 90) { console.log(\"ممتاز\"); } else if (grade >= 75) { console.log(\"جيد جدًا\"); } ؟", ["جيد جدًا", "ممتاز", "الاتنين", "ولا حاجة"], 0],
    ["else if بتستخدم إمتى؟", ["لما يكون فيه أكتر من احتمال", "بدل المتغير", "بدل الحلقة", "للطباعة"], 0],
    ["نفس الكود بس grade = 95 — إيه اللي يطلع؟", ["ممتاز", "جيد جدًا", "ولا حاجة", "خطأ"], 0],
    ["البرنامج بيفحص الشروط بأي ترتيب؟", ["من فوق لتحت ويقف عند أول شرط صح", "من تحت لفوق", "بشكل عشوائي", "بيفحص كل الشروط دايماً"], 0],
    ["else if بتتكتب إزاي؟", ["else if (شرط) { ... }", "else (شرط) { ... }", "if else شرط { ... }", "elseif شرط"], 0]
  ],
  u5l1: [
    ["إيه اللي بيطبعه: for (let i = 1; i <= 3; i++) { console.log(i); } ؟", ["1 ثم 2 ثم 3", "1 ثم 2 ثم 3 ثم 4", "0 ثم 1 ثم 2", "3 ثم 2 ثم 1"], 0],
    ["i++ معناها إيه؟", ["زوّد i بمقدار 1", "اطرح 1 من i", "اضرب في 2", "اطبع i"], 0],
    ["for بتعمل إيه؟", ["بتكرر الكود عدد مرات", "بتطبع مرة واحدة", "بتعمل متغير", "بتقفل البرنامج"], 0],
    ["لو الشرط i <= 5 والبداية 1، الحلقة هتلف كام مرة؟", ["5", "4", "6", "1"], 0],
    ["إيه اللي بيطبعه: for (let i = 0; i < 3; i++) { console.log(i); } ؟", ["0 ثم 1 ثم 2", "1 ثم 2 ثم 3", "0 ثم 1 ثم 2 ثم 3", "3 ثم 2 ثم 1"], 0]
  ],
  u5l2: [
    ["إيه اللي بيطبعه: for (let i = 3; i >= 1; i--) { console.log(i); } ؟", ["3 ثم 2 ثم 1", "1 ثم 2 ثم 3", "3 ثم 2 ثم 1 ثم 0", "0 ثم 1 ثم 2"], 0],
    ["i-- معناها إيه؟", ["اطرح 1 من i", "زوّد 1", "اقسم على 2", "اطبع i"], 0],
    ["عايز تعد تنازلي من 5 لـ 1 — تبدأ من كام؟", ["5 وتنقص لحد 1", "1 وتزيد لحد 5", "من 0", "من 1 وتنقص"], 0],
    ["الشرط في العد التنازلي بيتكتب إزاي؟", ["i >= 1", "i <= 1", "i++", "i === 1"], 0],
    ["لو البداية 3 والشرط i >= 1 والخطوة i--، كام لفة؟", ["3", "4", "2", "1"], 0]
  ],
  u5l3: [
    ["إيه اللي بيطبعه: let i=1, total=0; while (i<=3) { total = total + i; i++; } console.log(total); ؟", ["6", "3", "10", "1"], 0],
    ["while بتفضل تلف طول ما إيه؟", ["الشرط صح", "الشرط غلط", "مفيش شرط", "العداد صفر"], 0],
    ["لو نسيت i++ جوه while، إيه اللي بيحصل؟", ["الحلقة مش هتوقف", "بيطبع مرة واحدة", "خطأ فورًا", "بيشتغل عادي"], 0],
    ["إيه اللي بيحصل لـ total كل لفة؟", ["بيتزوّد بقيمة i", "بيتصفّر", "بيتضاعف", "بيفضل ثابت"], 0],
    ["إيه اللي لازم يكون جوه while عشان توقف؟", ["حاجة تغيّر الشرط زي زيادة العداد", "شرط ثابت", "متغير جديد", "أمر طباعة"], 0]
  ],
  u6l1: [
    ["إيه اللي بيطبعه: function greet(){ console.log(\"أهلاً\"); } greet(); ؟", ["أهلاً", "ولا حاجة", "greet", "خطأ"], 0],
    ["الدالة بتشتغل إمتى؟", ["لما نستدعيها باسمها", "أول ما تتكتب", "لوحدها", "لما نقفل البرنامج"], 0],
    ["الكلمة اللي بنعرّف بيها دالة في جافاسكريبت؟", ["function", "def", "func", "let"], 0],
    ["لو كتبت الدالة من غير ما تستدعيها، إيه اللي بيطلع؟", ["ولا حاجة", "أهلاً", "خطأ", "اسم الدالة"], 0],
    ["استدعاء الدالة بيتكتب إزاي؟", ["اسم الدالة وبعده أقواس ( )", "function اسم", "print(اسم)", "الاسم لوحده"], 0]
  ],
  u6l2: [
    ["إيه اللي بيطبعه: function greet(name){ console.log(\"أهلاً \" + name); } greet(\"سارة\"); ؟", ["أهلاً سارة", "أهلاً name", "سارة", "خطأ"], 0],
    ["name اللي جوه الأقواس اسمه إيه؟", ["باراميتر — متغير بتاخده الدالة", "دالة", "شرط", "حلقة"], 0],
    ["لو استدعينا greet(\"محمد\") هتطبع إيه؟", ["أهلاً محمد", "أهلاً سارة", "محمد", "خطأ"], 0],
    ["ينفع نبعت للدالة أكتر من قيمة؟", ["آه، بفاصلة بينهم", "لأ", "آه بمسافة بس", "في بايثون بس"], 0],
    ["إيه اللي بيطبعه: function add(a,b){ console.log(a+b); } add(2,3); ؟", ["5", "23", "a+b", "خطأ"], 0]
  ],
  u6l3: [
    ["إيه اللي بيطبعه: function add(a,b){ return a+b; } console.log(add(3,4)); ؟", ["7", "34", "a+b", "undefined"], 0],
    ["return بتعمل إيه؟", ["بترجّع قيمة من الدالة", "بتطبع", "بتوقف البرنامج كله", "بتعمل متغير"], 0],
    ["إيه الفرق بين return و console.log جوه الدالة؟", ["return بترجّع القيمة، console.log بتطبع بس", "مفيش فرق", "return بتطبع", "console.log بترجّع"], 0],
    ["دالة فيها return من غير console.log — لو استدعيتها لوحدها هتطبع حاجة؟", ["لأ", "آه القيمة", "آه صفر", "خطأ"], 0],
    ["add(10, 5) بترجّع كام؟", ["15", "105", "5", "10"], 0]
  ],
  u7l1: [
    ["إيه اللي بيطبعه: let fruits = [\"تفاح\",\"موز\",\"عنب\"]; console.log(fruits[1]); ؟", ["موز", "تفاح", "عنب", "1"], 0],
    ["ترقيم عناصر المصفوفة يبدأ من كام؟", ["0", "1", "2", "حسب المصفوفة"], 0],
    ["إزاي تجيب أول عنصر؟", ["fruits[0]", "fruits[1]", "fruits.first", "fruits(0)"], 0],
    ["المصفوفة بتتكتب بين إيه؟", ["أقواس مربعة [ ]", "أقواس ( )", "أقواس { }", "علامات تنصيص"], 0],
    ["fruits[3] في مصفوفة فيها 3 عناصر بتدي إيه؟", ["undefined", "العنصر التالت", "خطأ", "0"], 0]
  ],
  u7l2: [
    ["إيه اللي بيطبعه: let arr = [\"أ\",\"ب\"]; console.log(arr.length); ؟", ["2", "1", "0", "3"], 0],
    ["arr.push(\"ج\") بتعمل إيه؟", ["بتضيف عنصر في آخر المصفوفة", "بتشيل عنصر", "بتطبع المصفوفة", "بتفضي المصفوفة"], 0],
    ["بعد push، arr.length بقت كام؟", ["3", "2", "1", "4"], 0],
    ["length بتجيب إيه؟", ["عدد العناصر", "أول عنصر", "آخر عنصر", "نوع المصفوفة"], 0],
    ["إزاي توصل لآخر عنصر في المصفوفة؟", ["arr[arr.length - 1]", "arr[last]", "arr.length", "arr[0]"], 0]
  ],
  u7l3: [
    ["إيه اللي بتعمله: for (let i=0; i<arr.length; i++) { console.log(arr[i]); } ؟", ["بتطبع كل عناصر المصفوفة بالترتيب", "بتطبع الطول", "بتطبع أول عنصر بس", "بتفضي المصفوفة"], 0],
    ["ليه بنبدأ العداد من 0؟", ["لأن ترقيم المصفوفة يبدأ من 0", "عشان الطول", "عشان i++", "مش لازم"], 0],
    ["لو arr فيها 3 عناصر، الحلقة هتلف كام مرة؟", ["3", "4", "2", "1"], 0],
    ["arr[i] معناها إيه؟", ["العنصر رقم i", "طول المصفوفة", "اسم المصفوفة", "قيمة i نفسها"], 0],
    ["ليه الشرط i < arr.length مش i <= arr.length؟", ["عشان ما نوصلش لعنصر مش موجود", "لأن الطول يبدأ من 1", "عشان السرعة", "مفيش فرق"], 0]
  ],
  u8l1: [
    ["إيه اللي بترجّعه: function double(n){ return n * 2; } double(5); ؟", ["10", "25", "7", "5"], 0],
    ["لو عايز دالة تجيب مربع الرقم، ترجّع إيه؟", ["n * n", "n * 2", "n + n", "n / 2"], 0],
    ["double(0) بترجّع كام؟", ["0", "2", "undefined", "خطأ"], 0],
    ["double(-3) بترجّع كام؟", ["-6", "6", "-3", "خطأ"], 0],
    ["الدالة دي بتاخد كام باراميتر؟", ["1", "2", "0", "3"], 0]
  ],
  u8l2: [
    ["إيه اللي بترجّعه: function min(a,b){ if (a < b) { return a; } return b; } min(3,8); ؟", ["3", "8", "11", "undefined"], 0],
    ["min(9,2) بترجّع كام؟", ["2", "9", "11", "0"], 0],
    ["لو عايز الأكبر بدل الأصغر، الشرط يبقى إيه؟", ["if (a > b) return a", "if (a < b) return a", "if (a === b) return a", "من غير شرط"], 0],
    ["ليه حطينا return b بعد الـ if؟", ["عشان لو الشرط غلط يبقى b هو الأصغر", "عشان نطبع", "عشان نكرر", "مش محتاجينها"], 0],
    ["min(4,4) بترجّع كام؟", ["4", "8", "0", "undefined"], 0]
  ],
  u8l3: [
    ["عشان تجيب متوسط الدرجات، بعد ما تجمع تعمل إيه؟", ["تقسم المجموع على عدد الدرجات", "تضرب في 2", "تطرح الأصغر", "تطبع المجموع"], 0],
    ["مجموع [10, 20, 30] كام؟", ["60", "30", "20", "3"], 0],
    ["متوسط [10, 20, 30] كام؟", ["20", "60", "30", "10"], 0],
    ["arr.length في [10, 20, 30] بيساوي كام؟", ["3", "30", "2", "0"], 0],
    ["لو المصفوفة فاضية وقسمت على صفر، النتيجة إيه؟", ["NaN — مش رقم", "0", "خطأ فوري", "1"], 0]
  ]
};

/* شرح — أسئلة كود JavaScript (أكمل / صلّح / توقّع الناتج / اختار الكود / اكتب الكود كله) */
(function () {
  var CODE = {
    "u1l1": [
      { type: "write", q: "اكتب برنامج يطبع تلات سطور: Hello وبعدها World وبعدها Bye", out: "Hello\nWorld\nBye", must: ["console.log"], accept: ['console.log("Hello");\nconsole.log("World");\nconsole.log("Bye");'], answer: 'console.log("Hello");\nconsole.log("World");\nconsole.log("Bye");', why: "كل أمر console.log في سطر، والتنفيذ من فوق لتحت." },
      { type: "fix", q: "الكود ده بيعمل خطأ. صلّحه يطبع: Done", code: 'console.log("Done);', tmpl: 'console.log("Done);', out: "Done", accept: ['console.log("Done");'], answer: 'console.log("Done");', why: "علامة التنصيص لازم تتقفل، والبعدها قوسين." }
    ],
    "u1l2": [
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: 'console.log("5 + 3");', out: "5 + 3", why: "بين علامتي تنصيص يبقى نص، فبيتطبع زي ما هو." },
      { type: "fill", q: "كمّل الفراغ عشان يطبع: أهلاً علي", code: 'let name = "علي";\nconsole.log("أهلاً " + ____);', tmpl: 'let name = "علي";\nconsole.log("أهلاً " + name);', out: "أهلاً علي", must: ["name"], accept: ['let name = "علي";\nconsole.log("أهلاً " + name);'], answer: 'let name = "علي";\nconsole.log("أهلاً " + name);', why: "بنستخدم اسم المتغير من غير تنصيص عشان يطبع قيمته." }
    ],
    "u1l3": [
      { type: "write", q: "اطبع ناتج 12 * 3 (الرقم نفسه)", out: "36", must: ["console.log"], accept: ["console.log(12 * 3);"], answer: "console.log(12 * 3);", why: "من غير تنصيص جافاسكريبت بتحسب." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: "console.log(7 + 5);", out: "12", why: "الاتنين أرقام، فبيتحسبوا." }
    ],
    "u2l1": [
      { type: "write", q: "اعمل متغير اسمه count يبدأ بـ 5 واطبع قيمته", out: "5", must: ["let"], accept: ["let count = 5;\nconsole.log(count);"], answer: "let count = 5;\nconsole.log(count);", why: "let بتعرّف متغير، وconsole.log بتطبع قيمته." },
      { type: "fill", q: "كمّل الفراغ عشان يطبع 20", code: "let price = ____;\nconsole.log(price);", tmpl: "let price = 20;\nconsole.log(price);", out: "20", accept: ["let price = 20;\nconsole.log(price);"], answer: "let price = 20;\nconsole.log(price);", why: "من غير تنصيص القيمة رقم." }
    ],
    "u2l2": [
      { type: "write", q: "متغير score = 10، زوّد عليه 5، واطبع القيمة", out: "15", must: ["score"], accept: ["let score = 10;\nscore = score + 5;\nconsole.log(score);"], answer: "let score = 10;\nscore = score + 5;\nconsole.log(score);", why: "القيمة الجديدة بتتخزن في نفس المتغير." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: "let n = 3;\nn = n * 2;\nconsole.log(n);", out: "6", why: "n بقت 6 بعد الضرب." }
    ],
    "u2l3": [
      { type: "write", q: "متغير name فيه \"علي\"، واطبع: أهلاً علي", out: "أهلاً علي", must: ["console.log"], accept: ['let name = "علي";\nconsole.log("أهلاً " + name);'], answer: 'let name = "علي";\nconsole.log("أهلاً " + name);', why: "بنلزق النص بالمتغير بـ +." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: 'let x = 5;\nconsole.log("x = " + x);', out: "x = 5", why: "النص بيتطبع زي ما هو والقيمة بتتحط مكان المتغير." }
    ],
    "u3l1": [
      { type: "write", q: "اطبع ناتج (10 + 2) * 3", out: "36", must: ["console.log"], accept: ["console.log((10 + 2) * 3);"], answer: "console.log((10 + 2) * 3);", why: "الأقواس بتخلي الجمع يحصل الأول." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: "console.log(10 + 2 * 3);", out: "16", why: "الضرب قبل الجمع." }
    ],
    "u3l2": [
      { type: "write", q: "اطبع باقي قسمة 17 على 5", out: "2", must: ["%"], accept: ["console.log(17 % 5);"], answer: "console.log(17 % 5);", why: "علامة % بترجع الباقي." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: "console.log(10 % 3);", out: "1", why: "10 على 3 = 3 والباقي 1." }
    ],
    "u3l3": [
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: "console.log(2 + 3 * 4);", out: "14", why: "الضرب الأول (12) وبعده الجمع." },
      { type: "fix", q: "الكود ده المفروض يطبع 20 (نجمع الأول بعدين نضرب). صلّحه", code: "console.log(2 + 3 * 4);", tmpl: "console.log(2 + 3 * 4);", out: "20", accept: ["console.log((2 + 3) * 4);"], answer: "console.log((2 + 3) * 4);", why: "الأقواس بتغيّر ترتيب الحساب." }
    ],
    "u4l1": [
      { type: "write", q: "متغير age = 20: لو age أكبر من أو يساوي 18 اطبع: بالغ", out: "بالغ", must: ["if"], accept: ['let age = 20;\nif (age >= 18) {\n  console.log("بالغ");\n}'], answer: 'let age = 20;\nif (age >= 18) {\n  console.log("بالغ");\n}', why: "الشرط بين قوسين، والكود جوه { }." },
      { type: "fill", q: "كمّل الفراغ عشان يطبع: سبعة", code: 'let n = 7;\nif (n ____ 7) {\n  console.log("سبعة");\n}', tmpl: 'let n = 7;\nif (n === 7) {\n  console.log("سبعة");\n}', out: "سبعة", accept: ['let n = 7;\nif (n === 7) {\n  console.log("سبعة");\n}'], answer: 'let n = 7;\nif (n === 7) {\n  console.log("سبعة");\n}', why: "المقارنة بـ === مش =." }
    ],
    "u4l2": [
      { type: "write", q: "متغير score = 40: لو score أكبر من أو يساوي 50 اطبع ناجح، وإلا اطبع راسب", out: "راسب", must: ["else"], accept: ['let score = 40;\nif (score >= 50) {\n  console.log("ناجح");\n} else {\n  console.log("راسب");\n}'], answer: 'let score = 40;\nif (score >= 50) {\n  console.log("ناجح");\n} else {\n  console.log("راسب");\n}', why: "else بتمسك الحالة التانية." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: "let x = 5;\nif (x === 4) {\n  console.log(\"أ\");\n}\nconsole.log(\"ب\");", out: "ب", why: "الشرط غلط، والطباعة اللي برة if بتنفذ عادي." }
    ],
    "u4l3": [
      { type: "write", q: "متغير grade = 60: 90 أو أكتر اطبع A، 60 أو أكتر اطبع B، غير كده C", out: "B", must: ["else if"], accept: ['let grade = 60;\nif (grade >= 90) {\n  console.log("A");\n} else if (grade >= 60) {\n  console.log("B");\n} else {\n  console.log("C");\n}'], answer: 'let grade = 60;\nif (grade >= 90) {\n  console.log("A");\n} else if (grade >= 60) {\n  console.log("B");\n} else {\n  console.log("C");\n}', why: "else if بتضيف شرط تاني بعد الأول." },
      { type: "pickcode", q: "أنهي كود يطبع «زوجي» لو الرقم 4 زوجي؟", opts: ['let n = 4;\nif (n % 2 === 0) {\n  console.log("زوجي");\n}', 'let n = 4;\nif (n % 2 === 1) {\n  console.log("زوجي");\n}', 'let n = 4;\nif (n = 0) {\n  console.log("زوجي");\n}', 'let n = 4;\nif (n > 0) {\n  console.log("زوجي");\n}'], a: 0, why: "باقي القسمة على 2 بصفر معناه زوجي." }
    ],
    "u5l1": [
      { type: "write", q: "اكتب حلقة تطبع الأرقام من 1 لـ 5، كل رقم في سطر", out: "1\n2\n3\n4\n5", must: ["for"], accept: ['for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}'], answer: 'for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}', why: "بنبدأ من 1 وبنقف عند 5 بالشرط i <= 5." },
      { type: "fill", q: "كمّل الفراغ عشان يطبع 0 و1 و2", code: "for (let i = 0; i ____ 3; i++) {\n  console.log(i);\n}", tmpl: "for (let i = 0; i < 3; i++) {\n  console.log(i);\n}", out: "0\n1\n2", must: ["<"], accept: ["for (let i = 0; i < 3; i++) {\n  console.log(i);\n}"], answer: "for (let i = 0; i < 3; i++) {\n  console.log(i);\n}", why: "الشرط i < 3 بيوقف عند 2." }
    ],
    "u5l2": [
      { type: "write", q: "اكتب حلقة تعد تنازلي من 3 لـ 1 (كل رقم في سطر)", out: "3\n2\n1", must: ["for"], accept: ["for (let i = 3; i >= 1; i--) {\n  console.log(i);\n}"], answer: "for (let i = 3; i >= 1; i--) {\n  console.log(i);\n}", why: "بنبدأ من 3 وبننقص i--." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: "for (let i = 2; i > 0; i--) {\n  console.log(i);\n}", out: "2\n1", why: "من 2 لحد ما i يبقى أكبر من 0." }
    ],
    "u5l3": [
      { type: "write", q: "اجمع الأرقام من 1 لـ 4 باستخدام while واطبع المجموع", out: "10", must: ["while"], accept: ["let i = 1;\nlet total = 0;\nwhile (i <= 4) {\n  total = total + i;\n  i++;\n}\nconsole.log(total);"], answer: "let i = 1;\nlet total = 0;\nwhile (i <= 4) {\n  total = total + i;\n  i++;\n}\nconsole.log(total);", why: "لازم نزوّد i جوه الحلقة عشان ما تلفش للأبد." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: "let i = 0;\nwhile (i < 2) {\n  console.log(\"مرحبا\");\n  i++;\n}", out: "مرحبا\nمرحبا", why: "الحلقة بتلف مرتين." }
    ],
    "u6l1": [
      { type: "write", q: "اعمل دالة اسمها greet بتطبع: أهلاً، وبعدها نادي عليها", out: "أهلاً", must: ["function"], accept: ['function greet() {\n  console.log("أهلاً");\n}\ngreet();'], answer: 'function greet() {\n  console.log("أهلاً");\n}\ngreet();', why: "الكود جوه الدالة مش بيتنفذ غير لما تنادي عليها." },
      { type: "fix", q: "الكود ده مش بينادي على الدالة. صلّحه يطبع: تمام", code: 'function done() {\n  console.log("تمام");\n}', tmpl: 'function done() {\n  console.log("تمام");\n}', out: "تمام", accept: ['function done() {\n  console.log("تمام");\n}\ndone();'], answer: 'function done() {\n  console.log("تمام");\n}\ndone();', why: "الدالة لازم تتنادي بعد تعريفها." }
    ],
    "u6l2": [
      { type: "write", q: "اعمل دالة add بتاخد رقمين وتطبع مجموعهم، ونادي عليها بـ 2 و3", out: "5", must: ["function"], accept: ["function add(a, b) {\n  console.log(a + b);\n}\nadd(2, 3);"], answer: "function add(a, b) {\n  console.log(a + b);\n}\nadd(2, 3);", why: "الوسائط بتتبعت بين القوسين." },
      { type: "fill", q: "كمّل الفراغ عشان يطبع 9", code: "function square(n) {\n  console.log(n * n);\n}\nsquare(____);", tmpl: "function square(n) {\n  console.log(n * n);\n}\nsquare(3);", out: "9", accept: ["function square(n) {\n  console.log(n * n);\n}\nsquare(3);"], answer: "function square(n) {\n  console.log(n * n);\n}\nsquare(3);", why: "3 * 3 = 9." }
    ],
    "u6l3": [
      { type: "write", q: "اعمل دالة square بترجع مربع الرقم بـ return، واطبع square(4)", out: "16", must: ["return"], accept: ["function square(n) {\n  return n * n;\n}\nconsole.log(square(4));"], answer: "function square(n) {\n  return n * n;\n}\nconsole.log(square(4));", why: "return بترجع القيمة بدل ما تطبعها." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(1, 4));", out: "5", why: "الدالة بترجع 5 وconsole.log بتطبعها." }
    ],
    "u7l1": [
      { type: "write", q: "اعمل مصفوفة فيها 10 و20 و30 واطبع أول عنصر", out: "10", must: ["console.log"], accept: ["let nums = [10, 20, 30];\nconsole.log(nums[0]);"], answer: "let nums = [10, 20, 30];\nconsole.log(nums[0]);", why: "فهرس أول عنصر 0." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: "let nums = [5, 6, 7];\nconsole.log(nums[2]);", out: "7", why: "الفهرس 2 هو العنصر التالت." }
    ],
    "u7l2": [
      { type: "write", q: "مصفوفة فيها 4 و8 و12 — اطبع طولها", out: "3", must: ["length"], accept: ["let nums = [4, 8, 12];\nconsole.log(nums.length);"], answer: "let nums = [4, 8, 12];\nconsole.log(nums.length);", why: "length بترجع عدد العناصر." },
      { type: "fill", q: "كمّل الفراغ عشان يطبع 6", code: "let nums = [1, 2, 3];\nnums.____(6);\nconsole.log(nums[3]);", tmpl: "let nums = [1, 2, 3];\nnums.push(6);\nconsole.log(nums[3]);", out: "6", must: ["push"], accept: ["let nums = [1, 2, 3];\nnums.push(6);\nconsole.log(nums[3]);"], answer: "let nums = [1, 2, 3];\nnums.push(6);\nconsole.log(nums[3]);", why: "push بتضيف عنصر في آخر المصفوفة." }
    ],
    "u7l3": [
      { type: "write", q: "مصفوفة فيها 2 و4 و6 — اطبع كل عنصر في سطر", out: "2\n4\n6", must: ["for"], accept: ["let nums = [2, 4, 6];\nfor (let i = 0; i < nums.length; i++) {\n  console.log(nums[i]);\n}"], answer: "let nums = [2, 4, 6];\nfor (let i = 0; i < nums.length; i++) {\n  console.log(nums[i]);\n}", why: "بنلف على الفهارس من 0 لحد length - 1." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: "let nums = [1, 2];\nfor (let i = 0; i < nums.length; i++) {\n  console.log(nums[i] * 10);\n}", out: "10\n20", why: "كل عنصر مضروب في 10." }
    ],
    "u8l1": [
      { type: "write", q: "اعمل دالة square بترجع مربع الرقم، واطبع مربع 6", out: "36", must: ["return"], accept: ["function square(n) {\n  return n * n;\n}\nconsole.log(square(6));"], answer: "function square(n) {\n  return n * n;\n}\nconsole.log(square(6));", why: "6 * 6 = 36." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: "function double(n) {\n  return n * 2;\n}\nconsole.log(double(7));", out: "14", why: "7 * 2 = 14." }
    ],
    "u8l2": [
      { type: "write", q: "اعمل دالة bigger بتاخد رقمين وبترجع الأكبر، واطبع bigger(3, 9)", out: "9", must: ["if"], accept: ["function bigger(a, b) {\n  if (a > b) {\n    return a;\n  }\n  return b;\n}\nconsole.log(bigger(3, 9));"], answer: "function bigger(a, b) {\n  if (a > b) {\n    return a;\n  }\n  return b;\n}\nconsole.log(bigger(3, 9));", why: "بنقارن الرقمين ونرجع الأكبر." },
      { type: "predict", q: "إيه اللي الكود ده بيطبعه؟", code: "function max2(a, b) {\n  return a > b ? a : b;\n}\nconsole.log(max2(4, 2));", out: "4", why: "الشرط بيسأل: a أكبر؟ فبيرجع 4." }
    ],
    "u8l3": [
      { type: "write", q: "مصفوفة فيها 10 و20 و30 — اطبع المتوسط", out: "20", must: ["for"], accept: ["let nums = [10, 20, 30];\nlet total = 0;\nfor (let i = 0; i < nums.length; i++) {\n  total = total + nums[i];\n}\nconsole.log(total / nums.length);"], answer: "let nums = [10, 20, 30];\nlet total = 0;\nfor (let i = 0; i < nums.length; i++) {\n  total = total + nums[i];\n}\nconsole.log(total / nums.length);", why: "المتوسط = المجموع ÷ عدد العناصر." },
      { type: "fill", q: "كمّل الفراغ عشان يطبع 15", code: "let nums = [10, 20];\nlet total = 0;\nfor (let i = 0; i < nums.length; i++) {\n  total = total + nums[i];\n}\nconsole.log(total ____ nums.length);", tmpl: "let nums = [10, 20];\nlet total = 0;\nfor (let i = 0; i < nums.length; i++) {\n  total = total + nums[i];\n}\nconsole.log(total / nums.length);", out: "15", must: ["/"], accept: ["let nums = [10, 20];\nlet total = 0;\nfor (let i = 0; i < nums.length; i++) {\n  total = total + nums[i];\n}\nconsole.log(total / nums.length);"], answer: "let nums = [10, 20];\nlet total = 0;\nfor (let i = 0; i < nums.length; i++) {\n  total = total + nums[i];\n}\nconsole.log(total / nums.length);", why: "30 ÷ 2 = 15." }
    ]
  };
  var bank = window.QUESTION_BANK || (window.QUESTION_BANK = {});
  Object.keys(CODE).forEach(function (k) { bank[k] = (bank[k] || []).concat(CODE[k]); });
})();
