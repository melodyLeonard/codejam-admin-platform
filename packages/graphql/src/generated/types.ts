import { gql } from '@apollo/client';
import * as ApolloReactCommon from '@apollo/client/react';
import * as ApolloReactHooks from '@apollo/client/react';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type ConfirmPaymentInput = {
  readonly reference: Scalars['String']['input'];
};

export type Course = {
  readonly __typename?: 'Course';
  readonly category: Scalars['String']['output'];
  readonly duration: Scalars['String']['output'];
  readonly icon: Scalars['String']['output'];
  readonly id: Scalars['String']['output'];
  readonly ink: Scalars['String']['output'];
  readonly lessons: Scalars['Int']['output'];
  readonly mentor: Scalars['String']['output'];
  readonly price: Scalars['String']['output'];
  readonly rating: Scalars['String']['output'];
  readonly reviews: Scalars['String']['output'];
  readonly tint: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
};

export type CreatePaymentIntentInput = {
  readonly email: Scalars['String']['input'];
  readonly productId: Scalars['String']['input'];
  readonly productType: Scalars['String']['input'];
};

export type CreateSeriesInput = {
  readonly category: Scalars['String']['input'];
  readonly certificateEnabled: InputMaybe<Scalars['Boolean']['input']>;
  readonly description: Scalars['String']['input'];
  readonly level: Scalars['String']['input'];
  readonly priceCents: InputMaybe<Scalars['Int']['input']>;
  readonly pricingModel: Scalars['String']['input'];
  readonly title: Scalars['String']['input'];
};

export type EditorChapter = {
  readonly __typename?: 'EditorChapter';
  readonly id: Scalars['String']['output'];
  readonly label: Scalars['String']['output'];
  readonly position: Scalars['Float']['output'];
};

export type EditorChapterInput = {
  readonly id: Scalars['String']['input'];
  readonly label: Scalars['String']['input'];
  readonly position: Scalars['Float']['input'];
};

export type Enrollment = {
  readonly __typename?: 'Enrollment';
  readonly createdAt: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly productId: Scalars['String']['output'];
  readonly productType: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
};

export type ExploreCourses = {
  readonly __typename?: 'ExploreCourses';
  readonly filters: ReadonlyArray<Scalars['String']['output']>;
  readonly items: ReadonlyArray<Course>;
};

export type ExploreHero = {
  readonly __typename?: 'ExploreHero';
  readonly featured: ExploreHeroFeatured;
  readonly liveNow: ExploreHeroLiveNow;
};

export type ExploreHeroFeatured = {
  readonly __typename?: 'ExploreHeroFeatured';
  readonly description: Scalars['String']['output'];
  readonly enrollPath: Scalars['String']['output'];
  readonly eyebrow: Scalars['String']['output'];
  readonly path: Scalars['String']['output'];
  readonly primaryCta: Scalars['String']['output'];
  readonly secondaryCta: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
};

export type ExploreHeroLiveNow = {
  readonly __typename?: 'ExploreHeroLiveNow';
  readonly cta: Scalars['String']['output'];
  readonly mentor: Scalars['String']['output'];
  readonly path: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
};

export type LedgerEntry = {
  readonly __typename?: 'LedgerEntry';
  readonly accountId: Scalars['String']['output'];
  readonly accountName: Scalars['String']['output'];
  readonly amountCents: Scalars['Int']['output'];
  readonly createdAt: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly journalId: Scalars['ID']['output'];
  readonly paystackReference: Maybe<Scalars['String']['output']>;
  readonly side: Scalars['String']['output'];
};

export type Mutation = {
  readonly __typename?: 'Mutation';
  readonly confirmPayment: Purchase;
  readonly createPaymentIntent: PaymentIntent;
  readonly createSeries: StudioSeries;
  readonly publishSeries: StudioSeries;
  readonly releaseRecording: RecordingEditorConfig;
  readonly saveRecordingDraft: RecordingEditorConfig;
  readonly updateStudioPayout: StudioPayoutAccount;
};


export type MutationConfirmPaymentArgs = {
  input: ConfirmPaymentInput;
};


export type MutationCreatePaymentIntentArgs = {
  input: CreatePaymentIntentInput;
};


export type MutationCreateSeriesArgs = {
  input: CreateSeriesInput;
};


export type MutationPublishSeriesArgs = {
  id: Scalars['ID']['input'];
};


export type MutationReleaseRecordingArgs = {
  id: Scalars['String']['input'];
};


export type MutationSaveRecordingDraftArgs = {
  input: SaveRecordingDraftInput;
};


export type MutationUpdateStudioPayoutArgs = {
  input: UpdateStudioPayoutInput;
};

export type PaymentIntent = {
  readonly __typename?: 'PaymentIntent';
  readonly accessCode: Scalars['String']['output'];
  readonly amountCents: Scalars['Int']['output'];
  readonly authorizationUrl: Scalars['String']['output'];
  readonly currency: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly reference: Scalars['String']['output'];
};

export type PaystackBank = {
  readonly __typename?: 'PaystackBank';
  readonly code: Scalars['String']['output'];
  readonly name: Scalars['String']['output'];
  readonly slug: Scalars['String']['output'];
};

export type PaystackReconciliationRow = {
  readonly __typename?: 'PaystackReconciliationRow';
  readonly amountCents: Scalars['Int']['output'];
  readonly createdAt: Scalars['String']['output'];
  readonly ledgerDebitCents: Scalars['Int']['output'];
  readonly reference: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
};

export type Purchase = {
  readonly __typename?: 'Purchase';
  readonly amountCents: Scalars['Int']['output'];
  readonly createdAt: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly productId: Scalars['String']['output'];
  readonly productType: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
};

export type Query = {
  readonly __typename?: 'Query';
  readonly course: Maybe<Course>;
  readonly exploreCourses: ExploreCourses;
  readonly exploreHero: ExploreHero;
  readonly ledgerJournal: ReadonlyArray<LedgerEntry>;
  readonly me: Maybe<User>;
  readonly myEnrollments: ReadonlyArray<Enrollment>;
  readonly myPurchases: ReadonlyArray<Purchase>;
  readonly paystackBanks: ReadonlyArray<PaystackBank>;
  readonly paystackReconciliation: ReadonlyArray<PaystackReconciliationRow>;
  readonly recordingEditor: RecordingEditorConfig;
  readonly resolveBankAccount: ResolvedBankAccount;
  readonly search: SearchResults;
  readonly studioContent: StudioContent;
  readonly studioEarnings: StudioEarnings;
  readonly studioOverview: StudioOverview;
  readonly studioStudents: StudioStudents;
};


export type QueryCourseArgs = {
  id: Scalars['String']['input'];
};


export type QueryRecordingEditorArgs = {
  id: Scalars['String']['input'];
};


export type QueryResolveBankAccountArgs = {
  accountNumber: Scalars['String']['input'];
  bankCode: Scalars['String']['input'];
};


export type QuerySearchArgs = {
  query: Scalars['String']['input'];
};

export type RecordingEditorConfig = {
  readonly __typename?: 'RecordingEditorConfig';
  readonly addTo: Scalars['String']['output'];
  readonly autoCaptions: Scalars['Boolean']['output'];
  readonly chapters: ReadonlyArray<EditorChapter>;
  readonly defaultRelease: Scalars['String']['output'];
  readonly defaultVisibility: Scalars['String']['output'];
  readonly headerTitle: Scalars['String']['output'];
  readonly id: Scalars['String']['output'];
  readonly releaseOptions: ReadonlyArray<Scalars['String']['output']>;
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly trimIn: Scalars['Float']['output'];
  readonly trimOut: Scalars['Float']['output'];
  readonly videoUrl: Scalars['String']['output'];
  readonly visibilityOptions: ReadonlyArray<Scalars['String']['output']>;
  readonly waveform: ReadonlyArray<Scalars['Float']['output']>;
};

