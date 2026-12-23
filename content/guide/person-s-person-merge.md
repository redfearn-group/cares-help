---
id: "person-s-person-merge"
kind: "guide"
title: "Person(s) - Person Merge"
updated: "2026-12-09"
categories: ["Foundational > Persons"]
url: "https://static-cwds-io.s3.us-west-1.amazonaws.com/uploads/portals/implementation/Quick+Access/CWS-CARES+V1/Quick+Guides/Foundational/Persons/Person(s)+-+Person+Merge+-+Updated+12.09.2026.docx"
---

**Person Merge**

The **Person Merge** functionality allows users to combine two person records when they have identified that both records belong to the same individual.

Currently, a person record generally cannot be merged when it is linked to an external assessment.

**NOTE**:

- User must have 'Merge Duplicate Records' override permission to merge duplicate Person records
- The merge process remains restrictive, so users should carefully review both records before proceeding.
- Best Practice: Search Persons before creating a New Person Record.
- A merge can’t be reversed, and only related records that can still be edited can be corrected afterward.
- Before you merge a person, capture screenshots of the person details and of each left-navigation record. They show the prior state if a correction is needed later if merged in error.

**Example Scenario: Merging Duplicate Person Records**

This scenario demonstrates how the updated merge logic may allow users to address duplicate records when an individual has an existing record associated with a previous case.

- A child was previously involved in a child welfare case and was temporarily placed outside the home. The child was later reunified with their biological parents, and the original case was closed.
- The hotline receives a new report alleging that the same child is experiencing neglect again. A hotline worker begins documenting the new screening and creates a new person record for the child.
- Before initiating the SDM process, the worker realizes that the child is a duplicate of another child in the system, and the child already has a CWH record and an existing person record in the system.
- The worker proceeds with merging the two person records to address the duplicate record.

To merge persons, follow these steps:

**SEARCH**

**STEP 1:** From the main **Homepage**, click the dropdown arrow next to the **Home** tab on the **Navigation Menu** and select **Person Search.**

**NOTE**: If Person Search option is not available, complete the following to add it to the **Navigation Menu**:

- Click Edit button on the bottom of the list.
- Click Add More Items on the top.
- Search with Person Search.
- Click (+) Icon.
- Click on Add 1 Nav Item and Save.

**STEP 2:** On the **Person Search** page, enter the **First Name**, **Last Name**, **Date of Birth**, and **County of Jurisdiction** of Person A from your assigned record.

**STEP 3:** Scroll down and click **Search**.

**STEP 4:** From the **Search Results**, find the duplicate person records and click the checkbox to the left of their names.

**NOTE:** If you are unable to find duplicate person records in top 200 results, use IDs of primary and secondary person in 'ID search Criteria' section to search and find duplicate person records.

**STEP 5:** Click the **Merge** button.

The CARES Person Merge page displays.

**STEP 6:** Review and determine whether Person 1 or Person 2 is the primary person record which should be retained after merge.

**NOTE:**

- The screen provides a side-by-side view of the selected person records and their documented Person Information.
- It also provides count of related records associated to each person record in 'Child Entities' section.
- Provides link to Person Merge - Knowledge article in 'Resource Information & External Links' section.

**CONDUCT THE MERGE**

**STEP 1:** Scroll to the bottom of the **CARES Person Merge** page. Under “**Which person would you like to set as the Primary person before clicking Merge?”,** click on the radio button next to “**Select Person 1 as Primary**” or "**Select Person 2 as Primary**", depending on the Primary person determined in Step 6.

**STEP 2:** Click the **Merge** button.

**NOTE:** You should receive a system confirmation that the merge was successful. Now, to validate the merge and review the Merge History, please continue with the following steps:

**STEP 3:** Navigate back to the **Home** page and click “**Person Search**” on the **Navigation Menu**.

**STEP 4:** On the Person Search page, enter the First Name, Last Name, and Date of Birth of the **Person Record** that you indicated as the “Primary Person” record in Step 5.

**STEP 5:** From the Search results, find the Primary Person record and click on their name under the “Name” column to open their Person Profile.

