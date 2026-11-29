var Thread;
(function (Thread) {
    Thread.Marks = ["", "А"];
    Thread.Description = ["Жилы - медные", "Жилы - алюминиевые"];
})(Thread || (Thread = {}));
var Isolate;
(function (Isolate) {
    Isolate.Marks = ["", "Ц", "-В", "В", "П", "Пс", "Пв", "Пвс", "Р"];
    Isolate.Description = [
        "Изоляция - бумажная",
        "Изоляция - бумажная, пропитанная нестекающим составом",
        "Изоляция - бумажная с обедненной пропиткой",
        "Изоляция - поливинилхлоридная",
        "Изоляция - полиэтиленовая",
        "Изоляция - из самозатухающего полиэтилена",
        "Изоляция - из вулканизированного (сшитого) полиэтилена",
        "Изоляция - из вулканизированного самозатухающего полиэтилена",
        "Изоляция - резиновая"
    ];
    //вид изоляции: бумажная, пластмассовая, резиновая
    Isolate.Kind = ["paper", "paper", "paper", "plastic", "plastic", "plastic", "plastic", "plastic", "rubber"];
})(Isolate || (Isolate = {}));
var Cover;
(function (Cover) {
    Cover.Marks = ["А", "СТ", "В", "С", "П", "Н", ""];
    Cover.Description = [
        "Оболочка - алюминиевая",
        "Оболочка - стальная гофрированная",
        "Оболочка - поливинилхлоридная",
        "Оболочка - свинцовая",
        "Оболочка - полиэтиленовая",
        "Оболочка - резиновая маслостойкая, не распространяющая горение (найритовая)",
        "Без отдельной оболочки"
    ];
    //допустимые сочетания с видом изоляции (по учебному пособию, табл. 2.2):
    //бумажная изоляция - в алюминиевой или свинцовой оболочке; резиновая - в ПВХ, свинцовой или найритовой;
    //пластмассовая - в алюминиевой, стальной гофрированной, ПВХ или полиэтиленовой, у бронированных кабелей оболочки может не быть
    Cover.Allowed = {
        paper: ["А", "С"],
        rubber: ["В", "С", "Н"],
        plastic: ["А", "СТ", "В", "П", ""]
    };
})(Cover || (Cover = {}));
var Bron;
(function (Bron) {
    Bron.Marks = ["", "Б", "П", "К"];
    Bron.Description = [
        "Небронированный",
        "Броня - 2 стальные оцинкованные ленты",
        "Броня - плоские стальные оцинкованные проволоки",
        "Броня - круглые стальные оцинкованные проволоки"
    ];
})(Bron || (Bron = {}));
var UnderBron;
(function (UnderBron) {
    UnderBron.Marks = ["", "л", "2л", "п", "в", "б"];
    UnderBron.Description = [
        "Подушка под броней - нормальная (битум, кабельная бумага, кабельная пряжа)",
        "Подушка под броней - усиленная (битум, кабельная бумага, кабельная пряжа, один слой пластмассовой ленты)",
        "Подушка под броней - особо усиленная (битум, кабельная бумага, кабельная пряжа, два слоя пластмассовой ленты)",
        "Подушка под броней - с полиэтиленовым шлангом (битум, пластмассовая лента, ПЭ шланг, кабельная бумага)",
        "Подушка под броней - с поливинилхлоридным шлангом (битум, пластмассовая лента, ПВХ шланг, кабельная бумага)",
        "Без подушки под броней"
    ];
})(UnderBron || (UnderBron = {}));
var OuterCover;
(function (OuterCover) {
    OuterCover.Marks = ["", "н", "Шп", "Шв", "Ш", "В", "Г"];
    OuterCover.Description = [
        "Наружный покров - нормальный (битум, кабельная пряжа)",
        "Наружный покров - негорючий (негорючий состав, пряжа из штапелированного стекловолокна)",
        "Наружный покров - полиэтиленовый шланг",
        "Наружный покров - поливинилхлоридный шланг",
        "Наружный покров - шланг из поливинилхлоридного пластиката пониженной горючести",
        "Наружный покров - поливинилхлоридный",
        "Без наружного покрова"
    ];
    OuterCover.NoCoverIndex = 6;
})(OuterCover || (OuterCover = {}));
var Plosk;
(function (Plosk) {
    Plosk.Marks = ["", "-П"];
    Plosk.Description = ["", "Кабель плоский"];
})(Plosk || (Plosk = {}));

