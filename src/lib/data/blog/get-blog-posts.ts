import type { BlogPost } from '@/types';
import type { Locale } from '@/i18n/config';
import { calculateReadingTime } from '@/lib/reading-time';
import { firebaseVsSupabase } from './firebase-vs-supabase';
import { pythonRenaissanceAiEra } from './python-renaissance-ai-era';
import { adaptingToNewJobs } from './adapting-to-new-jobs';
import { terraformScalingInfrastructure } from './terraform-scaling-infrastructure';
import { fromJuniorToSenior } from './from-junior-to-senior-engineer';
import { letsTalkMicroservices } from './lets-talk-microservices';
import { codingThroughBurnout } from './coding-through-burnout';
import { fromChaosToClarity } from './from-chaos-to-clarity-kanban';
import { whyMarkdownForBlogs } from './why-markdown-for-blogs';
import { theFirstDigitalDeath } from './the-first-digital-death';
import { vibeCodingCursorWorkshop } from './vibe-coding-cursor-workshop';
import { controlledObservabilityModernDevelopment } from './controlled-observability-modern-development';
import { aiSecurityDoubleEdgedSword } from './ai-security-double-edged-sword';
import { flociAwsLocalDevelopmentRevolution } from './floci-aws-local-development-revolution';
import { visualLanguageDesignSystems } from './visual-language-design-systems';
import { whenAiCanCloneYourApp } from './when-ai-can-clone-your-app';
import { readyForTheNextFeature } from './ready-for-the-next-feature';
import { whereDoJuniorsFit } from './where-do-juniors-fit';
import { yourFingerprintCantBeChanged } from './your-fingerprint-cant-be-changed';

const allBlogPosts = {
  en: [
    yourFingerprintCantBeChanged.en,
    whereDoJuniorsFit.en,
    readyForTheNextFeature.en,
    whenAiCanCloneYourApp.en,
    visualLanguageDesignSystems.en,
    flociAwsLocalDevelopmentRevolution.en,
    aiSecurityDoubleEdgedSword.en,
    controlledObservabilityModernDevelopment.en,
    vibeCodingCursorWorkshop.en,
    firebaseVsSupabase.en,
    theFirstDigitalDeath.en,
    pythonRenaissanceAiEra.en,
    adaptingToNewJobs.en,
    terraformScalingInfrastructure.en,
    fromJuniorToSenior.en,
    letsTalkMicroservices.en,
    codingThroughBurnout.en,
    fromChaosToClarity.en,
    whyMarkdownForBlogs.en,
  ],
  es: [
    yourFingerprintCantBeChanged.es,
    whereDoJuniorsFit.es,
    readyForTheNextFeature.es,
    whenAiCanCloneYourApp.es,
    visualLanguageDesignSystems.es,
    flociAwsLocalDevelopmentRevolution.es,
    aiSecurityDoubleEdgedSword.es,
    controlledObservabilityModernDevelopment.es,
    vibeCodingCursorWorkshop.es,
    firebaseVsSupabase.es,
    theFirstDigitalDeath.es,
    pythonRenaissanceAiEra.es,
    adaptingToNewJobs.es,
    terraformScalingInfrastructure.es,
    fromJuniorToSenior.es,
    letsTalkMicroservices.es,
    codingThroughBurnout.es,
    fromChaosToClarity.es,
    whyMarkdownForBlogs.es,
  ],
};

export function getBlogPosts(locale: Locale): BlogPost[] {
  const posts = allBlogPosts[locale] || allBlogPosts.en;
  return posts.map((post) => ({
    ...post,
    readingTime: post.readingTime ?? calculateReadingTime(post.content),
  }));
}

export function getBlogPost(slug: string, locale: Locale): BlogPost | undefined {
  const posts = getBlogPosts(locale);
  return posts.find(post => post.slug === slug);
}