**STEP 6:** Under **History** in the left navigation, click on **Merge History** and click on the **Merge History** record ID**.**

**NOTE:** This record will show pertinent information regarding the merge, including the Record ID of both the Primary and Secondary person records, the worker who performed the merge, and the time stamp of the person merge.

## Person Merge: Business Rules Reference

### Part 1: What can and cannot be merged

If any of these conditions are met, the merge does not proceed, and the user sees the listed message. Rules are grouped by what the user can do next.

**1A. Can be merged once the data is corrected**

The error message names the data in conflict. Typical cases are mismatched identifying fields, overlapping dates, or dates that fall before a Date of Birth.

| Merge is blocked when… | Error message shown to the user |
| --- | --- |
| the Person records have overlapping Enrollment Start Date and Enrollment End Date ranges on Person Education object) | “Overlapping Enrollment Start Date and End Date on education records between the two persons.” |
| both the persons have different non-blank Social Security Number values | “Each person having different non-blank Social Security Numbers.” |
| both person records have different non-blank Date of Birth values | "The person records having different non-blank Date of Birth values.” |
| both person records have different non-blank Sex at Birth values | “The person records having different Sex at Birth values.” |
| both person records have different non-blank Date of Death values | “The person records having different Date of Death values.” |
| both the Primary Person record and the Secondary Person record have different Bracelet IDs | “Persons have different Bracelet IDs.” |
| a user attempts to merge two Person records where Date of Death on one of the records is before the Date of Birth of the other record | “One person having a Date of Death before the Date of Birth of the other person.” |
| the Person records have overlapping State IDs for the same county (check for overlaps by comparing each of the ‘secondary’ client’s State ID dates to each of the ‘primary’ client’s State ID dates) | “The Person records contain overlapping State IDs for the same county.” |
| the Primary or Secondary Person being considered for merge has overlapping Special Education Start and End dates | “There are overlapping Special Education Start and End dates.” |
| one of the Person records being considered for merge have a Health Information record with the following two date fields with a date before Date of Birth of the other person record:<br>Date Source Observed Concern<br>Date Reported to Worker | “One of the persons has a Health Information record with a date value before the Date of Birth of the other person for ‘Date Source Observed Concern’ or ‘Date Reported to Worker’.” |
| both persons have the same parent’s name but different Birth Parent or Legal Designation values on the parentage record | “Both primary and secondary persons have same parent but with different Legal Designation or Birth Parent Value. Update the Legal Designation and Birth Parent value of parentage records to be the same.” |
| one of the Person records being considered for Merge has a Health Information record (Record Type = Dual-Agency Services Received) with a Start Date that is prior to the Date of Birth of the other Person record | “One of the persons has a ‘Dual-Agency Services Received’ Health Information record with a Start Date that is prior to the Date of Birth of the other Person record.” |
| merging Person records where at least one record contains Credit Report Data (fields listed below) that is prior to the other Person record’s 14th birthday:<br>County Requested Date<br>Date Results Cleared<br>Date Results Provided to Youth<br>Status Date<br>Request/Refusal Date | “At least one of the persons having a Credit Report record that is prior to that person’s 14th birthday.” |
| any Person record has a documented ‘Date of Death’ but the other Person record has a documented Referral where the Referral Open Date is past the Date of Death. | “One of the persons has a “Date of Death” that is before the “Referral Date” in the Referral of the other person.” |
| any of the Person records have Health Information with ‘Referral Date’, ‘Outcome Date’, or ‘Start Date of Services’ that is prior to the other record’s Date of Birth | “One of the persons has a Date of Birth before the “Referral Date”, “Outcome Date” or “Start of Date Services” of the other person’s Health Information record.” |
| merging a primary and secondary person record, if any one of the records contains Special Education date-related data that is before the other person record's DOB | “One person has Special Education records containing dates before the DOB of the other person.”<br>Special Education date-related fields:<br>Date of Referral<br>Assessment Date<br>Expiration Date<br>Special Education Start Date<br>Special Education End Date<br>IEP Date<br>Next IEP Due Date<br>Biennial IEP Due Date<br>Next Meeting Date<br>Tutor Start Date<br>Tutor End Date |

