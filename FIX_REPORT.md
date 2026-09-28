# ProjectSaloon — Fix Report

Date: 2026-09-24

## 1. Files modified

- **`SaloonBackend/src/main/java/com/parth/saloonmanagement/repository/TreatmentRepository.java`** (Fix 1)
  Added `List<Treatment> findByTenantId(Long tenantId);` so the existing `TreatmentService` call compiles.

- **`SaloonBackend/src/main/java/com/parth/saloonmanagement/exception/GlobalExceptionHandler.java`** (Fix 2)
  Removed the `java.nio.file.AccessDeniedException` import. The existing `@ExceptionHandler(AccessDeniedException.class)` now binds the custom `com.parth.saloonmanagement.exception.AccessDeniedException` and returns HTTP 403 (unchanged response format).

- **`SaloonFrontend/src/services/api.js`** (Fix 3)
  `baseURL` now points to the local Spring Boot port (`http://localhost:8080`); all routes use the `/api` prefix: `getTenants -> /api/tenants`, `getTenantById -> /api/tenants/{id}`, `getTreatmentsByTenantId -> /api/tenants/{id}/treatments`.

- **`SaloonFrontend/src/pages/HomePage.jsx`** (Fix 4)
  Replaced unused `catch (error)` with `catch {}` (optional catch binding); error-handling behavior unchanged.

- **`SaloonFrontend/src/pages/SalonDetails.jsx`** (Fix 4)
  Same minimal change on the two unused catch variables.

- **`SaloonBackend/src/main/java/com/parth/saloonmanagement/dto/StylistRequest.java`** (Fix 6)
  Added optional `Long userId` (uses existing Lombok `@Data`).

- **`SaloonBackend/src/main/java/com/parth/saloonmanagement/service/StylistService.java`** (Fix 5 & 6)
  `createStylist` now links the stylist to a `User` via `userId` (with tenant check), making `GET /api/stylists/me/bookings` (which resolves via the existing `findByUserAndTenant`) usable; `updateStylist` now preserves/updates `workingStartTime`/`workingEndTime` instead of dropping them. The `@OneToOne User` mapping and repository method already existed — no schema or auth redesign.

## 2. Files deleted

- **`ersparthIdeaProjectsProjectSaloon`** (Fix 7) — accidental tracked file containing stale `git log` output; removed from the repository.

Note: `HEALTH_CHECK_REPORT.md` was already present as an untracked file before this work began; it was not created or modified.

## 3. Verification

```
Backend tests: PASS      (BUILD SUCCESS, 3 tests, 0 failures/errors, using H2 test config)
Backend startup: FAIL    (app compiles and starts the Spring context, but cannot connect to DB)
Frontend lint: PASS      (0 errors, 0 warnings)
Frontend build: PASS     (vite build successful)
```

**Backend startup detail:** The app builds and begins startup, but fails at runtime because the untracked `SaloonBackend/.env` points at a TiDB Cloud cluster and its `DB_USERNAME=root` is rejected (`Missing user name prefix` — TiDB requires a cluster-prefixed username). This is an environment/config problem in the existing `.env`, which is explicitly out of scope to modify. No code was changed to work around it. (With no env vars set at all, the app's `${DB_HOST}`-style placeholders are also unresolved — this is the pre-existing env-var convention in `application.properties`.)

## 4. Remaining issues (intentionally not changed — require separate design decisions)

- **Fix 6 gap:** There is still no way to *create* a `ROLE_STYLIST` user account (only `signup` -> `ROLE_OWNER` and `customer-signup` -> `ROLE_CUSTOMER` exist in `AuthService`). The link mechanism is now usable, but a real end-to-end `GET /api/stylists/me/bookings` flow needs a stylist-account signup — out of scope ("do not create an unrelated stylist-account feature").
- **Backend startup:** invalid DB credentials in the untracked `.env` block local startup (see above).
- Other pre-existing audit findings not touched (not in the requested fixes): `login` with unknown email returns 404 instead of 401; no unique DB constraint on `users.email`; no catch-all 500 handler; booking lifecycle / `@PreAuthorize`-related gaps.

## 5. Scope confirmation

Confirmed: No unrelated features, refactors, redesigns, dependency changes, API redesigns, database redesigns, or unrelated files were modified. `git status` shows exactly the files required by the 7 fixes (plus the pre-existing untracked `HEALTH_CHECK_REPORT.md`). Nothing was committed or pushed.