---
id: "marking-a-record-as-sealed-in-cws-cares"
kind: "guide"
title: "Marking a Record as Sealed in CWS-CARES"
updated: "2026-12-14"
categories: ["Case Management"]
url: "https://static-cwds-io.s3.us-west-1.amazonaws.com/uploads/portals/implementation/Quick+Access/CWS-CARES+V1/Quick+Guides/Case+Management/Marking+a+Record+as+Sealed+in+CWS-CARES+-+Updated+12.14.2026.pdf"
---

Marking a Record as Sealed in CWS-CARES

CWS-CARES V1 provides enhanced record-level access controls that allow authorized users to designate Screening, Referral, and Case records as Sealed. Prior to this enhancement, users were required to satisfy record-level validation requirements before marking a record as Sealed. With the new Limit Access functionality, users can apply a Sealed designation directly from the record without completing unrelated required fields.

Purpose

Certain records require the highest level of access restriction due to legal or business requirements. CWS- CARES allows users with the appropriate permissions to designate a Screening, Referral, or Case record as Sealed.

NOTE: While CARES allows users with the appropriate permissions to mark a Screening, Referral, or Case as Sealed, a Sealed record generally requires supporting court documentation. Until a court order has been obtained, it is recommended that users apply the Sensitive designation instead, when appropriate.

This guide explains how to use the new Limit Access feature to mark a record as Sealed in CWS-CARES. The Limit Access feature allows authorized users to apply a Sealed designation without completing unrelated mandatory fields elsewhere on the record.

NOTE: To mark a record as Sealed, you must have the appropriate Sealed access permissions assigned to your user account. The Limit Access feature is only available to users with the applicable Mark/Unmark permission set.

Key Terms

Sealed Record: A sealed record is the strictest level of access restriction. A sealed record, resulting from a court order, is hidden from anyone who does not have either a direct assignment to the record or explicit sealed-record override access.

Sealed Override Access: Permissions that allow a user to interact with sealed records beyond standard assignment-based access. Examples include:

- Sealed Access • Sealed Mark/Unmark

Direct Access: Access granted to a worker because they are directly assigned to a Screening, Referral, or Case. Direct access includes Primary Workers, Secondary Workers, Read-Only Assignees, Supervisors, and Backup Supervisors associated with the record.

Indirect Access: Access granted through a shared or common Person associated with another record. Indirect access is permitted for sensitive records but is generally restricted for sealed records unless the worker has the appropriate override permissions.

Override Access: Additional permissions granted outside of normal assignment-based access that allow a worker to view or edit sealed records. Users need either Office Read, Office Read/Write, County Read, County Read/Write or State-wide Read permission, and Sensitive Override to view or edit sensitive records.

Closed Edit Access: Allows editing of closed screenings, referrals, cases and set aside investigations. On a sealed or sensitive closed record, the worker also needs the matching Sealed or Sensitive access.

Steps to Mark/Unmark a Record as Sealed

Saving and marking/unmarking a Screening, Referral, and Case record as Sealed in CARES V1 consists of completing the Limit Access section within the record. The Limit Access section is the same for a Screening, Referral, and Case. For the purpose of this guide demonstration a Case is used.

Below are the steps and screenshots for marking and unmarking a record as Sealed.

Mark as Sealed

To mark a Case record as Sealed, follow these steps:

STEP 1: In the top right corner of the Case page, click the Limit Access button.

STEP 2: On the Limit Access to Case pop-up page that displays, complete the following mandatory fields:

- Access Limitation: Select Sealed • Reason for Changing Access: Select the applicable reason • Court Oder Made By: Select the applicable Court • Court Oder Number: Enter the Court Number • Date of Hearing: Enter the date of the hearing

STEP 3: Click the Save button.

Unmark as Sealed

To unmark a Case record as Sealed, follow these steps:

STEP 1: In the top right corner of the Case page, click the Limit Access button.

STEP 2: On the Limit Access to Case pop-up page that displays, complete the following mandatory fields:

- Access Limitation: Select None • Reason for Changing Access: Select the applicable reason • Court Oder Made By: Select the applicable Court • Court Oder Number: Enter the Court Number • Date of Hearing: Enter the date of the hearing

STEP 3: Click the Save button.

Additional Resources

For more information about CWS-CARES:

- Demonstrations of screenings, referrals, cases and other CARES V1 functionality are available on the CWDS website at: CWS-CARES Product Demonstrations. • For general information about CWS-CARES, visit the User Resources page.
