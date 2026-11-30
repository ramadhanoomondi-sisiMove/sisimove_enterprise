
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Financial Disbursement Endpoints
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Centralize the financial disbursement API paths.
 * - Provide endpoint builders for routes containing public identifiers.
 *
 * Architecture:
 * - Endpoint definitions contain no HTTP execution.
 * - The API adapter owns authenticated HTTP requests.
 * - Paths reflect the routes exposed by FinancialDisbursementsController.
 *
 * The collection endpoint supports server-side filtering, sorting,
 * and pagination through query parameters supplied by the API adapter.
 * -----------------------------------------------------------------------------
 */

const FINANCIAL_DISBURSEMENTS_BASE_PATH = '/financial-disbursements';

export const ADMIN_DISBURSEMENTS_ENDPOINTS = {
  /**
   * Retrieve a paginated collection of financial disbursements.
   *
   * Query parameters are supplied separately by the API adapter.
   */
  collection: FINANCIAL_DISBURSEMENTS_BASE_PATH,

  /**
   * Retrieve one financial disbursement by its public identity.
   */
  details: (disbursementPublicId: string): string =>
    `${FINANCIAL_DISBURSEMENTS_BASE_PATH}/${encodeURIComponent(disbursementPublicId)}`,

  /**
   * Retrieve the attempts belonging to a financial disbursement.
   */
  attempts: (disbursementPublicId: string): string =>
    `${FINANCIAL_DISBURSEMENTS_BASE_PATH}/${encodeURIComponent(disbursementPublicId)}/attempts`,

  /**
   * Create a financial disbursement.
   */
  create: FINANCIAL_DISBURSEMENTS_BASE_PATH,

  /**
   * Process a pending financial disbursement.
   */
  process: `${FINANCIAL_DISBURSEMENTS_BASE_PATH}/process`,

  /**
   * Mark a financial disbursement as completed.
   */
  complete: `${FINANCIAL_DISBURSEMENTS_BASE_PATH}/complete`,

  /**
   * Mark a financial disbursement as failed.
   */
  fail: `${FINANCIAL_DISBURSEMENTS_BASE_PATH}/fail`,

  /**
   * Cancel a financial disbursement.
   */
  cancel: `${FINANCIAL_DISBURSEMENTS_BASE_PATH}/cancel`,
} as const;

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default ADMIN_DISBURSEMENTS_ENDPOINTS;
