// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/models/index.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Management Model Exports
//
// Responsibilities:
// - expose the public model API for Provider Journey Management;
// - keep imports from the models directory consistent;
// - allow consumers to import models without depending on internal file paths.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Shared Journey enums
// -----------------------------------------------------------------------------

export * from './journey-management.enums';

// -----------------------------------------------------------------------------
// Journey models
// -----------------------------------------------------------------------------

export * from './provider-journey.model';
export * from './provider-journey-detail.model';
export * from './provider-journey-capabilities.model';
export * from './provider-journey-lifecycle.model';

// -----------------------------------------------------------------------------
// Booking models
// -----------------------------------------------------------------------------

export * from './provider-journey-booking.model';
export * from './provider-journey-booking-detail.model';
export * from './provider-journey-booking.enums';
export * from './provider-journey-booking-operations.model';

// -----------------------------------------------------------------------------
// Boarding models
// -----------------------------------------------------------------------------

export * from './provider-journey-boarding.model';
export * from './provider-journey-boarding-participant.model';
export * from './provider-journey-boarding-event.model';
export * from './provider-journey-boarding.enums';
export * from './provider-journey-boarding-operations.model';

// -----------------------------------------------------------------------------
// Communication and activity models
// -----------------------------------------------------------------------------

export * from './provider-journey-message.model';
export * from './provider-journey-activity.model';

// -----------------------------------------------------------------------------
// Journey operations composition
// -----------------------------------------------------------------------------

export * from './provider-journey-operations.model';