export type ResolvedBankAccount = {
  readonly __typename?: 'ResolvedBankAccount';
  readonly accountName: Scalars['String']['output'];
  readonly accountNumber: Scalars['String']['output'];
  readonly bankCode: Scalars['String']['output'];
};

export type SaveRecordingDraftInput = {
  readonly autoCaptions: InputMaybe<Scalars['Boolean']['input']>;
  readonly chapters: InputMaybe<ReadonlyArray<EditorChapterInput>>;
  readonly defaultRelease: InputMaybe<Scalars['String']['input']>;
  readonly defaultVisibility: InputMaybe<Scalars['String']['input']>;
  readonly id: Scalars['String']['input'];
  readonly title: InputMaybe<Scalars['String']['input']>;
  readonly trimIn: InputMaybe<Scalars['Float']['input']>;
  readonly trimOut: InputMaybe<Scalars['Float']['input']>;
};

export type SearchCourseHit = {
  readonly __typename?: 'SearchCourseHit';
  readonly category: Scalars['String']['output'];
  readonly duration: Scalars['String']['output'];
  readonly icon: Scalars['String']['output'];
  readonly id: Scalars['String']['output'];
  readonly ink: Scalars['String']['output'];
  readonly lessons: Scalars['Int']['output'];
  readonly mentor: Scalars['String']['output'];
  readonly price: Scalars['String']['output'];
  readonly rating: Scalars['String']['output'];
  readonly reviews: Scalars['String']['output'];
  readonly tint: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
};

export type SearchMentorHit = {
  readonly __typename?: 'SearchMentorHit';
  readonly courseIds: ReadonlyArray<Scalars['String']['output']>;
  readonly id: Scalars['String']['output'];
  readonly ink: Scalars['String']['output'];
  readonly name: Scalars['String']['output'];
  readonly rating: Scalars['String']['output'];
  readonly reviews: Scalars['String']['output'];
  readonly role: Scalars['String']['output'];
  readonly tint: Scalars['String']['output'];
};

export type SearchResults = {
  readonly __typename?: 'SearchResults';
  readonly courses: ReadonlyArray<SearchCourseHit>;
  readonly mentors: ReadonlyArray<SearchMentorHit>;
  readonly query: Scalars['String']['output'];
};

export type StudioActivityItem = {
  readonly __typename?: 'StudioActivityItem';
  readonly color: Scalars['String']['output'];
  readonly icon: Scalars['String']['output'];
  readonly text: Scalars['String']['output'];
  readonly time: Scalars['String']['output'];
};

export type StudioAttentionItem = {
  readonly __typename?: 'StudioAttentionItem';
  readonly href: Maybe<Scalars['String']['output']>;
  readonly label: Scalars['String']['output'];
  readonly tone: Scalars['String']['output'];
};

export type StudioChartBar = {
  readonly __typename?: 'StudioChartBar';
  readonly color: Scalars['String']['output'];
  readonly height: Scalars['String']['output'];
};

export type StudioContent = {
  readonly __typename?: 'StudioContent';
  readonly items: ReadonlyArray<StudioContentItem>;
  readonly tabs: ReadonlyArray<Scalars['String']['output']>;
};

export type StudioContentItem = {
  readonly __typename?: 'StudioContentItem';
  readonly icon: Scalars['String']['output'];
  readonly ink: Scalars['String']['output'];
  readonly lessons: Scalars['String']['output'];
  readonly rating: Scalars['String']['output'];
  readonly revenue: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly statusBg: Scalars['String']['output'];
  readonly statusFg: Scalars['String']['output'];
  readonly students: Scalars['String']['output'];
  readonly tint: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
};

export type StudioEarnings = {
  readonly __typename?: 'StudioEarnings';
  readonly monthBars: ReadonlyArray<StudioChartBar>;
  readonly payout: StudioPayoutAccount;
  readonly summary: StudioEarningsSummary;
  readonly transactions: ReadonlyArray<StudioTransactionItem>;
};

export type StudioEarningsSummary = {
  readonly __typename?: 'StudioEarningsSummary';
  readonly balance: Scalars['String']['output'];
  readonly lifetime: Scalars['String']['output'];
  readonly lifetimeMeta: Scalars['String']['output'];
  readonly monthDelta: Scalars['String']['output'];
  readonly thisMonth: Scalars['String']['output'];
};

export type StudioFunnelStep = {
  readonly __typename?: 'StudioFunnelStep';
  readonly label: Scalars['String']['output'];
  readonly value: Scalars['String']['output'];
  readonly width: Scalars['String']['output'];
};

export type StudioKpi = {
  readonly __typename?: 'StudioKpi';
  readonly delta: Scalars['String']['output'];
  readonly deltaColor: Scalars['String']['output'];
  readonly label: Scalars['String']['output'];
  readonly value: Scalars['String']['output'];
};

export type StudioOverview = {
  readonly __typename?: 'StudioOverview';
  readonly activity: ReadonlyArray<StudioActivityItem>;
  readonly attentionItems: ReadonlyArray<StudioAttentionItem>;
  readonly chartBars: ReadonlyArray<StudioChartBar>;
  readonly funnel: ReadonlyArray<StudioFunnelStep>;
  readonly kpis: ReadonlyArray<StudioKpi>;
  readonly topCourses: ReadonlyArray<StudioTopCourse>;
  readonly traffic: ReadonlyArray<StudioTrafficSource>;
};

export type StudioPayoutAccount = {
  readonly __typename?: 'StudioPayoutAccount';
  readonly accountNumber: Scalars['String']['output'];
  readonly autoWithdraw: Scalars['Boolean']['output'];
  readonly bank: Scalars['String']['output'];
  readonly bankCode: Scalars['String']['output'];
  readonly name: Scalars['String']['output'];
};

export type StudioSeries = {
  readonly __typename?: 'StudioSeries';
  readonly category: Scalars['String']['output'];
  readonly certificateEnabled: Scalars['Boolean']['output'];
  readonly description: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly level: Scalars['String']['output'];
  readonly priceCents: Maybe<Scalars['Int']['output']>;
  readonly pricingModel: Scalars['String']['output'];
  readonly status: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
};

export type StudioStudentItem = {
  readonly __typename?: 'StudioStudentItem';
  readonly barColor: Scalars['String']['output'];
  readonly course: Scalars['String']['output'];
  readonly initials: Scalars['String']['output'];
  readonly ink: Scalars['String']['output'];
  readonly lastActive: Scalars['String']['output'];
  readonly lastColor: Scalars['String']['output'];
  readonly name: Scalars['String']['output'];
  readonly progress: Scalars['String']['output'];
  readonly tint: Scalars['String']['output'];
};

export type StudioStudents = {
  readonly __typename?: 'StudioStudents';
  readonly items: ReadonlyArray<StudioStudentItem>;
  readonly tabs: ReadonlyArray<Scalars['String']['output']>;
  readonly total: Scalars['String']['output'];
};

export type StudioTopCourse = {
  readonly __typename?: 'StudioTopCourse';
  readonly color: Scalars['String']['output'];
  readonly meta: Scalars['String']['output'];
  readonly revenue: Scalars['String']['output'];
  readonly title: Scalars['String']['output'];
  readonly width: Scalars['String']['output'];
};

export type StudioTrafficSource = {
  readonly __typename?: 'StudioTrafficSource';
  readonly label: Scalars['String']['output'];
  readonly pct: Scalars['String']['output'];
  readonly width: Scalars['String']['output'];
};

export type StudioTransactionItem = {
  readonly __typename?: 'StudioTransactionItem';
  readonly amount: Scalars['String']['output'];
  readonly label: Scalars['String']['output'];
  readonly sub: Scalars['String']['output'];
  readonly tone: Scalars['String']['output'];
};

