/* ============================================================
   NiNi Sushi — ДАННЫЕ МЕНЮ
   ------------------------------------------------------------
   Как пользоваться:
   - id           : номер блюда (= имя файла фото: img/menu/1.jpg и т.д.)
   - cat          : категория верхнего меню-бара
                    "sushi"   = Суши (Нігірі + Гункан)
                    "rolls"   = Роллы (Філадельфія + Spicy Tuna + Дракони + Макі)
                    "drinks"  = Напитки
   - sub          : подгруппа (для заголовков внутри категории)
   - price        : цена продажи в донгах (VND)
   - spicy        : true -> бейдж 🌶 Гострі
   - veg          : true -> бейдж 🥬 Вегетаріанські
   - name / desc  : переводы на 4 языка (ua, ru, en, vn)

   ⚠️ ФОТО: рядом с каждым блюдом в комментарии написано название —
   просто положи правильный снимок под номером id в папку img/menu/
   Имя файла = "<id>.jpg" (расширение не важно, главное чтобы совпадало).
   ============================================================ */

/* ===== Вихідний день: понеділок за часом В'єтнаму (Asia/Ho_Chi_Minh, UTC+07:00) =====
   Поточну дату переводимо в зону В'єтнаму через Intl. Перевіряється один раз
   при завантаженні сторінки. В будь-який інший день ORDERS_BLOCKED = false,
   і банери/плашка лишаються прихованими (hidden), блокувань немає. */
function isVietnamMonday(){
  const wd = new Date().toLocaleDateString('en-US', { timeZone: 'Asia/Ho_Chi_Minh', weekday: 'short' });
  return wd === 'Mon';
}
const ORDERS_BLOCKED = isVietnamMonday();
const MONDAY_MESSAGE = "🍣 Понеділок — вихідний. Замовлення не приймаються. Чекаємо на вас завтра! 🍣";

