import type { Dictionary } from '@/shared/i18n'

import type { PlaceId } from '../model/place'

interface XonobodCopy {
  readonly title: string
  readonly now: string
  readonly clock: string
  readonly places: string
  readonly scene: string
  readonly items: Readonly<Record<PlaceId, { readonly name: string; readonly text: string }>>
}

export const xonobodCopy: Dictionary<XonobodCopy> = {
  uz: {
    title: 'Men andijonlikman, bu esa Xonobod',
    now: 'Hozir',
    clock: 'Xonobodda vaqt',
    places: 'Xonoboddagi joylar',
    scene:
      'Xonobod rasmi: chinorlar ostidagi Fozilmon ota maqbarasi, shahar nomi yashil harflarda yozilgan Xontog‘ va charxpalak, kanat yo‘li, to‘g‘on va Qoradaryo',
    items: {
      fozilmon: {
        name: 'Fozilmon ota',
        text: 'Keksa chinorlar ostidagi sakkiz qirrali g‘ishtin maqbara. Yonidagi buloqni shifobaxsh deb bilishadi, unga ziyoratchilar keladi.',
      },
      hill: {
        name: 'Xontog‘',
        text: 'Rivoyatga ko‘ra, xon bu yerning shamolini 200 tangaga sotib olib, keyin odamlardan haq so‘ragan. Tog‘ni bosing: shamol esadi.',
      },
      cable: {
        name: 'Kanat yo‘li',
        text: 'Sovet davridan beri odamlarni shahar markazidan Xontog‘ga olib chiqadi. Bosing: kabinalar yuradi.',
      },
      dam: {
        name: 'Andijon to‘g‘oni',
        text: 'Balandligi 115 metr, uzunligi bir kilometrdan oshadi. Ortidagi suv omborini odamlar Andijon dengizi deydi.',
      },
      river: {
        name: 'Qoradaryo',
        text: 'Xonobod uning o‘ng sohilida, Andijondan 70 km sharqda joylashgan. Salqin havosi uchun uni O‘zbekiston Shveysariyasi deyishadi.',
      },
    },
  },
  ru: {
    title: 'Я из Андижана, а это Ханабад',
    now: 'Сейчас',
    clock: 'Время в Ханабаде',
    places: 'Места в Ханабаде',
    scene:
      'Рисунок Ханабада: мавзолей Фозилмон-ота под чинарами, гора Хантаг с названием города зелёными буквами и колесом обозрения, канатная дорога, плотина и река Карадарья',
    items: {
      fozilmon: {
        name: 'Фозилмон-ота',
        text: 'Восьмигранный кирпичный мавзолей под старыми чинарами. Рядом родник, который считают целебным: к нему едут паломники.',
      },
      hill: {
        name: 'Гора Хантаг',
        text: 'По легенде, хан купил здешний ветер за 200 таньга, а потом брал с людей плату за него. Нажмите на гору: подует.',
      },
      cable: {
        name: 'Канатная дорога',
        text: 'Ещё с советских времён поднимает людей из центра города на Хантаг. Нажмите, и кабинки поедут.',
      },
      dam: {
        name: 'Андижанская плотина',
        text: 'Высота стены 115 метров, длина больше километра. Водохранилище за ней местные зовут Андижанским морем.',
      },
      river: {
        name: 'Карадарья',
        text: 'Ханабад стоит на её правом берегу, в 70 км к востоку от Андижана. За прохладу его зовут узбекской Швейцарией.',
      },
    },
  },
  en: {
    title: 'I’m from Andijan. This is Khanabad',
    now: 'Now',
    clock: 'Time in Khanabad',
    places: 'Places in Khanabad',
    scene:
      'A drawing of Khanabad: the Fozilmon Ota mausoleum under plane trees, Xontog‘ hill with the town’s name in green letters and a big wheel, a cable car, the dam and the Karadarya river',
    items: {
      fozilmon: {
        name: 'Fozilmon Ota',
        text: 'An octagonal brick mausoleum under old plane trees. Pilgrims come to the spring beside it, which is believed to heal.',
      },
      hill: {
        name: 'Xontog‘ hill',
        text: 'Legend has it a khan bought the breeze here for 200 tanga, then charged people for using it. Tap the hill and the wind picks up.',
      },
      cable: {
        name: 'Cable car',
        text: 'It has carried people from the town centre up Xontog‘ since Soviet times. Tap it for a ride.',
      },
      dam: {
        name: 'Andijan dam',
        text: 'The wall is 115 metres high and over a kilometre long. Locals call the water behind it the Andijan Sea.',
      },
      river: {
        name: 'Karadarya',
        text: 'Khanabad stands on its right bank, some 70 km east of Andijan. The cool air earned it the name “Switzerland of Uzbekistan”.',
      },
    },
  },
}
