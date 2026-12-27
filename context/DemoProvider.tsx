'use client'

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  createEmptyAssessmentAnswers,
  type ContextQuestionId,
  type ScoreValue,
} from '@/lib/assessment'
import {
  buildCoachApplication,
  createEmptyCoachDraft,
  validateCoachDraft,
  type CoachApplication,
  type CoachApplicationDraft,
} from '@/lib/coaches'
import {
  classifyIndividualLead,
  classifyOrganisationLead,
  type CoachReviewStatus,
  type PartnershipStage,
  type PilotParticipationStatus,
  type QualificationVerificationStatus,
} from '@/lib/customer-intelligence'
import {
  createDemoApplication,
  createDemoCoachApplication,
  createDemoPartnerEnquiry,
  createDemoWaitlist,
  createSampleAssessmentAnswers,
  createSampleCoachDraft,
  createSampleDiscoveryState,
  createSamplePartnerDraft,
  ASSESSMENT_VERSION,
  DISCOVERY_VERSION,
} from '@/lib/demo-preview'
import type {
  DemoState,
  FoundingApplicationInput,
  FoundingState,
  FoundingTrackingInput,
} from '@/lib/demo-types'
import {
  activateExperience,
  claimExperienceEntitlement,
  createExperienceEntitlement,
  issueAccessInvitation,
  recordFeedbackParticipation,
  refreshExperienceStatus,
  type FeedbackPhaseId,
} from '@/lib/experience'
import type {
  FoundingApplication,
  FoundingApplicationDraft,
  FoundingApplicationField,
} from '@/lib/founding'
import {
  DISCOVERY_CURRENCY,
  DISCOVERY_KEYS,
  DISCOVERY_QUESTIONS,
  createDiscoverySnapshot,
  getDiscoveryDetailKey,
  hasCompletedDiscovery,
  type DiscoveryAnswerKey,
  type DiscoveryKey,
} from '@/lib/discovery'
import {
  buildPartnerEnquiry,
  createEmptyPartnerDraft,
  validatePartnerDraft,
  type PartnerEnquiry,
  type PartnerEnquiryDraft,
} from '@/lib/partners'

interface WaitlistRegistrationInput {
  firstName: string
  email: string
  ageConfirmed: boolean
  marketingConsent: boolean
  analyticsConsent: boolean
}

type SubmitApplicationResult =
  | { ok: true; application: FoundingApplication }
  | { ok: false; error: string }

type SubmitCoachResult =
  | { ok: true; application: CoachApplication }
  | { ok: false; error: string }

type SubmitPartnerResult =
  | { ok: true; enquiry: PartnerEnquiry }
  | { ok: false; error: string }

interface DemoContextValue {
  state: DemoState
  setContextAnswer: (id: ContextQuestionId, value: string) => void
  setScoredAnswer: (id: string, value: ScoreValue) => void
  setAssessmentStep: (step: number) => void
  markAssessmentComplete: () => void
  prepareAssessmentRetake: () => void
  resetAssessment: () => void
  submitWaitlist: (input: WaitlistRegistrationInput) => void
  verifyWaitlist: () => void
  markEmailChange: () => void
  openDiscovery: (reset?: boolean) => void
  setDiscoveryAnswer: (key: DiscoveryAnswerKey, value: string) => void
  skipDiscoveryQuestion: (key: DiscoveryKey) => void
  setDiscoveryStep: (step: number) => void
  completeDiscovery: (skipKey?: DiscoveryKey) => void
  skipEntireDiscovery: () => void
  updateApplicationDraft: (
    field: FoundingApplicationField,
    value: string,
  ) => void
  submitFoundingApplication: (
    input: FoundingApplicationInput,
  ) => SubmitApplicationResult
  updateFoundingTracking: (input: FoundingTrackingInput) => void
  updateCoachDraft: (
    field: keyof CoachApplicationDraft,
    value: CoachApplicationDraft[keyof CoachApplicationDraft],
  ) => void
  submitCoachApplication: () => SubmitCoachResult
  updateCoachReviewStatus: (status: CoachReviewStatus) => void
  updateCoachQualificationStatus: (
    status: QualificationVerificationStatus,
  ) => void
  updatePartnerDraft: (
    field: keyof PartnerEnquiryDraft,
    value: PartnerEnquiryDraft[keyof PartnerEnquiryDraft],
  ) => void
  submitPartnerEnquiry: () => SubmitPartnerResult
  updatePartnerTracking: (input: {
    partnershipStage?: PartnershipStage
    pilotParticipation?: PilotParticipationStatus
  }) => void
  issueExperienceInvitation: () => void
  activateExperienceAccess: () => void
  refreshExperience: () => void
  recordFeedback: (
    phaseId: FeedbackPhaseId,
    status: 'completed' | 'skipped',
  ) => void
  loadDemoCompletedJourney: () => void
  loadDemoExperience: (stage: 'claimed' | 'invited' | 'active' | 'expired') => void
  loadDemoCoachApplication: () => void
  loadDemoPartnerEnquiry: () => void
  loadDemoAssessment: () => void
  loadDemoWaitlist: (verified: boolean) => void
  loadDemoProfile: () => void
  loadDemoApplication: () => void
  resetDemo: () => void
}