//Исполнение по пожарной безопасности (ГОСТ Р 53315-2009, ГОСТ 31565-2012)
var Fire;
(function (Fire) {
    Fire.Categories = {
        "": "категория А (класс пожарной опасности ПРГП 1)",
        "А": "категория А (класс пожарной опасности ПРГП 1)",
        "АF/R": "категория А F/R (класс пожарной опасности ПРГП 1)",
        "В": "категория В (класс пожарной опасности ПРГП 2)",
        "С": "категория С (класс пожарной опасности ПРГП 3)",
        "D": "категория D (класс пожарной опасности ПРГП 4)"
    };
    Fire.Indexes = {
        "": "не распространяющий горение при групповой прокладке",
        "LS": "не распространяющий горение при групповой прокладке, с пониженным дымо- и газовыделением",
        "HF": "не распространяющий горение при групповой прокладке и не выделяющий коррозионно-активных газообразных продуктов при горении и тлении",
        "FRLS": "огнестойкий, не распространяющий горение при групповой прокладке, с пониженным дымо- и газовыделением",
        "FRHF": "огнестойкий, не распространяющий горение при групповой прокладке и не выделяющий коррозионно-активных газообразных продуктов при горении и тлении",
        "LSLTx": "не распространяющий горение при групповой прокладке, с пониженным дымо- и газовыделением и с низкой токсичностью продуктов горения",
        "HFLTx": "не распространяющий горение при групповой прокладке, не выделяющий коррозионно-активных газообразных продуктов при горении и тлении и с низкой токсичностью продуктов горения"
    };
})(Fire || (Fire = {}));