export type UpdateStudioPayoutInput = {
  readonly accountName: Scalars['String']['input'];
  readonly accountNumber: Scalars['String']['input'];
  readonly bankCode: Scalars['String']['input'];
  readonly bankName: Scalars['String']['input'];
};

export type User = {
  readonly __typename?: 'User';
  readonly email: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly name: Scalars['String']['output'];
  readonly role: Scalars['String']['output'];
};

export type LedgerJournalQueryVariables = Exact<{ [key: string]: never; }>;


export type LedgerJournalQuery = { readonly __typename?: 'Query', readonly ledgerJournal: ReadonlyArray<{ readonly __typename?: 'LedgerEntry', readonly id: string, readonly journalId: string, readonly accountId: string, readonly accountName: string, readonly amountCents: number, readonly side: string, readonly paystackReference: string | null, readonly createdAt: string }> };

export type PaystackReconciliationQueryVariables = Exact<{ [key: string]: never; }>;


export type PaystackReconciliationQuery = { readonly __typename?: 'Query', readonly paystackReconciliation: ReadonlyArray<{ readonly __typename?: 'PaystackReconciliationRow', readonly reference: string, readonly amountCents: number, readonly ledgerDebitCents: number, readonly status: string, readonly createdAt: string }> };

export type ExploreCoursesQueryVariables = Exact<{ [key: string]: never; }>;


export type ExploreCoursesQuery = { readonly __typename?: 'Query', readonly exploreCourses: { readonly __typename?: 'ExploreCourses', readonly filters: ReadonlyArray<string>, readonly items: ReadonlyArray<{ readonly __typename?: 'Course', readonly id: string, readonly title: string, readonly mentor: string, readonly lessons: number, readonly duration: string, readonly rating: string, readonly reviews: string, readonly price: string, readonly category: string, readonly icon: string, readonly tint: string, readonly ink: string }> } };

export type MeQueryVariables = Exact<{ [key: string]: never; }>;


export type MeQuery = { readonly __typename?: 'Query', readonly me: { readonly __typename?: 'User', readonly id: string, readonly email: string, readonly name: string, readonly role: string } | null };

export type CreatePaymentIntentMutationVariables = Exact<{
  input: CreatePaymentIntentInput;
}>;


export type CreatePaymentIntentMutation = { readonly __typename?: 'Mutation', readonly createPaymentIntent: { readonly __typename?: 'PaymentIntent', readonly id: string, readonly reference: string, readonly amountCents: number, readonly currency: string, readonly authorizationUrl: string, readonly accessCode: string } };

export type ConfirmPaymentMutationVariables = Exact<{
  input: ConfirmPaymentInput;
}>;


export type ConfirmPaymentMutation = { readonly __typename?: 'Mutation', readonly confirmPayment: { readonly __typename?: 'Purchase', readonly id: string, readonly productType: string, readonly productId: string, readonly amountCents: number, readonly status: string, readonly createdAt: string } };

export type MyPurchasesQueryVariables = Exact<{ [key: string]: never; }>;


export type MyPurchasesQuery = { readonly __typename?: 'Query', readonly myPurchases: ReadonlyArray<{ readonly __typename?: 'Purchase', readonly id: string, readonly productType: string, readonly productId: string, readonly amountCents: number, readonly status: string, readonly createdAt: string }> };

export type MyEnrollmentsQueryVariables = Exact<{ [key: string]: never; }>;


export type MyEnrollmentsQuery = { readonly __typename?: 'Query', readonly myEnrollments: ReadonlyArray<{ readonly __typename?: 'Enrollment', readonly id: string, readonly productType: string, readonly productId: string, readonly status: string, readonly createdAt: string }> };

export type PaystackBanksQueryVariables = Exact<{ [key: string]: never; }>;


export type PaystackBanksQuery = { readonly __typename?: 'Query', readonly paystackBanks: ReadonlyArray<{ readonly __typename?: 'PaystackBank', readonly name: string, readonly code: string, readonly slug: string }> };

export type ResolveBankAccountQueryVariables = Exact<{
  accountNumber: Scalars['String']['input'];
  bankCode: Scalars['String']['input'];
}>;


export type ResolveBankAccountQuery = { readonly __typename?: 'Query', readonly resolveBankAccount: { readonly __typename?: 'ResolvedBankAccount', readonly accountNumber: string, readonly accountName: string, readonly bankCode: string } };

export type RecordingEditorQueryVariables = Exact<{
  id: Scalars['String']['input'];
}>;


export type RecordingEditorQuery = { readonly __typename?: 'Query', readonly recordingEditor: { readonly __typename?: 'RecordingEditorConfig', readonly id: string, readonly headerTitle: string, readonly title: string, readonly addTo: string, readonly videoUrl: string, readonly trimIn: number, readonly trimOut: number, readonly waveform: ReadonlyArray<number>, readonly visibilityOptions: ReadonlyArray<string>, readonly releaseOptions: ReadonlyArray<string>, readonly defaultVisibility: string, readonly defaultRelease: string, readonly autoCaptions: boolean, readonly status: string, readonly chapters: ReadonlyArray<{ readonly __typename?: 'EditorChapter', readonly id: string, readonly label: string, readonly position: number }> } };

export type SaveRecordingDraftMutationVariables = Exact<{
  input: SaveRecordingDraftInput;
}>;


export type SaveRecordingDraftMutation = { readonly __typename?: 'Mutation', readonly saveRecordingDraft: { readonly __typename?: 'RecordingEditorConfig', readonly id: string, readonly title: string, readonly trimIn: number, readonly trimOut: number, readonly defaultVisibility: string, readonly defaultRelease: string, readonly autoCaptions: boolean, readonly status: string, readonly chapters: ReadonlyArray<{ readonly __typename?: 'EditorChapter', readonly id: string, readonly label: string, readonly position: number }> } };

export type ReleaseRecordingMutationVariables = Exact<{
  id: Scalars['String']['input'];
}>;


export type ReleaseRecordingMutation = { readonly __typename?: 'Mutation', readonly releaseRecording: { readonly __typename?: 'RecordingEditorConfig', readonly id: string, readonly status: string } };

export type SearchQueryVariables = Exact<{
  query: Scalars['String']['input'];
}>;


export type SearchQuery = { readonly __typename?: 'Query', readonly search: { readonly __typename?: 'SearchResults', readonly query: string, readonly courses: ReadonlyArray<{ readonly __typename?: 'SearchCourseHit', readonly id: string, readonly title: string, readonly mentor: string, readonly lessons: number, readonly duration: string, readonly rating: string, readonly reviews: string, readonly price: string, readonly category: string, readonly icon: string, readonly tint: string, readonly ink: string }>, readonly mentors: ReadonlyArray<{ readonly __typename?: 'SearchMentorHit', readonly id: string, readonly name: string, readonly role: string, readonly rating: string, readonly reviews: string, readonly tint: string, readonly ink: string, readonly courseIds: ReadonlyArray<string> }> } };

export type StudioContentQueryVariables = Exact<{ [key: string]: never; }>;


export type StudioContentQuery = { readonly __typename?: 'Query', readonly studioContent: { readonly __typename?: 'StudioContent', readonly tabs: ReadonlyArray<string>, readonly items: ReadonlyArray<{ readonly __typename?: 'StudioContentItem', readonly title: string, readonly icon: string, readonly tint: string, readonly ink: string, readonly lessons: string, readonly students: string, readonly rating: string, readonly revenue: string, readonly status: string, readonly statusBg: string, readonly statusFg: string }> } };

export type StudioEarningsQueryVariables = Exact<{ [key: string]: never; }>;


