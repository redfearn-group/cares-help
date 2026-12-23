---
id: "global-search-guidance"
kind: "workaround"
title: "Global Search Guidance"
updated: "2026-11-18"
categories: ["All"]
url: "https://static-cwds-io.s3.us-west-1.amazonaws.com/uploads/portals/implementation/Quick+Access/CWS-CARES+V1/Interim+Guidance+Desk+Guides/All/Desk+Guide+-%C2%A0Global+Search+Guidance.docx"
---

**Global Search Guidance**

**CWS-CARES Module:** Global Search

**Effective Dates:** n/a

**Service Area:** All

**Role(s) Impacted:** All

**Related CWS-CARES Business Process:** Searching core units of work

**Related Business Process Map:** n/a

**County Process Considerations:** Global Search is being selectively re-enabled specifically for core units of work (**Referrals, Cases, and Screenings**) with specific parameters to support secure record retrieval. All other search parameters remain restricted.

**Worker guidance:**

1. Search will only return results when querying exact IDs numbers:
  - **CARES Business Key / ID** (e.g., CARES Screening, Referral or Case ID)
  - **Legacy CWS/CMS ID** (e.g., CWS/CMS Case or Referral ID)
2. Broad or text-based queries will return no results. This includes searches by:
  - Screening, Referral, Case, or Person names / subject content
  - Assigned worker names
  - General text or metadata parameters
3. Standard permissions and security checks remain enforced for RBAC (Role Based Access Control).
4. If a user without proper permissions (e.g., lacking Sealed and Sensitive access) searches for a restricted ID, the system will yield no search results and display the message “Don't give up yet!” - identical to entering an invalid or non-existent ID. The system will not indicate whether a record exists.
5. Restricting Global Search to exact ID parameters mirrors the legacy CWS/CMS **"Find Folder"** functionality, which requires exact identifier matches rather than open-ended text searches.

**Related CWS-CARES Training Material:**

- Basic Navigation, Global Search and Person Search - Practice Guide
- CWS-CARES Search Functionality Fact Sheet - September 2026
