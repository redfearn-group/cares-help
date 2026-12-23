---
id: "person-and-provider-merge-fact-sheet"
kind: "guide"
title: "Person and Provider Merge Fact Sheet"
updated: "2026-12-11"
categories: ["Foundational"]
url: "https://static-cwds-io.s3.us-west-1.amazonaws.com/uploads/ckeditor/attachment_file/data/3135/Person_and_Provider_Merge_Fact_Sheet_-_ACC.pdf"
---

Fact Sheet: Person & Provider Merge

How to combine duplicate records in CWS-CARES and handle a merge made in error

Why merge records?

I N THI S F A CT S HE E T

Person records: Merge steps, page 1 Person records: Merge steps, page 1

Merge rules: Merge rules, pages 4 - 10 Merge rules: Merge rules, pages 4 - 10

When the same person or provider has more than one record in CWS-CARES, you can merge the duplicates into one. Merging keeps information accurate and brings connected records together, so everyone works from one complete record.

Provider records: Merge steps, page 3 Provider records: Merge steps, page 3

Merged in error?: Next steps, page 11 Merged in error?: Next steps, page 11

This fact sheet covers how to merge person and provider records, what to check first, what can block a person merge, where to find the merge history, and what to do if a person merge is made in error.

Other record types can’t be merged at this time.

Person merge vs. Provider merge

Person merge Provider merge

Where to start Home tab dropdown arrow > Person Search RM Directory Search (the only place to

merge providers)

Who can merge Users who have “Merge Duplicate

Records” override permission

RFA Worker or RFA Supervisor with “Merge Duplicate Override” permission

Records per merge Exactly two

Your key decision Which record to keep as the primary. The other, the secondary, merges into it.

Check the secondary record for open

Review both primary and secondary records and their related child records and

Before you merge

activity (page 3)

determine duplicate record.

Merge history Merge History, in the left navigation of the primary record

Good to know • Verify before you merge. Confirm both records belong to the same person or provider. A merge can’t be reversed, and only related records that can still be edited can be corrected afterward (page 9). • Before you merge a person, capture screenshots of the person details and of each left- navigation record. These screenshots document the information as it existed before the merge and can be referenced if a correction is needed. • Select exactly two records. Selecting more or fewer shows an error. • A message confirms the merge is in progress, and a notification in the bell confirms when it’s complete. • Each compare screen links to a Person or Provider Merge Knowledge Article under Resource Information & External Links.

Last Updated: December 2026 Page 1 of 12

Fact Sheet: Person & Provider Merge P E R S ON M E R G E

Merging person records

Start in Home tab dropdown arrow > Person Search. You’ll need tw o records that belong to the same person.

W HO CA N M E R G E Users who have “Merge Duplicate Records” override permission

1. Find the duplicate records Find the duplicate records Click the dropdown arrow beside the Home tab and select Person Search to search and find duplicate persons. Select the two records that look like duplicates, then click Merge.

2. Choose the primary record Choose the primary record On the CARES Person Merge page, review both records. At the bottom, choose the record to keep as the primary (Select Person 1 as Primary or Select Person 2 as Primary), then click Merge.

3. Watch for confirmation Watch for confirmation A “Person Merge Successful” message appears. The notification bell also shows the merge, with a link to the primary record.

4. Check the primary record Check the primary record Screenings, Referrals, and Cases connected to the secondary record now appear on the primary record, along with related records such as health records.

5. View the merge history View the merge history On the person profile, open History > Merge History in the left navigation, then select the record. It shows the Record IDs of both the primary and secondary records, who merged them, and when.

If a merge can’t go through • If you don’t select exactly two records, an error asks you to select two. • If something on the records blocks the merge, the error lists each reason. Fix them, then try again. Some can’t be fixed with a data change (pages 4–10). • A warning may appear before the merge. Review it, then click Yes to continue.

Last Updated: December 2026

Fact Sheet: Person & Provider Merge P R O V I D E R M E R G E

Merging provider records

These steps cover Resource Family Homes. W HO CA N M E R G E RFA Worker or Supervisor with “Merge Duplicate Override” permission

1. Search the RM Directory Search the RM Directory Click the down arrow next to the Home tab and select RM Directory. Set RM Directory Typ e to Placement and Placemen t Catego ry to Resource Family Home. Sele ct a County, then click Search .

2. Select the two records Select the two records Select the two provider records in the results, then click Merge. You can select a maximum of two.

3. Choose the primary record Choose the primary record On Compare Provider Duplicates, review both records. At the bottom, choose the record to keep as the primary (Select Provider 1 as Primary or Select Provider 2 as Primary), then check the list below.