export type StudioEarningsQuery = { readonly __typename?: 'Query', readonly studioEarnings: { readonly __typename?: 'StudioEarnings', readonly summary: { readonly __typename?: 'StudioEarningsSummary', readonly balance: string, readonly thisMonth: string, readonly monthDelta: string, readonly lifetime: string, readonly lifetimeMeta: string }, readonly monthBars: ReadonlyArray<{ readonly __typename?: 'StudioChartBar', readonly height: string, readonly color: string }>, readonly transactions: ReadonlyArray<{ readonly __typename?: 'StudioTransactionItem', readonly label: string, readonly sub: string, readonly amount: string, readonly tone: string }>, readonly payout: { readonly __typename?: 'StudioPayoutAccount', readonly bank: string, readonly bankCode: string, readonly name: string, readonly accountNumber: string, readonly autoWithdraw: boolean } } };

export type StudioOverviewQueryVariables = Exact<{ [key: string]: never; }>;


export type StudioOverviewQuery = { readonly __typename?: 'Query', readonly studioOverview: { readonly __typename?: 'StudioOverview', readonly kpis: ReadonlyArray<{ readonly __typename?: 'StudioKpi', readonly label: string, readonly value: string, readonly delta: string, readonly deltaColor: string }>, readonly chartBars: ReadonlyArray<{ readonly __typename?: 'StudioChartBar', readonly height: string, readonly color: string }>, readonly attentionItems: ReadonlyArray<{ readonly __typename?: 'StudioAttentionItem', readonly label: string, readonly tone: string, readonly href: string | null }>, readonly topCourses: ReadonlyArray<{ readonly __typename?: 'StudioTopCourse', readonly title: string, readonly revenue: string, readonly width: string, readonly color: string, readonly meta: string }>, readonly funnel: ReadonlyArray<{ readonly __typename?: 'StudioFunnelStep', readonly label: string, readonly value: string, readonly width: string }>, readonly traffic: ReadonlyArray<{ readonly __typename?: 'StudioTrafficSource', readonly label: string, readonly pct: string, readonly width: string }>, readonly activity: ReadonlyArray<{ readonly __typename?: 'StudioActivityItem', readonly icon: string, readonly color: string, readonly text: string, readonly time: string }> } };

export type UpdateStudioPayoutMutationVariables = Exact<{
  input: UpdateStudioPayoutInput;
}>;


export type UpdateStudioPayoutMutation = { readonly __typename?: 'Mutation', readonly updateStudioPayout: { readonly __typename?: 'StudioPayoutAccount', readonly bank: string, readonly bankCode: string, readonly name: string, readonly accountNumber: string, readonly autoWithdraw: boolean } };

export type CreateSeriesMutationVariables = Exact<{
  input: CreateSeriesInput;
}>;


export type CreateSeriesMutation = { readonly __typename?: 'Mutation', readonly createSeries: { readonly __typename?: 'StudioSeries', readonly id: string, readonly title: string, readonly category: string, readonly level: string, readonly description: string, readonly pricingModel: string, readonly priceCents: number | null, readonly certificateEnabled: boolean, readonly status: string } };

export type PublishSeriesMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type PublishSeriesMutation = { readonly __typename?: 'Mutation', readonly publishSeries: { readonly __typename?: 'StudioSeries', readonly id: string, readonly title: string, readonly status: string } };

export type StudioStudentsQueryVariables = Exact<{ [key: string]: never; }>;


export type StudioStudentsQuery = { readonly __typename?: 'Query', readonly studioStudents: { readonly __typename?: 'StudioStudents', readonly total: string, readonly tabs: ReadonlyArray<string>, readonly items: ReadonlyArray<{ readonly __typename?: 'StudioStudentItem', readonly initials: string, readonly tint: string, readonly ink: string, readonly name: string, readonly course: string, readonly progress: string, readonly barColor: string, readonly lastActive: string, readonly lastColor: string }> } };


export const LedgerJournalDocument = gql`
    query LedgerJournal {
  ledgerJournal {
    id
    journalId
    accountId
    accountName
    amountCents
    side
    paystackReference
    createdAt
  }
}
    `;

/**
 * __useLedgerJournalQuery__
 *
 * To run a query within a React component, call `useLedgerJournalQuery` and pass it any options that fit your needs.
 * When your component renders, `useLedgerJournalQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useLedgerJournalQuery({
 *   variables: {
 *   },
 * });
 */
export function useLedgerJournalQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<LedgerJournalQuery, LedgerJournalQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<LedgerJournalQuery, LedgerJournalQueryVariables>(LedgerJournalDocument, options);
      }
export function useLedgerJournalLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<LedgerJournalQuery, LedgerJournalQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<LedgerJournalQuery, LedgerJournalQueryVariables>(LedgerJournalDocument, options);
        }
// @ts-ignore
export function useLedgerJournalSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<LedgerJournalQuery, LedgerJournalQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<LedgerJournalQuery, LedgerJournalQueryVariables>;
export function useLedgerJournalSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<LedgerJournalQuery, LedgerJournalQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<LedgerJournalQuery | undefined, LedgerJournalQueryVariables>;
export function useLedgerJournalSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<LedgerJournalQuery, LedgerJournalQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<LedgerJournalQuery, LedgerJournalQueryVariables>(LedgerJournalDocument, options);
        }
export type LedgerJournalQueryHookResult = ReturnType<typeof useLedgerJournalQuery>;
export type LedgerJournalLazyQueryHookResult = ReturnType<typeof useLedgerJournalLazyQuery>;
export type LedgerJournalSuspenseQueryHookResult = ReturnType<typeof useLedgerJournalSuspenseQuery>;
export type LedgerJournalQueryResult = ApolloReactCommon.QueryResult<LedgerJournalQuery, LedgerJournalQueryVariables>;
export const PaystackReconciliationDocument = gql`
    query PaystackReconciliation {
  paystackReconciliation {
    reference
    amountCents
    ledgerDebitCents
    status
    createdAt
  }
}
    `;

/**
 * __usePaystackReconciliationQuery__
 *
 * To run a query within a React component, call `usePaystackReconciliationQuery` and pass it any options that fit your needs.
 * When your component renders, `usePaystackReconciliationQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = usePaystackReconciliationQuery({
 *   variables: {
 *   },
 * });
 */
export function usePaystackReconciliationQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<PaystackReconciliationQuery, PaystackReconciliationQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<PaystackReconciliationQuery, PaystackReconciliationQueryVariables>(PaystackReconciliationDocument, options);
      }
export function usePaystackReconciliationLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<PaystackReconciliationQuery, PaystackReconciliationQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<PaystackReconciliationQuery, PaystackReconciliationQueryVariables>(PaystackReconciliationDocument, options);
        }
// @ts-ignore
export function usePaystackReconciliationSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<PaystackReconciliationQuery, PaystackReconciliationQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<PaystackReconciliationQuery, PaystackReconciliationQueryVariables>;
export function usePaystackReconciliationSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<PaystackReconciliationQuery, PaystackReconciliationQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<PaystackReconciliationQuery | undefined, PaystackReconciliationQueryVariables>;
export function usePaystackReconciliationSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<PaystackReconciliationQuery, PaystackReconciliationQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<PaystackReconciliationQuery, PaystackReconciliationQueryVariables>(PaystackReconciliationDocument, options);
        }
export type PaystackReconciliationQueryHookResult = ReturnType<typeof usePaystackReconciliationQuery>;
export type PaystackReconciliationLazyQueryHookResult = ReturnType<typeof usePaystackReconciliationLazyQuery>;
export type PaystackReconciliationSuspenseQueryHookResult = ReturnType<typeof usePaystackReconciliationSuspenseQuery>;
export type PaystackReconciliationQueryResult = ApolloReactCommon.QueryResult<PaystackReconciliationQuery, PaystackReconciliationQueryVariables>;
export const ExploreCoursesDocument = gql`
    query ExploreCourses {
  exploreCourses {
    filters
    items {
      id
      title
      mentor
      lessons
      duration
      rating
      reviews
      price
      category
      icon
      tint
      ink
    }
  }
}
    `;

