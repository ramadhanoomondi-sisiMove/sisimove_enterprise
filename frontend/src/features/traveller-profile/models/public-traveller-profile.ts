// -----------------------------------------------------------------------------
// Path: src/features/traveller-profile/models/public-traveller-profile.ts
// -----------------------------------------------------------------------------
// sisiMove — Public Traveller Profile
// -----------------------------------------------------------------------------
//
// Public composition model for a Traveller Profile page.
//
// `PublicTraveller` represents the Traveller Profile itself.
//
// `PublicTravellerProfile` represents the richer public page composition,
// where the profile is presented together with public trust information and
// public journey activity.
//
// This distinction is intentional:
//
//   PublicTraveller
//       ↓
//   Traveller Profile domain representation
//
//   PublicTravellerProfile
//       ↓
//   Public page / read composition
//
// The composition model may contain information owned by several feature
// domains. It therefore does not mirror a single backend aggregate.
//
// Cross-domain references remain opaque public identifiers. The frontend does
// not use internal database identifiers or reconstruct relationships between
// domains.
//
// The composition boundary is responsible for deciding which public
// information is available on the Traveller Profile page.
//
// Publication invariant:
//
// - A traveller cannot publish a Journey without an approved profile photo.
// - Therefore, a traveller included in this public profile composition must
//   have a non-null avatar.
//
// It must not expose:
//
// - internal Identity identifiers;
// - memberPublicId as an implementation detail;
// - private Trust information;
// - private Journey information;
// - operational booking information;
// - private contact information;
// - internal persistence state;
//
// -----------------------------------------------------------------------------

import type { PublicTraveller } from './public-traveller';

import type { PublicTravellerTrust } from '@/features/trust/models/public-traveller-trust';

import type { PublicJourney } from '@/features/journey/models';

// -----------------------------------------------------------------------------
// Public Traveller Profile Traveller
// -----------------------------------------------------------------------------

/**
 * Traveller projection used by the public profile composition.
 *
 * The underlying PublicTraveller model permits a nullable avatar because
 * other contexts may retrieve a traveller before profile-photo approval.
 *
 * This public profile composition requires an avatar because its publication
 * invariant guarantees an approved profile photo.
 */
export type PublicTravellerProfileTraveller = Omit<
  PublicTraveller,
  'avatar'
> & {
  avatar: NonNullable<PublicTraveller['avatar']>;
};

// -----------------------------------------------------------------------------
// Public Traveller Profile
// -----------------------------------------------------------------------------

export interface PublicTravellerProfile {
  /**
   * Public Traveller Profile representation.
   *
   * The avatar is mandatory in this composition.
   */
  traveller: PublicTravellerProfileTraveller;

  /**
   * Public trust information for the traveller.
   *
   * Trust is optional because a public profile may legitimately exist without
   * a public trust profile being available.
   */
  trust: PublicTravellerTrust | null;

  /**
   * Published Journeys publicly associated with this traveller.
   *
   * Only journeys already authorized for public discovery belong here.
   */
  journeys: readonly PublicJourney[];
}