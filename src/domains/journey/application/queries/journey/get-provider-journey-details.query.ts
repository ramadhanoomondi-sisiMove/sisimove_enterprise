// -----------------------------------------------------------------------------
// Path: src/domains/journey/application/queries/get-provider-journey-details.query.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Get Provider Journey Details Query
//
// Responsibilities:
// - identify a Journey using its public identifier;
// - carry the requesting provider's public identifier;
// - support provider ownership verification in the query handler.
//
// -----------------------------------------------------------------------------

import { Query } from '../../../../../foundation/kernel/application/query';

export class GetProviderJourneyDetailsQuery extends Query {
  constructor(
    public readonly journeyPublicId: string,
    public readonly providerPublicId: string,
  ) {
    super();
  }
}

export default GetProviderJourneyDetailsQuery;