/**
 * __useExploreCoursesQuery__
 *
 * To run a query within a React component, call `useExploreCoursesQuery` and pass it any options that fit your needs.
 * When your component renders, `useExploreCoursesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useExploreCoursesQuery({
 *   variables: {
 *   },
 * });
 */
export function useExploreCoursesQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<ExploreCoursesQuery, ExploreCoursesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<ExploreCoursesQuery, ExploreCoursesQueryVariables>(ExploreCoursesDocument, options);
      }
export function useExploreCoursesLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ExploreCoursesQuery, ExploreCoursesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<ExploreCoursesQuery, ExploreCoursesQueryVariables>(ExploreCoursesDocument, options);
        }
// @ts-ignore
export function useExploreCoursesSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<ExploreCoursesQuery, ExploreCoursesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ExploreCoursesQuery, ExploreCoursesQueryVariables>;
export function useExploreCoursesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ExploreCoursesQuery, ExploreCoursesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ExploreCoursesQuery | undefined, ExploreCoursesQueryVariables>;
export function useExploreCoursesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ExploreCoursesQuery, ExploreCoursesQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<ExploreCoursesQuery, ExploreCoursesQueryVariables>(ExploreCoursesDocument, options);
        }
export type ExploreCoursesQueryHookResult = ReturnType<typeof useExploreCoursesQuery>;
export type ExploreCoursesLazyQueryHookResult = ReturnType<typeof useExploreCoursesLazyQuery>;
export type ExploreCoursesSuspenseQueryHookResult = ReturnType<typeof useExploreCoursesSuspenseQuery>;
export type ExploreCoursesQueryResult = ApolloReactCommon.QueryResult<ExploreCoursesQuery, ExploreCoursesQueryVariables>;
export const MeDocument = gql`
    query Me {
  me {
    id
    email
    name
    role
  }
}
    `;

/**
 * __useMeQuery__
 *
 * To run a query within a React component, call `useMeQuery` and pass it any options that fit your needs.
 * When your component renders, `useMeQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useMeQuery({
 *   variables: {
 *   },
 * });
 */
export function useMeQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<MeQuery, MeQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<MeQuery, MeQueryVariables>(MeDocument, options);
      }
export function useMeLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<MeQuery, MeQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<MeQuery, MeQueryVariables>(MeDocument, options);
        }
// @ts-ignore
export function useMeSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<MeQuery, MeQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<MeQuery, MeQueryVariables>;
export function useMeSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MeQuery, MeQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<MeQuery | undefined, MeQueryVariables>;
export function useMeSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MeQuery, MeQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<MeQuery, MeQueryVariables>(MeDocument, options);
        }
export type MeQueryHookResult = ReturnType<typeof useMeQuery>;
export type MeLazyQueryHookResult = ReturnType<typeof useMeLazyQuery>;
export type MeSuspenseQueryHookResult = ReturnType<typeof useMeSuspenseQuery>;
export type MeQueryResult = ApolloReactCommon.QueryResult<MeQuery, MeQueryVariables>;
export const CreatePaymentIntentDocument = gql`
    mutation CreatePaymentIntent($input: CreatePaymentIntentInput!) {
  createPaymentIntent(input: $input) {
    id
    reference
    amountCents
    currency
    authorizationUrl
    accessCode
  }
}
    `;
export type CreatePaymentIntentMutationFn = ApolloReactCommon.MutationFunction<CreatePaymentIntentMutation, CreatePaymentIntentMutationVariables>;

/**
 * __useCreatePaymentIntentMutation__
 *
 * To run a mutation, you first call `useCreatePaymentIntentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreatePaymentIntentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createPaymentIntentMutation, { data, loading, error }] = useCreatePaymentIntentMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreatePaymentIntentMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreatePaymentIntentMutation, CreatePaymentIntentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreatePaymentIntentMutation, CreatePaymentIntentMutationVariables>(CreatePaymentIntentDocument, options);
      }
export type CreatePaymentIntentMutationHookResult = ReturnType<typeof useCreatePaymentIntentMutation>;
export type CreatePaymentIntentMutationResult = ApolloReactCommon.MutationResult<CreatePaymentIntentMutation>;
export type CreatePaymentIntentMutationOptions = ApolloReactCommon.BaseMutationOptions<CreatePaymentIntentMutation, CreatePaymentIntentMutationVariables>;
export const ConfirmPaymentDocument = gql`
    mutation ConfirmPayment($input: ConfirmPaymentInput!) {
  confirmPayment(input: $input) {
    id
    productType
    productId
    amountCents
    status
    createdAt
  }
}
    `;
export type ConfirmPaymentMutationFn = ApolloReactCommon.MutationFunction<ConfirmPaymentMutation, ConfirmPaymentMutationVariables>;

/**
 * __useConfirmPaymentMutation__
 *
 * To run a mutation, you first call `useConfirmPaymentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useConfirmPaymentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [confirmPaymentMutation, { data, loading, error }] = useConfirmPaymentMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useConfirmPaymentMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ConfirmPaymentMutation, ConfirmPaymentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ConfirmPaymentMutation, ConfirmPaymentMutationVariables>(ConfirmPaymentDocument, options);
      }
export type ConfirmPaymentMutationHookResult = ReturnType<typeof useConfirmPaymentMutation>;
export type ConfirmPaymentMutationResult = ApolloReactCommon.MutationResult<ConfirmPaymentMutation>;
export type ConfirmPaymentMutationOptions = ApolloReactCommon.BaseMutationOptions<ConfirmPaymentMutation, ConfirmPaymentMutationVariables>;
export const MyPurchasesDocument = gql`
    query MyPurchases {
  myPurchases {
    id
    productType
    productId
    amountCents
    status
    createdAt
  }
}
    `;

/**
 * __useMyPurchasesQuery__
 *
 * To run a query within a React component, call `useMyPurchasesQuery` and pass it any options that fit your needs.
 * When your component renders, `useMyPurchasesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useMyPurchasesQuery({
 *   variables: {
 *   },
 * });
 */
export function useMyPurchasesQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<MyPurchasesQuery, MyPurchasesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<MyPurchasesQuery, MyPurchasesQueryVariables>(MyPurchasesDocument, options);
      }
export function useMyPurchasesLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<MyPurchasesQuery, MyPurchasesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<MyPurchasesQuery, MyPurchasesQueryVariables>(MyPurchasesDocument, options);
        }
// @ts-ignore
export function useMyPurchasesSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<MyPurchasesQuery, MyPurchasesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<MyPurchasesQuery, MyPurchasesQueryVariables>;
export function useMyPurchasesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MyPurchasesQuery, MyPurchasesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<MyPurchasesQuery | undefined, MyPurchasesQueryVariables>;
export function useMyPurchasesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MyPurchasesQuery, MyPurchasesQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<MyPurchasesQuery, MyPurchasesQueryVariables>(MyPurchasesDocument, options);
        }
export type MyPurchasesQueryHookResult = ReturnType<typeof useMyPurchasesQuery>;
export type MyPurchasesLazyQueryHookResult = ReturnType<typeof useMyPurchasesLazyQuery>;
export type MyPurchasesSuspenseQueryHookResult = ReturnType<typeof useMyPurchasesSuspenseQuery>;
export type MyPurchasesQueryResult = ApolloReactCommon.QueryResult<MyPurchasesQuery, MyPurchasesQueryVariables>;
export const MyEnrollmentsDocument = gql`
    query MyEnrollments {
  myEnrollments {
    id
    productType
    productId
    status
    createdAt
  }
}
    `;

/**
 * __useMyEnrollmentsQuery__
 *
 * To run a query within a React component, call `useMyEnrollmentsQuery` and pass it any options that fit your needs.
 * When your component renders, `useMyEnrollmentsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useMyEnrollmentsQuery({
 *   variables: {
 *   },
 * });
 */