const MENU = [
  /* ---------- РОЛЛЫ · НОВИНКА ---------- */
  {
    id: 53, cat: "rolls", sub: "new", price: 162000, neu: true, img: "img/menu/53.jpg", // ФОТО: Canada roll (162 000₫ до скидки; общая скидка −15% = 137 700₫)
    name: { ua: "Канада рол", ru: "Канада ролл", en: "Canada roll", vn: "Cuộn Canada" },
    desc: {
      ua: "Вугор, лосось, крем-сир Філадельфія, огірок, теріякі",
      ru: "Угорь, лосось, крем-сыр Филадельфия, огурец, терияки",
      en: "Eel, salmon, Philadelphia cream cheese, cucumber, teriyaki",
      vn: "Lươn, cá hồi, phô mai Philadelphia, dưa leo, sốt teriyaki"
    }
  },
  {
    id: 52, cat: "rolls", sub: "new", price: 199000, neu: true, salePercent: 15, img: "img/menu/52.jpg", // ФОТО: Salmon roll (199 000₫ без скидки, со скидкой −15% = 169 150₫)
    name: { ua: "Рол з лососем", ru: "Ролл с лососем", en: "Salmon roll", vn: "Cuộn cá hồi" },
    desc: {
      ua: "Лосось, крем-сир, авокадо, огірок, ікра ебіко, айсберг, майонез",
      ru: "Лосось, крем-сыр, авокадо, огурец, икра эбико, айсберг, майонез",
      en: "Salmon, cream cheese, avocado, cucumber, ebiko caviar, iceberg lettuce, mayonnaise",
      vn: "Cá hồi, phô mai kem, bơ, dưa leo, trứng cá ebiko, xà lách iceberg, mayonnaise"
    }
  },
  {
    id: 51, cat: "rolls", sub: "new", price: 170000, neu: true, salePercent: 15, img: "img/menu/51.jpg", // ФОТО: Baked Salmon NEW (со скидкой −15% = 144 500₫)
    name: { ua: "Запечений з лососем NEW", ru: "Запечённый с лососем NEW", en: "Baked Salmon NEW", vn: "Cuộn nướng cá hồi NEW" },
    desc: {
      ua: "Лосось, авокадо, крем-сир Філадельфія, сирний мікс (майонез + сир моцарела)",
      ru: "Лосось, авокадо, крем-сыр Филадельфия, сырный микс (майонез + сыр моцарелла)",
      en: "Salmon, avocado, Philadelphia cream cheese, cheese mix (mayonnaise + mozzarella)",
      vn: "Cá hồi, bơ, phô mai Philadelphia, hỗn hợp phô mai (mayonnaise + mozzarella)"
    }
  },
  {
    id: 50, cat: "rolls", sub: "new", price: 230000, neu: true, img: "img/menu/50.jpg", // ФОТО: Baked Crab
    name: { ua: "Запечений з крабом", ru: "Запечённый с крабом", en: "Baked Crab", vn: "Cuộn nướng cua" },
    desc: {
      ua: "Лосось, вугор, авокадо, крем-сир Філадельфія, крабова паличка, сир чедер, ікра ебіко, теріякі",
      ru: "Лосось, угорь, авокадо, крем-сыр Филадельфия, крабовая палочка, сыр чедер, икра эбико, терияки",
      en: "Salmon, eel, avocado, Philadelphia cream cheese, crab stick, cheddar cheese, ebiko caviar, teriyaki",
      vn: "Cá hồi, lươn, bơ, phô mai kem Philadelphia, thanh cua, phô mai Cheddar, trứng cá Ebiko, teriyaki"
    }
  },
  {
    id: 46, cat: "rolls", sub: "new", price: 525000, neu: true, grillOption: true, img: "img/menu/46.jpg", // ФОТО: Сет Філадельфія
    name: { ua: "Сет Філадельфія", ru: "Сет Филадельфия", en: "Philadelphia Set", vn: "Set Philadelphia" },
    desc: {
      ua: "3 рулети: Філа Гриль (лосось, огірок, крем-сир), Філа Вугор (вугор, огірок, авокадо, крем-сир), Філа Макс (вугор, лосось, авокадо, крем-сир, тобіко)",
      ru: "3 ролла: Фила Гриль (лосось, огурец, крем-сыр), Фила Угорь (угорь, огурец, авокадо, крем-сыр), Фила Макс (угорь, лосось, авокадо, крем-сыр, тобико)",
      en: "3 rolls: Philadelphia Grill (salmon, cucumber, cream cheese), Philadelphia Eel (eel, cucumber, avocado, cream cheese), Philadelphia Max (eel, salmon, avocado, cream cheese, tobiko)",
      vn: "3 loại cuốn: Philadelphia Grill (cá hồi, dưa leo, phô mai kem), Philadelphia Lươn (lươn, dưa leo, bơ, phô mai kem), Philadelphia Max (lươn, cá hồi, bơ, phô mai kem, tobiko)"
    }
  },
  {
    id: 47, cat: "rolls", sub: "new", price: 207000, neu: true, grillOption: true, img: "img/menu/47.jpg", // ФОТО: Філадельфія мікс
    name: { ua: "Філадельфія мікс", ru: "Филадельфия микс", en: "Philadelphia Mix", vn: "Philadelphia Mix" },
    desc: {
      ua: "Лосось, вугор, норі, крем-сир Філадельфія, огірок",
      ru: "Лосось, угорь, нори, крем-сыр Филадельфия, огурец",
      en: "Salmon, eel, nori, Philadelphia cream cheese, cucumber",
      vn: "Cá hồi, lươn, rong biển, phô mai kem Philadelphia, dưa leo"
    }
  },
  {
    id: 48, cat: "rolls", sub: "new", price: 225000, neu: true, grillOption: true, img: "img/menu/48.jpg", // ФОТО: Філадельфія з креветкою
    name: { ua: "Філадельфія з креветкою", ru: "Филадельфия с креветкой", en: "Philadelphia Shrimp", vn: "Philadelphia tôm" },
    desc: {
      ua: "Лосось, норі, рис, огірок, креветка, крем-сир",
      ru: "Лосось, нори, рис, огурец, креветка, крем-сыр",
      en: "Salmon, nori, rice, cucumber, shrimp, cream cheese",
      vn: "Cá hồi, rong biển, cơm, dưa leo, tôm, phô mai kem"
    }
  },
  {
    id: 49, cat: "rolls", sub: "new", price: 210000, neu: true, img: "img/menu/49.jpg", // ФОТО: Сет Гункан
    name: { ua: "Сет Гункан", ru: "Сет Гункан", en: "Gunkan Set", vn: "Set Gunkan" },
    desc: {
      ua: "8 шт: 4 Гункан Лосось, 4 Гункан Вугор, рис",
      ru: "8 шт: 4 Гункан Лосось, 4 Гункан Угорь, рис",
      en: "8 pcs: 4 Gunkan Salmon, 4 Gunkan Eel, rice",
      vn: "8 miếng: 4 Gunkan cá hồi, 4 Gunkan lươn, cơm"
    }
  },
  {
    id: 45, cat: "rolls", sub: "new", price: 185000, neu: true, img: "img/menu/45.jpg", // ФОТО: Філадельфія з вугром та авокадо
    name: { ua: "Філадельфія з вугром та авокадо", ru: "Филадельфия с угрём и авокадо", en: "Philadelphia Eel & Avocado", vn: "Philadelphia lươn & bơ" },
    desc: {
      ua: "Вугор, тобіко, крем-сир Філадельфія, авокадо, теріякі",
      ru: "Угорь, тобико, крем-сыр Филадельфия, авокадо, терияки",
      en: "Eel, tobiko, Philadelphia cream cheese, avocado, teriyaki",
      vn: "Lươn, tobiko, phô mai kem Philadelphia, bơ, teriyaki"
    }
  },
  {
    id: 44, cat: "rolls", sub: "new", price: 159000, neu: false, veg: true, img: "img/menu/44.jpg", // ФОТО: Teriyaki Eggplant roll VEGAN
    name: { ua: "Teriyaki Eggplant roll VEGAN", ru: "Teriyaki Eggplant roll VEGAN", en: "Teriyaki Eggplant roll VEGAN", vn: "Teriyaki Eggplant roll VEGAN" },
    desc: {
      ua: "Кеш'ю крем-сир, авокадо, огірок, баклажан, теріякі",
      ru: "Кешью крем-сыр, авокадо, огурец, баклажан, терияки",
      en: "Cashew cream cheese, avocado, cucumber, eggplant, teriyaki",
      vn: "Phô mai kem hạt điều, bơ, dưa leo, cà tím, teriyaki"
    }
  },
  {
    id: 43, cat: "rolls", sub: "new", price: 147500, neu: false, img: "img/menu/43.jpg", // ФОТО: Yamamoto set
    name: { ua: "Yamamoto set", ru: "Yamamoto set", en: "Yamamoto set", vn: "Yamamoto set" },
    desc: {
      ua: "Лосось, тобіко, васабі, little bit спайсі майонез",
      ru: "Лосось, тобико, васаби, little bit спайси майонез",
      en: "Salmon, tobiko, wasabi, little bit spicy mayo",
      vn: "Cá hồi, tobiko, wasabi, little bit sốt mayo cay"
    }
  },
  {
    id: 38, cat: "rolls", sub: "new", price: 189000, neu: false, img: "img/menu/38.jpg", // ФОТО: Spicy Tokyo roll
    name: { ua: "Spicy Tokyo roll", ru: "Spicy Tokyo roll", en: "Spicy Tokyo roll", vn: "Spicy Tokyo roll" },
    desc: {
      ua: "Лосось, Авокадо, Омлет, Крем-сир Філадельфія, Спайсі майонез",
      ru: "Лосось, Авокадо, Омлет, Крем-сыр Филадельфия, Спайси майонез",
      en: "Salmon, Avocado, Omelette, Philadelphia cream cheese, Spicy mayo",
      vn: "Cá hồi, Bơ, Trứng cuộn, Phô mai Philadelphia, Sốt mayo cay"
    }
  },

  /* ---------- РОЛЛЫ · ФІЛАДЕЛЬФІЯ ---------- */
  {
    id: 1, cat: "rolls", sub: "philadelphia", price: 189000, grillOption: true, img: "img/menu/1.jpg", liteId: 90, // ФОТО: Філадельфія з лососем
    name: { ua: "Філадельфія з лососем", ru: "Филадельфия с лососем", en: "Philadelphia with Salmon", vn: "Philadelphia cá hồi" },
    desc: {
      ua: "Рис, Лосось, Огірок, Крем-сир, Норі",
      ru: "Рис, Лосось, Огурец, Крем-сыр, Нори",
      en: "Rice, Salmon, Cucumber, Cream cheese, Nori",
      vn: "Cơm, Cá hồi, Dưa leo, Phô mai kem, Rong biển"
    }
  },
  {
    id: 2, cat: "rolls", sub: "philadelphia", price: 199000, grillOption: true, img: "img/menu/37.jpg", // ФОТО: Філадельфія з лососем та авокадо
    name: { ua: "Філадельфія з лососем та авокадо", ru: "Филадельфия с лососем и авокадо", en: "Philadelphia Salmon & Avocado", vn: "Philadelphia cá hồi & bơ" },
    desc: {
      ua: "Рис, Лосось, Авокадо, Крем-сир, Тобіко, Норі",
      ru: "Рис, Лосось, Авокадо, Крем-сыр, Тобико, Нори",
      en: "Rice, Salmon, Avocado, Cream cheese, Tobiko, Nori",
      vn: "Cơm, Cá hồi, Bơ, Phô mai kem, Trứng cá tobiko, Rong biển"
    }
  },
  {
    id: 3, cat: "rolls", sub: "philadelphia", price: 189000, img: "img/menu/3.jpg", liteId: 91, // ФОТО: Філадельфія Гриль
    name: { ua: "Філадельфія Гриль", ru: "Филадельфия Гриль", en: "Philadelphia Grill", vn: "Philadelphia nướng" },
    desc: {
      ua: "Рис, Лосось, Огірок, Крем-сир, Норі",
      ru: "Рис, Лосось, Огурец, Крем-сыр, Нори",
      en: "Rice, Salmon, Cucumber, Cream cheese, Nori",
      vn: "Cơm, Cá hồi, Dưa leo, Phô mai kem, Rong biển"
    }
  },

  /* ---- LIGHT-версии Філадельфій (скрыты; доступны тумблером LUX/LIGHT на родительской карточке) ---- */
  {
    id: 90, cat: "rolls", sub: "philadelphia", price: 135000, hidden: true, luxId: 1, img: "img/menu/42.jpg", // LIGHT: Філадельфія з лососем
    name: { ua: "Філадельфія з лососем (Light)", ru: "Филадельфия с лососем (Light)", en: "Philadelphia with Salmon (Light)", vn: "Philadelphia cá hồi (Light)" },
    desc: {
      ua: "Рис, Лосось, Огірок, Крем-сир, Норі",
      ru: "Рис, Лосось, Огурец, Крем-сыр, Нори",
      en: "Rice, Salmon, Cucumber, Cream cheese, Nori",
      vn: "Cơm, Cá hồi, Dưa leo, Phô mai kem, Rong biển"
    }
  },
  {
    id: 91, cat: "rolls", sub: "philadelphia", price: 135000, hidden: true, luxId: 3, img: "img/menu/41.jpg", // LIGHT: Філадельфія Гриль
    name: { ua: "Філадельфія Гриль (Light)", ru: "Филадельфия Гриль (Light)", en: "Philadelphia Grill (Light)", vn: "Philadelphia nướng (Light)" },
    desc: {
      ua: "Рис, Лосось, Огірок, Крем-сир, Норі",
      ru: "Рис, Лосось, Огурец, Крем-сыр, Нори",
      en: "Rice, Salmon, Cucumber, Cream cheese, Nori",
      vn: "Cơm, Cá hồi, Dưa leo, Phô mai kem, Rong biển"
    }
  },

  /* ---------- РОЛЛЫ · ЗАПЕЧЕНІ ---------- */
  {
    id: 35, cat: "rolls", sub: "baked", price: 200000, img: "img/menu/34.png", // ФОТО: Запечений з лососем
    name: { ua: "Запечений з лососем", ru: "Запечённый с лососем", en: "Baked Salmon", vn: "Cuộn nướng cá hồi" },
    desc: {
      ua: "Крем-сир Філадельфія, Авокадо, Сирна шапочка, Лосось, Теріякі",
      ru: "Крем-сыр Филадельфия, Авокадо, Сырная шапочка, Лосось, Терияки",
      en: "Philadelphia cream cheese, Avocado, Cheese cap, Salmon, Teriyaki",
      vn: "Phô mai Philadelphia, Bơ, Phô mai phủ, Cá hồi, Sốt teriyaki"
    }
  },
  {
    id: 36, cat: "rolls", sub: "baked", price: 175000, img: "img/menu/35.png", // ФОТО: Запечений з куркою
    name: { ua: "Запечений з куркою", ru: "Запечённый с курицей", en: "Baked Chicken", vn: "Cuộn nướng gà" },
    desc: {
      ua: "Омлет у японському стилі, Авокадо, Сирна шапочка, Курка, Теріякі, Кріп",
      ru: "Омлет в японском стиле, Авокадо, Сырная шапочка, Курица, Терияки, Укроп",
      en: "Japanese-style omelette, Avocado, Cheese cap, Chicken, Teriyaki, Dill",
      vn: "Trứng cuộn kiểu Nhật, Bơ, Phô mai phủ, Gà, Sốt teriyaki, Thì là"
    }
  },

  /* ---------- РОЛЛЫ · SPICY TUNA ROLL ---------- */
  {
    id: 20, cat: "rolls", sub: "spicy", price: 199000, spicy: true, salePercent: 15, img: "img/menu/39.jpg", // ФОТО: Spicy Tuna roll
    name: { ua: "Spicy Tuna roll", ru: "Spicy Tuna roll", en: "Spicy Tuna roll", vn: "Spicy Tuna roll" },
    desc: {
      ua: "Рис, Тунець, Крем-сир, Авокадо, Огірок, Тобіко, Салат айсберг, Шірача + Майонез, Норі",
      ru: "Рис, Тунец, Крем-сыр, Авокадо, Огурец, Тобико, Салат айсберг, Ширача + Майонез, Нори",
      en: "Rice, Tuna, Cream cheese, Avocado, Cucumber, Tobiko, Iceberg, Sriracha + Mayo, Nori",
      vn: "Cơm, Cá ngừ, Phô mai kem, Bơ, Dưa leo, Tobiko, Xà lách, Sriracha + Mayo, Rong biển"
    }
  },

  /* ---------- РОЛЛЫ · ДРАКОНИ ---------- */
  {
    id: 12, cat: "rolls", sub: "dragon", price: 219000, grillOption: true, img: "img/menu/12.jpg", // ФОТО: Червоний Дракон
    name: { ua: "Червоний Дракон", ru: "Красный Дракон", en: "Red Dragon", vn: "Rồng đỏ" },
    desc: {
      ua: "Рис, Лосось, Вугор, Авокадо, Тобіко, Омлет, Норі",
      ru: "Рис, Лосось, Угорь, Авокадо, Тобико, Омлет, Нори",
      en: "Rice, Salmon, Eel, Avocado, Tobiko, Omelette, Nori",
      vn: "Cơm, Cá hồi, Lươn, Bơ, Tobiko, Trứng cuộn, Rong biển"
    }
  },
  {
    id: 13, cat: "rolls", sub: "dragon", price: 219000, img: "img/menu/36.jpg", // ФОТО: Золотий Дракон
    name: { ua: "Золотий Дракон", ru: "Золотой Дракон", en: "Golden Dragon", vn: "Rồng vàng" },
    desc: {
      ua: "Рис, Вугор, Лосось, Тунець, Авокадо, Тобіко, Омлет, Норі",
      ru: "Рис, Угорь, Лосось, Тунец, Авокадо, Тобико, Омлет, Нори",
      en: "Rice, Eel, Salmon, Tuna, Avocado, Tobiko, Omelette, Nori",
      vn: "Cơm, Lươn, Cá hồi, Cá ngừ, Bơ, Tobiko, Trứng cuộn, Rong biển"
    }
  },
  {
    id: 15, cat: "rolls", sub: "dragon", price: 175000, salePercent: 15, // ФОТО: Зелений Дракон
    name: { ua: "Зелений Дракон", ru: "Зелёный Дракон", en: "Green Dragon", vn: "Rồng xanh" },
    desc: {
      ua: "Рис, Креветка, Манго, Крем-сир, Авокадо, Норі",
      ru: "Рис, Креветка, Манго, Крем-сыр, Авокадо, Нори",
      en: "Rice, Shrimp, Mango, Cream cheese, Avocado, Nori",
      vn: "Cơm, Tôm, Xoài, Phô mai kem, Bơ, Rong biển"
    }
  },

  /* ---------- РОЛЛЫ · МАКІ ---------- */
  {
    id: 10, cat: "rolls", sub: "maki", price: 95000, img: "img/menu/32.png", // ФОТО: Макі Лосось-Огірок-Крем сир
    name: { ua: "Макі Лосось-Огірок-Крем сир", ru: "Маки Лосось-Огурец-Крем сыр", en: "Maki Salmon-Cucumber-Cheese", vn: "Maki cá hồi - dưa leo - phô mai" },
    desc: {
      ua: "Рис, Лосось, Огірок, Крем-сир, Норі ½",
      ru: "Рис, Лосось, Огурец, Крем-сыр, Нори ½",
      en: "Rice, Salmon, Cucumber, Cream cheese, Nori ½",
      vn: "Cơm, Cá hồi, Dưa leo, Phô mai kem, Rong biển ½"
    }
  },
  {
    id: 7, cat: "rolls", sub: "maki", price: 79000,                 // ФОТО: Макі Лосось
    name: { ua: "Макі Лосось", ru: "Маки Лосось", en: "Maki Salmon", vn: "Maki cá hồi" },
    desc: {
      ua: "Рис, Лосось, Норі ½",
      ru: "Рис, Лосось, Нори ½",
      en: "Rice, Salmon, Nori ½",
      vn: "Cơm, Cá hồi, Rong biển ½"
    }
  },
  {
    id: 8, cat: "rolls", sub: "maki", price: 35000, veg: true,      // ФОТО: Макі Огірок
    name: { ua: "Макі Огірок", ru: "Маки Огурец", en: "Maki Cucumber", vn: "Maki dưa leo" },
    desc: {
      ua: "Рис, Огірок, Норі ½",
      ru: "Рис, Огурец, Нори ½",
      en: "Rice, Cucumber, Nori ½",
      vn: "Cơm, Dưa leo, Rong biển ½"
    }
  },
  {
    id: 11, cat: "rolls", sub: "maki", price: 105000, img: "img/menu/33.png", // ФОТО: Макі Вугор
    name: { ua: "Макі Вугор", ru: "Маки с угрем", en: "Maki Eel", vn: "Maki lươn" },
    desc: {
      ua: "Рис, Вугор, Норі ½",
      ru: "Рис, Угорь, Нори ½",
      en: "Rice, Eel, Nori ½",
      vn: "Cơm, Lươn, Rong biển ½"
    }
  },

  /* ---------- СУШИ · ГУНКАН (всі гострі) ---------- */
  {
    id: 27, cat: "sushi", sub: "gunkan", price: 59000, spicy: true, salePercent: 15, // ФОТО: Гункан Лосось
    name: { ua: "Гункан Лосось", ru: "Гункан Лосось", en: "Gunkan Salmon", vn: "Gunkan cá hồi" },
    desc: {
      ua: "Рис, Лосось, Майонез, Шірача, Норі смужка",
      ru: "Рис, Лосось, Майонез, Ширача, Нори полоска",
      en: "Rice, Salmon, Mayo, Sriracha, Nori strip",
      vn: "Cơm, Cá hồi, Mayo, Sriracha, Rong biển"
    }
  },
  {
    id: 28, cat: "sushi", sub: "gunkan", price: 59000, spicy: true, salePercent: 15, // ФОТО: Гункан Тунець спайсі
    name: { ua: "Гункан Тунець спайсі", ru: "Гункан Тунец спайси", en: "Gunkan Spicy Tuna", vn: "Gunkan cá ngừ cay" },
    desc: {
      ua: "Рис, Тунець, Майонез, Шірача, Норі смужка",
      ru: "Рис, Тунец, Майонез, Ширача, Нори полоска",
      en: "Rice, Tuna, Mayo, Sriracha, Nori strip",
      vn: "Cơm, Cá ngừ, Mayo, Sriracha, Rong biển"
    }
  },
  {
    id: 29, cat: "sushi", sub: "gunkan", price: 59000, spicy: true, salePercent: 15, // ФОТО: Гункан Креветка
    name: { ua: "Гункан Креветка", ru: "Гункан Креветка", en: "Gunkan Shrimp", vn: "Gunkan tôm" },
    desc: {
      ua: "Рис, Креветка, Майонез, Шірача, Норі смужка",
      ru: "Рис, Креветка, Майонез, Ширача, Нори полоска",
      en: "Rice, Shrimp, Mayo, Sriracha, Nori strip",
      vn: "Cơm, Tôm, Mayo, Sriracha, Rong biển"
    }
  },
  {
    id: 30, cat: "sushi", sub: "gunkan", price: 79000, spicy: true, salePercent: 15, img: "img/menu/31.png", // ФОТО: Гункан Вугор
    name: { ua: "Гункан Вугор", ru: "Гункан Угорь", en: "Gunkan Eel", vn: "Gunkan lươn" },
    desc: {
      ua: "Рис, Вугор, Майонез, Шірача, Норі смужка",
      ru: "Рис, Угорь, Майонез, Ширача, Нори полоска",
      en: "Rice, Eel, Mayo, Sriracha, Nori strip",
      vn: "Cơm, Lươn, Mayo, Sriracha, Rong biển"
    }
  },

  /* ---------- СУШИ · НІГІРІ ---------- */
  {
    id: 54, cat: "sushi", sub: "nigiri", price: 98000, neu: true, img: "img/menu/54.jpg",   // ФОТО: Salmon set (98 000₫ до скидки; общая скидка −15% = 83 300₫)
    name: { ua: "Сет Лосось", ru: "Сет Лосось", en: "Salmon set", vn: "Set cá hồi" },
    desc: {
      ua: "Рис, Лосось",
      ru: "Рис, Лосось",
      en: "Rice, Salmon",
      vn: "Cơm, Cá hồi"
    }
  },
  {
    id: 55, cat: "sushi", sub: "nigiri", price: 98000, neu: true, img: "img/menu/55.jpg",   // ФОТО: Salmon set grill (98 000₫ до скидки; общая скидка −15% = 83 300₫)
    name: { ua: "Сет Лосось Grill", ru: "Сет Лосось Grill", en: "Salmon set grill", vn: "Set cá hồi nướng" },
    desc: {
      ua: "Рис, Лосось гриль",
      ru: "Рис, Лосось гриль",
      en: "Rice, grilled Salmon",
      vn: "Cơm, Cá hồi nướng"
    }
  },
  {
    id: 23, cat: "sushi", sub: "nigiri", price: 49000,              // ФОТО: Нігірі Лосось
    name: { ua: "Нігірі Лосось", ru: "Нигири Лосось", en: "Nigiri Salmon", vn: "Nigiri cá hồi" },
    desc: {
      ua: "Рис, Лосось",
      ru: "Рис, Лосось",
      en: "Rice, Salmon",
      vn: "Cơm, Cá hồi"
    }
  },
  {
    id: 24, cat: "sushi", sub: "nigiri", price: 49000,              // ФОТО: Нігірі Тунець
    name: { ua: "Нігірі Тунець", ru: "Нигири Тунец", en: "Nigiri Tuna", vn: "Nigiri cá ngừ" },
    desc: {
      ua: "Рис, Тунець",
      ru: "Рис, Тунец",
      en: "Rice, Tuna",
      vn: "Cơm, Cá ngừ"
    }
  },
  {
    id: 25, cat: "sushi", sub: "nigiri", price: 49000,              // ФОТО: Нігірі Креветка
    name: { ua: "Нігірі Креветка", ru: "Нигири Креветка", en: "Nigiri Shrimp", vn: "Nigiri tôm" },
    desc: {
      ua: "Рис, Креветка",
      ru: "Рис, Креветка",
      en: "Rice, Shrimp",
      vn: "Cơm, Tôm"
    }
  },
  {
    id: 26, cat: "sushi", sub: "nigiri", price: 69000,              // ФОТО: Нігірі Вугор
    name: { ua: "Нігірі Вугор", ru: "Нигири Угорь", en: "Nigiri Eel", vn: "Nigiri lươn" },
    desc: {
      ua: "Рис, Вугор",
      ru: "Рис, Угорь",
      en: "Rice, Eel",
      vn: "Cơm, Lươn"
    }
  },

  /* ---------- НАПИТКИ ---------- */
  {
    id: 31, cat: "drinks", sub: "drinks", price: 15000, img: "img/menu/Вода.png", // ФОТО: Вода
    name: { ua: "Вода", ru: "Вода", en: "Water", vn: "Nước" },
    desc: { ua: "", ru: "", en: "", vn: "" }
  },
  {
    id: 32, cat: "drinks", sub: "drinks", price: 20000, img: "img/menu/Pepsi.png", // ФОТО: Pepsi
    name: { ua: "Pepsi", ru: "Pepsi", en: "Pepsi", vn: "Pepsi" },
    desc: { ua: "", ru: "", en: "", vn: "" }
  },
  {
    id: 33, cat: "drinks", sub: "drinks", price: 20000, img: "img/menu/Ppsi Zero.png", // ФОТО: Pepsi Zero
    name: { ua: "Pepsi Zero", ru: "Pepsi Zero", en: "Pepsi Zero", vn: "Pepsi Zero" },
    desc: { ua: "", ru: "", en: "", vn: "" }
  },
  {
    id: 34, cat: "drinks", sub: "drinks", price: 20000, img: "img/menu/Pepsi Zero lime.jpeg", // ФОТО: Pepsi Zero Lime
    name: { ua: "Pepsi Zero Lime", ru: "Pepsi Zero Lime", en: "Pepsi Zero Lime", vn: "Pepsi Zero Lime" },
    desc: { ua: "", ru: "", en: "", vn: "" }
  },

  /* ---------- ДОПЫ (платные, к заказу; не показываются в меню-сетке) ---------- */
  {
    id: 200, cat: "addon", hidden: true, noSale: true, price: 20000,
    name: { ua: "Додатковий імбир", ru: "Дополнительный имбирь", en: "Extra ginger", vn: "Gừng thêm" },
    desc: { ua: "", ru: "", en: "", vn: "" }
  },
  {
    id: 201, cat: "addon", hidden: true, noSale: true, price: 20000,
    name: { ua: "Додатковий васабі", ru: "Дополнительный васаби", en: "Extra wasabi", vn: "Wasabi thêm" },
    desc: { ua: "", ru: "", en: "", vn: "" }
  },
  {
    id: 202, cat: "addon", hidden: true, noSale: true, price: 20000,
    name: { ua: "Соєвий соус", ru: "Соевый соус", en: "Soy sauce", vn: "Nước tương" },
    desc: { ua: "", ru: "", en: "", vn: "" }
  }
];

