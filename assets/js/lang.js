/* Английска версия. Речникът е D (български: английски, {} пази място за число или име).
   Българският сайт не се променя: преводът се пуска само при избран английски.
   Адрес с ?lang=en отваря направо английската версия, ?lang=bg българската. */
(() => {
const KEY = 'lang:nisha-interior', ANCHORS = [["header.top .rail > a.cta", "before"]], NAME = 'ниша', AT = [];
const D = {
"Меню":"Menu",
"Към съдържанието":"Skip to content",
"Въпроси":"Questions",
"Телефон":"Phone",
"Лични данни":"Personal details",
"безплатно":"free",
"Вечер":"Evening",
"Орех":"Walnut",
"Име":"Name",
"Назад":"Back",
"Затвори":"Close",
"Страницата":"This page",
"Затвори календара":"Close the calendar",
"Цени":"Prices",
"Виж цените":"See prices",
"Виж свободните часове":"See free times",
"Включи JavaScript за достъп до календара.":"Turn on JavaScript to use the calendar.",
"Картата се зарежда от Google Maps, когато стигнеш до нея. Google получава IP адреса ти.":"The map loads from Google Maps when you reach it. Google receives your IP address.",
"Сутрин":"Morning",
"Следобед":"Afternoon",
"Избираш час, оставяш име и телефон, готово. Това е демо и нищо не се изпраща.":"Pick a time, leave your name and phone, done. This is a demo and nothing is sent.",
"Избираш час, оставяш име и телефон, готово. Часовете са по българско време, плащаш на място.":"Pick a time, leave your name and phone, done. Times are in Bulgarian time and you pay on site.",
"Демото пази телефона и часа само в този браузър. Отказът премахва записа. Можеш също да изчистиш данните на сайта.":"The demo keeps your phone and booking in this browser only. Cancelling removes the entry. You can also clear the site data.",
"днес":"today",
"утре":"tomorrow",
"понеделник":"Monday",
"вторник":"Tuesday",
"сряда":"Wednesday",
"четвъртък":"Thursday",
"петък":"Friday",
"събота":"Saturday",
"неделя":"Sunday",
"Опитай отново":"Try again",
"Към календара":"To the calendar",
"Работи от {} до {}":"Open from {} to {}",
"Зареждаме свободните часове…":"Loading free times…",
"Не успяхме да заредим календара. Провери връзката си.":"We couldn’t load the calendar. Check your connection.",
"Първи свободен час: {}, {}":"First free time: {}, {}",
"Предишните 7 дни":"Previous 7 days",
"Следващите 7 дни":"Next 7 days",
"Услуга":"Service",
"Свободни часове":"Free times",
"Имейл за покана (по желание)":"Email for the invitation (optional)",
"Бележка (по желание)":"Note (optional)",
"Остави това поле празно":"Leave this field empty",
"Запази часа":"Book this time",
"Който е свободен":"Anyone free",
"Няма свободни часове. Избери друга седмица{}.":"No free times. Choose another week{}.",
"или друг човек":"or another person",
"Избери ден и час":"Choose a day and time",
"Първият свободен: {}, {}":"First free: {}, {}",
"Въведи поне две букви за име.":"Enter at least two letters for the name.",
"Провери телефонния номер.":"Check the phone number.",
"Провери имейла.":"Check the email.",
"Провери данните.":"Check the details.",
"Записваме часа…":"Booking your time…",
"Този час вече не е свободен. Избери друг.":"This time has just been taken. Choose another.",
"Вече имаш два предстоящи часа с този телефон. Откажи единия, за да запишеш нов.":"You already have two upcoming bookings with this phone. Cancel one to make a new one.",
"Демо ·":"Demo ·",
"Часът е запазен!":"You’re booked!",
"Добави в календара":"Add to calendar",
"Откажи часа":"Cancel booking",
"Нов час":"New booking",
"Това е демо: часът остава само в този браузър, нищо не е изпратено.":"This is a demo: the booking stays in this browser only and nothing was sent.",
"Поканата идва на имейла ти. В нея има и връзка за отказ.":"The invitation is on its way to your email. It has a cancellation link too.",
"Запази часа в календара си, там е и връзката за отказ.":"Save the booking to your calendar, the cancellation link is there too.",
"Виж резервацията си":"See your booking",
"Часът е запазен. {}, {}":"You’re booked. {}, {}",
"Да откажем ли часа?":"Cancel this booking?",
"Да, откажи часа":"Yes, cancel it",
"Часът ще се освободи веднага за някой друг.":"The time will open up for someone else right away.",
"Отказваме часа…":"Cancelling…",
"Часът е отказан.":"The booking is cancelled.",
"Невалидна връзка или вече отказан час.":"The link is invalid or the booking is already cancelled.",
"Не успяхме да потвърдим отказа.":"We couldn’t confirm the cancellation.",
"Пн":"Mon",
"Вт":"Tue",
"Ср":"Wed",
"Чт":"Thu",
"Пт":"Fri",
"Сб":"Sat",
"Нд":"Sun",
"почивен ден":"day off",
"Пиши ни":"Write to us",
"{} · {} мин · {}":"{} · {} min · {}",
"Мартин":"Martin",
"Екип":"Team",
"Демо · Elunex · Снимки: Pexels":"Demo · Elunex · Photos: Pexels",
"Данните за резервацията се записват в Google Calendar на студиото. Имейлът служи за покана. За промяна или изтриване се свържи със студиото.":"Booking details are saved in the studio’s Google Calendar. The email is used for the invitation. To change or delete them, contact the studio.",
"Не получихме потвърждение. Провери резервацията със студиото, преди да опиташ пак.":"We got no confirmation. Check your booking with the studio before you try again.",
"Карта: Центърът, Пловдив":"Map: city centre, Plovdiv",
"Центърът, Пловдив":"City centre, Plovdiv",
"Студиото":"The studio",
"Запази среща":"Book a meeting",
"Баня":"Bathroom",
"{} м²":"{} m²",
"Студио за интериорен дизайн в Пловдив. Проект от 22 € на м², три пакета с ясни цени и безплатна първа среща от 45 минути.":"Interior design studio in Plovdiv. Projects from €22 per m², three packages with clear prices and a free 45-minute first meeting.",
"Ниша: интериорен дизайн в Пловдив":"Nisha: interior design in Plovdiv",
"Проект от 22 € на м². Първата среща е безплатна.":"Projects from €22 per m². The first meeting is free.",
"Ниша, начало":"Nisha, home",
"Празен светъл апартамент с дъбов под и големи прозорци":"An empty bright apartment with an oak floor and large windows",
"Стаи в плана":"Rooms on the plan",
"Дневна с извит кремав диван, травертинова стена, пейка от орех и кухня в дъното":"A living room with a curved cream sofa, a travertine wall, a walnut bench and a kitchen at the back",
"Готова дневна с орехова стена, кремав диван и месингов полилей":"A finished living room with a walnut wall, a cream sofa and a brass chandelier",
"Същата дневна на груб строеж: бетон и тръби":"The same living room as a bare shell: concrete and pipes",
"Дневна с орнаменти, кожени кресла и маса от зелен мрамор":"A living room with mouldings, leather armchairs and a green marble table",
"Същата дневна, празна, с дъбов паркет":"The same living room, empty, with oak parquet",
"Малка дневна със зелен диван, лампион и маслиново дърво":"A small living room with a green sofa, a floor lamp and an olive tree",
"Същата малка дневна, празна":"The same small living room, empty",
"Пакет: Концепция, 22 € на м²":"Package: Concept, €22 per m²",
"Пакет: Пълен проект, 42 € на м²":"Package: Full project, €42 per m²",
"Пакет: Проект и надзор, 58 € на м²":"Package: Project and supervision, €58 per m²",
"Материали":"Materials",
"Светъл дъб отблизо":"Light oak up close",
"Тъмно дърво отблизо":"Dark wood up close",
"Бежов камък с тънки жилки":"Beige stone with fine veins",
"Кремава букле тъкан отблизо":"Cream bouclé fabric up close",
"Ленена завеса в пясъчен цвят":"A linen curtain in a sand colour",
"Ръце избират дамаски и цветни мостри на маса":"Hands choosing fabrics and colour samples on a table",
"Ниша: интериорен дизайн в Пловдив от 22 € на м²":"Nisha: interior design in Plovdiv from €22 per m²",
"Ниша":"Nisha",
"Планът":"The plan",
"Проекти":"Projects",
"Интериорен дизайн в Пловдив":"Interior design in Plovdiv",
"Празен":"An empty",
"апартамент.":"apartment.",
"Камък, орех,":"Stone, walnut,",
"светлина.":"light.",
"Вече":"Now",
"е дом.":"it’s a home.",
"Апартамент от 92 м²,":"A 92 m² apartment,",
"стая по стая":"room by room",
"Избери стая от плана. Виж как изглежда и какво решаваме в нея, преди да дойдат майсторите.":"Choose a room on the plan. See how it looks and what we decide in it before the builders arrive.",
"Дневна с кухня":"Living room with kitchen",
"40 м²":"40 m²",
"Кухнята отива в дъното, диванът застава с лице към нея. Така готвиш и говориш с гостите, без да викаш.":"The kitchen goes to the back and the sofa turns to face it. So you can cook and talk to your guests without shouting.",
"дъб на пода":"oak on the floor",
"травертин на стената":"travertine on the wall",
"диван от букле":"bouclé sofa",
"Три примерни проекта":"Three sample projects",
"С площ, срок и цялата сметка: проект, ремонт и мебели.":"With the area, the timing and the full bill: design, renovation and furniture.",
"Виж го празен":"See it empty",
"Кършияка, ново строителство":"Karshiyaka, new build",
"78 м²":"78 m²",
"5 месеца":"5 months",
"Центърът, стара кооперация":"City centre, old apartment block",
"96 м²":"96 m²",
"7 месеца":"7 months",
"Каменица, първо жилище":"Kamenitsa, first home",
"54 м²":"54 m²",
"3 месеца":"3 months",
"Цени на квадратен метър":"Prices per square metre",
"Плащаш за чистата площ на жилището. Мебелите и ремонтът са отделно и ги виждаш в сметка, преди да поръчаш.":"You pay for the net floor area. Furniture and renovation are separate, and you see them in an estimate before you order.",
"Концепция":"Concept",
"на м²":"per m²",
"2 024 € за 92 м²":"€2,024 for 92 m²",
"Разпределение в два варианта":"Two layout options",
"Цветове и материали за всяка стая":"Colours and materials for every room",
"Готово за 4 седмици":"Ready in 4 weeks",
"Среща за Концепция":"Meet about Concept",
"Пълен проект":"Full project",
"3 864 € за 92 м²":"€3,864 for 92 m²",
"Всичко от Концепция":"Everything in Concept",
"3D изгледи на всяка стая":"3D views of every room",
"Чертежи за ток, вода и мебели по поръчка":"Drawings for electrics, plumbing and custom furniture",
"Списък за пазаруване с цени":"A shopping list with prices",
"Готово за 9 седмици":"Ready in 9 weeks",
"Среща за Пълен проект":"Meet about Full project",
"Проект и надзор":"Project and supervision",
"5 336 € за 92 м²":"€5,336 for 92 m²",
"Всичко от Пълен проект":"Everything in Full project",
"Посещение на обекта всяка седмица":"A site visit every week",
"Поръчваме и приемаме мебелите":"We order and receive the furniture",
"До деня, в който получаваш ключа":"Until the day you get the key",
"Среща за Надзор":"Meet about Supervision",
"Пет материала, които държим в студиото":"Five materials we keep in the studio",
"На първата среща ги пипаш. Казваме ти и как се чистят, защото ще живееш с тях.":"At the first meeting you can touch them. We also tell you how to clean them, because you’ll live with them.",
"Дъб":"Oak",
"За под и рафтове. Драскотините се шлайфат, вместо да се сменя дъската.":"For floors and shelves. Scratches are sanded out instead of replacing the board.",
"За кухня, бюро и пейка. На силно слънце изсветлява, затова го пазим от прозореца.":"For a kitchen, a desk or a bench. Strong sun lightens it, so we keep it away from the window.",
"Травертин":"Travertine",
"За стена и баня. Импрегнира се, а лимонът и оцетът го ядат.":"For walls and bathrooms. It’s sealed, but lemon and vinegar eat into it.",
"Букле":"Bouclé",
"За диван и кресла. С котка вкъщи избираме друга дамаска.":"For sofas and armchairs. If you have a cat, we choose another fabric.",
"Лен":"Linen",
"За завеси. Свива се при пране, затова го шием с 5 см запас.":"For curtains. It shrinks in the wash, so we sew it with 5 cm to spare.",
"От първата среща до ключа":"From the first meeting to the key",
"Среща":"Meeting",
"Разказваш как живееш. Казваме ти дали и с кой пакет можем да помогнем.":"You tell us how you live. We tell you if we can help and with which package.",
"45 минути":"45 minutes",
"Заснемане":"Survey",
"Мерим всяка стена и получаваш точен план на жилището.":"We measure every wall and you get an exact plan of your home.",
"1 седмица":"1 week",
"Две разпределения и материали за всяка стая. Избираш едното.":"Two layouts and materials for every room. You choose one.",
"3 седмици":"3 weeks",
"Работен проект":"Working drawings",
"Чертежи, по които майсторът работи, и списък с цени.":"Drawings the builder works from, and a list with prices.",
"5 седмици":"5 weeks",
"Надзор":"Supervision",
"Всяка седмица сме на обекта и ти пращаме снимки.":"We’re on site every week and send you photos.",
"3 до 7 месеца":"3 to 7 months",
"С кого ще работиш":"Who you’ll work with",
"Избери с кого да се срещнеш. Календарът показва само неговите или нейните часове.":"Choose who you’ll meet. The calendar shows only their times.",
"Въпроси преди първата среща":"Questions before the first meeting",
"Какво да нося на срещата?":"What should I bring to the meeting?",
"План на жилището, ако имаш, и няколко снимки на стаи, които харесваш. Ако нямаш план, идваме да измерим.":"A plan of your home, if you have one, and a few photos of rooms you like. If you have no plan, we’ll come and measure.",
"Мога ли да поръчам само една стая?":"Can I order just one room?",
"Да, от 20 м² нагоре. Цената на квадратен метър е същата.":"Yes, from 20 m² up. The price per square metre is the same.",
"Вие ли правите ремонта?":"Do you do the renovation?",
"Не. Работиш със свой майстор или ти предлагаме двама, с които сме работили. Не взимаме комисиона от тях.":"No. You work with your own builder, or we suggest two we’ve worked with. We take no commission from them.",
"Какво става, ако не харесам концепцията?":"What if I don’t like the concept?",
"Правим втори кръг промени без доплащане. Ако пак не е твоето, спираме и плащаш само концепцията.":"We do a second round of changes at no extra cost. If it’s still not you, we stop and you pay only for the concept.",
"Кога се плаща?":"When do I pay?",
"30 % в началото, 40 % след концепцията и 30 % при предаването на проекта.":"30% at the start, 40% after the concept and 30% when the project is handed over.",
"Безплатна първа среща":"Free first meeting",
"Донеси плана.":"Bring the plan.",
"Кафето е от нас.":"Coffee’s on us.",
"Среща с {}":"Meeting with {}",
"{} с {}":"{} with {}",
"С кого":"With whom",
"Среща в студиото":"Meeting at the studio",
"Среща онлайн":"Online meeting",
"Ирина":"Irina",
"водещ дизайнер":"lead designer",
"архитект":"architect",
"Деница":"Denitsa",
"материали и надзор":"materials and supervision",
"Спалня":"Bedroom",
"Леглото гледа към прозореца. Ключовете за лампите са на една ръка от възглавницата.":"The bed faces the window. The light switches are within arm’s reach of the pillow.",
"ламперия от дъб":"oak panelling",
"ленени завеси":"linen curtains",
"вълнен килим":"wool rug",
"Спалня с ламперия от светло дърво, широко легло и бели завеси":"A bedroom with light wood panelling, a wide bed and white curtains",
"Душ и вана, разделени само със стъкло. Нишата над ваната държи шампоаните, за да не стоят по ръба.":"A shower and a bath, divided only by glass. The niche above the bath holds the shampoos, so they don’t sit on the edge.",
"травертин":"travertine",
"закалено стъкло":"tempered glass",
"Баня с травертин, душ зад стъкло и свободно стояща вана":"A bathroom with travertine, a shower behind glass and a freestanding bath",
"Антре":"Hallway",
"Пейка за обуване, закачалки на две височини и гардероб до тавана. Всичко, което иначе остава на стола.":"A bench for putting on shoes, hooks at two heights and a wardrobe up to the ceiling. Everything that would end up on the chair.",
"боя, която се мие":"washable paint",
"Светло антре с дървена пейка, закачалки и голямо растение":"A bright hallway with a wooden bench, hooks and a large plant",
"Детска":"Nursery",
"Кошарата е далеч от прозореца и радиатора. След три години на същото място влиза легло, без нов ремонт.":"The cot is away from the window and the radiator. In three years a bed goes in the same spot, with no new renovation.",
"боя без мирис":"odourless paint",
"плътни завеси":"blackout curtains",
"мек килим":"soft rug",
"Детска стая в бежово с кошара под балдахин и плътни завеси":"A beige nursery with a cot under a canopy and thick curtains",
"Кабинет":"Study",
"Бюрото стои странично на прозореца, за да не блести екранът. Шкафовете скриват принтера и кабелите.":"The desk stands side-on to the window, so the screen doesn’t glare. The cabinets hide the printer and the cables.",
"фурнир от орех":"walnut veneer",
"осветени рафтове":"lit shelves",
"Кабинет с бюро от орех, осветени рафтове и тънки завеси":"A study with a walnut desk, lit shelves and thin curtains",
"Виж го готов":"See it finished",
"Свободни часове на {}":"Free times with {}",
"Интериорен дизайн в Пловдив от 22 € на м² | Ниша":"Interior design in Plovdiv from €22 per m² | Nisha",
"Леглото гледа към прозореца.":"The bed faces the window.",
"януари":"January",
"февруари":"February",
"март":"March",
"април":"April",
"май":"May",
"юни":"Jun",
"юли":"Jul",
"август":"August",
"септември":"September",
"октомври":"October",
"ноември":"November",
"декември":"December",
"яну":"Jan",
"фев":"Feb",
"мар":"Mar",
"апр":"Apr",
"авг":"Aug",
"сеп":"Sep",
"окт":"Oct",
"ное":"Nov",
"дек":"Dec",
"пн":"Mon",
"вт":"Tue",
"ср":"Wed",
"чт":"Thu",
"пт":"Fri",
"сб":"Sat",
"нд":"Sun",
"пон":"Mon",
"вто":"Tue",
"сря":"Wed",
"чет":"Thu",
"пет":"Fri",
"съб":"Sat",
"нед":"Sun",
"{} януари":"{} January",
"{} февруари":"{} February",
"{} март":"{} March",
"{} април":"{} April",
"{} май":"{} May",
"{} юни":"{} June",
"{} юли":"{} July",
"{} август":"{} August",
"{} септември":"{} September",
"{} октомври":"{} October",
"{} ноември":"{} November",
"{} декември":"{} December",
"изчерпан":"sold out",
"{} часа и {} мин":"{} hours and {} min",
"1 час и {} мин":"1 hour and {} min",
"Махни {}":"Remove {}",
"няма часове":"no free times",
"Гръб, врат и рамене, {} мин":"Back, neck and shoulders, {} min",
"Демо":"Demo",
"Среща с":"Meeting with",
"Свободни часове на":"Free times with",
"Махни":"Remove"
};
const html = document.documentElement, q = new URLSearchParams(location.search), want = q.get('lang');
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const write = (v) => { try { localStorage.setItem(KEY, v); return true; } catch { return false; } };
if (want === 'en' || want === 'bg') write(want);
const lang = (want === 'en' || want === 'bg' ? want : read()) === 'en' ? 'en' : 'bg', en = lang === 'en';

function go() {
  const next = en ? 'bg' : 'en', u = new URL(location.href);
  if (write(next)) u.searchParams.delete('lang'); else u.searchParams.set('lang', next);
  if (u.href === location.href || (u.hash && u.pathname + u.search === location.pathname + location.search)) location.reload();
  else location.replace(u.href);
}
// върнат от паметта на браузъра изглед може да е на стария език
addEventListener('pageshow', (e) => { if (e.persisted && read() && read() !== lang) location.reload(); });

/* превод */
const CYR = /[А-Яа-яЁё]/, flat = (s) => s.replace(/[\s\u00a0\u202f]+/g, ' ').trim();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let pats = null;
const memo = new Map();
const low = new Map(Object.keys(D).map((k) => [k.toLowerCase(), D[k]]));
const euro = (s) => s.replace(/(\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+(?:,\d{3}(?!\d))?)(?:[.,](\d{1,2}))?[ \u00a0\u202f]*€/g, (_, a, b) => '€' + a.replace(/[ \u00a0\u202f]/g, ',') + (b ? '.' + b : '')).replace(/(\d),(\d{1,2})(?!\d)/g, '$1.$2');
function look(s, deep) {
  if (Object.hasOwn(D, s)) return D[s];
  if (!CYR.test(s)) return euro(s);
  const l = low.get(s.toLowerCase());
  if (l) return s === s.toLowerCase() && !/^(January|February|March|April|May|June|July|August|September|October|November|December|(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|BIAB|French)\b/.test(l) && !/^[A-Z][A-Z]/.test(l) ? l[0].toLowerCase() + l.slice(1) : l[0].toUpperCase() + l.slice(1);
  pats ||= Object.keys(D).filter((k) => k.includes('{}')).sort((a, b) => b.length - a.length)
    .map((k) => [new RegExp('^' + k.split('{}').map(esc).join('(.*?)') + '$'), D[k]]);
  if (deep < 4) for (const [re, out] of pats) {
    const m = s.match(re); if (!m) continue;
    const got = m.slice(1).map((c) => (c.trim() ? c.replace(c.trim(), () => look(c.trim(), deep + 1) ?? c.trim()) : c));
    if (got.some((g) => CYR.test(g))) continue;
    let i = 0; return euro(out.replace(/\{\}/g, () => got[i++]));
  }
  // съставен текст: превежда частите между запетаи, точки и тирета
  for (const sep of [/(\. )/, /( · )/, /(: )/, /(, )/, /( [–+×/] )/, /( \()/]) {
    const p = s.split(sep); if (p.length < 3) continue;
    const got = p.map((x, i) => (i % 2 || !x ? x : look(x, deep + 1)));
    if (!got.includes(null)) return got.join('');
  }
  let m = s.match(/^(.*?)([.,:;!?)…]+)$/); if (m && m[1]) { const g = look(m[1], deep + 1); if (g !== null) return g + m[2]; }
  m = s.match(/^([\d.,:–+×%#№ €-]+)(\D.*)$/); if (m && m[2] !== s) { const g = look(m[2].trim(), deep + 1); if (g !== null) return euro(m[1]).trimEnd() + ' ' + g; }
  return null;
}
function tr(s) {
  if (!s || (!CYR.test(s) && !/€|\d,\d{1,2}(?!\d)/.test(s))) return s;
  if (memo.has(s)) return memo.get(s);
  const k = flat(s), r = look(k, 0), lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0];
  const out = r === null ? s : (lead && ' ') + r + (tail && ' ');
  if (memo.size > 4000) memo.clear();
  memo.set(s, out); return out;
}
const ATTR = ['alt', 'aria-label', 'placeholder', 'title', 'aria-valuetext', 'aria-roledescription', 'content', 'label', 'data-label', 'data-n'];
const SKIP = /^(SCRIPT|STYLE|NOSCRIPT)$/;
const wait = new Set();
const unfinished = (n) => { if (document.readyState !== 'loading') return false; for (let x = n; x && x !== html; x = x.parentNode) if (x.nextSibling) return false; return true; };
// останалият български текст (логото) пази българската форма на буквите
function keep(p, v) { if (CYR.test(v) && !p.closest('[lang=bg]')) { p.setAttribute('lang', 'bg'); p.dataset.bgText = 1; } }
function text(n) {
  const p = n.parentNode; if (!p || SKIP.test(p.nodeName) || p.className === 'lang-sw') return;
  if (unfinished(n)) return void wait.add(n);   // текстът още се чете от файла
  const v = n.data, at = AT.find(([s, w]) => w === flat(v) && p.matches(s)), t = at ? at[2] : tr(v); if (t === v) return keep(p, v);
  if (flat(v).toLowerCase() === NAME && p.closest('.logo,.brand,.home,.lg,.tab,.foot-logo,.wordmark')) return keep(p, v);   // логото остава същото
  if (p.nodeName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', flat(v));
  if (p.dataset?.bgText) { delete p.dataset.bgText; p.removeAttribute('lang'); }
  n.data = t;
}
function attrs(e) { for (const a of ATTR) { const v = e.getAttribute?.(a); if (v) { const t = tr(v); if (t !== v) e.setAttribute(a, t); } } }
function walk(n) {
  if (n.nodeType === 3) return text(n);
  if (n.nodeType !== 1 && n.nodeType !== 11) return;
  if (SKIP.test(n.nodeName)) return n.nodeType === 1 && attrs(n);
  attrs(n); if (n.nodeName === 'TEMPLATE') walk(n.content);
  for (let c = n.firstChild; c; c = c.nextSibling) walk(c);
}
if (en) {
  html.lang = 'en';
  const box = HTMLTextAreaElement.prototype, val = Object.getOwnPropertyDescriptor(box, 'value');
  Object.defineProperty(box, 'value', { ...val, set(v) { val.set.call(this, tr(String(v))); } });
  const swap = (l) => (l === undefined || /^bg/i.test(String(l)) ? 'en-GB' : l);
  for (const [C, names] of [[Date, ['toLocaleString', 'toLocaleDateString', 'toLocaleTimeString']], [Number, ['toLocaleString']]])
    for (const k of names) { const f = C.prototype[k]; C.prototype[k] = function (l, o) { return f.call(this, swap(l), o); }; }
  for (const k of ['DateTimeFormat', 'NumberFormat', 'PluralRules']) Intl[k] = new Proxy(Intl[k], { construct: (T, [l, o]) => new T(swap(l), o), apply: (T, _, [l, o]) => T(swap(l), o) });
  // изтеглените файлове (календар, таблица) също са на английски
  const B = window.Blob, cell = (s) => s.split(';').map((c) => tr(c)).join(';');
  const file = (s) => s.replace(/\r?\n[ \t]/g, '').split(/(\r?\n)/).map((l) => { if (!CYR.test(l)) return l; const w = tr(l); if (w !== l) return w; const m = l.match(/^([A-Z-]+(?:;[^:]*)?:)(.*)$/); return m ? m[1] + tr(m[2].replace(/\\([,;])/g, '$1')).replace(/([,;])/g, '\\$1') : cell(l); }).map((l) => (/^[A-Z-]+[:;]/.test(l) ? l.replace(/(.{70})(?=.)/g, '$1\r\n ') : l)).join('');
  window.Blob = new Proxy(B, { construct: (T, [parts, o]) => new T(/calendar|csv/.test(o?.type || '') ? parts.map((x) => (typeof x === 'string' ? file(x) : x)) : parts, o) });
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'characterData') text(m.target);
      else if (m.type === 'attributes') { const v = m.target.getAttribute(m.attributeName); if (v) { const t = tr(v); if (t !== v) m.target.setAttribute(m.attributeName, t); } }
      else for (const n of m.addedNodes) walk(n);
    }
    if (wait.size) { const w = [...wait]; wait.clear(); w.forEach(text); }
  }).observe(document, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
  document.addEventListener('DOMContentLoaded', () => { wait.clear(); walk(html); });
}

/* бутонът в горната лента */
const css = document.createElement('style');
css.textContent = `:root button.lang-sw.lang-sw{all:unset;box-sizing:border-box;position:relative;flex:none;display:inline-grid;place-items:center;min-width:44px;min-height:44px;padding:0 4px;color:inherit;font:inherit;font-size:14px;font-weight:600;line-height:1;letter-spacing:.02em;text-transform:none;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
button.lang-sw.lang-sw::before{content:"";position:absolute;inset:5px 1px;border:1px solid currentColor;border-radius:99px;opacity:.38;transition:opacity .2s}
button.lang-sw.lang-sw:active{transform:scale(.96)}
button.lang-sw.lang-sw:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:99px}
@media (hover:hover) and (pointer:fine){button.lang-sw.lang-sw:hover::before{opacity:1}}
@media (max-width:374px){:root button.lang-sw.lang-sw{min-width:36px;padding:0}button.lang-sw.lang-sw::before{inset:6px 0}button.lang-sw.lang-sw::after{content:"";position:absolute;inset:0 -4px}}
`;
document.head.append(css);
function put() {
  for (const [sel, where] of ANCHORS) for (const a of document.querySelectorAll(sel)) {
    if (a.closest('header,nav')?.querySelector('.lang-sw') || (where === 'prepend' || where === 'append' ? a : a.parentNode).querySelector(':scope > .lang-sw')) continue;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lang-sw'; b.textContent = en ? 'БГ' : 'EN'; b.lang = en ? 'bg' : 'en';
    b.setAttribute('aria-label', en ? 'Български' : 'English'); b.onclick = go;
    a[where](b);
  }
}
new MutationObserver(put).observe(document, { subtree: true, childList: true });
document.addEventListener('DOMContentLoaded', put);
})();