export function useMyEnrollmentsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<MyEnrollmentsQuery, MyEnrollmentsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<MyEnrollmentsQuery, MyEnrollmentsQueryVariables>(MyEnrollmentsDocument, options);
      }
export function useMyEnrollmentsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<MyEnrollmentsQuery, MyEnrollmentsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<MyEnrollmentsQuery, MyEnrollmentsQueryVariables>(MyEnrollmentsDocument, options);
        }
// @ts-ignore
export function useMyEnrollmentsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<MyEnrollmentsQuery, MyEnrollmentsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<MyEnrollmentsQuery, MyEnrollmentsQueryVariables>;
export function useMyEnrollmentsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MyEnrollmentsQuery, MyEnrollmentsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<MyEnrollmentsQuery | undefined, MyEnrollmentsQueryVariables>;
export function useMyEnrollmentsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MyEnrollmentsQuery, MyEnrollmentsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<MyEnrollmentsQuery, MyEnrollmentsQueryVariables>(MyEnrollmentsDocument, options);
        }
export type MyEnrollmentsQueryHookResult = ReturnType<typeof useMyEnrollmentsQuery>;
export type MyEnrollmentsLazyQueryHookResult = ReturnType<typeof useMyEnrollmentsLazyQuery>;
export type MyEnrollmentsSuspenseQueryHookResult = ReturnType<typeof useMyEnrollmentsSuspenseQuery>;
export type MyEnrollmentsQueryResult = ApolloReactCommon.QueryResult<MyEnrollmentsQuery, MyEnrollmentsQueryVariables>;
export const PaystackBanksDocument = gql`
    query PaystackBanks {
  paystackBanks {
    name
    code
    slug
  }
}
    `;

/**
 * __usePaystackBanksQuery__
 *
 * To run a query within a React component, call `usePaystackBanksQuery` and pass it any options that fit your needs.
 * When your component renders, `usePaystackBanksQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = usePaystackBanksQuery({
 *   variables: {
 *   },
 * });
 */
export function usePaystackBanksQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<PaystackBanksQuery, PaystackBanksQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<PaystackBanksQuery, PaystackBanksQueryVariables>(PaystackBanksDocument, options);
      }
export function usePaystackBanksLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<PaystackBanksQuery, PaystackBanksQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<PaystackBanksQuery, PaystackBanksQueryVariables>(PaystackBanksDocument, options);
        }
// @ts-ignore
export function usePaystackBanksSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<PaystackBanksQuery, PaystackBanksQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<PaystackBanksQuery, PaystackBanksQueryVariables>;
export function usePaystackBanksSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<PaystackBanksQuery, PaystackBanksQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<PaystackBanksQuery | undefined, PaystackBanksQueryVariables>;
export function usePaystackBanksSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<PaystackBanksQuery, PaystackBanksQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<PaystackBanksQuery, PaystackBanksQueryVariables>(PaystackBanksDocument, options);
        }
export type PaystackBanksQueryHookResult = ReturnType<typeof usePaystackBanksQuery>;
export type PaystackBanksLazyQueryHookResult = ReturnType<typeof usePaystackBanksLazyQuery>;
export type PaystackBanksSuspenseQueryHookResult = ReturnType<typeof usePaystackBanksSuspenseQuery>;
export type PaystackBanksQueryResult = ApolloReactCommon.QueryResult<PaystackBanksQuery, PaystackBanksQueryVariables>;
export const ResolveBankAccountDocument = gql`
    query ResolveBankAccount($accountNumber: String!, $bankCode: String!) {
  resolveBankAccount(accountNumber: $accountNumber, bankCode: $bankCode) {
    accountNumber
    accountName
    bankCode
  }
}
    `;

/**
 * __useResolveBankAccountQuery__
 *
 * To run a query within a React component, call `useResolveBankAccountQuery` and pass it any options that fit your needs.
 * When your component renders, `useResolveBankAccountQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useResolveBankAccountQuery({
 *   variables: {
 *      accountNumber: // value for 'accountNumber'
 *      bankCode: // value for 'bankCode'
 *   },
 * });
 */
export function useResolveBankAccountQuery(baseOptions: ApolloReactHooks.QueryHookOptions<ResolveBankAccountQuery, ResolveBankAccountQueryVariables> & ({ variables: ResolveBankAccountQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<ResolveBankAccountQuery, ResolveBankAccountQueryVariables>(ResolveBankAccountDocument, options);
      }
export function useResolveBankAccountLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ResolveBankAccountQuery, ResolveBankAccountQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<ResolveBankAccountQuery, ResolveBankAccountQueryVariables>(ResolveBankAccountDocument, options);
        }
// @ts-ignore
export function useResolveBankAccountSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<ResolveBankAccountQuery, ResolveBankAccountQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ResolveBankAccountQuery, ResolveBankAccountQueryVariables>;
export function useResolveBankAccountSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ResolveBankAccountQuery, ResolveBankAccountQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ResolveBankAccountQuery | undefined, ResolveBankAccountQueryVariables>;
export function useResolveBankAccountSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ResolveBankAccountQuery, ResolveBankAccountQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<ResolveBankAccountQuery, ResolveBankAccountQueryVariables>(ResolveBankAccountDocument, options);
        }
export type ResolveBankAccountQueryHookResult = ReturnType<typeof useResolveBankAccountQuery>;
export type ResolveBankAccountLazyQueryHookResult = ReturnType<typeof useResolveBankAccountLazyQuery>;
export type ResolveBankAccountSuspenseQueryHookResult = ReturnType<typeof useResolveBankAccountSuspenseQuery>;
export type ResolveBankAccountQueryResult = ApolloReactCommon.QueryResult<ResolveBankAccountQuery, ResolveBankAccountQueryVariables>;
export const RecordingEditorDocument = gql`
    query RecordingEditor($id: String!) {
  recordingEditor(id: $id) {
    id
    headerTitle
    title
    addTo
    videoUrl
    trimIn
    trimOut
    waveform
    chapters {
      id
      label
      position
    }
    visibilityOptions
    releaseOptions
    defaultVisibility
    defaultRelease
    autoCaptions
    status
  }
}
    `;