**1B. Should not be merged (conflicting records or activity)**

These reflect active or independent involvement of both persons in the system. A data edit does not resolve them; the activity must close out, or the records may not be true duplicates.

| Merge is blocked when… | Error message shown to the user |
| --- | --- |
| the Primary or secondary person being considered for merge is linked to a complaint | “At least one person being included in a complaint.” |
| primary and secondary persons are both associated to active cases as ‘Focus Child’ or 'Focus Young Adult' | “Both persons are linked to an active Case as a ‘Focus Child’ or ‘Focus Young Adult’.” |
| an eligibility record is associated to Eligibility Application Transaction record or if an eligibility record is associated to Payment Authorization record. | “At least one of the persons being linked to an Eligibility record that is associated to an Eligibility Application Transaction or Payment Authorization.” |
| overlapping placement or placement episode exists | “Overlapping placements or placement episodes between the two persons.” |
| external assessments exist. | “At least of one the persons being linked to an external assessment.” |
| at least one of the persons is associated to multiple active Case/Referral/Screenings from different counties (County of Jurisdiction) in Case and Referral objects, (County Assigned to Screening) for Screening object. If (County Assigned to Screening) is NULL, then use (County of Initial Screening). | “At least one of the persons is associated to more than one active Case/Referral/Screening from different counties.” |
| the Primary and Secondary Person records have Hearing records with the same Hearing Type, Hearing Date and Time and the same Court | “The Persons have hearing records with the same Hearing Type, Hearing Date and Time and the same Court.” |
| the Primary or Secondary person being considered for merge is an associated person to a Notice of Action issued against a Resource Family Home and is Pending Appeal. | “At least one person being associated to a Notice of Action issued against a Resource Family Home.” |
| the Primary or Secondary person being considered for merge is associated to Provider Location (RFH) and has a “Pending FFA Portability Approval”, “Pending County Portability Approval”, or “Pending County to County Transfer” request (Enum Class = Pending Process Event Type) | “At least one person being associated to a Provider Location (RFH) with a pending FFA Portability Approval, County Portability Approval, or County to County Transfer approval.” |
| the Primary or Secondary person being considered for merge is associated to a Provider Location (RFH) with an Update request (Maintain RFH Approval Update Status Type = “Not Completed” or “In Progress”) | “At least one being associated to a Provider Location (RFH) with an update request.” |
| the Primary or Secondary person being considered for merge is associated to an open RFA Application (Current Status = "Received", "Draft", "Pending", "Probationary") | “At least one person being associated to an open RFA Application.” |
| the Primary or Secondary person considered for merge is associated to any Open background checks (Background check is considered Open where Outcome = "In Progress") that is in progress for RFA Application | “At least one person being associated to an in-progress background check for RFA Application.” |
| the Primary or Secondary person is associated to a Background Check that is in progress for an Approved Home (Background Check Status = "Requested" or "Initiated") | “At least one being associated to an in-progress background check for an approved home.” |
| either the Primary and/or Secondary person records considered for merge have Supplemental Form (CA-8005) data/record associated to them | “At least one person having Supplemental Form (CA-8005) data/record associated to them.” |
| merging two Persons where the Primary and Secondary person records are associated to the same referral, and if any one of the records have a disposition record associated to them | “Both persons are associated to the same referral and at least one has a disposition record.” |
| the Primary or Secondary Person considered for merge is associated to a Screening/Referral/Case with an initiated approval process (this would also apply to records associated to Screening or Referral or Case or Prevention Services Container (ex. Family Transfer) | “At least one person has a Screening/Referral/Case with an initiated approval process.” |
| primary or secondary person is associated to Item Service Request of record type = Adoption Service Request | “One or both of the persons being associated to an Adoption Service Request.” |
| primary or secondary person is associated to Case of record type = Prevention Service | “At least one of the persons is associated to a ‘Prevention Service’ Case.” |

**1C. Review case by case**

Could be read as a mismatched ID to correct, or as two genuinely different court proceedings.

| Merge is blocked when… | Error message shown to the user |
| --- | --- |
| both Primary and Secondary Person records have active Court Cases with different Dependency Court Case IDs/Juvenile Court Case IDs | “The Persons have different Dependency Court Case IDs/Juvenile Court Case IDs.” |

#### Part 2: Cannot be merged without the required access

| Rule | What the system does |
| --- | --- |
| Sealed person: county-wide or state-wide sealed access, matching county | If... the user conducting a Person Search,<br>the requesting worker holds County-wide or State-wide Sealed override access, and<br>the sealed person's county of jurisdiction matches the worker's own county<br>And the worker selected this Person to Merge with another Person record<br>Then... the Person Merge can be completed; otherwise, the sealed person is silently excluded from the results, including when the worker's only Sealed access is Office-wide, or when the worker's only worker permission is State Read Only or Tribal Jurisdiction State Read Only without also holding County-wide Read, County-wide Read/Write, or State-wide Read alongside Sealed override.<br>E.g.,<br>A worker with State-wide Sealed override access and a matching county sees the sealed person in the results.<br>A worker with Office-wide-only Sealed access never sees sealed persons in the results, regardless of county. |
| Sealed person: record not shared with the user | If the user conducting a Person Search (with Sealed + County-wide Read, or Sealed + County-wide Read/Write Override Access attempts to merge a Person record from the Person Search result screen where:<br>the record is sealed,<br>the person's county matches the user's county, but the person record is not shared with the user — for example, because no unit of work (Screening/Referral/Case) from the worker's county is linked to the sealed person, even though the person's county happens to match the user's county —<br>Then the user must receive the following error message:<br>You do not have permission to merge this person. Please contact your administrator for access.<br>Note: This data scenario may occur only for records converted from CWS/CMS. If there are instances where the person's county is out of sync with the county of jurisdiction of the unit(s) of work they are associated with, the worker will not be able to access the person profile or associate the person to another unit of work. |
| Sensitive person: no sensitive override access | If the user conducting a Person Search does not have Sensitive Access (Override Access) and attempts to merge a sensitive person record from the Person Search screen,<br>Then the user must receive the following error message:<br>You do not have permission to merge this person. Please contact your administrator for access.<br>Note: Even if the user has backend access to the person profile — for example:<br>The user is a direct assignee, supervisor, or backup of the direct assignee of any open sensitive/ or regular unit of work the person is associated with, or<br>The user has override access (office-wide, county-wide, or state-wide read) to the regular unit of work the sensitive person is associated with<br>The lack of sensitive override access still blocks merge. Since the worker does not have sensitive override access, they must not be able to:<br>Navigate to the person profile, or<br>Associate the person record to another unit of work,<br>Or Merge the Person record with another Person record |
| Sensitive person: office-wide access without record-level access | If the user conducting a Person Search has office-wide sensitive access, and is in the same county as the sensitive person, but does not have record-level access to the sensitive person, and attempts to merge the sensitive person's record from the Person Search screen,<br>Then the user must receive the following error message:<br>You do not have permission to merge this person. Please contact your administrator for access.<br>Note: Even if the worker has sensitive override access, they still cannot access the person profile in this scenario. This is because the worker may have office-wide sensitive access for Office 1, but the sensitive person is not associated with any unit of work from Office 1 — rather, the person is associated with Office 2 within the same county. In that case, the worker must not be able to access the person profile or associate the sensitive record to another unit of work. |
| Sensitive person: county does not match | If the user conducting a Person Search has sensitive access, and has record level access, but does not have the matching county as the sensitive person and then attempts to merge the sensitive person's record from the Person Search screen,<br>Then the user must receive the following error message:<br>You do not have permission to merge this person. Please contact your administrator for access.<br>Note: Even if the worker has sensitive override access and have record level access via other means (indirect access, State-wide read+sensitive), just because the county does not match the worker must not be able to access the person profile or associate the sensitive record to another unit of work from the person searches screen. |
