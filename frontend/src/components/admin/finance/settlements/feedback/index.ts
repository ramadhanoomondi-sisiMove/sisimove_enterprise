
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Settlement Feedback
 * -----------------------------------------------------------------------------
 *
 * Public barrel for settlement-specific feedback components.
 *
 * Architecture:
 * - Settlement feedback components remain presentation-only.
 * - Shared design tokens control visual presentation.
 * - API and operation outcomes are supplied by consuming components.
 * -----------------------------------------------------------------------------
 */

export {
  SettlementInlineAlert,
  type SettlementInlineAlertProps,
  type SettlementInlineAlertVariant,
} from './SettlementInlineAlert';