/**
 * __useRecordingEditorQuery__
 *
 * To run a query within a React component, call `useRecordingEditorQuery` and pass it any options that fit your needs.
 * When your component renders, `useRecordingEditorQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useRecordingEditorQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useRecordingEditorQuery(baseOptions: ApolloReactHooks.QueryHookOptions<RecordingEditorQuery, RecordingEditorQueryVariables> & ({ variables: RecordingEditorQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<RecordingEditorQuery, RecordingEditorQueryVariables>(RecordingEditorDocument, options);
      }
export function useRecordingEditorLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<RecordingEditorQuery, RecordingEditorQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<RecordingEditorQuery, RecordingEditorQueryVariables>(RecordingEditorDocument, options);
        }
// @ts-ignore
export function useRecordingEditorSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<RecordingEditorQuery, RecordingEditorQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<RecordingEditorQuery, RecordingEditorQueryVariables>;
export function useRecordingEditorSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<RecordingEditorQuery, RecordingEditorQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<RecordingEditorQuery | undefined, RecordingEditorQueryVariables>;
export function useRecordingEditorSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<RecordingEditorQuery, RecordingEditorQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<RecordingEditorQuery, RecordingEditorQueryVariables>(RecordingEditorDocument, options);
        }
export type RecordingEditorQueryHookResult = ReturnType<typeof useRecordingEditorQuery>;
export type RecordingEditorLazyQueryHookResult = ReturnType<typeof useRecordingEditorLazyQuery>;
export type RecordingEditorSuspenseQueryHookResult = ReturnType<typeof useRecordingEditorSuspenseQuery>;
export type RecordingEditorQueryResult = ApolloReactCommon.QueryResult<RecordingEditorQuery, RecordingEditorQueryVariables>;
export const SaveRecordingDraftDocument = gql`
    mutation SaveRecordingDraft($input: SaveRecordingDraftInput!) {
  saveRecordingDraft(input: $input) {
    id
    title
    trimIn
    trimOut
    chapters {
      id
      label
      position
    }
    defaultVisibility
    defaultRelease
    autoCaptions
    status
  }
}
    `;
export type SaveRecordingDraftMutationFn = ApolloReactCommon.MutationFunction<SaveRecordingDraftMutation, SaveRecordingDraftMutationVariables>;

/**
 * __useSaveRecordingDraftMutation__
 *
 * To run a mutation, you first call `useSaveRecordingDraftMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSaveRecordingDraftMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [saveRecordingDraftMutation, { data, loading, error }] = useSaveRecordingDraftMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useSaveRecordingDraftMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SaveRecordingDraftMutation, SaveRecordingDraftMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SaveRecordingDraftMutation, SaveRecordingDraftMutationVariables>(SaveRecordingDraftDocument, options);
      }
export type SaveRecordingDraftMutationHookResult = ReturnType<typeof useSaveRecordingDraftMutation>;
export type SaveRecordingDraftMutationResult = ApolloReactCommon.MutationResult<SaveRecordingDraftMutation>;
export type SaveRecordingDraftMutationOptions = ApolloReactCommon.BaseMutationOptions<SaveRecordingDraftMutation, SaveRecordingDraftMutationVariables>;
export const ReleaseRecordingDocument = gql`
    mutation ReleaseRecording($id: String!) {
  releaseRecording(id: $id) {
    id
    status
  }
}
    `;
export type ReleaseRecordingMutationFn = ApolloReactCommon.MutationFunction<ReleaseRecordingMutation, ReleaseRecordingMutationVariables>;

/**
 * __useReleaseRecordingMutation__
 *
 * To run a mutation, you first call `useReleaseRecordingMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useReleaseRecordingMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [releaseRecordingMutation, { data, loading, error }] = useReleaseRecordingMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useReleaseRecordingMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ReleaseRecordingMutation, ReleaseRecordingMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ReleaseRecordingMutation, ReleaseRecordingMutationVariables>(ReleaseRecordingDocument, options);
      }
export type ReleaseRecordingMutationHookResult = ReturnType<typeof useReleaseRecordingMutation>;
export type ReleaseRecordingMutationResult = ApolloReactCommon.MutationResult<ReleaseRecordingMutation>;
export type ReleaseRecordingMutationOptions = ApolloReactCommon.BaseMutationOptions<ReleaseRecordingMutation, ReleaseRecordingMutationVariables>;
export const SearchDocument = gql`
    query Search($query: String!) {
  search(query: $query) {
    query
    courses {
      id
      title
      mentor
      lessons
      duration
      rating
      reviews
      price
      category
      icon
      tint
      ink
    }
    mentors {
      id
      name
      role
      rating
      reviews
      tint
      ink
      courseIds
    }
  }
}
    `;

/**
 * __useSearchQuery__
 *
 * To run a query within a React component, call `useSearchQuery` and pass it any options that fit your needs.
 * When your component renders, `useSearchQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useSearchQuery({
 *   variables: {
 *      query: // value for 'query'
 *   },
 * });
 */
export function useSearchQuery(baseOptions: ApolloReactHooks.QueryHookOptions<SearchQuery, SearchQueryVariables> & ({ variables: SearchQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<SearchQuery, SearchQueryVariables>(SearchDocument, options);
      }
export function useSearchLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<SearchQuery, SearchQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<SearchQuery, SearchQueryVariables>(SearchDocument, options);
        }
// @ts-ignore
export function useSearchSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<SearchQuery, SearchQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<SearchQuery, SearchQueryVariables>;
export function useSearchSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<SearchQuery, SearchQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<SearchQuery | undefined, SearchQueryVariables>;
export function useSearchSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<SearchQuery, SearchQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<SearchQuery, SearchQueryVariables>(SearchDocument, options);
        }
export type SearchQueryHookResult = ReturnType<typeof useSearchQuery>;
export type SearchLazyQueryHookResult = ReturnType<typeof useSearchLazyQuery>;
export type SearchSuspenseQueryHookResult = ReturnType<typeof useSearchSuspenseQuery>;
export type SearchQueryResult = ApolloReactCommon.QueryResult<SearchQuery, SearchQueryVariables>;
export const StudioContentDocument = gql`
    query StudioContent {
  studioContent {
    tabs
    items {
      title
      icon
      tint
      ink
      lessons
      students
      rating
      revenue
      status
      statusBg
      statusFg
    }
  }
}
    `;

/**
 * __useStudioContentQuery__
 *
 * To run a query within a React component, call `useStudioContentQuery` and pass it any options that fit your needs.
 * When your component renders, `useStudioContentQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useStudioContentQuery({
 *   variables: {
 *   },
 * });
 */
export function useStudioContentQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<StudioContentQuery, StudioContentQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<StudioContentQuery, StudioContentQueryVariables>(StudioContentDocument, options);
      }
export function useStudioContentLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<StudioContentQuery, StudioContentQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<StudioContentQuery, StudioContentQueryVariables>(StudioContentDocument, options);
        }
// @ts-ignore
export function useStudioContentSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<StudioContentQuery, StudioContentQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<StudioContentQuery, StudioContentQueryVariables>;
export function useStudioContentSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<StudioContentQuery, StudioContentQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<StudioContentQuery | undefined, StudioContentQueryVariables>;
export function useStudioContentSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<StudioContentQuery, StudioContentQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<StudioContentQuery, StudioContentQueryVariables>(StudioContentDocument, options);
        }
export type StudioContentQueryHookResult = ReturnType<typeof useStudioContentQuery>;
export type StudioContentLazyQueryHookResult = ReturnType<typeof useStudioContentLazyQuery>;
export type StudioContentSuspenseQueryHookResult = ReturnType<typeof useStudioContentSuspenseQuery>;
export type StudioContentQueryResult = ApolloReactCommon.QueryResult<StudioContentQuery, StudioContentQueryVariables>;
export const StudioEarningsDocument = gql`
    query StudioEarnings {
  studioEarnings {
    summary {
      balance
      thisMonth
      monthDelta
      lifetime
      lifetimeMeta
    }
    monthBars {
      height
      color
    }
    transactions {
      label
      sub
      amount
      tone
    }
    payout {
      bank
      bankCode
      name
      accountNumber
      autoWithdraw
    }
  }
}
    `;

/**
 * __useStudioEarningsQuery__
 *
 * To run a query within a React component, call `useStudioEarningsQuery` and pass it any options that fit your needs.
 * When your component renders, `useStudioEarningsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useStudioEarningsQuery({
 *   variables: {
 *   },
 * });
 */
export function useStudioEarningsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<StudioEarningsQuery, StudioEarningsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<StudioEarningsQuery, StudioEarningsQueryVariables>(StudioEarningsDocument, options);
      }
export function useStudioEarningsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<StudioEarningsQuery, StudioEarningsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<StudioEarningsQuery, StudioEarningsQueryVariables>(StudioEarningsDocument, options);
        }
// @ts-ignore
export function useStudioEarningsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<StudioEarningsQuery, StudioEarningsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<StudioEarningsQuery, StudioEarningsQueryVariables>;
export function useStudioEarningsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<StudioEarningsQuery, StudioEarningsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<StudioEarningsQuery | undefined, StudioEarningsQueryVariables>;
export function useStudioEarningsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<StudioEarningsQuery, StudioEarningsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<StudioEarningsQuery, StudioEarningsQueryVariables>(StudioEarningsDocument, options);
        }