4. Complete the merge Complete the merge Click Merge, then Yes to confirm. A message shows the merge is in progress, then “Resource Family Home merged successfully.” Th The bell notification links to the primary record.

5. View the merge history View the merge history On the primary record, select History in the left navigation, click Merge History, then click the Merge History ID .

Before you merge, check the secondary record CWS-CARES won’t merge the records if the secondary (non-surviving) record has any of these:

A ctive placement O pen complaint investigation P ending administrative action U pdate request in progress P ortability request in progress

Last Updated: December 2026 Page 3 of 12

Fact Sheet: Person & Provider Merge P E R S ON M E R G E R U L E S

Part 1: What can and cannot be merged If any of these conditions are met, the merge does not proceed, and the user sees the listed message. Rules are grouped by what the user can do next.

1A. Can be merged once the data is corrected

The error message names the data in conflict. Typical cases are mismatched identifying fields, overlapping dates, or dates that fall before a Date of Birth.

Merge is blocked when… Error message shown to the user How to Resolve

“Overlapping Enrollment Start Date and End Date on education records between the two persons.”

Review the Education records and correct, end, or remove overlapping Enrollment Start and End Date ranges before merging.

the Person records have overlapping Enrollment Start Date and Enrollment End Date ranges on Person Education object)

Person merge

“Each person having different non- blank Social Security Numbers.”

both the persons have different non-blank Social Security Number values

Verify the correct Social Security Number and update the records so the SSN values match or remove incorrect data.

Verify the correct Date of Birth and update the records so both persons have the same Date of Birth.

“The person records having different non-blank Date of Birth values.”

both person records have different non-blank Date of Birth values

“The person records having different Sex at Birth values.”

Verify the correct Sex at Birth value and update the records so both persons have matching information.

both person records have different non-blank Sex at Birth values

“The person records having different Date of Death values.”

Verify the correct Date of Death and update the records so both persons have matching information.

both person records have different non-blank Date of Death values

“Persons have different Bracelet IDs.”

both the Primary Person record and the Secondary Person record have different Bracelet IDs

Verify the correct Bracelet ID and update or remove incorrect Bracelet ID values so the records can be merged.

Review the Date of Birth and Date of Death values and correct any inaccurate dates before merging.

“One person having a Date of Death before the Date of Birth of the other person.”

a user attempts to merge two Person records where Date of Death on one of the records is before the Date of Birth of the other record

Review the State ID records and correct overlapping effective date ranges for the same county.

“The Person records contain overlapping State IDs for the same county.”

the Person records have overlapping State IDs for the same county (check for overlaps by comparing each of the ‘secondary’ client’s State ID dates to each of the ‘primary’ client’s State ID dates)

Last Updated: December 2026

Fact Sheet: Person & Provider Merge P E R S ON M E R G E R U L E S

1A. Can be merged once the data is corrected (continued)

Merge is blocked when… Error message shown to the user How to Resolve

“There are overlapping Special Education Start and End dates.”

Review the Education records and correct, end, or remove overlapping Enrollment Start and End Date ranges before merging.

the Primary or Secondary Person being considered for merge has overlapping Special Education Start and End dates

Correct the Health Information dates or Date of Birth so all dates occur after the person's birth date.

“One of the persons has a Health Information record with a date value before the Date of Birth of the other person for ‘Date Source Observed Concern’ or ‘Date Reported to Worker’.”

one of the Person records being considered for merge have a Health Information record with the following two date fields with a date before Date of Birth of the other person record: D ate Source Observed Concern D ate Reported to Worker

Update the parentage records so the Legal Designation and Birth Parent values match for the shared parent.

both persons have the same parent’s name but different Birth Parent or Legal Designation values on the parentage record

“Both primary and secondary persons have same parent but with different Legal Designation or Birth Parent Value. Update the Legal Designation and Birth Parent value of parentage records to be the same.”

Correct the Start Date or Date of Birth so the service date does not occur before birth.

“One of the persons has a ‘Dual- Agency Services Received’ Health Information record with a Start Date that is prior to the Date of Birth of the other Person record.”

one of the Person records being considered for Merge has a Health Information record (Record Type = Dual-Agency Services Received) with a Start Date that is prior to the Date of Birth of the other Person record

“At least one of the persons having a Credit Report record that is prior to that person’s 14th birthday.”

Review and correct the Credit Report dates or Date of Birth to ensure the record occurs on or after the person's 14th birthday.

merging Person records where at least one record contains Credit Report Data (fields listed below) that is prior to the other Person record’s 14th birthday: C ounty Requested Date D ate Results Cleared D ate Results Provided to Youth S tatus Date R equest/Refusal Date