function createInitialFoundingState(): FoundingState {
  return { draft: {}, application: null }
}

function ensureExperienceEntitlement(
  state: DemoState,
  now = new Date().toISOString(),
): DemoState {
  if (
    state.experience.entitlement ||
    !state.assessment.completedAt ||
    !hasCompletedDiscovery(state.discovery)
  ) {
    return state
  }

  const verified =
    state.waitlist?.verificationStatus === 'verified' &&
    state.waitlist.ageConfirmed
  const entitlement = createExperienceEntitlement({
    leadCategory: classifyIndividualLead(
      state.assessment.answers.trainingLevel,
    ),
    eligibleAt: now,
    registrationVerified: verified,
    email: verified ? state.waitlist?.email ?? null : null,
    analyticsConsent: state.waitlist?.analyticsConsent ?? false,
  })

  return {
    ...state,
    experience: { ...state.experience, entitlement },
  }
}

function createInitialState(): DemoState {
  return {
    assessment: {
      answers: createEmptyAssessmentAnswers(),
      step: 0,
      startedAt: null,
      completedAt: null,
      assessmentVersion: ASSESSMENT_VERSION,
    },
    waitlist: null,
    discovery: {
      answers: {},
      skipped: [],
      currentStep: 0,
      started: false,
      completed: false,
      version: DISCOVERY_VERSION,
      currency: DISCOVERY_CURRENCY.code,
      submittedAt: null,
      history: [],
    },
    founding: createInitialFoundingState(),
    experience: { entitlement: null },
    coach: {
      draft: createEmptyCoachDraft(),
      application: null,
    },
    partner: {
      draft: createEmptyPartnerDraft(),
      enquiry: null,
    },
  }
}

