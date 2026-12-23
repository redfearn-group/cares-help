---
id: "admin-console-caseload-summary-search"
kind: "guide"
title: "Admin Console - Caseload Summary Search"
updated: "2026-09-01"
categories: ["Admin Console"]
url: "https://static-cwds-io.s3.us-west-1.amazonaws.com/uploads/portals/implementation/Quick+Access/CWS-CARES+V1/Quick+Guides/Admin+Console/Admin+Console+-+Caseload+Summary+Search+-+Updated+09.01.2026.docx"
---

**Caseload Summary Search**

To search for a caseload, follow these steps:

**STEP 1:** Select the **Caseload Summary** link in the **Action Launcher & Quick Links** card on the **Admin Homepage.**

**STEP 2:** Complete the fields in the **Caseload Summary Criteria** section to define your search parameters.

- Search By: Select the **Caseload** radio button
- County: Auto populates to the assigned County. Update to another County if needed
- Office: Auto populates to the assigned Office. Update to another Office if needed
- Unit: Auto populates assigned Unit. Update to another Unit if needed
- Caseload/Staff Name**:** Select the **Caseload** name or **Staff Name**
- Responsibility**:** Filter by responsibility (Primary, Read-Only or Secondary)
- Assignment Type**:** Select the assignment type (Case, Referral, RFA Application, RFA Complaint or Referral)

**NOTE:** If no updates were made Caseload Summary Criteria section, scroll down to view the results.

**STEP 3:** If updates are made to the **Caseload Summary Criteria**, click the **Search** button to view the results.

**STEP 4:** View the **Caseload search results** at the bottom of the page. The total number of assignments in each caseload display to the right of the caseload name.

**NOTE:** Repeat the steps above to search by Assignment Desk, County Queue, or Inbox.

**NOTE:** The results will be viewable based on the user’s role:

- **State Administrator**: All records within their CARES based on their record visibility
- **County Administrator:** All records within their County based on their record visibility
- Office Administrator:
  - When attempting to search for results for Caseload, they will only see results for Units which are related to the Offices in their Administrating Offices field on their profile. If any other Office/Unit combination is selected which is outside of their Administrating Offices, they will not see any results.
  - If they are a multi-persona user (where they also have Supervisor, Backup Supervisor, or Worker with Transfer Authority), we also need to make sure we allow them to see results if they have associated active Unit Staff records. They will be able to see results for those respective Units in addition to their Administrating Offices.
- **Supervisor / Backup:** Based on associated active Unit Staff records (Supervisor, Backup Supervisor, Worker with Transfer Authority), they will be able to see results for those respective Units.
- **Worker Transfer Authority:** Based on associated active Unit Staff records (Supervisor, Backup Supervisor, Worker with Transfer Authority), they will be able to see results for those respective Units.
- **Worker without Transfer Authority:** A Worker without Transfer Authority will be limited to only see search results for Caseloads where they are currently assigned. Even if the user attempts to search for records outside of their own caseload, they will not see any search results.

## Revision History

| Version # | Date of Release | Author | Summary of Changes |
| --- | --- | --- | --- |
| V2 | 9/1/2026 | Nicholas Tsotakos | Added what results will be viewable based on a user’s role. |