Correct the Date of Death or Referral Date so the referral does not occur after the documented death date.

“One of the persons has a “Date of Death” that is before the “Referral Date” in the Referral of the other person.”

any Person record has a documented ‘Date of Death’ but the other Person record has a documented Referral where the Referral Open Date is past the Date of Death.

Last Updated: December 2026 Page 5 of 12

Fact Sheet: Person & Provider Merge P E R S ON M E R G E R U L E S

1A. Can be merged once the data is corrected (continued)

Merge is blocked when… Error message shown to the user How to Resolve

Update the Health Information dates or Date of Birth to ensure all service-related dates are valid.

“One of the persons has a Date of Birth before the “Referral Date”, “Outcome Date” or “Start of Date Services” of the other person’s Health Information record.”

any of the Person records have Health Information with ‘Referral Date’, ‘Outcome Date’, or ‘Start Date of Services’ that is prior to the other record’s Date of Birth

Review and correct the Special Education dates or Date of Birth so all Special Education dates occur after birth.

merging a primary and secondary person record, if any one of the records contains Special Education date-related data that is before the other person record’s DOB

“One person has Special Education records containing dates before the DOB of the other person.” Special Education date-related fields: D ate of Referral A ssessment Date E xpiration Date S pecial Education Start Date S pecial Education End Date I EP Date N ext IEP Due Date B iennial IEP Due Date N ext Meeting Date T utor Start Date T utor End Date

1B. Should not be merged (conflicting records or activity)

These reflect active or independent involvement of both persons in the system. A data edit does not resolve them; the activity must close out, or the records may not be true duplicates.

Merge is blocked when… Error message shown to the user How to Resolve

“At least one person being included in a complaint.”

Resolve or remove the complaint association before attempting the merge.

the Primary or secondary person being considered for merge is linked to a complaint

Close, transfer, or otherwise resolve the active case relationship before merging the records.

“Both persons are linked to an active Case as a ‘Focus Child’ or ‘Focus Young Adult’.”

primary and secondary persons are both associated to active cases as ‘Focus Child’ or ‘Focus Young Adult’

Fact Sheet: Person & Provider Merge P E R S ON M E R G E R U L E S

1B. Should not be merged (conflicting records or activity) (continued)

Merge is blocked when… Error message shown to the user How to Resolve

Resolve the eligibility-related transaction or payment authorization before merging.

“At least one of the persons being linked to an Eligibility record that is associated to an Eligibility Application Transaction or Payment Authorization.”

an eligibility record is associated to Eligibility Application Transaction record or if an eligibility record is associated to Payment Authorization record.

overlapping placement or placement episode exists

Review and correct overlapping placement or placement episode dates before merging.

“Overlapping placements or placement episodes between the two persons.”

external assessments exist. “At least of one the persons being linked to an external assessment.”

Complete, remove, or otherwise resolve the external assessment association before merging.

Coordinate with the involved counties and resolve the multiple active county associations before merging.

“At least one of the persons is associated to more than one active Case/Referral/Screening from different counties.”

at least one of the persons is associated to multiple active Case/Referral/Screenings from different counties (County of Jurisdiction) in Case and Referral objects, (County Assigned to Screening) for Screening object. If (County Assigned to Screening) is NULL, then use (County of Initial Screening).

Review the hearing records and remove duplicates or reconcile conflicting hearing information before merging.

“The Persons have hearing records with the same Hearing Type, Hearing Date and Time and the same Court.”

the Primary and Secondary Person records have Hearing records with the same Hearing Type, Hearing Date and Time and the same Court

Last Updated: December 2026 Page 7 of 12

Fact Sheet: Person & Provider Merge P E R S ON M E R G E R U L E S

1B. Should not be merged (conflicting records or activity) (continued)

Merge is blocked when… Error message shown to the user How to Resolve

Resolve the pending Notice of Action appeal before merging the person records.

“At least one person being associated to a Notice of Action issued against a Resource Family Home.”

the Primary or Secondary person being considered for merge is an associated person to a Notice of Action issued against a Resource Family Home and is Pending Appeal.

Complete or cancel the pending portability or transfer approval process before merging.

“At least one person being associated to a Provider Location (RFH) with a pending FFA Portability Approval, County Portability Approval, or County to County Transfer approval.”

the Primary or Secondary person being considered for merge is associated to Provider Location (RFH) and has a “Pending FFA Portability Approval”, “Pending County Portability Approval”, or “Pending County to County Transfer” request (Enum Class = Pending Process Event Type)

