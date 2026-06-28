import type { TranslationTree } from './types'

export const yo: TranslationTree = {
  errors: {
    auth: {
      unauthenticated: 'Jọ̀wọ́ wọlé láti tẹ̀síwájú.',
      forbidden: 'O kò ní àṣẹ láti ṣe èyí.',
      mentorRequired: 'Àṣẹ olùkọ́ nílò.',
      superadminRequired: 'Àṣẹ alákòóso nílò.',
    },
    generic: {
      internal: 'Nǹkan kan ṣẹlẹ̀. Jọ̀wọ́ gbìyànjú sí i.',
      notFound: 'A kò rí ohun tí o ń wá.',
      badRequest: 'Ìbéèrè yẹn kò tọ́.',
      validation: 'Jọ̀wọ́ ṣàyẹ̀wò àwọn àtẹ̀jáde rẹ kí o sì gbìyànjú sí i.',
      rateLimited: 'Ìbéèrè pọ̀ jù. Jọ̀wọ́ dúró díẹ̀.',
      unavailable: 'Iṣẹ́ yìí kò sí lọ́wọ́lọ́wọ́.',
      network: 'Àṣìṣe nẹ́tíwọ́ọ̀kì. Ṣàyẹ̀wò àsopọ̀ rẹ kí o sì gbìyànjú sí i.',
      payloadTooLarge: 'Ìbéèrè náà tóbi jù.',
    },
    payment: {
      failed: 'A kò lè ṣe ìsanwó. Jọ̀wọ́ gbìyànjú sí i.',
      notFound: 'A kò rí ìsanwó.',
      cancelled: 'A fagilé ìsanwó.',
    },
    commerce: {
      productNotFound: 'Ọjà yìí kò sí.',
      productNotPurchasable: 'A kò lè ra ọjà yìí báyìí.',
    },
    studio: {
      recordingNotFound: 'A kò rí ìgbàsílẹ̀.',
      seriesNotFound: 'A kò rí ẹ̀ka.',
      loadFailed: 'A kò lè gbé dátà studio wọlé.',
    },
    live: {
      mediaUnavailable: 'A kò lè wọlé sí kámẹ́rà tàbí gbohùngbohùn.',
      permissionDenied: 'A kọ̀ ọ́ láti wọlé sí kámẹ́rà àti gbohùngbohùn.',
      deviceNotFound: 'A kò rí kámẹ́rà tàbí gbohùngbohùn lórí ẹ̀rọ yìí.',
    },
  },
  shell: {
    nav: {
      explore: 'Ṣàwárí',
      mentors: 'Àwọn olùkọ́',
      dashboard: 'Ẹ̀kọ́ mi',
      live: 'Tààrà',
      bootcamp: 'Bootcamp',
    },
    header: {
      signIn: 'Wọlé',
      teach: 'Kọ́ni',
      searchPlaceholder: 'Wá ìdánilẹ́kọ̀ọ, olùkọ́…',
    },
    explore: {
      loading: 'Ń gbé àwọn ìdánilẹ́kọ̀ọ wọlé…',
      liveNow: 'TÀÀRÀ BÁYÌÍ',
      featuredBootcamp: 'BOOTCAMP TÍ A YÀN',
      enrollNow: 'Forúkọsílẹ̀ báyìí',
      joinStream: 'Dárapọ̀ mọ́ ìtàjáde',
      popularSeries: 'Àwọn ẹ̀ka gbajúmọ̀',
      topMentors: 'Àwọn olùkọ́ tó dára jù',
    },
    dashboard: {
      continueLearning: 'Tẹ̀síwájú nínú ẹ̀kọ́',
      upcomingLive: 'Tààrà tó ń bọ̀',
      yourStats: 'Ìṣirò rẹ',
    },
  },
  common: {
    all: 'Gbogbo',
  },
  language: {
    label: 'Èdè',
  },
}