export type StudioEarningsQueryHookResult = ReturnType<typeof useStudioEarningsQuery>;
export type StudioEarningsLazyQueryHookResult = ReturnType<typeof useStudioEarningsLazyQuery>;
export type StudioEarningsSuspenseQueryHookResult = ReturnType<typeof useStudioEarningsSuspenseQuery>;
export type StudioEarningsQueryResult = ApolloReactCommon.QueryResult<StudioEarningsQuery, StudioEarningsQueryVariables>;
export const StudioOverviewDocument = gql`
    query StudioOverview {
  studioOverview {
    kpis {
      label
      value
      delta
      deltaColor
    }
    chartBars {
      height
      color
    }
    attentionItems {
      label
      tone
      href
    }
    topCourses {
      title
      revenue
      width
      color
      meta
    }
    funnel {
      label
      value
      width
    }
    traffic {
      label
      pct
      width
    }
    activity {
      icon
      color
      text
      time
    }
  }
}
    `;

/**
 * __useStudioOverviewQuery__
 *
 * To run a query within a React component, call `useStudioOverviewQuery` and pass it any options that fit your needs.
 * When your component renders, `useStudioOverviewQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useStudioOverviewQuery({
 *   variables: {
 *   },
 * });
 */
export function useStudioOverviewQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<StudioOverviewQuery, StudioOverviewQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<StudioOverviewQuery, StudioOverviewQueryVariables>(StudioOverviewDocument, options);
      }
export function useStudioOverviewLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<StudioOverviewQuery, StudioOverviewQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<StudioOverviewQuery, StudioOverviewQueryVariables>(StudioOverviewDocument, options);
        }
// @ts-ignore
export function useStudioOverviewSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<StudioOverviewQuery, StudioOverviewQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<StudioOverviewQuery, StudioOverviewQueryVariables>;
export function useStudioOverviewSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<StudioOverviewQuery, StudioOverviewQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<StudioOverviewQuery | undefined, StudioOverviewQueryVariables>;
export function useStudioOverviewSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<StudioOverviewQuery, StudioOverviewQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<StudioOverviewQuery, StudioOverviewQueryVariables>(StudioOverviewDocument, options);
        }
export type StudioOverviewQueryHookResult = ReturnType<typeof useStudioOverviewQuery>;
export type StudioOverviewLazyQueryHookResult = ReturnType<typeof useStudioOverviewLazyQuery>;
export type StudioOverviewSuspenseQueryHookResult = ReturnType<typeof useStudioOverviewSuspenseQuery>;
export type StudioOverviewQueryResult = ApolloReactCommon.QueryResult<StudioOverviewQuery, StudioOverviewQueryVariables>;
export const UpdateStudioPayoutDocument = gql`
    mutation UpdateStudioPayout($input: UpdateStudioPayoutInput!) {
  updateStudioPayout(input: $input) {
    bank
    bankCode
    name
    accountNumber
    autoWithdraw
  }
}
    `;
export type UpdateStudioPayoutMutationFn = ApolloReactCommon.MutationFunction<UpdateStudioPayoutMutation, UpdateStudioPayoutMutationVariables>;

/**
 * __useUpdateStudioPayoutMutation__
 *
 * To run a mutation, you first call `useUpdateStudioPayoutMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateStudioPayoutMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateStudioPayoutMutation, { data, loading, error }] = useUpdateStudioPayoutMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateStudioPayoutMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateStudioPayoutMutation, UpdateStudioPayoutMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateStudioPayoutMutation, UpdateStudioPayoutMutationVariables>(UpdateStudioPayoutDocument, options);
      }
export type UpdateStudioPayoutMutationHookResult = ReturnType<typeof useUpdateStudioPayoutMutation>;
export type UpdateStudioPayoutMutationResult = ApolloReactCommon.MutationResult<UpdateStudioPayoutMutation>;
export type UpdateStudioPayoutMutationOptions = ApolloReactCommon.BaseMutationOptions<UpdateStudioPayoutMutation, UpdateStudioPayoutMutationVariables>;
export const CreateSeriesDocument = gql`
    mutation CreateSeries($input: CreateSeriesInput!) {
  createSeries(input: $input) {
    id
    title
    category
    level
    description
    pricingModel
    priceCents
    certificateEnabled
    status
  }
}
    `;
export type CreateSeriesMutationFn = ApolloReactCommon.MutationFunction<CreateSeriesMutation, CreateSeriesMutationVariables>;

/**
 * __useCreateSeriesMutation__
 *
 * To run a mutation, you first call `useCreateSeriesMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateSeriesMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createSeriesMutation, { data, loading, error }] = useCreateSeriesMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateSeriesMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateSeriesMutation, CreateSeriesMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateSeriesMutation, CreateSeriesMutationVariables>(CreateSeriesDocument, options);
      }
export type CreateSeriesMutationHookResult = ReturnType<typeof useCreateSeriesMutation>;
export type CreateSeriesMutationResult = ApolloReactCommon.MutationResult<CreateSeriesMutation>;
export type CreateSeriesMutationOptions = ApolloReactCommon.BaseMutationOptions<CreateSeriesMutation, CreateSeriesMutationVariables>;
export const PublishSeriesDocument = gql`
    mutation PublishSeries($id: ID!) {
  publishSeries(id: $id) {
    id
    title
    status
  }
}
    `;
export type PublishSeriesMutationFn = ApolloReactCommon.MutationFunction<PublishSeriesMutation, PublishSeriesMutationVariables>;

/**
 * __usePublishSeriesMutation__
 *
 * To run a mutation, you first call `usePublishSeriesMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `usePublishSeriesMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [publishSeriesMutation, { data, loading, error }] = usePublishSeriesMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function usePublishSeriesMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<PublishSeriesMutation, PublishSeriesMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<PublishSeriesMutation, PublishSeriesMutationVariables>(PublishSeriesDocument, options);
      }
export type PublishSeriesMutationHookResult = ReturnType<typeof usePublishSeriesMutation>;
export type PublishSeriesMutationResult = ApolloReactCommon.MutationResult<PublishSeriesMutation>;
export type PublishSeriesMutationOptions = ApolloReactCommon.BaseMutationOptions<PublishSeriesMutation, PublishSeriesMutationVariables>;
export const StudioStudentsDocument = gql`
    query StudioStudents {
  studioStudents {
    total
    tabs
    items {
      initials
      tint
      ink
      name
      course
      progress
      barColor
      lastActive
      lastColor
    }
  }
}
    `;

/**
 * __useStudioStudentsQuery__
 *
 * To run a query within a React component, call `useStudioStudentsQuery` and pass it any options that fit your needs.
 * When your component renders, `useStudioStudentsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useStudioStudentsQuery({
 *   variables: {
 *   },
 * });
 */
export function useStudioStudentsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<StudioStudentsQuery, StudioStudentsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<StudioStudentsQuery, StudioStudentsQueryVariables>(StudioStudentsDocument, options);
      }
export function useStudioStudentsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<StudioStudentsQuery, StudioStudentsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<StudioStudentsQuery, StudioStudentsQueryVariables>(StudioStudentsDocument, options);
        }
// @ts-ignore
export function useStudioStudentsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<StudioStudentsQuery, StudioStudentsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<StudioStudentsQuery, StudioStudentsQueryVariables>;
export function useStudioStudentsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<StudioStudentsQuery, StudioStudentsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<StudioStudentsQuery | undefined, StudioStudentsQueryVariables>;
export function useStudioStudentsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<StudioStudentsQuery, StudioStudentsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<StudioStudentsQuery, StudioStudentsQueryVariables>(StudioStudentsDocument, options);
        }
export type StudioStudentsQueryHookResult = ReturnType<typeof useStudioStudentsQuery>;
export type StudioStudentsLazyQueryHookResult = ReturnType<typeof useStudioStudentsLazyQuery>;
export type StudioStudentsSuspenseQueryHookResult = ReturnType<typeof useStudioStudentsSuspenseQuery>;
export type StudioStudentsQueryResult = ApolloReactCommon.QueryResult<StudioStudentsQuery, StudioStudentsQueryVariables>;