Complete the pending Provider Location update request before merging.

“At least one being associated to a Provider Location (RFH) with an update request.”

the Primary or Secondary person being considered for merge is associated to a Provider Location (RFH) with an Update request (Maintain RFH Approval Update Status Type = “Not Completed” or “In Progress”)

Close, withdraw, or complete the RFA Application before attempting the merge.

“At least one person being associated to an open RFA Application.”

the Primary or Secondary person being considered for merge is associated to an open RFA Application (Current Status = “Received”, “Draft”, “Pending”, “Probationary”)

Wait for the background check to be completed before merging.

“At least one person being associated to an in-progress background check for RFA Application.”

the Primary or Secondary person considered for merge is associated to any Open background checks (Background check is considered Open where Outcome = “In Progress”) that is in progress for RFA Application

Complete the background check process before merging the records.

“At least one being associated to an in-progress background check for an approved home.”

the Primary or Secondary person is associated to a Background Check that is in progress for an Approved Home (Background Check Status = “Requested” or “Initiated”)

Last Updated: December 2026 Page 8 of 12

Fact Sheet: Person & Provider Merge P E R S ON M E R G E R U L E S

Fact Sheet: Person Merge Business Rules BUSINESS RULES: PART 2

1B. Should not be merged (conflicting records or activity) (continued)

Merge is blocked when… Error message shown to the user How to Resolve

Review and resolve the Supplemental Form (CA-8005) association before merging.

“At least one person having Supplemental Form (CA-8005) data/record associated to them.”

either the Primary and/or Secondary person records considered for merge have Supplemental Form (CA-8005) data/record associated to them

Review the referral and disposition records and resolve the association before merging.

“Both persons are associated to the same referral and at least one has a disposition record.”

merging two Persons where the Primary and Secondary person records are associated to the same referral, and if any one of the records have a disposition record associated to them

Complete or cancel the approval process before attempting the merge.

“At least one person has a Screening/Referral/Case with an initiated approval process.”

