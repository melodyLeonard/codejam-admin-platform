import type { TranslationTree } from './types'

export const ha: TranslationTree = {
  errors: {
    auth: {
      unauthenticated: 'Don Allah shiga don ci gaba.',
      forbidden: 'Ba ku da izinin yin wannan.',
      mentorRequired: 'Ana buƙatar damar mai jagora.',
      superadminRequired: 'Ana buƙatar damar mai gudanarwa.',
    },
    generic: {
      internal: 'Wani abu ya faru. Don Allah sake gwadawa.',
      notFound: 'Ba mu sami abin da kuke nema ba.',
      badRequest: 'Bukatar ba ta dace ba.',
      validation: 'Don Allah duba shigarwar ku kuma sake gwadawa.',
      rateLimited: 'Bukatu da yawa. Don Allah jira kaɗan.',
      unavailable: 'Wannan sabis ba ya samuwa a yanzu.',
      network: 'Kuskuren hanyar sadarwa. Duba haɗin ku kuma sake gwadawa.',
      payloadTooLarge: 'Bukatar ta yi girma.',
    },
    payment: {
      failed: 'An kasa aiwatar da biyan kuɗi. Don Allah sake gwadawa.',
      notFound: 'Ba a sami biyan kuɗi ba.',
      cancelled: 'An soke biyan kuɗi.',
    },
    commerce: {
      productNotFound: 'Wannan samfur ba ya samuwa.',
      productNotPurchasable: 'Ba za a iya sayen wannan samfur yanzu ba.',
    },
    studio: {
      recordingNotFound: 'Ba a sami rikodin ba.',
      seriesNotFound: 'Ba a sami jeri ba.',
      loadFailed: 'An kasa loda bayanan studio.',
    },
    live: {
      mediaUnavailable: 'An kasa samun kamara ko makirufo.',
      permissionDenied: 'An hana samun kamara da makirufo.',
      deviceNotFound: 'Ba a sami kamara ko makirufo a wannan na’ura ba.',
    },
  },
  shell: {
    nav: {
      explore: 'Bincika',
      mentors: 'Masu jagora',
      dashboard: 'Karatuna',
      live: 'Kai tsaye',
      bootcamp: 'Bootcamp',
    },
    header: {
      signIn: 'Shiga',
      teach: 'Koyar',
      searchPlaceholder: 'Nemo kwasa-kwasai, masu jagora…',
    },
    explore: {
      loading: 'Ana lodin kwasa-kwasai…',
      liveNow: 'KAI TSAYE YANZU',
      featuredBootcamp: 'BOOTCAMP MAI FICE',
      enrollNow: 'Yi rajista yanzu',
      joinStream: 'Shiga kai tsaye',
      popularSeries: 'Shahararrun jeri',
      topMentors: 'Manyan masu jagora',
    },
    dashboard: {
      continueLearning: 'Ci gaba da karatu',
      upcomingLive: 'Kai tsaye mai zuwa',
      yourStats: 'Kididdigarka',
    },
  },
  common: {
    all: 'Duka',
  },
  language: {
    label: 'Harshe',
  },
}