/* id платных допов (для блока в корзине) */
const ADDON_IDS = [200, 201, 202];

/* ===== СКИДКА −15% на всё, кроме напитков (drinks); у отдельных блюд —
   свой процент через поле salePercent (например 15) ===== */
const SALE = 0.15;
/* Процент скидки конкретного блюда (в %, напр. 15) */
function dishSalePercent(d){
  return (d && Number.isFinite(d.salePercent)) ? d.salePercent : SALE * 100;
}
/* Действующая цена блюда: со скидкой, кроме категории drinks */
function dishPrice(d){
  if(!d) return 0;
  if(d.cat === 'drinks' || d.noSale) return d.price;
  return Math.round(d.price * (1 - dishSalePercent(d) / 100));
}
/* Есть ли скидка у блюда (для бейджа и зачёркнутой цены) */
function hasSale(d){ return !!d && d.cat !== 'drinks' && !d.noSale; }

/* ===== ПЕРЕВОДЫ ИНТЕРФЕЙСА ===== */
const I18N = {
  ua: {
    nav_sushi: "Суші", nav_rolls: "Роли", nav_hot: "Гарячі роли", nav_drinks: "Напої",
    hero_tagline: "Свіжі суші з доставкою", hero_btn: "Переглянути меню",
    hours_label: "Години роботи:", hours_time: "🕘 14:30 – 22:30",
    sub_new: "Новинки", badge_new: "Новинка",
    sub_philadelphia: "Філадельфія", sub_california: "Каліфорнія", sub_maki: "Макі",
    sub_spicy: "Spicy Tuna roll", sub_dragon: "Дракони", sub_baked: "Запечені", sub_felix: "Фелікс",
    sub_nigiri: "Нігірі", sub_gunkan: "Гункан", sub_drinks: "Напої",
    add: "У кошик", spicy: "Гострі", veg: "Вегетаріанські",
    cart: "Кошик", cart_empty: "Кошик порожній", total: "Разом",
    checkout: "Оформити замовлення", drinks_soon: "Напої скоро з'являться",
    quick_order: "⚡ Швидке замовлення",
    quick_order_hint: "Вкажіть лише Telegram — з вами зв'яжуться для уточнення деталей",
    quick_success_title: "✅ Дякуємо за замовлення!",
    quick_success_text: "З вами зв'яжуться в Telegram.",
    login: "Вхід", register: "Реєстрація", logout: "Вийти",
    order_name: "Ім'я", order_phone: "Телефон", order_telegram: "Telegram", order_address: "Адреса",
    order_pay: "Оплата", pay_cash: "Готівка кур'єру", pay_qr: "QR кур'єру",
    order_people: "Кількість осіб", order_comment: "Коментар", order_send: "Підтвердити замовлення",
    email: "Email", password: "Пароль", my_orders: "Мої замовлення",
    map_geo: "📍 Моя геолокація", map_pick: "Вибрати на карті",
    map_hint: "Уточніть квартиру/поверх у коментарі нижче",
    success_title: "✅ Замовлення відправлено!",
    success_text: "Наш менеджер зв'яжеться з вами найближчим часом для підтвердження.",
    success_ok: "Добре",
    order_bar_cta: "Оформити", added_toast: "Товар додано до кошика",
    forgot_password: "Забули пароль?",
    reset_sending: "Надсилаємо...", reset_sent: "Лист для відновлення надіслано на пошту"
  },
  ru: {
    nav_sushi: "Суши", nav_rolls: "Роллы", nav_hot: "Горячие роллы", nav_drinks: "Напитки",
    hero_tagline: "Свежие суши с доставкой", hero_btn: "Смотреть меню",
    hours_label: "Часы работы:", hours_time: "🕘 14:30 – 22:30",
    sub_new: "Новинки", badge_new: "Новинка",
    sub_philadelphia: "Филадельфия", sub_california: "Калифорния", sub_maki: "Маки",
    sub_spicy: "Spicy Tuna roll", sub_dragon: "Драконы", sub_baked: "Запечённые", sub_felix: "Феликс",
    sub_nigiri: "Нигири", sub_gunkan: "Гункан", sub_drinks: "Напитки",
    add: "В корзину", spicy: "Острые", veg: "Вегетарианские",
    cart: "Корзина", cart_empty: "Корзина пуста", total: "Итого",
    checkout: "Оформить заказ", drinks_soon: "Напитки скоро появятся",
    quick_order: "⚡ Быстрый заказ",
    quick_order_hint: "Укажите только Telegram — с вами свяжутся для уточнения деталей",
    quick_success_title: "✅ Спасибо за заказ!",
    quick_success_text: "С вами свяжутся по Telegram.",
    login: "Вход", register: "Регистрация", logout: "Выйти",
    order_name: "Имя", order_phone: "Телефон", order_telegram: "Telegram", order_address: "Адрес",
    order_pay: "Оплата", pay_cash: "Наличные курьеру", pay_qr: "QR курьеру",
    order_people: "Количество человек", order_comment: "Комментарий", order_send: "Подтвердить заказ",
    email: "Email", password: "Пароль", my_orders: "Мои заказы",
    map_geo: "📍 Моя геолокация", map_pick: "Выбрать на карте",
    map_hint: "Уточните квартиру/этаж в комментарии ниже",
    success_title: "✅ Заказ отправлен!",
    success_text: "Наш менеджер свяжется с вами в ближайшее время для подтверждения.",
    success_ok: "Хорошо",
    order_bar_cta: "Оформить", added_toast: "Товар добавлен в корзину",
    forgot_password: "Забыли пароль?",
    reset_sending: "Отправляем...", reset_sent: "Письмо для восстановления отправлено на почту"
  },
  en: {
    nav_sushi: "Sushi", nav_rolls: "Rolls", nav_hot: "Hot Rolls", nav_drinks: "Drinks",
    hero_tagline: "Fresh sushi delivered", hero_btn: "View menu",
    hours_label: "Working hours:", hours_time: "🕘 2:30 – 10:30 PM",
    sub_new: "New", badge_new: "New",
    sub_philadelphia: "Philadelphia", sub_california: "California", sub_maki: "Maki",
    sub_spicy: "Spicy Tuna roll", sub_dragon: "Dragons", sub_baked: "Baked", sub_felix: "Felix",
    sub_nigiri: "Nigiri", sub_gunkan: "Gunkan", sub_drinks: "Drinks",
    add: "Add to cart", spicy: "Spicy", veg: "Vegetarian",
    cart: "Cart", cart_empty: "Cart is empty", total: "Total",
    checkout: "Checkout", drinks_soon: "Drinks coming soon",
    quick_order: "⚡ Quick order",
    quick_order_hint: "Enter only your Telegram — we'll contact you for the details",
    quick_success_title: "✅ Thank you for your order!",
    quick_success_text: "We'll contact you via Telegram.",
    login: "Log in", register: "Sign up", logout: "Log out",
    order_name: "Name", order_phone: "Phone", order_telegram: "Telegram", order_address: "Address",
    order_pay: "Payment", pay_cash: "Cash to courier", pay_qr: "QR to courier",
    order_people: "Number of people", order_comment: "Comment", order_send: "Confirm order",
    email: "Email", password: "Password", my_orders: "My orders",
    map_geo: "📍 My location", map_pick: "Pick on map",
    map_hint: "Add apartment/floor in the comment below",
    success_title: "✅ Order sent!",
    success_text: "Our manager will contact you shortly to confirm.",
    success_ok: "OK",
    order_bar_cta: "Checkout", added_toast: "Added to cart",
    forgot_password: "Forgot password?",
    reset_sending: "Sending...", reset_sent: "Recovery email sent"
  },
  vn: {
    nav_sushi: "Sushi", nav_rolls: "Cuộn", nav_hot: "Cuộn nóng", nav_drinks: "Đồ uống",
    hero_tagline: "Sushi tươi giao tận nơi", hero_btn: "Xem thực đơn",
    hours_label: "Giờ làm việc:", hours_time: "🕘 14h30 – 22h30",
    sub_new: "Mới", badge_new: "Mới",
    sub_philadelphia: "Philadelphia", sub_california: "California", sub_maki: "Maki",
    sub_spicy: "Spicy Tuna roll", sub_dragon: "Rồng", sub_baked: "Nướng", sub_felix: "Felix",
    sub_nigiri: "Nigiri", sub_gunkan: "Gunkan", sub_drinks: "Đồ uống",
    add: "Thêm vào giỏ", spicy: "Cay", veg: "Chay",
    cart: "Giỏ hàng", cart_empty: "Giỏ hàng trống", total: "Tổng cộng",
    checkout: "Đặt hàng", drinks_soon: "Đồ uống sắp có",
    quick_order: "⚡ Đặt hàng nhanh",
    quick_order_hint: "Chỉ cần nhập Telegram — chúng tôi sẽ liên hệ để biết thêm chi tiết",
    quick_success_title: "✅ Cảm ơn bạn đã đặt hàng!",
    quick_success_text: "Chúng tôi sẽ liên hệ qua Telegram.",
    login: "Đăng nhập", register: "Đăng ký", logout: "Đăng xuất",
    order_name: "Tên", order_phone: "Điện thoại", order_telegram: "Telegram", order_address: "Địa chỉ",
    order_pay: "Thanh toán", pay_cash: "Tiền mặt cho shipper", pay_qr: "QR cho shipper",
    order_people: "Số người", order_comment: "Ghi chú", order_send: "Xác nhận đơn hàng",
    email: "Email", password: "Mật khẩu", my_orders: "Đơn hàng của tôi",
    map_geo: "📍 Vị trí của tôi", map_pick: "Chọn trên bản đồ",
    map_hint: "Ghi rõ căn hộ/tầng trong ghi chú bên dưới",
    success_title: "✅ Đã gửi đơn hàng!",
    success_text: "Quản lý của chúng tôi sẽ sớm liên hệ với bạn để xác nhận.",
    success_ok: "Đồng ý",
    order_bar_cta: "Đặt hàng", added_toast: "Đã thêm vào giỏ",
    forgot_password: "Quên mật khẩu?",
    reset_sending: "Đang gửi...", reset_sent: "Email khôi phục đã được gửi"
  }
};

/* Порядок категорий и подгрупп для рендера */
const CATEGORIES = ["rolls", "sushi", "drinks"];
const SUBGROUPS = {
  rolls: ["new", "philadelphia", "baked", "spicy", "dragon", "maki"],
  sushi: ["gunkan", "nigiri"],
  drinks: ["drinks"]
};
