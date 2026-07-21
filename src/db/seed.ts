import { db } from "./index";
import { manufacturers, categories, products, offers } from "./schema";
import { sql } from "drizzle-orm";

async function seed() {
  console.log("🌱 Seeding database...");

  // Clear existing data
  await db.execute(sql`TRUNCATE offers, products, categories, manufacturers RESTART IDENTITY CASCADE`);

  // ── Производители ──
  const mfrs = await db
    .insert(manufacturers)
    .values([
      {
        name: "Магнитогорский металлургический комбинат (ММК)",
        shortName: "ММК",
        city: "Магнитогорск",
        region: "Челябинская область",
        website: "https://mmk.ru",
        phone: "+7 (3519) 24-44-01",
        email: "info@mmk.ru",
        description:
          "Крупнейший металлургический комбинат России. Производит горячекатаный и холоднокатаный прокат, оцинкованную сталь, трубы.",
      },
      {
        name: 'ПАО "Северсталь"',
        shortName: "Северсталь",
        city: "Череповец",
        region: "Вологодская область",
        website: "https://severstal.com",
        phone: "+7 (8202) 53-05-00",
        email: "info@severstal.com",
        description:
          "Вертикально интегрированная горнодобывающая и металлургическая компания. Широкий сортамент листового и сортового проката.",
      },
      {
        name: 'ПАО "НЛМК" (Новолипецкий металлургический комбинат)',
        shortName: "НЛМК",
        city: "Липецк",
        region: "Липецкая область",
        website: "https://nlmk.com",
        phone: "+7 (4742) 44-20-00",
        email: "info@nlmk.com",
        description:
          "Один из крупнейших в мире производителей стали. Специализируется на плоском прокате, электротехнической стали.",
      },
      {
        name: 'ПАО "ЕВРАЗ" — ЗСМК',
        shortName: "ЕВРАЗ ЗСМК",
        city: "Новокузнецк",
        region: "Кемеровская область",
        website: "https://evraz.com",
        phone: "+7 (3843) 56-10-00",
        email: "info@evraz.com",
        description:
          "Крупнейший производитель строительного проката, рельсов, балок двутавровых. Входит в группу ЕВРАЗ.",
      },
      {
        name: 'АО "ОЭМК" (Оскольский электрометаллургический комбинат)',
        shortName: "ОЭМК",
        city: "Старый Оскол",
        region: "Белгородская область",
        website: "https://oemk.ru",
        phone: "+7 (4725) 37-10-00",
        email: "info@oemk.ru",
        description:
          "Производитель высококачественного сортового проката из стали, полученной методом прямого восстановления железа.",
      },
      {
        name: "Трубная Металлургическая Компания (ТМК)",
        shortName: "ТМК",
        city: "Москва",
        region: "Москва",
        website: "https://tmk-group.ru",
        phone: "+7 (495) 775-76-00",
        email: "info@tmk-group.ru",
        description:
          "Крупнейший производитель стальных труб в России. Бесшовные и сварные трубы для нефтегазовой отрасли.",
      },
      {
        name: 'ПАО "Мечел"',
        shortName: "Мечел",
        city: "Москва",
        region: "Москва",
        website: "https://mechel.ru",
        phone: "+7 (495) 221-88-88",
        email: "info@mechel.ru",
        description:
          "Горнодобывающая и металлургическая компания. Производит сортовой и фасонный прокат, специальные стали.",
      },
      {
        name: 'АО "Металлинвест" — ОЭМК',
        shortName: "Металлинвест",
        city: "Москва",
        region: "Москва",
        website: "https://metalloinvest.com",
        phone: "+7 (495) 981-55-55",
        email: "info@metalloinvest.com",
        description:
          "Крупнейший производитель железной руды и горячебрикетированного железа. Высококачественный стальной прокат.",
      },
      {
        name: 'ОАО "Уральская Сталь"',
        shortName: "Уральская Сталь",
        city: "Новотроицк",
        region: "Оренбургская область",
        website: "https://uralsteel.com",
        phone: "+7 (3537) 66-10-00",
        email: "info@uralsteel.com",
        description:
          "Производитель толстолистового проката, штрипса для магистральных трубопроводов, фасонного проката.",
      },
      {
        name: 'АО "Тагмет" (Таганрогский металлургический завод)',
        shortName: "Тагмет",
        city: "Таганрог",
        region: "Ростовская область",
        website: "https://tagmet.ru",
        phone: "+7 (8634) 65-10-00",
        email: "info@tagmet.ru",
        description:
          "Производитель бесшовных и сварных стальных труб. Входит в группу ТМК.",
      },
      {
        name: 'АО "Волжский трубный завод" (ВТЗ)',
        shortName: "ВТЗ",
        city: "Волжский",
        region: "Волгоградская область",
        website: "https://vtz.ru",
        phone: "+7 (8443) 27-10-00",
        email: "info@vtz.ru",
        description:
          "Крупный производитель бесшовных труб для нефтегазовой и машиностроительной отрасли.",
      },
      {
        name: 'ПАО "Ашинский металлургический завод"',
        shortName: "АМЗ",
        city: "Аша",
        region: "Челябинская область",
        website: "https://amz.ru",
        phone: "+7 (35159) 3-10-00",
        email: "info@amz.ru",
        description:
          "Производитель толстолистового проката, в том числе из специальных сталей. Листы для судостроения и мостостроения.",
      },
    ])
    .returning({ id: manufacturers.id });

  // ── Категории ──
  const cats = await db
    .insert(categories)
    .values([
      { name: "Листовой прокат", slug: "listovoy-prokat", icon: "📄" },
      { name: "Сортовой прокат", slug: "sortovoy-prokat", icon: "📏" },
      { name: "Трубный прокат", slug: "trubnoy-prokat", icon: "🔩" },
      { name: "Фасонный прокат", slug: "fasonniy-prokat", icon: "📐" },
      { name: "Нержавеющий прокат", slug: "nerzhaveyushchiy-prokat", icon: "✨" },
      { name: "Метизы и крепёж", slug: "metizy-krepezh", icon: "🔧" },
      { name: "Цветной металлопрокат", slug: "tsvetnoy-metalloprokat", icon: "🟡" },
    ])
    .returning({ id: categories.id });

  // ── Продукция ──
  const prods = await db
    .insert(products)
    .values([
      // Листовой прокат
      {
        categoryId: cats[0].id,
        name: "Лист горячекатаный",
        fullName: "Лист горячекатаный ст3сп 8×1500×6000 мм ГОСТ 19903-2015",
        gost: "ГОСТ 19903-2015",
        steelGrade: "Ст3сп",
        dimensions: "8×1500×6000 мм",
        weight: "1.130",
        unit: "тонна",
        characteristics: JSON.stringify({
          thickness: "8 мм",
          width: "1500 мм",
          length: "6000 мм",
          type: "горячекатаный",
        }),
        searchVector: "лист горячекатаный ст3сп гост 19903 листовой сталь",
      },
      {
        categoryId: cats[0].id,
        name: "Лист горячекатаный",
        fullName: "Лист горячекатаный ст3сп 10×1500×6000 мм ГОСТ 19903-2015",
        gost: "ГОСТ 19903-2015",
        steelGrade: "Ст3сп",
        dimensions: "10×1500×6000 мм",
        weight: "1.413",
        unit: "тонна",
        characteristics: JSON.stringify({
          thickness: "10 мм",
          width: "1500 мм",
          length: "6000 мм",
          type: "горячекатаный",
        }),
        searchVector: "лист горячекатаный ст3сп гост 19903 листовой сталь",
      },
      {
        categoryId: cats[0].id,
        name: "Лист холоднокатаный",
        fullName: "Лист холоднокатаный 08пс 1.5×1250×2500 мм ГОСТ 19904-2021",
        gost: "ГОСТ 19904-2021",
        steelGrade: "08пс",
        dimensions: "1.5×1250×2500 мм",
        weight: "0.037",
        unit: "тонна",
        characteristics: JSON.stringify({
          thickness: "1.5 мм",
          width: "1250 мм",
          length: "2500 мм",
          type: "холоднокатаный",
        }),
        searchVector: "лист холоднокатаный 08пс гост 19904 листовой сталь тонколистовой",
      },
      {
        categoryId: cats[0].id,
        name: "Лист оцинкованный",
        fullName: "Лист оцинкованный 0.7×1250×2500 мм ГОСТ 14918-2020",
        gost: "ГОСТ 14918-2020",
        steelGrade: "08пс",
        dimensions: "0.7×1250×2500 мм",
        weight: "0.018",
        unit: "тонна",
        characteristics: JSON.stringify({
          thickness: "0.7 мм",
          width: "1250 мм",
          length: "2500 мм",
          coating: "цинковое покрытие",
        }),
        searchVector: "лист оцинкованный цинк гост 14918 листовой",
      },
      {
        categoryId: cats[0].id,
        name: "Лист рифлёный",
        fullName: "Лист рифлёный ромбический ст3пс 4×1500×6000 мм ГОСТ 8568-77",
        gost: "ГОСТ 8568-77",
        steelGrade: "Ст3пс",
        dimensions: "4×1500×6000 мм",
        weight: "0.502",
        unit: "тонна",
        characteristics: JSON.stringify({
          thickness: "4 мм",
          width: "1500 мм",
          length: "6000 мм",
          pattern: "ромбический",
        }),
        searchVector: "лист рифлёный рифленый ромб ст3пс гост 8568 листовой",
      },
      // Сортовой прокат
      {
        categoryId: cats[1].id,
        name: "Арматура А500С",
        fullName: "Арматура А500С ⌀12 мм ГОСТ 34028-2016",
        gost: "ГОСТ 34028-2016",
        steelGrade: "25Г2С",
        dimensions: "⌀12 мм",
        weight: "0.888",
        unit: "тонна",
        characteristics: JSON.stringify({
          diameter: "12 мм",
          class: "A500C",
          profile: "периодический",
          length: "11700 мм",
        }),
        searchVector: "арматура а500с 25г2с гост 34028 сортовой строительная",
      },
      {
        categoryId: cats[1].id,
        name: "Арматура А500С",
        fullName: "Арматура А500С ⌀16 мм ГОСТ 34028-2016",
        gost: "ГОСТ 34028-2016",
        steelGrade: "25Г2С",
        dimensions: "⌀16 мм",
        weight: "1.580",
        unit: "тонна",
        characteristics: JSON.stringify({
          diameter: "16 мм",
          class: "A500C",
          profile: "периодический",
          length: "11700 мм",
        }),
        searchVector: "арматура а500с 25г2с гост 34028 сортовой строительная",
      },
      {
        categoryId: cats[1].id,
        name: "Круг стальной",
        fullName: "Круг стальной ⌀20 мм ст45 ГОСТ 2590-2006",
        gost: "ГОСТ 2590-2006",
        steelGrade: "Ст45",
        dimensions: "⌀20 мм",
        weight: "0.025",
        unit: "погонный метр",
        characteristics: JSON.stringify({
          diameter: "20 мм",
          type: "горячекатаный",
          length: "4000-6000 мм",
        }),
        searchVector: "круг стальной ст45 гост 2590 сортовой пруток",
      },
      {
        categoryId: cats[1].id,
        name: "Квадрат стальной",
        fullName: "Квадрат стальной 16×16 мм ст3сп ГОСТ 2591-2006",
        gost: "ГОСТ 2591-2006",
        steelGrade: "Ст3сп",
        dimensions: "16×16 мм",
        weight: "0.020",
        unit: "погонный метр",
        characteristics: JSON.stringify({ side: "16 мм", type: "горячекатаный" }),
        searchVector: "квадрат стальной ст3сп гост 2591 сортовой",
      },
      {
        categoryId: cats[1].id,
        name: "Полоса стальная",
        fullName: "Полоса стальная 40×4 мм ст3пс ГОСТ 103-2006",
        gost: "ГОСТ 103-2006",
        steelGrade: "Ст3пс",
        dimensions: "40×4 мм",
        weight: "0.013",
        unit: "погонный метр",
        characteristics: JSON.stringify({
          width: "40 мм",
          thickness: "4 мм",
          type: "горячекатаная",
        }),
        searchVector: "полоса стальная ст3пс гост 103 сортовой",
      },
      {
        categoryId: cats[1].id,
        name: "Шестигранник стальной",
        fullName: "Шестигранник стальной 22 мм ст35 ГОСТ 2879-2006",
        gost: "ГОСТ 2879-2006",
        steelGrade: "Ст35",
        dimensions: "22 мм (S)",
        weight: "0.033",
        unit: "погонный метр",
        characteristics: JSON.stringify({
          size: "22 мм",
          type: "горячекатаный",
        }),
        searchVector: "шестигранник стальной ст35 гост 2879 сортовой",
      },
      // Трубный прокат
      {
        categoryId: cats[2].id,
        name: "Труба профильная",
        fullName: "Труба профильная 60×40×3 мм ст3пс ГОСТ 30245-2003",
        gost: "ГОСТ 30245-2003",
        steelGrade: "Ст3пс",
        dimensions: "60×40×3 мм",
        weight: "0.044",
        unit: "погонный метр",
        characteristics: JSON.stringify({
          height: "60 мм",
          width: "40 мм",
          wallThickness: "3 мм",
          type: "прямоугольная",
        }),
        searchVector: "труба профильная прямоугольная ст3пс гост 30245 трубный",
      },
      {
        categoryId: cats[2].id,
        name: "Труба бесшовная",
        fullName: "Труба бесшовная горячедеформированная 89×6 мм ст20 ГОСТ 8732-78",
        gost: "ГОСТ 8732-78",
        steelGrade: "Ст20",
        dimensions: "89×6 мм",
        weight: "12.28",
        unit: "погонный метр",
        characteristics: JSON.stringify({
          outerDiameter: "89 мм",
          wallThickness: "6 мм",
          type: "горячедеформированная бесшовная",
        }),
        searchVector: "труба бесшовная горячедеформированная ст20 гост 8732 трубный",
      },
      {
        categoryId: cats[2].id,
        name: "Труба водогазопроводная (ВГП)",
        fullName: "Труба ВГП ⌀25×3.2 мм ст3сп ГОСТ 3262-75",
        gost: "ГОСТ 3262-75",
        steelGrade: "Ст3сп",
        dimensions: "⌀25×3.2 мм",
        weight: "0.017",
        unit: "погонный метр",
        characteristics: JSON.stringify({
          nominalBore: "25 мм",
          wallThickness: "3.2 мм",
          type: "обычная",
        }),
        searchVector: "труба вгп водогазопроводная ст3сп гост 3262 трубный водопроводная газопроводная",
      },
      {
        categoryId: cats[2].id,
        name: "Труба электросварная",
        fullName: "Труба электросварная ⌀57×3.5 мм ст10 ГОСТ 10704-91",
        gost: "ГОСТ 10704-91",
        steelGrade: "Ст10",
        dimensions: "⌀57×3.5 мм",
        weight: "0.046",
        unit: "погонный метр",
        characteristics: JSON.stringify({
          outerDiameter: "57 мм",
          wallThickness: "3.5 мм",
          type: "электросварная прямошовная",
        }),
        searchVector: "труба электросварная прямошовная ст10 гост 10704 трубный",
      },
      // Фасонный прокат
      {
        categoryId: cats[3].id,
        name: "Двутавр",
        fullName: "Двутавр 20Б1 ст3сп ГОСТ Р 57837-2017",
        gost: "ГОСТ Р 57837-2017",
        steelGrade: "Ст3сп",
        dimensions: "20Б1",
        weight: "0.227",
        unit: "погонный метр",
        characteristics: JSON.stringify({
          number: "20Б1",
          height: "200 мм",
          flangeWidth: "100 мм",
          webThickness: "5.5 мм",
        }),
        searchVector: "двутавр балка 20б1 ст3сп гост 57837 фасонный",
      },
      {
        categoryId: cats[3].id,
        name: "Двутавр",
        fullName: "Двутавр 30Б1 ст3сп ГОСТ Р 57837-2017",
        gost: "ГОСТ Р 57837-2017",
        steelGrade: "Ст3сп",
        dimensions: "30Б1",
        weight: "0.326",
        unit: "погонный метр",
        characteristics: JSON.stringify({
          number: "30Б1",
          height: "296 мм",
          flangeWidth: "140 мм",
          webThickness: "5.5 мм",
        }),
        searchVector: "двутавр балка 30б1 ст3сп гост 57837 фасонный",
      },
      {
        categoryId: cats[3].id,
        name: "Швеллер",
        fullName: "Швеллер 16П ст3сп ГОСТ 8240-97",
        gost: "ГОСТ 8240-97",
        steelGrade: "Ст3сп",
        dimensions: "16П",
        weight: "0.142",
        unit: "погонный метр",
        characteristics: JSON.stringify({
          number: "16П",
          height: "160 мм",
          flangeWidth: "64 мм",
          type: "с параллельными гранями полок",
        }),
        searchVector: "швеллер 16п ст3сп гост 8240 фасонный",
      },
      {
        categoryId: cats[3].id,
        name: "Швеллер",
        fullName: "Швеллер 20У ст3сп ГОСТ 8240-97",
        gost: "ГОСТ 8240-97",
        steelGrade: "Ст3сп",
        dimensions: "20У",
        weight: "0.184",
        unit: "погонный метр",
        characteristics: JSON.stringify({
          number: "20У",
          height: "200 мм",
          flangeWidth: "76 мм",
          type: "с уклоном внутренних граней полок",
        }),
        searchVector: "швеллер 20у ст3сп гост 8240 фасонный",
      },
      {
        categoryId: cats[3].id,
        name: "Уголок равнополочный",
        fullName: "Уголок равнополочный 50×50×5 мм ст3пс ГОСТ 8509-93",
        gost: "ГОСТ 8509-93",
        steelGrade: "Ст3пс",
        dimensions: "50×50×5 мм",
        weight: "0.038",
        unit: "погонный метр",
        characteristics: JSON.stringify({
          flangeWidth: "50 мм",
          thickness: "5 мм",
          type: "равнополочный",
        }),
        searchVector: "уголок равнополочный ст3пс гост 8509 фасонный",
      },
      {
        categoryId: cats[3].id,
        name: "Уголок равнополочный",
        fullName: "Уголок равнополочный 75×75×6 мм ст3пс ГОСТ 8509-93",
        gost: "ГОСТ 8509-93",
        steelGrade: "Ст3пс",
        dimensions: "75×75×6 мм",
        weight: "0.069",
        unit: "погонный метр",
        characteristics: JSON.stringify({
          flangeWidth: "75 мм",
          thickness: "6 мм",
          type: "равнополочный",
        }),
        searchVector: "уголок равнополочный ст3пс гост 8509 фасонный",
      },
      {
        categoryId: cats[3].id,
        name: "Уголок неравнополочный",
        fullName: "Уголок неравнополочный 63×40×5 мм ст3сп ГОСТ 8510-86",
        gost: "ГОСТ 8510-86",
        steelGrade: "Ст3сп",
        dimensions: "63×40×5 мм",
        weight: "0.039",
        unit: "погонный метр",
        characteristics: JSON.stringify({
          largeFlange: "63 мм",
          smallFlange: "40 мм",
          thickness: "5 мм",
          type: "неравнополочный",
        }),
        searchVector: "уголок неравнополочный ст3сп гост 8510 фасонный",
      },
      // Нержавеющий прокат
      {
        categoryId: cats[4].id,
        name: "Лист нержавеющий",
        fullName: "Лист нержавеющий 12Х18Н10Т 3×1500×6000 мм ГОСТ 7350-77",
        gost: "ГОСТ 7350-77",
        steelGrade: "12Х18Н10Т",
        dimensions: "3×1500×6000 мм",
        weight: "0.215",
        unit: "тонна",
        characteristics: JSON.stringify({
          thickness: "3 мм",
          width: "1500 мм",
          length: "6000 мм",
          type: "горячекатаный",
        }),
        searchVector: "лист нержавеющий 12х18н10т нержавейка гост 7350",
      },
      {
        categoryId: cats[4].id,
        name: "Труба нержавеющая",
        fullName: "Труба нержавеющая 12Х18Н10Т ⌀42×3 мм ГОСТ 9941-81",
        gost: "ГОСТ 9941-81",
        steelGrade: "12Х18Н10Т",
        dimensions: "⌀42×3 мм",
        weight: "0.029",
        unit: "погонный метр",
        characteristics: JSON.stringify({
          outerDiameter: "42 мм",
          wallThickness: "3 мм",
          type: "холоднодеформированная",
        }),
        searchVector: "труба нержавеющая 12х18н10т нержавейка гост 9941",
      },
      {
        categoryId: cats[4].id,
        name: "Круг нержавеющий",
        fullName: "Круг нержавеющий 12Х18Н10Т ⌀30 мм ГОСТ 5632-2014",
        gost: "ГОСТ 5632-2014",
        steelGrade: "12Х18Н10Т",
        dimensions: "⌀30 мм",
        weight: "0.056",
        unit: "погонный метр",
        characteristics: JSON.stringify({
          diameter: "30 мм",
          type: "калиброванный",
        }),
        searchVector: "круг нержавеющий 12х18н10т нержавейка гост 5632 пруток",
      },
      // Метизы
      {
        categoryId: cats[5].id,
        name: "Проволока вязальная",
        fullName: "Проволока вязальная ⌀1.2 мм ст08кп ГОСТ 3282-74",
        gost: "ГОСТ 3282-74",
        steelGrade: "Ст08кп",
        dimensions: "⌀1.2 мм",
        weight: "0.050",
        unit: "кг (бухта)",
        characteristics: JSON.stringify({
          diameter: "1.2 мм",
          type: "термически обработанная",
          coating: "без покрытия",
        }),
        searchVector: "проволока вязальная ст08кп гост 3282 метизы",
      },
      {
        categoryId: cats[5].id,
        name: "Канат стальной",
        fullName: "Канат стальной ⌀9.1 мм ГОСТ 2688-80",
        gost: "ГОСТ 2688-80",
        steelGrade: "ВК",
        dimensions: "⌀9.1 мм",
        weight: "0.034",
        unit: "погонный метр",
        characteristics: JSON.stringify({
          diameter: "9.1 мм",
          construction: "6×19(1+6+12)+1 о.с.",
          breakingForce: "47.45 кН",
        }),
        searchVector: "канат стальной трос гост 2688 метизы",
      },
      {
        categoryId: cats[5].id,
        name: "Сетка сварная",
        fullName: "Сетка сварная 100×100×4 мм ВР-1 ГОСТ 23279-2012",
        gost: "ГОСТ 23279-2012",
        steelGrade: "ВР-1",
        dimensions: "100×100×4 мм (карта 2000×6000)",
        weight: "0.030",
        unit: "м²",
        characteristics: JSON.stringify({
          cellSize: "100×100 мм",
          wireDiameter: "4 мм",
          cardSize: "2000×6000 мм",
        }),
        searchVector: "сетка сварная вр-1 гост 23279 метизы кладочная дорожная",
      },
      // Цветной
      {
        categoryId: cats[6].id,
        name: "Лист алюминиевый",
        fullName: "Лист алюминиевый АМг2М 2×1200×3000 мм ГОСТ 21631-76",
        gost: "ГОСТ 21631-76",
        steelGrade: "АМг2М",
        dimensions: "2×1200×3000 мм",
        weight: "0.020",
        unit: "тонна",
        characteristics: JSON.stringify({
          thickness: "2 мм",
          width: "1200 мм",
          length: "3000 мм",
          material: "алюминиевый сплав",
        }),
        searchVector: "лист алюминиевый амг2м гост 21631 цветной алюминий",
      },
      {
        categoryId: cats[6].id,
        name: "Труба медная",
        fullName: "Труба медная М1 ⌀15×1 мм ГОСТ 617-2006",
        gost: "ГОСТ 617-2006",
        steelGrade: "М1",
        dimensions: "⌀15×1 мм",
        weight: "0.004",
        unit: "погонный метр",
        characteristics: JSON.stringify({
          outerDiameter: "15 мм",
          wallThickness: "1 мм",
          material: "медь",
        }),
        searchVector: "труба медная м1 гост 617 цветной медь",
      },
    ])
    .returning({ id: products.id });

  // ── Предложения (цены и наличие) ──
  const offerData: Array<{
    productId: number;
    manufacturerId: number;
    price: string;
    priceUnit: string;
    inStock: boolean;
    quantity: string;
    deliveryDays: number;
    minOrder: string;
  }> = [];

  // Генерируем предложения — привязываем товары к производителям
  const productMfrMap: Record<number, Array<{ mfrIdx: number; price: number; stock: boolean; qty: string; days: number }>> = {
    0: [ // Лист г/к 8мм
      { mfrIdx: 0, price: 52000, stock: true, qty: "350 тонн", days: 3 },
      { mfrIdx: 1, price: 51500, stock: true, qty: "200 тонн", days: 5 },
      { mfrIdx: 2, price: 53000, stock: true, qty: "500 тонн", days: 2 },
      { mfrIdx: 8, price: 54500, stock: true, qty: "100 тонн", days: 7 },
    ],
    1: [ // Лист г/к 10мм
      { mfrIdx: 0, price: 51000, stock: true, qty: "400 тонн", days: 3 },
      { mfrIdx: 1, price: 50500, stock: true, qty: "150 тонн", days: 5 },
      { mfrIdx: 2, price: 52500, stock: true, qty: "600 тонн", days: 2 },
    ],
    2: [ // Лист х/к
      { mfrIdx: 0, price: 62000, stock: true, qty: "100 тонн", days: 5 },
      { mfrIdx: 2, price: 61000, stock: true, qty: "200 тонн", days: 3 },
      { mfrIdx: 1, price: 63500, stock: true, qty: "80 тонн", days: 7 },
    ],
    3: [ // Лист оцинкованный
      { mfrIdx: 0, price: 78000, stock: true, qty: "50 тонн", days: 5 },
      { mfrIdx: 1, price: 76500, stock: true, qty: "70 тонн", days: 4 },
    ],
    4: [ // Лист рифлёный
      { mfrIdx: 0, price: 58000, stock: true, qty: "30 тонн", days: 7 },
      { mfrIdx: 1, price: 57000, stock: false, qty: "под заказ", days: 14 },
    ],
    5: [ // Арматура 12
      { mfrIdx: 3, price: 45000, stock: true, qty: "1000 тонн", days: 2 },
      { mfrIdx: 6, price: 44500, stock: true, qty: "500 тонн", days: 3 },
      { mfrIdx: 4, price: 46000, stock: true, qty: "300 тонн", days: 5 },
      { mfrIdx: 0, price: 45500, stock: true, qty: "200 тонн", days: 4 },
    ],
    6: [ // Арматура 16
      { mfrIdx: 3, price: 44000, stock: true, qty: "800 тонн", days: 2 },
      { mfrIdx: 6, price: 43500, stock: true, qty: "400 тонн", days: 3 },
      { mfrIdx: 4, price: 45000, stock: true, qty: "250 тонн", days: 5 },
    ],
    7: [ // Круг ст45
      { mfrIdx: 4, price: 56000, stock: true, qty: "80 тонн", days: 5 },
      { mfrIdx: 6, price: 57500, stock: true, qty: "50 тонн", days: 7 },
    ],
    8: [ // Квадрат
      { mfrIdx: 3, price: 49000, stock: true, qty: "40 тонн", days: 7 },
      { mfrIdx: 4, price: 50000, stock: false, qty: "под заказ", days: 14 },
    ],
    9: [ // Полоса
      { mfrIdx: 3, price: 48000, stock: true, qty: "60 тонн", days: 5 },
      { mfrIdx: 0, price: 49500, stock: true, qty: "30 тонн", days: 7 },
    ],
    10: [ // Шестигранник
      { mfrIdx: 4, price: 55000, stock: true, qty: "25 тонн", days: 7 },
      { mfrIdx: 6, price: 56000, stock: true, qty: "15 тонн", days: 10 },
    ],
    11: [ // Труба профильная
      { mfrIdx: 5, price: 59000, stock: true, qty: "150 тонн", days: 3 },
      { mfrIdx: 1, price: 58000, stock: true, qty: "100 тонн", days: 5 },
      { mfrIdx: 0, price: 60500, stock: true, qty: "80 тонн", days: 4 },
    ],
    12: [ // Труба бесшовная
      { mfrIdx: 5, price: 82000, stock: true, qty: "50 тонн", days: 5 },
      { mfrIdx: 9, price: 80000, stock: true, qty: "70 тонн", days: 4 },
      { mfrIdx: 10, price: 83500, stock: true, qty: "40 тонн", days: 7 },
    ],
    13: [ // Труба ВГП
      { mfrIdx: 5, price: 64000, stock: true, qty: "200 тонн", days: 3 },
      { mfrIdx: 9, price: 63000, stock: true, qty: "150 тонн", days: 4 },
    ],
    14: [ // Труба электросварная
      { mfrIdx: 5, price: 56000, stock: true, qty: "100 тонн", days: 3 },
      { mfrIdx: 10, price: 55000, stock: true, qty: "80 тонн", days: 5 },
    ],
    15: [ // Двутавр 20Б1
      { mfrIdx: 3, price: 68000, stock: true, qty: "60 тонн", days: 5 },
      { mfrIdx: 6, price: 67000, stock: true, qty: "40 тонн", days: 7 },
      { mfrIdx: 1, price: 69500, stock: true, qty: "30 тонн", days: 5 },
    ],
    16: [ // Двутавр 30Б1
      { mfrIdx: 3, price: 66000, stock: true, qty: "50 тонн", days: 5 },
      { mfrIdx: 6, price: 65500, stock: true, qty: "35 тонн", days: 7 },
    ],
    17: [ // Швеллер 16П
      { mfrIdx: 3, price: 61000, stock: true, qty: "80 тонн", days: 5 },
      { mfrIdx: 1, price: 60000, stock: true, qty: "60 тонн", days: 5 },
      { mfrIdx: 6, price: 62500, stock: true, qty: "40 тонн", days: 7 },
    ],
    18: [ // Швеллер 20У
      { mfrIdx: 3, price: 60000, stock: true, qty: "70 тонн", days: 5 },
      { mfrIdx: 1, price: 59000, stock: true, qty: "50 тонн", days: 5 },
    ],
    19: [ // Уголок 50×50
      { mfrIdx: 3, price: 53000, stock: true, qty: "100 тонн", days: 3 },
      { mfrIdx: 6, price: 52000, stock: true, qty: "60 тонн", days: 5 },
      { mfrIdx: 1, price: 54500, stock: true, qty: "40 тонн", days: 7 },
    ],
    20: [ // Уголок 75×75
      { mfrIdx: 3, price: 52000, stock: true, qty: "80 тонн", days: 3 },
      { mfrIdx: 6, price: 51500, stock: true, qty: "50 тонн", days: 5 },
    ],
    21: [ // Уголок неравнополочный
      { mfrIdx: 3, price: 55000, stock: true, qty: "30 тонн", days: 7 },
      { mfrIdx: 6, price: 54000, stock: false, qty: "под заказ", days: 14 },
    ],
    22: [ // Лист нержавеющий
      { mfrIdx: 6, price: 285000, stock: true, qty: "10 тонн", days: 7 },
      { mfrIdx: 7, price: 280000, stock: true, qty: "15 тонн", days: 5 },
    ],
    23: [ // Труба нержавеющая
      { mfrIdx: 5, price: 320000, stock: true, qty: "5 тонн", days: 10 },
      { mfrIdx: 9, price: 315000, stock: true, qty: "8 тонн", days: 7 },
    ],
    24: [ // Круг нержавеющий
      { mfrIdx: 4, price: 295000, stock: true, qty: "3 тонн", days: 10 },
      { mfrIdx: 7, price: 290000, stock: false, qty: "под заказ", days: 14 },
    ],
    25: [ // Проволока
      { mfrIdx: 6, price: 42000, stock: true, qty: "20 тонн", days: 5 },
      { mfrIdx: 0, price: 43000, stock: true, qty: "15 тонн", days: 7 },
    ],
    26: [ // Канат
      { mfrIdx: 6, price: 95000, stock: true, qty: "5 тонн", days: 7 },
    ],
    27: [ // Сетка сварная
      { mfrIdx: 6, price: 38000, stock: true, qty: "10000 м²", days: 3 },
      { mfrIdx: 3, price: 37000, stock: true, qty: "5000 м²", days: 5 },
    ],
    28: [ // Лист алюминиевый
      { mfrIdx: 7, price: 420000, stock: true, qty: "5 тонн", days: 10 },
    ],
    29: [ // Труба медная
      { mfrIdx: 5, price: 850000, stock: true, qty: "2 тонн", days: 14 },
    ],
  };

  for (const [prodIdx, mfrOffers] of Object.entries(productMfrMap)) {
    const productId = prods[Number(prodIdx)]?.id;
    if (!productId) continue;
    for (const o of mfrOffers) {
      const manufacturerId = mfrs[o.mfrIdx]?.id;
      if (!manufacturerId) continue;
      offerData.push({
        productId,
        manufacturerId,
        price: String(o.price),
        priceUnit: "руб/тонна",
        inStock: o.stock,
        quantity: o.qty,
        deliveryDays: o.days,
        minOrder: "1 тонна",
      });
    }
  }

  await db.insert(offers).values(offerData);

  console.log(`✅ Seeded: ${mfrs.length} manufacturers, ${cats.length} categories, ${prods.length} products, ${offerData.length} offers`);
}

seed()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