const DemoContext = createContext<DemoContextValue | null>(null)

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(createInitialState)
  const applicationGuard = useRef(false)
  const coachGuard = useRef(false)
  const partnerGuard = useRef(false)

  const setContextAnswer = useCallback(
    (id: ContextQuestionId, value: string) => {
      setState((previous) => ({
        ...previous,
        assessment: {
          ...previous.assessment,
          startedAt:
            previous.assessment.startedAt ?? new Date().toISOString(),
          answers: {
            ...previous.assessment.answers,
            [id]: value,
          },
        },
      }))
    },
    [],
  )

  const setScoredAnswer = useCallback((id: string, value: ScoreValue) => {
    setState((previous) => ({
      ...previous,
      assessment: {
        ...previous.assessment,
        startedAt: previous.assessment.startedAt ?? new Date().toISOString(),
        answers: {
          ...previous.assessment.answers,
          scored: {
            ...previous.assessment.answers.scored,
            [id]: value,
          },
        },
      },
    }))
  }, [])

  const setAssessmentStep = useCallback((step: number) => {
    setState((previous) => ({
      ...previous,
      assessment: { ...previous.assessment, step },
    }))
  }, [])

  const markAssessmentComplete = useCallback(() => {
    setState((previous) => {
      const now = new Date().toISOString()
      return ensureExperienceEntitlement(
        {
          ...previous,
          assessment: {
            ...previous.assessment,
            completedAt: now,
          },
        },
        now,
      )
    })
  }, [])

  const prepareAssessmentRetake = useCallback(() => {
    setState((previous) => ({
      ...previous,
      assessment: {
        ...previous.assessment,
        answers: {
          ...previous.assessment.answers,
          scored: {},
        },
        step: 6,
        completedAt: null,
      },
    }))
  }, [])

  const resetAssessment = useCallback(() => {
    setState((previous) => ({
      ...previous,
      assessment: {
        ...createInitialState().assessment,
      },
    }))
  }, [])

  const submitWaitlist = useCallback((input: WaitlistRegistrationInput) => {
    const now = new Date().toISOString()
    setState((previous) => ({
      ...previous,
      waitlist: {
        firstName: input.firstName.trim(),
        email: input.email.trim().toLowerCase(),
        ageConfirmed: input.ageConfirmed,
        marketingConsent: input.marketingConsent,
        analyticsConsent: input.analyticsConsent,
        leadCategory: classifyIndividualLead(
          previous.assessment.answers.trainingLevel,
        ),
        verificationStatus: 'unverified',
        registeredAt: now,
        verifiedAt: null,
      },
    }))
  }, [])

  const verifyWaitlist = useCallback(() => {
    setState((previous) => {
      if (!previous.waitlist) {
        return previous
      }
      const now = new Date().toISOString()
      let next: DemoState = {
        ...previous,
        waitlist: {
          ...previous.waitlist,
          verificationStatus: 'verified',
          verifiedAt: now,
        },
      }

      next = ensureExperienceEntitlement(next, now)
      if (next.experience.entitlement) {
        next = {
          ...next,
          experience: {
            entitlement: claimExperienceEntitlement(
              next.experience.entitlement,
              {
                email: next.waitlist?.email ?? '',
                claimedAt: now,
                analyticsConsent: next.waitlist?.analyticsConsent ?? false,
              },
            ),
          },
        }
      }

      return next
    })
  }, [])

  const markEmailChange = useCallback(() => {
    setState((previous) => {
      if (!previous.waitlist) {
        return previous
      }
      return {
        ...previous,
        waitlist: {
          ...previous.waitlist,
          verificationStatus: 'unverified',
          verifiedAt: null,
        },
      }
    })
  }, [])

  const openDiscovery = useCallback((reset = false) => {
    setState((previous) => {
      if (!reset && previous.discovery.started) {
        if (previous.discovery.completed && !hasCompletedDiscovery(previous.discovery)) {
          const firstMissing = DISCOVERY_QUESTIONS.findIndex((question) =>
            previous.discovery.skipped.includes(question.key) ||
            !question.options.some((option) => option.value === previous.discovery.answers[question.key]),
          )
          return {
            ...previous,
            discovery: {
              ...previous.discovery,
              completed: false,
              currentStep: Math.max(firstMissing, 0),
            },
          }
        }
        return previous
      }

      return {
        ...previous,
        discovery: {
          answers: {},
          skipped: [],
          currentStep: 0,
          started: true,
          completed: false,
          version: DISCOVERY_VERSION,
          currency: DISCOVERY_CURRENCY.code,
          submittedAt: null,
          history: previous.discovery.history,
        },
      }
    })
  }, [])

  const setDiscoveryAnswer = useCallback(
    (key: DiscoveryAnswerKey, value: string) => {
      setState((previous) => ({
        ...previous,
        discovery: {
          ...previous.discovery,
          answers: { ...previous.discovery.answers, [key]: value },
          skipped: previous.discovery.skipped.filter((item) => item !== key),
        },
      }))
    },
    [],
  )

  const skipDiscoveryQuestion = useCallback((key: DiscoveryKey) => {
    setState((previous) => {
      const nextAnswers = { ...previous.discovery.answers }
      const detailKey = getDiscoveryDetailKey(key)
      delete nextAnswers[key]
      if (detailKey) {
        delete nextAnswers[detailKey]
      }
      return {
        ...previous,
        discovery: {
          ...previous.discovery,
          answers: nextAnswers,
          skipped: previous.discovery.skipped.includes(key)
            ? previous.discovery.skipped
            : [...previous.discovery.skipped, key],
        },
      }
    })
  }, [])

  const setDiscoveryStep = useCallback((step: number) => {
    setState((previous) => ({
      ...previous,
      discovery: { ...previous.discovery, currentStep: step },
    }))
  }, [])

  const completeDiscovery = useCallback((skipKey?: DiscoveryKey) => {
    setState((previous) => {
      const nextAnswers = { ...previous.discovery.answers }
      let nextSkipped = [...previous.discovery.skipped]
      const detailKey = skipKey ? getDiscoveryDetailKey(skipKey) : null

      if (skipKey) {
        delete nextAnswers[skipKey]
        if (detailKey) {
          delete nextAnswers[detailKey]
        }
        if (!nextSkipped.includes(skipKey)) {
          nextSkipped.push(skipKey)
        }
      }

      const snapshot = createDiscoverySnapshot({
        version: DISCOVERY_VERSION,
        currency: DISCOVERY_CURRENCY,
        answers: nextAnswers,
        skipped: nextSkipped,
      })

      return ensureExperienceEntitlement(
        {
          ...previous,
          discovery: {
            ...previous.discovery,
            answers: nextAnswers,
            skipped: nextSkipped,
            currentStep: 5,
            completed: true,
            version: DISCOVERY_VERSION,
            currency: DISCOVERY_CURRENCY.code,
            submittedAt: snapshot.submittedAt,
            history: [...previous.discovery.history, snapshot],
          },
        },
        snapshot.submittedAt,
      )
    })
  }, [])

  const skipEntireDiscovery = useCallback(() => {
    setState((previous) => {
      const now = new Date().toISOString()
      return ensureExperienceEntitlement(
        {
          ...previous,
          discovery: {
            ...previous.discovery,
            answers: {},
            skipped: [...DISCOVERY_KEYS],
            currentStep: 5,
            started: true,
            completed: true,
            version: DISCOVERY_VERSION,
            currency: DISCOVERY_CURRENCY.code,
            submittedAt: now,
            history: previous.discovery.history,
          },
        },
        now,
      )
    })
  }, [])

  const updateApplicationDraft = useCallback(
    (field: FoundingApplicationField, value: string) => {
      setState((previous) => ({
        ...previous,
        founding: {
          ...previous.founding,
          draft: {
            ...previous.founding.draft,
            [field]: value,
          } as FoundingApplicationDraft,
        },
      }))
    },
    [],
  )

  const submitFoundingApplication = useCallback(
    (input: FoundingApplicationInput): SubmitApplicationResult => {
      if (applicationGuard.current) {
        return { ok: false, error: 'This application is already being submitted.' }
      }

      if (state.founding.application) {
        return {
          ok: false,
          error: 'An application has already been submitted in this demo.',
        }
      }

      if (
        !state.waitlist ||
        state.waitlist.verificationStatus !== 'verified' ||
        !state.waitlist.ageConfirmed
      ) {
        return {
          ok: false,
          error:
            'A verified adult early-access registration is required before applying.',
        }
      }

      const { draft, profile } = input
      const primarySport = profile.primarySport || draft.primarySport
      const trainingLevel = profile.trainingLevel || draft.trainingLevel
      const mainGoal = profile.mainGoal || draft.mainGoal
      const trainingFrequency =
        profile.trainingFrequency || draft.trainingFrequency
      const biggestChallenge =
        profile.biggestChallenge || draft.biggestChallenge
      const valuableFeature = profile.valuableFeature || draft.valuableFeature
      const device = draft.device
      const country = draft.country
      const availability = draft.availability
      const weeklyFeedback = draft.weeklyFeedback
      const feedbackInterview = draft.feedbackInterview

      if (
        !primarySport ||
        !trainingLevel ||
        !mainGoal ||
        !trainingFrequency ||
        !biggestChallenge ||
        !valuableFeature ||
        !device ||
        !country ||
        !availability ||
        !weeklyFeedback ||
        !feedbackInterview
      ) {
        return {
          ok: false,
          error: 'Please complete every required application question.',
        }
      }

      if (!input.agreement) {
        return {
          ok: false,
          error: 'Please confirm the proposed pilot participation conditions.',
        }
      }

      applicationGuard.current = true
      const application: FoundingApplication = {
        id: `SG-FA-${Date.now().toString(36).toUpperCase()}`,
        leadCategory: 'founding_athlete',
        primarySport,
        trainingLevel,
        mainGoal,
        trainingFrequency,
        biggestChallenge,
        valuableFeature,
        device,
        country,
        availability,
        weeklyFeedback,
        feedbackInterview,
        motivation: draft.motivation?.trim() ?? '',
        agreement: true,
        eligibility: {
          ageConfirmed: state.waitlist.ageConfirmed,
          waitlistVerified: state.waitlist.verificationStatus === 'verified',
        },
        reviewStatus: 'under_review',
        invitationStatus: 'not_invited',
        submittedAt: new Date().toISOString(),
      }

      setState((previous) => ({
        ...previous,
        founding: {
          ...previous.founding,
          application,
        },
      }))
      return { ok: true, application }
    },
    [state.founding.application, state.waitlist],
  )

  const updateFoundingTracking = useCallback(
    (input: FoundingTrackingInput) => {
      setState((previous) => {
        if (!previous.founding.application) {
          return previous
        }
        return {
          ...previous,
          founding: {
            ...previous.founding,
            application: {
              ...previous.founding.application,
              ...input,
            },
          },
        }
      })
    },
    [],
  )

  const updateCoachDraft = useCallback(
    (
      field: keyof CoachApplicationDraft,
      value: CoachApplicationDraft[keyof CoachApplicationDraft],
    ) => {
      setState((previous) => ({
        ...previous,
        coach: {
          ...previous.coach,
          draft: {
            ...previous.coach.draft,
            [field]: value,
          } as CoachApplicationDraft,
        },
      }))
    },
    [],
  )

  const submitCoachApplication = useCallback((): SubmitCoachResult => {
    if (coachGuard.current) {
      return { ok: false, error: 'This application is already being submitted.' }
    }
    if (state.coach.application) {
      return {
        ok: false,
        error: 'An application has already been submitted in this demo.',
      }
    }

    const errors = validateCoachDraft(state.coach.draft)
    if (Object.keys(errors).length > 0) {
      return {
        ok: false,
        error:
          'Please complete every required application question and acknowledgement.',
      }
    }

    coachGuard.current = true
    const application = buildCoachApplication(state.coach.draft)
    setState((previous) => ({
      ...previous,
      coach: {
        ...previous.coach,
        application,
      },
    }))
    return { ok: true, application }
  }, [state.coach.application, state.coach.draft])

  const updateCoachReviewStatus = useCallback((status: CoachReviewStatus) => {
    setState((previous) => {
      if (!previous.coach.application) {
        return previous
      }
      return {
        ...previous,
        coach: {
          ...previous.coach,
          application: {
            ...previous.coach.application,
            reviewStatus: status,
          },
        },
      }
    })
  }, [])

  const updateCoachQualificationStatus = useCallback(
    (status: QualificationVerificationStatus) => {
      setState((previous) => {
        if (!previous.coach.application) {
          return previous
        }
        return {
          ...previous,
          coach: {
            ...previous.coach,
            application: {
              ...previous.coach.application,
              qualificationVerification: status,
            },
          },
        }
      })
    },
    [],
  )

  const updatePartnerDraft = useCallback(
    (
      field: keyof PartnerEnquiryDraft,
      value: PartnerEnquiryDraft[keyof PartnerEnquiryDraft],
    ) => {
      setState((previous) => ({
        ...previous,
        partner: {
          ...previous.partner,
          draft: {
            ...previous.partner.draft,
            [field]: value,
          } as PartnerEnquiryDraft,
        },
      }))
    },
    [],
  )

  const submitPartnerEnquiry = useCallback((): SubmitPartnerResult => {
    if (partnerGuard.current) {
      return { ok: false, error: 'This enquiry is already being submitted.' }
    }
    if (state.partner.enquiry) {
      return {
        ok: false,
        error: 'An enquiry has already been submitted in this demo.',
      }
    }

    const errors = validatePartnerDraft(state.partner.draft)
    if (Object.keys(errors).length > 0) {
      return {
        ok: false,
        error:
          'Please complete every required enquiry question and acknowledgement.',
      }
    }

    partnerGuard.current = true
    const enquiry = buildPartnerEnquiry(
      state.partner.draft,
      classifyOrganisationLead(state.partner.draft.organisationType),
    )
    setState((previous) => ({
      ...previous,
      partner: {
        ...previous.partner,
        enquiry,
      },
    }))
    return { ok: true, enquiry }
  }, [state.partner.draft, state.partner.enquiry])

  const updatePartnerTracking = useCallback(
    (input: {
      partnershipStage?: PartnershipStage
      pilotParticipation?: PilotParticipationStatus
    }) => {
      setState((previous) => {
        if (!previous.partner.enquiry) {
          return previous
        }
        return {
          ...previous,
          partner: {
            ...previous.partner,
            enquiry: {
              ...previous.partner.enquiry,
              ...input,
            },
          },
        }
      })
    },
    [],
  )

  const issueExperienceInvitation = useCallback(() => {
    setState((previous) => {
      const entitlement = previous.experience.entitlement
      if (!entitlement) {
        return previous
      }
      return {
        ...previous,
        experience: {
          entitlement: issueAccessInvitation(
            refreshExperienceStatus(entitlement),
          ),
        },
      }
    })
  }, [])

  const activateExperienceAccess = useCallback(() => {
    setState((previous) => {
      const entitlement = previous.experience.entitlement
      if (!entitlement) {
        return previous
      }
      return {
        ...previous,
        experience: {
          entitlement: activateExperience(
            refreshExperienceStatus(entitlement),
          ),
        },
      }
    })
  }, [])

  const refreshExperience = useCallback(() => {
    setState((previous) => {
      const entitlement = previous.experience.entitlement
      if (!entitlement) {
        return previous
      }
      const next = refreshExperienceStatus(entitlement)
      if (next === entitlement) {
        return previous
      }
      return {
        ...previous,
        experience: { entitlement: next },
      }
    })
  }, [])

  const recordFeedback = useCallback(
    (phaseId: FeedbackPhaseId, status: 'completed' | 'skipped') => {
      setState((previous) => {
        const entitlement = previous.experience.entitlement
        if (!entitlement) {
          return previous
        }
        return {
          ...previous,
          experience: {
            entitlement: recordFeedbackParticipation(
              entitlement,
              phaseId,
              status,
            ),
          },
        }
      })
    },
    [],
  )

  const loadDemoCompletedJourney = useCallback(() => {
    const now = new Date().toISOString()
    setState((previous) =>
      ensureExperienceEntitlement(
        {
          ...previous,
          assessment: {
            answers: createSampleAssessmentAnswers(),
            step: 17,
            startedAt: now,
            completedAt: now,
            assessmentVersion: ASSESSMENT_VERSION,
          },
          waitlist: createDemoWaitlist('verified'),
          discovery: createSampleDiscoveryState(),
          experience: { entitlement: null },
        },
        now,
      ),
    )
  }, [])

  const loadDemoExperience = useCallback(
    (stage: 'claimed' | 'invited' | 'active' | 'expired') => {
      const now = new Date().toISOString()
      setState((previous) => {
        let next = ensureExperienceEntitlement(
          {
            ...previous,
            assessment: {
              answers: createSampleAssessmentAnswers(),
              step: 17,
              startedAt: now,
              completedAt: now,
              assessmentVersion: ASSESSMENT_VERSION,
            },
            waitlist: createDemoWaitlist('verified'),
            discovery: createSampleDiscoveryState(),
            experience: { entitlement: null },
          },
          now,
        )
        let entitlement = next.experience.entitlement
        if (!entitlement) {
          return next
        }
        if (stage === 'invited') {
          entitlement = issueAccessInvitation(entitlement, now)
        }
        if (stage === 'active') {
          entitlement = activateExperience(entitlement, now)
        }
        if (stage === 'expired') {
          const activatedAt = new Date(
            Date.now() - 31 * 86_400_000,
          ).toISOString()
          entitlement = refreshExperienceStatus(
            activateExperience(entitlement, activatedAt),
            now,
          )
        }
        next = { ...next, experience: { entitlement } }
        return next
      })
    },
    [],
  )

  const loadDemoCoachApplication = useCallback(() => {
    const draft = createSampleCoachDraft()
    setState((previous) => ({
      ...previous,
      coach: {
        draft,
        application: createDemoCoachApplication(),
      },
    }))
  }, [])

  const loadDemoPartnerEnquiry = useCallback(() => {
    const draft = createSamplePartnerDraft()
    setState((previous) => ({
      ...previous,
      partner: {
        draft,
        enquiry: createDemoPartnerEnquiry(),
      },
    }))
  }, [])

  const loadDemoAssessment = useCallback(() => {
    const now = new Date().toISOString()
    setState((previous) =>
      ensureExperienceEntitlement(
        {
          ...previous,
          assessment: {
            answers: createSampleAssessmentAnswers(),
            step: 17,
            startedAt: now,
            completedAt: now,
            assessmentVersion: ASSESSMENT_VERSION,
          },
        },
        now,
      ),
    )
  }, [])

  const loadDemoWaitlist = useCallback((verified: boolean) => {
    setState((previous) => {
      const now = new Date().toISOString()
      let next = ensureExperienceEntitlement(
        {
          ...previous,
          waitlist: createDemoWaitlist(verified ? 'verified' : 'unverified'),
        },
        now,
      )
      if (verified && next.experience.entitlement) {
        next = {
          ...next,
          experience: {
            entitlement: claimExperienceEntitlement(
              next.experience.entitlement,
              {
                email: next.waitlist?.email ?? '',
                claimedAt: now,
                analyticsConsent:
                  next.waitlist?.analyticsConsent ?? false,
              },
            ),
          },
        }
      }
      return next
    })
  }, [])

  const loadDemoProfile = useCallback(() => {
    const now = new Date().toISOString()
    setState((previous) =>
      ensureExperienceEntitlement(
        {
          ...previous,
          assessment: {
            answers: createSampleAssessmentAnswers(),
            step: 17,
            startedAt: now,
            completedAt: now,
            assessmentVersion: ASSESSMENT_VERSION,
          },
          waitlist: createDemoWaitlist('verified'),
          discovery: createSampleDiscoveryState(),
          experience: { entitlement: null },
        },
        now,
      ),
    )
  }, [])

  const loadDemoApplication = useCallback(() => {
    const now = new Date().toISOString()
    setState((previous) =>
      ensureExperienceEntitlement(
        {
          ...previous,
          assessment: {
            answers: createSampleAssessmentAnswers(),
            step: 17,
            startedAt: now,
            completedAt: now,
            assessmentVersion: ASSESSMENT_VERSION,
          },
          waitlist: createDemoWaitlist('verified'),
          discovery: createSampleDiscoveryState(),
          founding: {
            draft: {},
            application: createDemoApplication(),
          },
          experience: { entitlement: null },
        },
        now,
      ),
    )
  }, [])

  const resetDemo = useCallback(() => {
    applicationGuard.current = false
    coachGuard.current = false
    partnerGuard.current = false
    setState(createInitialState())
  }, [])

  const value = useMemo<DemoContextValue>(
    () => ({
      state,
      setContextAnswer,
      setScoredAnswer,
      setAssessmentStep,
      markAssessmentComplete,
      prepareAssessmentRetake,
      resetAssessment,
      submitWaitlist,
      verifyWaitlist,
      markEmailChange,
      openDiscovery,
      setDiscoveryAnswer,
      skipDiscoveryQuestion,
      setDiscoveryStep,
      completeDiscovery,
      skipEntireDiscovery,
      updateApplicationDraft,
      submitFoundingApplication,
      updateFoundingTracking,
      updateCoachDraft,
      submitCoachApplication,
      updateCoachReviewStatus,
      updateCoachQualificationStatus,
      updatePartnerDraft,
      submitPartnerEnquiry,
      updatePartnerTracking,
      issueExperienceInvitation,
      activateExperienceAccess,
      refreshExperience,
      recordFeedback,
      loadDemoCompletedJourney,
      loadDemoExperience,
      loadDemoCoachApplication,
      loadDemoPartnerEnquiry,
      loadDemoAssessment,
      loadDemoWaitlist,
      loadDemoProfile,
      loadDemoApplication,
      resetDemo,
    }),
    [
      state,
      setContextAnswer,
      setScoredAnswer,
      setAssessmentStep,
      markAssessmentComplete,
      prepareAssessmentRetake,
      resetAssessment,
      submitWaitlist,
      verifyWaitlist,
      markEmailChange,
      openDiscovery,
      setDiscoveryAnswer,
      skipDiscoveryQuestion,
      setDiscoveryStep,
      completeDiscovery,
      skipEntireDiscovery,
      updateApplicationDraft,
      submitFoundingApplication,
      updateFoundingTracking,
      updateCoachDraft,
      submitCoachApplication,
      updateCoachReviewStatus,
      updateCoachQualificationStatus,
      updatePartnerDraft,
      submitPartnerEnquiry,
      updatePartnerTracking,
      issueExperienceInvitation,
      activateExperienceAccess,
      refreshExperience,
      recordFeedback,
      loadDemoCompletedJourney,
      loadDemoExperience,
      loadDemoCoachApplication,
      loadDemoPartnerEnquiry,
      loadDemoAssessment,
      loadDemoWaitlist,
      loadDemoProfile,
      loadDemoApplication,
      resetDemo,
    ],
  )

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>
}

export function useDemo(): DemoContextValue {
  const context = useContext(DemoContext)
  if (!context) {
    throw new Error('useDemo must be used inside DemoProvider')
  }
  return context
}