the Primary or Secondary Person considered for merge is associated to a Screening/Referral/Case with an initiated approval process (this would also apply to records associated to Screening or Referral or Case or Prevention Services Container (ex. Family Transfer)

Resolve or close the Adoption Service Request before merging.

“One or both of the persons being associated to an Adoption Service Request.”

primary or secondary person is associated to Item Service Request of record type = Adoption Service Request

Close or otherwise resolve the Prevention Service Case before merging the records.

“At least one of the persons is associated to a ‘Prevention Service’ Case.”

primary or secondary person is associated to Case of record type = Prevention Service

1C. Review case by case

Could be read as a mismatched ID to correct, or as two genuinely different court proceedings.

Merge is blocked when… Error message shown to the user How to Resolve

“The Persons have different Dependency Court Case IDs/Juvenile Court Case IDs.”

Verify the correct court case association and reconcile the court case IDs before merging.

both Primary and Secondary Person records have active Court Cases with different Dependency Court Case IDs/Juvenile Court Case IDs

Last Updated: December 2026 Page 9 of 12

Fact Sheet: Person & Provider Merge P E R S ON M E R G E R U L E S

Fact Sheet: Person Merge Business Rules BUSINESS RULES: PART 2

Part 2: Cannot be merged without the required access

Rule What the system does

Sealed person: county- wide or state-wide sealed access, matching county

If... the user conducting a Person Search, t he requesting worker holds County-wide or State-wide Sealed override access, and t he s he sealed person’s county of jurisdiction matches the worker’s own county And the worker selected this Person to Merge with another Person record Then... the Person Merge can be completed; otherwise, the sealed person is silently excluded from the results, including when the worker’s only Sealed access is Office-wide, or when the worker’s only worker permission is State Read Only or Tribal Jurisdiction State Read Only without also holding County-wide Read, County- wide Read/Write, or State-wide Read alongside Sealed override. E.g., A worker with State-wide Sealed override access and a matching county sees the sealed person in the results. A worker with Office-wide-only Sealed access never sees sealed persons in the results, regardless of county.

Sealed person: record not shared with the user

If the user conducting a Person Search (with Sealed + County-wide Read, or Sealed + County-wide Read/Write Override Access attempts to merge a Person record from the Person Search result screen where: t he record is sealed, t he person’s co he person’s county matches the user’s county, but the person record is not

shared with the user — for example, because no unit of work (Screening/Referral/Case) from the worker’s county is linked to the sealed person, even though the person’s county happens to match the user’s county — Then the user must receive the following error message: You do not have permission to merge this person. Please contact your administrator for access. Note: This data scenario may occur only for records converted from CWS/CMS. If there are instances where the person’s county is out of sync with the county of jurisdiction of the unit(s) of work they are associated with, the worker will not be able to access the person profile or associate the person to another unit of work.

Last Updated: December 2026 Page 10 of 12

Fact Sheet: Person & Provider Merge P E R S ON M E R G E R U L E S

Part 2: Cannot be merged without the required access (continued)

Rule What the system does

Sensitive person: no sensitive override access

If the user conducting a Person Search does not have Sensitive Access (Override Access) and attempts to merge a sensitive person record from the Person Search screen, Then the user must receive the following error message: You do not have permission to merge this person. Please contact your administrator for access. Note: Even if the user has backend access to the person profile — for example: T he user is a direct assignee, supervisor, or backup of the direct assignee of any open sensitive/ or regular unit of work the person is associated with, or T he user has override access (office-wide, county-wide, or state-wide read) to the regular unit of work the sensitive person is associated with The lack of sensitive override access still blocks merge. Since the worker does not have sensitive override access, they must not be able to: N avigate to the person profile, or A ssociate the person record to another unit of work, O r Merge the Person record with another Person record

Sensitive person: office- wide access without record-level access

If the user conducting a Person Search has office-wide sensitive access, and is in the same county as the sensitive person, but does not have record-level access to the sensitive person, and attempts to merge the sensitive person’s record from the Person Search screen, Then the user must receive the following error message: You do not have permission to merge this person. Please contact your administrator for access. Note: Even if the worker has sensitive override access, they still cannot access the person profile in this scenario. This is because the worker may have office-wide sensitive access for Office 1, but the sensitive person is not associated with any unit of work from Office 1 — rather, the person is associated with Office 2 within the same county. In that case, the worker must not be able to access the person profile or associate the sensitive record to another unit of work.

Sensitive person: county does not match

If the user conducting a Person Search has sensitive access, and has record level access, but does not have the matching county as the sensitive person and then attempts to merge the sensitive person’s record from the Person Search screen, Then the user must receive the following error message: You do not have permission to merge this person. Please contact your administrator for access. Note: Even if the worker has sensitive override access and have record level access via other means (indirect access, State-wide read+sensitive), just because the county does not match the worker must not be able to access the person profile or associate the sensitive record to another unit of work from the person searches screen.

Last Updated: December 2026 Page 11 of 12

Fact Sheet: Person & Provider Merge M E R G E E R R O R S A N D R E S O U R C E S

If a person merge is made in error W HO CA N M A K E COR R E CTI ONS County staff, with Help Desk support

CWS-CARES can’t reverse a merge. To correct one, county staff re-create the person and their related records, then end-date the incorrect records where possible. If they’re unable to, the CWS-CARES Help Desk will help with the steps. How long a correction takes depends on how complex it is, and timeframes will be refined as the process is practiced. These steps cover person records only.

HOW THE P R OCE S S W OR K S

A worker finds a merge made in error

1. Review what the merge changed Review what the merge changed Use Merge from, Merge History ID, and your saved screenshots to see what moved.

County staff correct the records using steps

1–4

2. Capture the details on the form Capture the details on the form Record both Person IDs and each affected record on the Unmerge Request Form, found on the Admin tab of the CWS-CARES Hub.

Unable to complete the steps?

Contact the CWS-CARES Help Desk and attach

3. Re-create the person and records Re-create the person and records Re-create the merged-away person and add them to each related record. Read/Write access is needed for each office involved.

the completed form. The Help Desk will help

with the steps.

Records that can’t be edited, such as closed units of

work, stay as merged. This applies to corrections

4. End-date incorrect records End-date incorrect records End-date or remove the incorrectly merged records, where possible. Not every record has an end date.

made by the county or the Help Desk.

The best fix is prevention: verify before you merge Review both records and their related records to confirm they belong to the same person. Before merging, capture screenshots of the person details and each left-navigation record, so the prior status is on hand if a correction is needed.

More Information about CWS-CARES

Subscribe to the Weekly Digest: the latest on system releases, training, Stakeholder Briefings, and Go-Live milestones. Find past digests, along with key readiness updates, on the CWDS Bulletins page.

Scan to visit the CWS-CARES User Resources Page:

Stakeholder Briefings: live project updates with time for questions. Find dates on the CWDS Meetings & Events Calendar.

User Resources page: FAQs, a Glossary, the Public Library (searchable articles on CWS-CARES topics), and more.

Questions? Contact Customer Relations at CWS_CustRel@otsi.ca.gov.

Last Updated: December 2026