var Greeter = /** @class */ (function () {
    function Greeter() {
        var _this = this;
        this.UserMarkInputElement = document.getElementById("UserMark");
        this.UserMarkInputElement.addEventListener('keyup', function (e) {
            _this.start();
        });
        this.KabelDescriptionDiv = document.getElementById("KabelDescription");
    }

    //Отделяет от марки обозначения, которые стоят в конце или в начале: (ож), -ХЛ, -Т, нг..., -П, Э, з, К
    Greeter.prototype.parseExtras = function (mark) {
        var latin = { "A": "А", "B": "В", "C": "С" };
        var extras = { control: false, screen: false, filler: false, flat: false, solid: false, climate: "", fire: null };
        var s = mark.replace(/\s+/g, "");
        var m;
        if ((m = s.match(/\(ож\)$/i))) { extras.solid = true; s = s.substring(0, s.length - m[0].length); }
        if ((m = s.match(/-(ХЛ|Т)$/i))) { extras.climate = m[1].toUpperCase(); s = s.substring(0, s.length - m[0].length); }
        //"нг" строчными; прописными "НГ" - только если дальше идут скобка или дефис (иначе это найритовая оболочка и "Г": КРНГ)
        m = s.match(/(нг|НГ(?=[(\-]))(\(([^)]*)\))?(-([A-Za-z]+))?$/);
        if (m) {
            var cat = (m[3] || "").toUpperCase().replace(/\s+/g, "").replace(/[ABC]/g, function (c) { return latin[c]; });
            var idx = Object.keys(Fire.Indexes).find(function (k) { return k.toUpperCase() == (m[5] || "").toUpperCase(); });
            if (!(cat in Fire.Categories) || idx === undefined)
                return null;
            extras.fire = { mark: m[0], category: cat, index: idx };
            s = s.substring(0, s.length - m[0].length);
        }
        if (s.endsWith("-П")) { extras.flat = true; s = s.substring(0, s.length - 2); }
        if (s.endsWith("Э")) { extras.screen = true; s = s.substring(0, s.length - 1); }
        if (s.endsWith("з")) { extras.filler = true; s = s.substring(0, s.length - 1); }
        if (s.startsWith("АК")) { extras.control = true; s = "А" + s.substring(2); }
        else if (s.startsWith("К")) { extras.control = true; s = s.substring(1); }
        extras.rest = s;
        return extras;
    };

    //Перебирает сочетания конструктивных элементов и ищет совпадающую марку
    Greeter.prototype.findConstruction = function (rest, caseSensitive, control) {
        var norm = function (x) { return caseSensitive ? x : x.toUpperCase(); };
        var target = norm(rest);
        for (var iThread = 0; iThread < Thread.Marks.length; iThread++) {
            for (var iIsolate = 0; iIsolate < Isolate.Marks.length; iIsolate++) {
                var allowedCovers = Cover.Allowed[Isolate.Kind[iIsolate]];
                for (var iCover = 0; iCover < Cover.Marks.length; iCover++) {
                    var sCover = Cover.Marks[iCover];
                    if (allowedCovers.indexOf(sCover) < 0)
                        continue;
                    for (var iBron = 0; iBron < Bron.Marks.length; iBron++) {
                        if (sCover == "" && iBron == 0)
                            continue; //без оболочки - только бронированные
                        var underbron_to = iBron == 0 ? 0 : UnderBron.Marks.length - 1;
                        for (var iUnderBron = 0; iUnderBron <= underbron_to; iUnderBron++) {
                            for (var iOuterCover = 0; iOuterCover < OuterCover.Marks.length; iOuterCover++) {
                                if (iBron == 0 && iOuterCover != OuterCover.NoCoverIndex)
                                    continue; //у небронированных - без наружного покрова
                                var sThread = Thread.Marks[iThread];
                                var sIsolate = Isolate.Marks[iIsolate];
                                var sBron = Bron.Marks[iBron];
                                var sUnderBron = UnderBron.Marks[iUnderBron];
                                var sOuterCover = OuterCover.Marks[iOuterCover];
                                var sMark;
                                if (sIsolate == "Ц")
                                    sMark = sIsolate + sThread + sCover + sBron + sUnderBron + sOuterCover;
                                else if (sIsolate == "-В")
                                    sMark = sThread + sCover + sBron + sUnderBron + sOuterCover + sIsolate;
                                else if (sIsolate == "Р" && !control)
                                    sMark = sThread + sCover + sIsolate + sBron + sUnderBron + sOuterCover; //у силовых кабелей с резиновой изоляцией оболочка - перед Р
                                else
                                    sMark = sThread + sIsolate + sCover + sBron + sUnderBron + sOuterCover;
                                if (norm(sMark) == target)
                                    return { iThread: iThread, iIsolate: iIsolate, iCover: iCover, iBron: iBron, iUnderBron: iUnderBron, iOuterCover: iOuterCover };
                            }
                        }
                    }
                }
            }
        }
        return null;
    };

    Greeter.prototype.start = function () {
        var _this = this;
        this.KabelDescriptionDiv.innerHTML = "";
        var add = function (text) {
            var p = document.createElement("p");
            p.innerText = text;
            _this.KabelDescriptionDiv.appendChild(p);
        };

        var extras = this.parseExtras(this.UserMarkInputElement.value);
        var c = null;
        if (extras) {
            //у современных марок без брони буква Г иногда опускается (ПвВ, АПвВнг-LS)
            var variants = [extras.rest, extras.rest + "Г"];
            for (var i = 0; i < variants.length && !c; i++)
                c = this.findConstruction(variants[i], true, extras.control) || this.findConstruction(variants[i], false, extras.control);
        }
        if (!c) {
            add("Не удалось расшифровать маркировку");
            return;
        }

        if (extras.control)
            add("Кабель контрольный");
        add(Thread.Description[c.iThread] + (extras.solid ? " однопроволочные" : ""));
        add(Isolate.Description[c.iIsolate]);
        if (extras.filler)
            add("Заполнение между жилами - из поливинилхлоридного пластиката");
        add(Cover.Description[c.iCover]);
        add(Bron.Description[c.iBron]);
        if (c.iBron != 0)
            add(UnderBron.Description[c.iUnderBron]);
        add(OuterCover.Description[c.iOuterCover]);
        if (extras.screen)
            add("Кабель экранированный");
        if (extras.flat)
            add(Plosk.Description[1]);
        if (extras.fire) {
            var f = extras.fire;
            add(f.mark + " - исполнение по пожарной безопасности: " + Fire.Indexes[f.index]
                + (f.category != "" || f.index == "" ? "; " + Fire.Categories[f.category] : ""));
            if (f.index.indexOf("HF") >= 0 && /П/.test(extras.rest))
                add("В кабелях исполнения «нг-HF» буква П обычно обозначает не полиэтилен, а полимерную композицию, не содержащую галогенов");
        }
        else {
            add("Исполнение по пожарной безопасности в марке не указано (нет «нг»)");
        }
        if (extras.climate == "ХЛ")
            add("ХЛ - для холодного климата");
        else if (extras.climate == "Т")
            add("Т - для тропического климата");
    };
    return Greeter;
}());
window.onload = function () {
    var greeter = new Greeter();
    greeter.start();
};
