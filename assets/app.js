(() => {
  const WA_NUMBER = "36202959999";
  const imageFile = (name) => name?.startsWith("menu-transparent/") && name.endsWith(".png") ? name.replace("menu-transparent/", "sushi-web/").replace(/\.png$/, ".webp") : name;
  const IMG = (original) => { const name = imageFile(original); return `assets/img/${(/\.[a-z0-9]+$/i.test(name) ? name : `${name}.webp`).split("/").map(encodeURIComponent).join("/")}`; };
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const T = {
    hu: {
      "hero.kicker": "Egy kis Vietnám Budapesten", "hero.headline": "Gyere éhesen.<br>Maradj még.", "hero.note": "Nagy tál.<br>Nagy étvágy.",
      "share.kicker": "Az asztal közepére", "share.title": "Jó társaság.<br>Kedvenc falatok.", "share.sub": "Maki, nigiri, tempura tekercsek és sushi szettek. Válasszatok pár kedvencet, és legyen az estéből közös élmény.", "share.cta": "Sushi és szettek", "share.note": "Lazacos-avokádós tempura tekercs · S5-A · 10 db",
      "drinks.sub": "Vietnámi phin kávé, krémes matcha, gyümölcsös italok és koktélok. Egy jó ok, hogy maradj még.", "drinks.cta": "Találd meg az italod", "drinks.list": "A teljes itallap",
      "space.cta": "Erre találod az asztalod", "space.detail": "Egy kis darab Vietnám.",
      "menu.full": "A teljes étlap", "menu.search": "Étel keresése", "menu.empty": "Nincs találat. Próbálj másik ételt vagy szűrőt.",
      "find.bowls": "Melengető tálak", "find.rolls": "Friss és ropogós tekercsek", "find.mains": "A következő kedvenced", "find.sushi": "Jöhet egy kis sushi", "find.sweet": "Valami édes a végére",
      "visit.title": "Félreteszünk<br>egy helyet.", "visit.sub": "Gyors ebéd, baráti találkozó vagy közös vacsora. Mondd el, mikor érkeznél.",
      "booking.kicker": "Tervezz egy kis kikapcsolódást", "booking.date": "Dátum", "booking.time": "Időpont", "booking.guests": "Létszám", "booking.name": "Neved", "booking.submit": "Tovább a WhatsAppra", "booking.note": "Ezzel előkészíted a foglalási kérésed. Az asztalt WhatsAppon igazoljuk vissza.",
      "wa.bookFilled": "Szia! Szeretnék asztalt foglalni a Ms. Asia-ban.\nDátum: {date}\nIdőpont: {time}\nLétszám: {guests}\nNév: {name}",
      "nav.signature": "Kedvencek", "nav.menu": "Étlap", "nav.drinks": "Italok", "nav.space": "Hangulat", "nav.visit": "Elérhetőség",
      "cta.bookShort": "Foglalás", "cta.book": "Asztalfoglalás WhatsAppon", "cta.menu": "Nézd meg az étlapot",
      "cta.order": "Rendelés elvitelre", "cta.orderThis": "Rendelem",
      "hero.eyebrow": "Budapest · VIII. kerület · Déri Miksa u. 3",
      "hero.t1": "Vietnámi lélek.", "hero.t2": "Minden tálban.",
      "hero.scribble": "Szürcsölj. Roppants. Ismételd.",
      "hero.lead": "Egy nagy tál otthonos íz. Egy asztalnyi kedvenc. A jó dolgokat megéri megosztani.",
      "hero.bowlLink": "Fedezd fel ↗",
      "story.P1": "Az első kanál", "story.D3": "Hallod, ahogy roppan?", "story.D11": "Az édes ráadás",
      "taste.P1": "Forró leves, marhahús és friss zöldfűszerek. Merülj el az ízekben.", "taste.D3": "Aranyszínű, ropogós tekercsek garnélával, sertéshússal és mártogatóssal.", "taste.D11": "Szezámmagos burok, édes mungóbabos töltelék. Még egy falat?",
      "hero.hours": "Minden nap 11:00–21:00", "hero.pho": "Különleges phở · egy nagy tál boldogság",
      "hero.sweetKicker": "Hagyj helyet az édesnek.", "hero.sweet": "Szezámgolyók",
      "hero.discover": "Kövesd az étvágyad",
      "flavour.line": "Egy kis Vietnám. Rengeteg íz.",
      "flavour.one": "Gőzölgő levesek", "flavour.two": "Ropogós falatok", "flavour.three": "Édes befejezés",
      "sig.kicker": "Három igazán jó ok", "sig.title": "Még egy<br>falat.",
      "sig.sub": "Egy nagy tál phở, valami ropogós és egy édes ráadás. Találd meg a kedvenc párosításod.",
      "menu.kicker": "Kövesd az étvágyad", "menu.title": "Mire vágysz<br>most?",
      "menu.sub": "Koppints egy fogásra a részletekért, és rendeld meg egy üzenettel WhatsAppon.",
      "menu.demo": "Bemutató étlap – az ételek neve és ára tájékoztató jellegű.",
      "f.all": "Mind", "f.v": "Vega", "f.s": "Csípős",
      "drinks.kicker": "Maradj még egy kicsit", "drinks.title": "Még egy<br>korty.", "drinks.peach": "Barackos jeges tea",
      "space.kicker": "Foglalj helyet", "space.title": "Egy kis sarok.<br>Nagy szeretettel.",
      "space.sub": "Meleg fények, fa burkolat, rizskalászok és nón lá – gyere be egy gyors ebédre vagy egy hosszú vacsorára.",
      "band.title": "Éhes vagy? Írj nekünk!", "band.sub": "Asztalfoglalás és elvitelre rendelés egyszerűen, WhatsAppon.",
      "visit.kicker": "Látogass el hozzánk", "visit.addr": "Cím", "visit.hours": "Nyitvatartás", "visit.days": "Hétfő – Vasárnap",
      "visit.phone": "Telefon", "visit.route": "Útvonaltervezés", "footer.top": "Vissza az elejére ↑",
      open: "Most nyitva", closed: "Most zárva", "new": "Új!", "photo.pending": "Fotó hamarosan", "size": "Méret", items: "fogás", top: "Kedvenc",
      "wa.book": "Szia! Szeretnék asztalt foglalni a Ms. Asia-ban.\nDátum: \nIdőpont: \nLétszám: \nNév: ",
      "wa.order": "Szia! Szeretnék elvitelre rendelni a Ms. Asia-ból:\n- \nÁtvétel időpontja: \nNév: ",
      "wa.item": "Szia! Szeretném megrendelni: {name} ({price}).\nÁtvétel / érkezés időpontja: \nNév: ",
    },
    en: {
      "hero.kicker": "A little Vietnam in Budapest", "hero.headline": "Come hungry.<br>Stay a little.", "hero.note": "Big bowl.<br>Bigger appetite.",
      "share.kicker": "For the middle of the table", "share.title": "Your people.<br>Your kind of feast.", "share.sub": "Maki, nigiri, tempura rolls and sushi sets. Pick a few favourites and make an evening of it.", "share.cta": "Explore sushi & sets", "share.note": "Salmon and avocado tempura roll · S5-A · 10 pieces",
      "drinks.sub": "Vietnamese phin coffee, creamy matcha, fruit drinks and cocktails. A good excuse to stay.", "drinks.cta": "Find your drink", "drinks.list": "The drinks menu",
      "space.cta": "Your table is this way", "space.detail": "A little piece of Vietnam.",
      "menu.full": "The full menu", "menu.search": "Search dishes", "menu.empty": "No matches. Try another dish or filter.",
      "find.bowls": "Soul-warming bowls", "find.rolls": "Fresh & crispy rolls", "find.mains": "Your next favourite", "find.sushi": "Roll with it", "find.sweet": "A sweet little finish",
      "visit.title": "We'll save<br>you a seat.", "visit.sub": "A quick lunch, a catch-up, a table for your favourite people. Tell us when you're coming.",
      "booking.kicker": "Make a little plan", "booking.date": "Date", "booking.time": "Time", "booking.guests": "People", "booking.name": "Your name", "booking.submit": "Continue on WhatsApp", "booking.note": "This prepares your booking request. We'll confirm your table on WhatsApp.",
      "wa.bookFilled": "Hi! I'd like to book a table at Ms. Asia.\nDate: {date}\nTime: {time}\nGuests: {guests}\nName: {name}",
      "nav.signature": "Favourites", "nav.menu": "Menu", "nav.drinks": "Drinks", "nav.space": "Our place", "nav.visit": "Visit",
      "cta.bookShort": "Book", "cta.book": "Book a table on WhatsApp", "cta.menu": "Explore the menu",
      "cta.order": "Order takeaway", "cta.orderThis": "Order this",
      "hero.eyebrow": "Budapest · District VIII · Déri Miksa u. 3",
      "hero.t1": "Vietnamese comfort.", "hero.t2": "By the bowl.",
      "hero.scribble": "Slurp. Crunch. Repeat.",
      "hero.lead": "A big bowl of comfort. A table full of favourites. Good things are better shared.",
      "hero.bowlLink": "Meet your bowl ↗",
      "story.P1": "The first spoonful", "story.D3": "Hear that crunch?", "story.D11": "A little sweet finish",
      "taste.P1": "Hot broth, beef and fresh herbs. Go on. Get closer.", "taste.D3": "Golden shrimp and pork spring rolls, a crisp shell and a dip worth coming back for.", "taste.D11": "A sesame shell. A sweet mung bean centre. Always room for one more.",
      "hero.hours": "Every day 11:00–21:00", "hero.pho": "Special phở · a big bowl of happiness",
      "hero.sweetKicker": "Save room for sweet.", "hero.sweet": "Golden sesame balls",
      "hero.discover": "Follow your appetite",
      "flavour.line": "A little Vietnam. A lot of flavour.",
      "flavour.one": "Steaming bowls", "flavour.two": "Crispy bites", "flavour.three": "Sweet endings",
      "sig.kicker": "Three very good reasons", "sig.title": "One more<br>bite.",
      "sig.sub": "A big bowl of phở, something crispy and a little sweet finish. Find your kind of feast.",
      "menu.kicker": "Follow your appetite", "menu.title": "What are you<br>craving?",
      "menu.sub": "Tap a dish for details and order it with one WhatsApp message.",
      "menu.demo": "Demo menu – dish names and prices are indicative.",
      "f.all": "All", "f.v": "Veggie", "f.s": "Spicy",
      "drinks.kicker": "Make it a little longer", "drinks.title": "One more<br>sip.", "drinks.peach": "Peach iced tea",
      "space.kicker": "Pull up a chair", "space.title": "A little corner.<br>A whole lot of welcome.",
      "space.sub": "Warm lights, wooden walls, rice stalks and nón lá hats – drop in for a quick lunch or a long dinner.",
      "band.title": "Hungry? Message us!", "band.sub": "Table bookings and takeaway orders – simply on WhatsApp.",
      "visit.kicker": "Come and see us", "visit.addr": "Address", "visit.hours": "Opening hours", "visit.days": "Monday – Sunday",
      "visit.phone": "Phone", "visit.route": "Get directions", "footer.top": "Back to top ↑",
      open: "Open now", closed: "Closed now", "new": "New!", "photo.pending": "Photo coming soon", "size": "Size", items: "dishes", top: "Favourite",
      "wa.book": "Hi! I'd like to book a table at Ms. Asia.\nDate: \nTime: \nGuests: \nName: ",
      "wa.order": "Hi! I'd like to order takeaway from Ms. Asia:\n- \nPick-up time: \nName: ",
      "wa.item": "Hi! I'd like to order: {name} ({price}).\nPick-up / arrival time: \nName: ",
    },
  };

  Object.assign(T.en, {
    "hero.kicker": "Vietnamese soul. Asian appetite.", "hero.headline": "Hot bowls.<br> Bold rolls.",
    "hero.lead": "Rich broth. Fresh herbs. That first unforgettable bite.", "hero.discover": "Follow the flavour", "cta.bookShort": "Book a table",
    "flavour.one": "Slow broth", "flavour.two": "Loud crunch", "flavour.three": "Fresh rolls",
    "sig.kicker": "Made to make you hungry", "sig.title": "Go on.<br>Get closer.", "sig.sub": "The steam. The crunch. The freshness. Find the bite you came for.",
    "story.P1": "Deep flavour.<br>Every spoonful.", "story.D3": "Golden outside.<br>Gone in a bite.", "story.S5-A": "Fresh meets<br>fire.",
    "taste.S5-A": "Salmon, avocado and a golden tempura crunch. Ten pieces, made fresh to order.",
    "share.title": "Good taste.<br>Better shared.", "drinks.title": "Sip.<br>Stay awhile.", "space.title": "The lights are warm.<br>The table is yours.",
    "space.sub": "Golden light. Dark wood. A little corner of Vietnam, right here in Budapest.",
    "motion.pause": "Pause motion", "motion.play": "Play motion"
  });
  Object.assign(T.hu, {
    "hero.kicker": "Vietnámi lélek. Ázsiai ízek.", "hero.headline": "Forró levesek.<br> Merész tekercsek.",
    "hero.lead": "Gazdag alaplé. Friss zöldfűszerek. Egy felejthetetlen első falat.", "hero.discover": "Kövesd az ízeket",
    "flavour.one": "Lassan főtt alaplé", "flavour.two": "Ropogós falatok", "flavour.three": "Friss tekercsek",
    "sig.kicker": "Étvágygerjesztő kedvencek", "sig.title": "Gyere.<br>Kóstolj bele.", "sig.sub": "Forró leves, ropogós falatok, friss ízek. Találd meg a kedvenced.",
    "story.P1": "Gazdag ízek.<br>Minden kanálban.", "story.D3": "Aranyszínű.<br>Ellenállhatatlan.", "story.S5-A": "Friss ízek.<br>Ropogós bunda.",
    "taste.S5-A": "Lazac, avokádó és aranyszínű tempura. Tíz falat, frissen készítve.",
    "share.title": "Jó ízek.<br>Együtt még jobb.", "drinks.title": "Kortyolj.<br>Maradj még.", "space.title": "Meleg fények.<br>A te asztalod.",
    "space.sub": "Aranyló fények. Sötét fa. Egy kis Vietnám, Budapest szívében.",
    "motion.pause": "Animáció szünet", "motion.play": "Animáció indít"
  });

  Object.assign(T.en, {
    "story.B2": "Bold broth.<br>A little heat.", "taste.B2": "Spicy beef noodle soup with rice noodles, fresh herbs and chili. One spoonful and you're in.",
    "story.B1": "Straight<br>from Hanoi.", "taste.B1": "Grilled pork in sweet and sour fish sauce, with rice noodles and a basket of fresh salad.",
    "story.C9": "Beef, rice.<br>Full of flavour.", "taste.C9": "White rice with beef, vegetables and a sprinkle of sesame.",
    "story.D11": "Save room<br>for sweet.",
    "allergens.drinks": "For drink ingredients and allergens, please ask our staff before ordering.",
    "allergens.listed": "Allergen notes from menu",
    "allergens.menu1": "Menu 1 · Main dishes", "allergens.menu2": "Menu 2 · Sushi",
    "allergens.view": "View allergen table", "allergens.dish": "Dish",
    "allergens.reference": "General reference · 14 allergen groups",
    "allergens.partial": "These notes cover the listed ingredients only. Please ask our staff about other ingredients and allergens before ordering.",
    "allergens.sushi": "Sushi may contain fish, shellfish, soy, sesame, gluten and egg. Please tell us about any allergy before you order.",
    "allergens": "Allergens", "allergens.none": "Please ask our staff about this dish’s ingredients and allergens before ordering.",
    "allergens.note": "General allergen reference. Please tell us about any allergy before you order and ask our staff about ingredients.",
    "cart.add": "Add to order", "cart.added": "Added", "cart.title": "Your order", "cart.view": "View order",
    "cart.review": "Check your dishes, then send the order to us on WhatsApp.",
    "cart.empty": "Your order is empty. Tap + next to a dish to add it.",
    "cart.note": "Allergies or notes for the kitchen", "cart.notePh": "e.g. peanut allergy, no chili, no coriander…",
    "cart.total": "Total", "cart.send": "Confirm & send on WhatsApp", "cart.clear": "Clear order", "cart.less": "One less", "cart.more": "One more",
    "wa.cart": "Hi! I'd like to order from Ms. Asia:\n{items}\nTotal: {total}\nAllergies / notes: {note}\nPick-up / arrival time: \nName: "
  });
  Object.assign(T.hu, {
    "story.B2": "Gazdag leves.<br>Egy csipet tűz.", "taste.B2": "Csípős marhahúsos leves rizstésztával, friss zöldfűszerekkel és chilivel.",
    "story.B1": "Egyenesen<br>Hanoiból.", "taste.B1": "Grillezett sertéshús édes-savanyú halmártással, rizstésztával és friss salátával.",
    "story.C9": "Marhahús, rizs.<br>Tele ízzel.", "taste.C9": "Fehér rizs marhahússal, zöldségekkel és egy csipet szezámmal.",
    "story.D11": "Hagyj helyet<br>az édesnek.",
    "allergens.drinks": "Kérjük, rendelés előtt érdeklődjön munkatársainknál az italok összetevőiről és allergénjeiről.",
    "allergens.listed": "Az étlapon jelölt allergének",
    "allergens.menu1": "1. étlap · Főételek", "allergens.menu2": "2. étlap · Sushi",
    "allergens.view": "Allergéntáblázat megtekintése", "allergens.dish": "Étel",
    "allergens.reference": "Általános tájékoztató · 14 allergéncsoport",
    "allergens.partial": "A megjegyzések csak a felsorolt összetevőkre vonatkoznak. Kérjük, rendelés előtt érdeklődjön munkatársainknál a további összetevőkről és allergénekről.",
    "allergens.sushi": "A sushi halat, rákféléket, szóját, szezámot, glutént és tojást tartalmazhat. Kérjük, rendelés előtt jelezze allergiáit.",
    "allergens": "Allergének", "allergens.none": "Kérjük, rendelés előtt érdeklődjön munkatársainknál az étel összetevőiről és allergénjeiről.",
    "allergens.note": "Általános allergén-tájékoztató. Kérjük, rendelés előtt jelezze allergiáit, és érdeklődjön munkatársainknál az összetevőkről.",
    "cart.add": "Kosárba", "cart.added": "Hozzáadva", "cart.title": "Rendelésed", "cart.view": "Rendelés megtekintése",
    "cart.review": "Ellenőrizd az ételeket, majd küldd el a rendelést WhatsAppon.",
    "cart.empty": "A kosarad üres. Koppints a + gombra egy étel mellett.",
    "cart.note": "Allergia vagy megjegyzés a konyhának", "cart.notePh": "pl. földimogyoró-allergia, chili nélkül, koriander nélkül…",
    "cart.total": "Összesen", "cart.send": "Megerősítés és küldés WhatsAppon", "cart.clear": "Kosár ürítése", "cart.less": "Eggyel kevesebb", "cart.more": "Eggyel több",
    "wa.cart": "Szia! Szeretnék rendelni a Ms. Asia-ból:\n{items}\nÖsszesen: {total}\nAllergia / megjegyzés: {note}\nÁtvétel / érkezés időpontja: \nNév: "
  });

  Object.assign(T.en, { "menu.title": "Our menu", "menu.sub": "Dishes and prices below. Tap + to add a dish to your order, or open Details for sizes and allergens.", "menu.full": "See all {count} dishes", "menu.category": "Choose a category", "menu.allCategories": "All dishes", "menu.details": "Details", "menu.results": "{count} dishes shown", "menu.search": "Search dishes" });
  Object.assign(T.hu, { "menu.title": "Étlapunk", "menu.sub": "Ételek és árak lent. A + gombbal kosárba teheted, a Részletek alatt méret és allergének.", "menu.full": "Mind a {count} étel", "menu.category": "Válassz kategóriát", "menu.allCategories": "Minden étel", "menu.details": "Részletek", "menu.results": "{count} étel látható", "menu.search": "Keresés" });

  T.en["nav.book"] = "Book table";
  T.hu["nav.book"] = "Foglalás";

  let lang = "hu";
  try { lang = localStorage.getItem("msasia-lang") || ""; } catch (e) {}
  if (!["hu", "en"].includes(lang)) lang = (navigator.language || "hu").toLowerCase().startsWith("hu") ? "hu" : "en";
  const t = (k) => T[lang][k] ?? T.hu[k] ?? k;
  const fmt = (n) => new Intl.NumberFormat("hu-HU").format(n) + " Ft";
  const wa = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const name = (it) => it[lang];
  const altName = (it) => it[lang === "hu" ? "en" : "hu"];
  const descriptions = (it) => [it.den]
    .filter(line => line && (!it.pieces || ![it.hu, it.en, it.vi].includes(line)));
  const descriptionHTML = (it) =>
    (it.pieces ? `<p class="dish-portion">${it.pieces} pieces</p>` : "") +
    (it.portionEn ? `<p class="desc">${esc(it.portionEn)}</p>` : "") +
    descriptions(it).map((line, index) => `<p class="desc${index ? " desc-alt" : ""}">${esc(line)}</p>`).join("") +
    (it.imageNote ? `<p class="photo-note">${T.en[`photo.${it.imageNote}`]}</p>` : "");
  const priceText = (it) => it.sizes ? it.sizes.map((s) => `${s.label}: ${fmt(s.price)}`).join(" / ") : fmt(it.price);
  const allItems = window.MENU.flatMap((c) => c.items);
  const TAGS = { v: "🌱" };
  T.en["photo.illustration"] = "Illustration";
  T.en["photo.detail"] = "Tempura salmon and avocado · Part of the set";
  T.hu["bestSeller"] = "Legnépszerűbb";
  T.en["bestSeller"] = "Best seller";
  const sushiInfoHTML = (notes) => `<aside class="sushi-info">${notes.map(it => `<h4>${esc(it.en)}</h4>${descriptionHTML(it)}`).join("")}</aside>`;
  const allergenName = (n) => window.ALLERGENS[n][lang];
  const allergenLine = (it) => it.allergenNote
    ? `<span class="allergens"><strong>${t("allergens")}:</strong> ${esc(it.allergenNote[lang])}</span>`
    : `<span class="allergens"><strong>${t("allergens")}:</strong> ${t("allergens.none")}</span>`;
  const allergenList = (it) => `<div class="allergen-list"><h4>${t(it.allergenNote ? "allergens.listed" : "allergens")}</h4>${it.allergenNote
    ? `<p>${esc(it.allergenNote[lang])}</p><p>${t("allergens.partial")}</p>`
    : `<p>${t("allergens.none")}</p>`}</div>`;

  /* ---------- Render ---------- */
  function renderSignature() {
    const picks = ["B1", "B2", "D11", "C9"]
      .map((id) => allItems.find((i) => i.id === id)).filter(Boolean);
    $("#sigGrid").innerHTML = picks.map((it, index) => `
      <button class="sig reveal" type="button" data-dish="${it.id}">
        <img src="${IMG(it.img)}" alt="${esc(name(it))}" loading="lazy">
        <span class="sig-number">0${index + 1}</span>
        <span class="sig-body">
          <span><span class="story-kicker">${it.id} · ${esc(name(it))}</span><h3>${t(`story.${it.id}`)}</h3><span class="taste-copy">${t(`taste.${it.id}`)}</span><span class="story-action">${t("cta.orderThis")} ↗</span></span>
          ${allergenLine(it)}<span class="price-pill">${priceText(it)}</span>${it.imageNote ? `<span class="photo-note">${T.en[`photo.${it.imageNote}`]}</span>` : ""}
        </span>
      </button>`).join("");
  }

  function renderMenu() {
    $("#menuCategory").innerHTML = `<option value="all">${t("menu.allCategories")} · ${allItems.length}</option>` + window.MENU.map(c => `<option value="${c.id}">${esc(c[lang])} · ${c.items.length}</option>`).join("");
    $("#menuCategory").value = category;

    $("#menuBody").innerHTML = window.MENU.map((c) => `
      <section class="cat" id="cat-${c.id}" data-cat="${c.id}">
        ${c.id === "sushi-maki" ? sushiInfoHTML(window.SUSHI_INFO.slice(0, 1)) : ""}
        <div class="cat-head">
          <span class="cat-icon" aria-hidden="true">${c.icon}</span>
          <h3>${esc(c[lang])}</h3><span class="rule"></span>
          <span class="count">${c.items.length} ${t("items")}</span>
        </div>
        ${c.sushi ? `<div class="cat-description">${descriptionHTML(c)}</div>` : ""}
        <div class="grid">
          ${c.items.map((it) => `
            <article class="card${it.img ? "" : " card-no-photo"}" data-dish="${it.id}" data-tags="${it.tags.join(" ")}" data-search="${esc([it.id, it.hu, it.en, it.vi, it.den].join(" ").toLowerCase())}">
              <span class="card-img${it.img ? " has-photo" : ""}">
                ${it.img ? `<img src="${IMG(it.img)}" alt="${esc(name(it))}" loading="lazy">` : `<span class="photo-pending">${t("photo.pending")}</span>`}
                <span class="card-tags">${it.tags.filter((g) => TAGS[g]).map((g) => `<span class="badge">${TAGS[g]}</span>`).join("")}</span>
              </span>
              <span class="card-body">
                <p class="vi">${it.id}</p>
                <h4>${it.isNew ? `<span class="new-dish">${t("new")}</span> ` : ""}${esc(name(it))}</h4>
                ${it.bestSeller ? `<p class="best-seller">★ ${t("bestSeller")}</p>` : ""}
                ${altName(it) !== name(it) ? `<p class="dish-alt">${esc(altName(it))}</p>` : ""}
                ${descriptionHTML(it)}
                ${allergenLine(it)}
                <span class="card-foot"><span class="price">${priceText(it)}</span><span class="card-actions"><button class="dish-details" type="button">${t("menu.details")} <span aria-hidden="true">↗</span></button><button class="add-dish" type="button" data-add="${it.id}" aria-label="${esc(`${t("cart.add")}: ${name(it)}`)}">+</button></span></span>
              </span>
            </article>`).join("")}
        </div>
        ${c.id === "sushi-sets" ? sushiInfoHTML(window.SUSHI_INFO.slice(1)) : ""}
      </section>`).join("");
    $("#menuAllergenTables").innerHTML = [false, true].map(sushi => {
      const items = window.MENU.filter(c => Boolean(c.sushi) === sushi).flatMap(c => c.items);
      const title = t(sushi ? "allergens.menu2" : "allergens.menu1");
      return `<article class="menu-allergen-panel" id="allergens-menu${sushi ? 2 : 1}" data-allergen-menu="${sushi ? 2 : 1}">
        <h3>${title}</h3><p>${t("allergens.partial")}</p>
        ${sushi ? `<p>${t("allergens.sushi")}</p>` : ""}
        <div class="allergen-key"><h4>${t("allergens.reference")}</h4><ol>${Object.keys(window.ALLERGENS).map(n => `<li>${esc(allergenName(n))}</li>`).join("")}</ol></div>
        <details><summary>${t("allergens.view")}</summary>
          <table><caption>${title} · ${t("allergens.listed")}</caption>
            <thead><tr><th scope="col">${t("allergens.dish")}</th><th scope="col">${t("allergens")}</th></tr></thead>
            <tbody>${items.map(it => `<tr data-allergen-dish="${it.id}"><th scope="row">${it.id} · ${esc(name(it))}</th><td>${it.allergenNote ? esc(it.allergenNote[lang]) : t("allergens.none")}</td></tr>`).join("")}</tbody>
          </table>
        </details>
      </article>`;
    }).join("");
    applyFilter();
  }

  function renderDrinks() {
    const other = lang === "hu" ? "en" : "hu";
    $("#drinksGrid").innerHTML = window.DRINKS.groups.map((g) => `
      <div class="dgroup reveal">
        <h3>${esc(g[lang])}</h3>
        <p class="dsub">${esc(g[other])}</p>
        ${g.items.map(([hu, en, p]) => `
          <div class="drow">
            <span class="dn">${esc(hu)}${en && en !== hu ? `<span class="dd">${esc(en)}</span>` : ""}</span>
            <span class="dots"></span><span class="dp">${fmt(p)}</span>
          </div>`).join("")}
      </div>`).join("");
  }

  function applyI18n() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => {
      const v = t(el.dataset.i18n);
      if (v.includes("<br>")) el.innerHTML = v; else el.textContent = v;
    });
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    $$(".js-wa").forEach((a) => { a.href = wa(t(a.dataset.wa === "order" ? "wa.order" : "wa.book")); });
    $("[data-i18n='menu.full']").textContent = t("menu.full").replace("{count}", allItems.length);
    $("#cartNote").placeholder = t("cart.notePh");
    $("#demoNote").hidden = !window.MENU_DEMO;
  }

  function renderAll() {
    applyI18n();
    updateMotionLabel();
    renderSignature();
    renderMenu();
    renderDrinks();
    renderCart();
    updateOpen();
    observeReveal();
  }

  /* ---------- Filter ---------- */
  let filter = "all";
  let category = "pho";
  function applyFilter() {
    const query = $("#menuSearch").value.trim().toLowerCase();
    $$(".card").forEach((c) => c.classList.toggle("is-hidden", (filter !== "all" && !c.dataset.tags.split(" ").includes(filter)) || !c.dataset.search.includes(query)));
    $$(".cat").forEach(section => section.classList.toggle("is-empty", (!query && category !== "all" && section.dataset.cat !== category) || !$(".card:not(.is-hidden)", section)));
    const count = $$(".cat:not(.is-empty) .card:not(.is-hidden)").length;
    $("#menuEmpty").hidden = count > 0;
    $("#menuResults").textContent = t("menu.results").replace("{count}", count);
  }
  $("#menuCategory").addEventListener("change", e => {
    category = e.target.value;
    $("#menuSearch").value = "";
    applyFilter();
  });
  $("#menuSearch").addEventListener("input", applyFilter);
  $$("[data-filter]").forEach((b) => b.addEventListener("click", () => {
    filter = b.dataset.filter;
    $$("[data-filter]").forEach((x) => { x.classList.toggle("is-on", x === b); x.setAttribute("aria-pressed", String(x === b)); });
    applyFilter();
  }));

  /* ---------- Full menu and booking request ---------- */
  document.addEventListener("click", e => {
    const trigger = e.target.closest("[data-menu-category]");
    if (!trigger) return;
    category = trigger.dataset.menuCategory;
    $("#menuCategory").value = category;
    filter = "all";
    $("#menuSearch").value = "";
    $$("[data-filter]").forEach(b => { const on = b.dataset.filter === "all"; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", String(on)); });
    applyFilter();
    $("#menu").scrollIntoView({behavior: motionPaused || motionPreference.matches ? "instant" : "smooth", block: "start"});
  });
  $("#seeDrinks").addEventListener("click", () => { $("#drinkList").open = true; });
  $("#bookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const values = new FormData(e.currentTarget);
    const message = t("wa.bookFilled").replace(/\{(date|time|guests|name)\}/g, (_, key) => values.get(key));
    window.open(wa(message), "_blank", "noopener,noreferrer");
  });

  /* ---------- Modal ---------- */
  const dlg = $("#dish");
  document.addEventListener("click", (e) => {
    const trg = e.target.closest("[data-dish]");
    if (!trg || e.target.closest("[data-add]")) return;
    const it = allItems.find((i) => i.id === trg.dataset.dish);
    if (!it) return;
    $("#dImg").hidden = !it.img;
    if (it.img) { $("#dImg").src = IMG(it.img); $("#dImg").alt = name(it); }
    else $("#dImg").removeAttribute("src");
    $("#dVi").textContent = it.id;
    $("#dName").textContent = `${it.isNew ? T.en.new + " · " : ""}${it.en}`;
    $("#dAlt").textContent = "";
    $("#dDesc").innerHTML = descriptionHTML(it) +
      (it.bestSeller ? `<p class="best-seller">★ ${T.en.bestSeller}</p>` : "") +
      allergenList(it) +
      (it.pieces ? `<div class="sushi-wait">${descriptionHTML(window.SUSHI_INFO[0])}</div>` : "");
    const size = $("#dSize");
    $("#dSizeLabel").hidden = !it.sizes;
    size.innerHTML = (it.sizes || []).map((s) => `<option value="${s.label}">${s.label} - ${fmt(s.price)}</option>`).join("");
    const updateOrder = () => {
      const selected = it.sizes?.find((s) => s.label === size.value);
      const price = selected ? selected.price : it.price;
      $("#dPrice").textContent = fmt(price);
      const dishName = `${it.id} · ${name(it)}${selected ? ` (${selected.label})` : ""}`;
      $("#dOrder").href = wa(t("wa.item").replace("{name}", dishName).replace("{price}", fmt(price)));
      $("#dAdd").dataset.add = it.id;
      $("#dAdd").dataset.size = selected?.label || "";
    };
    size.onchange = updateOrder;
    updateOrder();
    dlg.showModal();
  });
  dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.closest("[data-close]")) dlg.close(); });

  /* ---------- Order basket: collect dishes, confirm, then send one WhatsApp message ---------- */
  let cart = [];
  const cartKey = "msasia-cart-menu-v2";
  try {
    const saved = localStorage.getItem(cartKey);
    cart = JSON.parse(saved ?? localStorage.getItem("msasia-cart")) || [];
    // Keep previously selected dishes when correcting the PDF's B-series codes.
    if (saved === null) cart = cart.map(line => ({ ...line, id: ({ B1: "B2", B2: "B1", B3: "B6" })[line.id] || line.id }));
  } catch (e) {}
  cart = cart.filter((line) => allItems.some((i) => i.id === line.id) && line.qty > 0);
  const cartDlg = $("#cart");
  const lineItem = (line) => allItems.find((i) => i.id === line.id);
  const linePrice = (line) => { const it = lineItem(line); return it.sizes?.find((s) => s.label === line.size)?.price ?? it.price; };
  const cartTotal = () => cart.reduce((sum, line) => sum + linePrice(line) * line.qty, 0);
  const saveCart = () => { try { localStorage.setItem(cartKey, JSON.stringify(cart)); } catch (e) {} };
  function addToCart(id, size) {
    const it = allItems.find((i) => i.id === id);
    if (!it) return;
    size = it.sizes ? (size || it.sizes[0].label) : "";
    const line = cart.find((l) => l.id === id && l.size === size);
    if (line) line.qty++; else cart.push({ id, size, qty: 1 });
    saveCart();
    renderCart();
    const bar = $(".cart-bar");
    bar.classList.remove("is-bumped"); void bar.offsetWidth; bar.classList.add("is-bumped");
  }
  function renderCart() {
    const count = cart.reduce((sum, line) => sum + line.qty, 0);
    $(".cart-bar").hidden = !count;
    $("#cartCount").textContent = count;
    $("#cartBarTotal").textContent = fmt(cartTotal());
    $("#cartEmpty").hidden = count > 0;
    $("#cartSend").disabled = !count;
    $("#cartTotal").textContent = fmt(cartTotal());
    $("#cartLines").innerHTML = cart.map((line, index) => {
      const it = lineItem(line);
      return `<li class="cart-line">
        <span class="cart-name"><small>${it.id}</small>${esc(name(it))}${it.sizes ? ` <select data-line-size="${index}" aria-label="${t("size")}">${it.sizes.map((s) => `<option value="${s.label}"${s.label === line.size ? " selected" : ""}>${s.label}</option>`).join("")}</select>` : ""}</span>
        <span class="cart-qty"><button type="button" data-line-qty="${index}" data-step="-1" aria-label="${t("cart.less")}">−</button><span>${line.qty}</span><button type="button" data-line-qty="${index}" data-step="1" aria-label="${t("cart.more")}">+</button></span>
        <span class="cart-price">${fmt(linePrice(line) * line.qty)}</span>
      </li>`;
    }).join("");
  }
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (!add) return;
    addToCart(add.dataset.add, add.dataset.size);
    if (add.id === "dAdd") { dlg.close(); return; }
    add.classList.add("is-added");
    setTimeout(() => add.classList.remove("is-added"), 900);
  });
  $(".cart-bar").addEventListener("click", () => cartDlg.showModal());
  cartDlg.addEventListener("click", (e) => {
    if (e.target === cartDlg || e.target.closest("[data-close]")) return cartDlg.close();
    const qty = e.target.closest("[data-line-qty]");
    if (qty) {
      const line = cart[qty.dataset.lineQty];
      line.qty += +qty.dataset.step;
      if (line.qty < 1) cart.splice(qty.dataset.lineQty, 1);
    } else if (e.target.closest("#cartClear")) cart = [];
    else return;
    saveCart();
    renderCart();
  });
  cartDlg.addEventListener("change", (e) => {
    const select = e.target.closest("[data-line-size]");
    if (!select) return;
    const line = cart[select.dataset.lineSize];
    const same = cart.find((l) => l !== line && l.id === line.id && l.size === select.value);
    if (same) { same.qty += line.qty; cart.splice(select.dataset.lineSize, 1); } else line.size = select.value;
    saveCart();
    renderCart();
  });
  $("#cartSend").addEventListener("click", () => {
    const items = cart.map((line) => {
      const it = lineItem(line);
      return `- ${line.qty} × ${it.id} · ${name(it)}${line.size ? ` (${line.size})` : ""} – ${fmt(linePrice(line) * line.qty)}`;
    }).join("\n");
    const note = $("#cartNote").value.trim() || "–";
    window.open(wa(t("wa.cart").replace("{items}", items).replace("{total}", fmt(cartTotal())).replace("{note}", note)), "_blank", "noopener,noreferrer");
  });

  /* ---------- Language ---------- */
  $$("[data-lang]").forEach((b) => b.addEventListener("click", () => {
    lang = b.dataset.lang;
    try { localStorage.setItem("msasia-lang", lang); } catch (e) {}
    renderAll();
  }));

  /* ---------- Open now (Budapest time) ---------- */
  function updateOpen() {
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Budapest", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
    const h = +parts.find((p) => p.type === "hour").value, m = +parts.find((p) => p.type === "minute").value;
    const mins = h * 60 + m, isOpen = mins >= 11 * 60 && mins < 21 * 60;
    const b = $("#openBadge");
    b.textContent = isOpen ? t("open") : t("closed");
    b.className = "open-badge " + (isOpen ? "open" : "closed");
  }

  /* Atmospheric motion can be paused independently of the operating-system preference. */
  const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
  let motionPaused = motionPreference.matches;
  const motionButton = $(".motion-toggle");
  function updateMotionLabel() {
    document.body.classList.toggle("motion-paused", motionPaused);
    motionButton.setAttribute("aria-pressed", String(motionPaused));
    $("[data-motion-label]").textContent = t(motionPaused ? "motion.play" : "motion.pause");
    motionButton.firstElementChild.textContent = motionPaused ? "▷" : "Ⅱ";
  }
  motionButton.addEventListener("click", () => { motionPaused = !motionPaused; updateMotionLabel(); onScroll(); });
  motionPreference.addEventListener("change", () => { motionPaused = motionPreference.matches; updateMotionLabel(); onScroll(); });
  const nav = $(".nav"), fab = $(".fab"), hero = $(".hero");
  let scrollFrame = false;
  const onScroll = () => {
    if (scrollFrame) return;
    scrollFrame = true;
    requestAnimationFrame(() => {
      nav.classList.toggle("is-scrolled", scrollY > 40);
      const menuBounds = $("#menu").getBoundingClientRect();
      fab.classList.toggle("is-visible", scrollY > innerHeight * 0.8 && (menuBounds.top >= innerHeight || menuBounds.bottom <= 80));
      hero.style.setProperty("--lift", !motionPaused && !motionPreference.matches ? `${Math.min(scrollY * .12, 90)}px` : "0px");
      scrollFrame = false;
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Hero bowl follows the pointer: gentle parallax plus a warm light over the broth. */
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let pointerFrame = false;
    hero.addEventListener("pointermove", (event) => {
      if (pointerFrame || motionPaused || motionPreference.matches) return;
      pointerFrame = true;
      requestAnimationFrame(() => {
        const box = hero.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width, y = (event.clientY - box.top) / box.height;
        hero.style.setProperty("--mx", (x * 2 - 1).toFixed(3));
        hero.style.setProperty("--my", (y * 2 - 1).toFixed(3));
        hero.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
        hero.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
        pointerFrame = false;
      });
    });
    hero.addEventListener("pointerleave", () => ["--mx", "--my", "--gx", "--gy"].forEach((name) => hero.style.removeProperty(name)));
  }

  /* ---------- Opening: PHỞ window, then a fly-through into the hero ---------- */
  const brand = $("#heroBrand");
  brand.setAttribute("aria-label", brand.textContent);
  brand.innerHTML = [...brand.textContent].map((c, i) => `<span class="ch" aria-hidden="true" style="--i:${i}">${c}</span>`).join("");
  const root = document.documentElement, intro = $(".intro");
  const startHero = () => {
    root.classList.remove("has-intro");
    hero.classList.add("hero-ready");
  };
  const playIntro = async () => {
    if (!root.classList.contains("has-intro") || !intro) { intro?.remove(); return startHero(); }
    intro.classList.add("is-flying");
    await Promise.race([document.fonts.load('100px Caprasimo'), new Promise((r) => setTimeout(r, 700))]);
    const word = $(".intro-word"), w = innerWidth, h = innerHeight;
    word.style.fontSize = "100px";
    const size = Math.min(100 * w * .86 / word.getComputedTextLength(), h * .42);
    word.style.fontSize = `${size}px`;
    const ctx = document.createElement("canvas").getContext("2d");
    ctx.font = `${size}px Caprasimo`;
    const cap = ctx.measureText("M").actualBoundingBoxAscent || size * .7, baseline = h / 2 + cap / 2;
    word.setAttribute("y", baseline);
    // Fly through the full stop of "Ms.Asia": the dot grows until it is the whole screen.
    const ext = word.getExtentOfChar(2), dot = ctx.measureText(".");
    const dotW = dot.actualBoundingBoxRight + dot.actualBoundingBoxLeft;
    const dotH = dot.actualBoundingBoxAscent + dot.actualBoundingBoxDescent;
    const ox = ext.x + (dot.actualBoundingBoxRight - dot.actualBoundingBoxLeft) / 2;
    const oy = baseline - (dot.actualBoundingBoxAscent - dot.actualBoundingBoxDescent) / 2;
    word.style.transformOrigin = `${ox}px ${oy}px`;
    const cover = Math.ceil(Math.hypot(Math.max(ox, w - ox), Math.max(oy, h - oy)) / (Math.min(dotW, dotH) * .35 || 10));
    const fly = word.animate([
      { transform: "scale(.8)", opacity: 0, easing: "cubic-bezier(.16,1,.3,1)" },
      { transform: "scale(1)", opacity: 1, offset: .32, easing: "ease-in-out" },
      { transform: "scale(1.08)", offset: .58, easing: "cubic-bezier(.7,0,.9,.25)" },
      { transform: `scale(${cover})` }
    ], { duration: 2700, fill: "forwards" });
    const skip = () => fly.finish();
    ["pointerdown", "wheel", "keydown", "touchstart"].forEach((type) => addEventListener(type, skip, { once: true, passive: true }));
    setTimeout(() => intro.classList.add("is-leaving"), 1300);
    // The copy starts rising while the last of the zoom is still on screen.
    const reveal = setTimeout(startHero, 2150);
    await fly.finished;
    clearTimeout(reveal);
    intro.remove();
    ["pointerdown", "wheel", "keydown", "touchstart"].forEach((type) => removeEventListener(type, skip));
    startHero();
  };
  if (motionPaused) { intro?.remove(); startHero(); } else playIntro();

  /* ---------- Steam: soft puffs rising off the broth, pushed aside by the pointer ---------- */
  const steam = $(".steam"), sctx = steam.getContext("2d");
  const puff = document.createElement("canvas");
  puff.width = puff.height = 128;
  const pctx = puff.getContext("2d"), grad = pctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(255,246,232,1)");
  grad.addColorStop(.45, "rgba(255,240,222,.35)");
  grad.addColorStop(1, "rgba(255,240,222,0)");
  pctx.fillStyle = grad;
  pctx.fillRect(0, 0, 128, 128);
  let puffs = [], steamOn = false, steamVisible = true, sw = 0, sh = 0, last = 0;
  let emit = { x0: 0, x1: 0, y0: 0, y1: 0 }, pointer = { x: -1e4, y: -1e4 };
  const sizeSteam = () => {
    const box = hero.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    sw = box.width; sh = box.height;
    steam.width = sw * dpr; steam.height = sh * dpr;
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Map the broth surface of the contained bowl image into hero coordinates.
    const img = $(".bowl img"), r = img.getBoundingClientRect();
    const scale = Math.min(r.width / 1600, r.height / 1200), dw = 1600 * scale, dh = 1200 * scale;
    const left = r.left - box.left + (r.width - dw) / 2, top = r.top - box.top + (r.height - dh) / 2;
    emit = { x0: left + dw * .28, x1: left + dw * .75, y0: top + dh * .22, y1: top + dh * .42 };
  };
  const spawn = (fresh) => ({
    x: emit.x0 + Math.random() * (emit.x1 - emit.x0), y: emit.y0 + Math.random() * (emit.y1 - emit.y0),
    vx: (Math.random() - .5) * .2, vy: -(.35 + Math.random() * .6), r: 30 + Math.random() * 50, grow: .45 + Math.random() * .7,
    life: fresh ? 0 : Math.random() * 300, span: 260 + Math.random() * 240, seed: Math.random() * 6.28, a: .07 + Math.random() * .09
  });
  const drawSteam = (now) => {
    if (!steamOn) return;
    const dt = Math.min((now - (last || now)) / 16.7, 3);
    last = now;
    sctx.clearRect(0, 0, sw, sh);
    const max = sw < 640 ? 26 : 55;
    if (puffs.length < max) puffs.push(spawn(true));
    puffs.forEach((p, i) => {
      p.life += dt;
      const t = p.life / p.span;
      if (t >= 1) { puffs[i] = spawn(true); return; }
      p.vx += Math.sin(now * .0006 + p.seed + p.y * .01) * .006 * dt;
      const dx = p.x - pointer.x, dy = p.y - pointer.y, d = Math.hypot(dx, dy);
      if (d < 170 && d > 0) { const f = (1 - d / 170) * .4 * dt; p.vx += dx / d * f; p.vy += dy / d * f * .5; }
      p.vx *= .985; p.vy = p.vy * .99 - .004 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.grow * dt;
      sctx.globalAlpha = p.a * Math.sin(Math.PI * t);
      sctx.drawImage(puff, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
    });
    requestAnimationFrame(drawSteam);
  };
  const setSteam = () => {
    const want = steamVisible && !motionPaused && !motionPreference.matches && !document.hidden;
    if (want === steamOn) return;
    steamOn = want;
    if (want) { last = 0; requestAnimationFrame(drawSteam); } else sctx.clearRect(0, 0, sw, sh);
  };
  sizeSteam();
  puffs = Array.from({ length: sw < 640 ? 14 : 30 }, () => spawn(false));
  let resizeFrame = false;
  addEventListener("resize", () => { if (!resizeFrame) { resizeFrame = true; requestAnimationFrame(() => { sizeSteam(); resizeFrame = false; }); } });
  hero.addEventListener("pointermove", (event) => { const box = hero.getBoundingClientRect(); pointer = { x: event.clientX - box.left, y: event.clientY - box.top }; });
  hero.addEventListener("pointerleave", () => { pointer = { x: -1e4, y: -1e4 }; });
  new IntersectionObserver(([entry]) => { steamVisible = entry.isIntersecting; setSteam(); }).observe(hero);
  document.addEventListener("visibilitychange", setSteam);
  motionButton.addEventListener("click", setSteam);
  motionPreference.addEventListener("change", setSteam);
  setSteam();

  /* ---------- Reveal ---------- */
  let rev;
  function observeReveal() {
    rev?.disconnect();
    rev = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); rev.unobserve(en.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal:not(.in)").forEach((el) => rev.observe(el));

  }

  document.body.classList.add("js-motion");
  renderAll();
  setInterval(updateOpen, 60000);
})();








