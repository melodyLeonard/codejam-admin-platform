import type { TranslationTree } from './types'

export const ig: TranslationTree = {
  errors: {
    auth: {
      unauthenticated: 'Biko banye iji gaa n’ihu.',
      forbidden: 'Enweghị ikike ịme ihe a.',
      mentorRequired: 'Achọrọ ikike onye nduzi.',
      superadminRequired: 'Achọrọ ikike onye nchịkwa.',
    },
    generic: {
      internal: 'Ihe mehiere. Biko nwaa ọzọ.',
      notFound: 'Anyị enweghị ike ịchọta ihe ị chọrọ.',
      badRequest: 'Arịrịọ ahụ adabaghị.',
      validation: 'Biko lelee ntinye gị ma nwaa ọzọ.',
      rateLimited: 'Arịrịọ ọtụtụ. Biko chere obere oge.',
      unavailable: 'Ọrụ a adịghị ugbu a.',
      network: 'Njehie netwọk. Lelee njikọ gị ma nwaa ọzọ.',
      payloadTooLarge: 'Arịrịọ ahụ buru ibu.',
    },
    payment: {
      failed: 'Enweghị ike ịkwụ ụgwọ. Biko nwaa ọzọ.',
      notFound: 'A naghị ahụ ụgwọ.',
      cancelled: 'Akagbuola ụgwọ.',
    },
    commerce: {
      productNotFound: 'Ngwaahịa a adịghị.',
      productNotPurchasable: 'Enweghị ike ịzụta ngwaahịa a ugbu a.',
    },
    studio: {
      recordingNotFound: 'A naghị ahụ ndekọ.',
      seriesNotFound: 'A naghị ahụ usoro.',
      loadFailed: 'Enweghị ike ibunye data studio.',
    },
    live: {
      mediaUnavailable: 'Enweghị ike ịnweta igwefoto ma ọ bụ igwe okwu.',
      permissionDenied: 'Ajụjụ ịnweta igwefoto na igwe okwu.',
      deviceNotFound: 'Achọtaghị igwefoto ma ọ bụ igwe okwu na ngwaọrụ a.',
    },
  },
  shell: {
    nav: {
      explore: 'Nyochaa',
      mentors: 'Ndị nduzi',
      dashboard: 'Mmụta m',
      live: 'Ozugbo',
      bootcamp: 'Bootcamp',
    },
    header: {
      signIn: 'Banye',
      teach: 'Kụzie',
      searchPlaceholder: 'Chọọ nkuzi, ndị nduzi…',
    },
    explore: {
      loading: 'Na-ebubata nkuzi…',
      liveNow: 'OZUGBO UGBU A',
      featuredBootcamp: 'BOOTCAMP A KỌLITERE',
      enrollNow: 'Debanye aha ugbu a',
      joinStream: 'Sonye na ngosi',
      popularSeries: 'Usoro ewu ewu',
      topMentors: 'Ndị nduzi kacha mma',
    },
    dashboard: {
      continueLearning: 'Gaa n’ihu na mmụta',
      upcomingLive: 'Ihe ozugbo na-abịa',
      yourStats: 'Ọnụọgụgụ gị',
    },
  },
  common: {
    all: 'Niile',
  },
  language: {
    label: 'Asụsụ',
  },
}