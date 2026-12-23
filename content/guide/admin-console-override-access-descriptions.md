---
id: "admin-console-override-access-descriptions"
kind: "guide"
title: "Admin Console - Override Access Descriptions"
updated: "2026-06-04"
categories: ["Admin Console"]
url: "https://static-cwds-io.s3.us-west-1.amazonaws.com/uploads/portals/implementation/Quick+Access/CWS-CARES+V1/Quick+Guides/Admin+Console/Admin+Console+-+Override+Access+Descriptions+-+Updated+06.04.2026.docx"
---

**Override Access Descriptions**

| Override Access | Description | New Override |
| --- | --- | --- |
| Office-wide Read | This override access allows read-only access based on your worker permissions within your office, excluding those marked with Sealed or Sensitive. Based on your worker permissions, you will be able to get ready to access to those set of records within the Office. Default for all users in CARES. | No |
| Office-wide Read/Write | This override access allows read/write access based on your worker permissions within your office, excluding those marked with Sealed or Sensitive. Based on your worker permissions, you will be able to get read/write access to those set of records within the Office except for those which are closed/approved. | No |
| County-wide Read | This override access allows read-only access based on your worker permissions within your county, excluding those marked with Sealed or Sensitive. Based on your worker permissions, you will be able to get read access to those set of records within your County. | No |
| County-wide Read/Write | This override access allows read/write access based on your worker permissions within your county, excluding those marked with Sealed or Sensitive. Based on your worker permissions, you will be able to get read/write access to those set of records within the County, except for those which are closed/approved. | No |
| Transfer Authority | This override access when selected, Workers with Transfer authority override access should be able to perform bulk assignments using the link from the home page, just like Admins, supervisors, and backup supervisors. In any units where they hold a worker role and have Transfer authority override access at the user level, they must be able to carry out bulk assignments on records associated with that unit or office, in the same way as the unit supervisor and backup supervisor. | No |
| Approval Authority | This override access when selected, Workers with Approval authority override access should be able to view items requiring approval on their home page, similar to supervisors and backup supervisors. If a worker is granted approval authority and assigned as a unit member with the worker role, the system should automatically include that worker in the unit-level approval queue. In any units where they hold a worker role and have Approval authority override access at the user level, they must be able to approve records associated with that unit, just like the unit supervisor and backup supervisor. | No |
| Merge Duplicate Records | This override access allows user to merge, or consolidate, two clients into a single client record using the Person Merge functionality. | No |
| Closed Edit Access | This override access is required to enable editing of closed records (screening, referrals, case). Workers with Countywide or Officewide Read-Write access should not be able to modify a closed record unless they have Closed Edit access. When a record is closed, both primary and secondary assignments must be end-dated, ensuring that no primary or secondary assignees remain on the record. However, the backend field owner, which is mapped to the primary assignee, should be updated to prevent the owner from editing the record without Closed Edit access. Anybody who has edit access on the record should only be able to read without the override access. Anybody who has read access on the record should continue to read without any interruption. This also includes closed records with sealed or sensitive indicators. | No |
| Sealed Access | This override access will give the ability to access Sealed records in junction with their Office-wide / County-wide / State–wide access. Unable to mark or unmark sealed records. | Yes |
| Sensitive Access | This override access will give the ability to access Sensitive records in junction with their Office-wide / County-wide / State–wide access. Unable to mark or unmark sensitive records. | Yes |
| Mark/Unmark Sealed Access | This override access allows user to mark or unmark a record as Sealed. Allows user to edit the indicator. | No |
| Mark/Unmark Sensitive Access | This override access allows user to mark or unmark a record as Sensitive. Allows user to edit the indicator. |  |
| State-wide Read | This override access allows read-only access based on your worker permissions within the State, excluding those marked with Sealed or Sensitive and Tribal Jurisdiction records. Based on your worker permissions, you will be able to get ready to access to those set of records across the State. | No |
