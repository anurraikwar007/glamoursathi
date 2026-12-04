# Implementation status (2026-12-04)

## Built in this starter
- Android-first React/Vite shell with a salon-oriented dashboard design.
- Bottom navigation visual, quick booking modal, sample appointment cards.
- Registration/login UI and email OTP verification screen.
- Express API with MongoDB connection, password hashing, JWT, rate-limited auth routes.
- Email verification OTP delivered through Resend API; SHA-256 hash at rest, 10-minute expiry and five-attempt cap.
- Tenant-scoped starter APIs/models for parlour profile, bookings, customers and services.
- Capacitor config and GitHub Actions debug APK workflow.
- Original uploaded Stitch HTML retained under docs/source-prototype.

## Not yet complete
- Dashboard currently displays sample data; authenticated fetch/hydration from API needs implementation.
- Non-home navigation screens are placeholders; customer/service/staff/bridal/payment management screens remain to build.
- Registration screen supports salon/freelancer business type, but role-specific onboarding/KYC flow is not complete.
- Resend OTP, password reset, refresh/revocation, account deletion, staff permissions and audit trails remain.
- File upload/KYC is not implemented; do not upload identity documents until secure private storage and access policy exist.
- Must test build, Android permissions, real devices, API deployment and email deliverability before production.
