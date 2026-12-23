---
id: "admin-console-worker-permission-mapping-overview"
kind: "guide"
title: "Admin Console - Worker Permission Mapping Overview"
updated: "2026-11-12"
categories: ["Admin Console"]
url: "https://static-cwds-io.s3.us-west-1.amazonaws.com/uploads/portals/implementation/Quick+Access/CWS-CARES+V1/Quick+Guides/Admin+Console/Admin+Console+-+Worker+Permission+Mapping+Overview.docx"
---

**P-CWS/CMS CARES Worker Permission Mapping Overview**

### Purpose

In this overview you will review the various permission and privilege settings for County users in CWS-CARES compared to existing settings in CWS/CMS.

### Adoption Permissions

#### The following table illustrates the Adoptions Permissions in CWS/CMS and the mapping to the CWS-CARES permission.

| CWS/CMS Permission | CWS-CARES Permission |  |  |
| --- | --- | --- | --- |
| Category | Staff Person Privileges | Permission Description | CARES Worker Permission(s) |
| Access Authority | Adoptions | Adoption Worker will have read/write access to Adoption Case record and its child entities such Assessments, Contact Log, Packets (which includes Adoption Forms),ROIs which will allow them to complete documenting Adoption process in CARES. | Adoption Worker |
|  |  | Adoption Supervisor will have read/write access to Adoption Case record and its child entities such Assessments, Contact Log, Packets (which includes Adoption Forms),ROIs which will allow them to complete documenting Adoption process in CARES. Supervisor will also have access to approve the work done by the Adoption Worker. | Adoption Supervisor |

### Closed Case/ Referral Update Permissions

#### The following table illustrates the Closed Case/Referral Update Permission in CWS/CMS and the mapping to the CWS-CARES permission.

| CWS/CMS Permission | CWS-CARES Permission |  |  |
| --- | --- | --- | --- |
| Category | Staff Person Privileges | Permission Description | CARES Other Override Access |
| Access Authority | Closed Case/Referral Update | This override access is required to enable editing of closed records (screening, referrals, case). Workers with Countywide or Officewide Read-Write access should not be able to modify a closed record unless they have Closed Edit access. When a record is closed, both primary and secondary assignments must be end-dated, ensuring that no primary or secondary assignees remain on the record. However, the backend field owner, which is mapped to the primary assignee, should be updated to prevent the owner from editing the record without Closed Edit access. Anybody who has edit access on the record should only be able to read without the override access. Anybody who has read access on the record should continue to read without any interruption. This also includes closed records with sealed or sensitive indicators. | Closed/Edit Access |

### County License Case Management Permissions

The following table illustrates the County License Case Management Permissions in CWS/CMS and the mapping to the CWS-CARES permission.

| CWS/CMS Permission | CWS-CARES Permission |  |  |
| --- | --- | --- | --- |
| Category | Staff Person Privileges | Permission Description | CARES Worker Permission(s) |
| Access Authority | County License Case Management | RM Supervisor permission determines access user will be granted in CWS-CARES for RM. Responsible for managing and approving the work completed by the RM worker. | RM Worker |
|  |  | The RM Supervisor permission determines access user will be granted in CWS-CARES for RM. Responsible for managing and approving the work completed by the RM worker. | RM Supervisor |
|  |  | Only State Personnel can create, edit, and view a Tribe Organization in CARES | State Personnel |

### CWS Case Management System Permissions

The following table illustrates the CWS Case Management System Permissions in CWS/CMS and the mapping to the CWS-CARES permission.

| CWS/CMS Permission | CWS-CARES Permission |  |  |
| --- | --- | --- | --- |
| Category | Staff Person Privileges | Permission Description | CARES Worker Permission(s) |
| Access Authority | CWS Case Management System | Provides read and write access to the child welfare case, enabling users to fulfill their key case management responsibilities. Provides access to external systems SDM and P-CIS. | CM Worker |
|  |  | Provides read and write access to the child welfare case, enabling users to fulfill their key case management responsibilities. Provides access to external systems SDM and P-CIS. | CM Supervisor |
|  |  | Provides read and write access to the child welfare referral, enabling users to fulfill their key responsibilities. User will also be able to delete some elements on an unapproved referral/investigation if they were the creator of that item. Provides access to external system SDM. | ER Worker |
|  |  | Provides read and write access to the child welfare referral, enabling users to fulfill their key responsibilities. User will also be able to delete some elements on an unapproved referral/investigation if they were the creator of that item. Provides access to external system SDM. | ER Supervisor |
|  |  | Provides read and write access to the child welfare screening, enabling users to fulfill their key responsibilities. User will also be able to delete some elements on an unapproved referral/investigation if they were the creator of that item. Provides access to external system SDM. | Hotline Worker |
|  |  | Provides read and write access to the child welfare screening, enabling users to fulfill their key responsibilities. User will also be able to delete some elements on an unapproved referral/investigation if they were the creator of that item. Provides access to external system SDM. | Hotline Supervisor |

### Merge Client Permissions

The following table illustrates the Merge Client Permissions in CWS/CMS and the mapping to the CWS-CARES permission.

| CWS/CMS Permission | CWS-CARES Permission |  |  |
| --- | --- | --- | --- |
| Category | Staff Person Privileges | Other Override Access | CARES Other Permission(s) |
| Access Authority | Merge Client | Within the CARES system an Override Access option of Merge Duplicate Records can be selected. While this is not a distinctive permission set, it is rather an access option that can be added to any staff person.<br>This override access allows user to merge, or consolidate, two clients into a single client record using the Person Merge functionality. | Merge Duplicate Records |

### Non-CWD Permissions

The following table illustrates the Non-CWD Permissions in CWS/CMS and the mapping to the CWS-CARES permission.

| CWS/CMS Permission | CWS-CARES Permission |  |  |
| --- | --- | --- | --- |
| Category | Staff Person Privileges | Permission Description | CARES Worker Permission(s) |
| Access Authority | Non-CWD, Non-CWD Mental Health and Non-CWD Kin-Gap | Provides read and write access to the child welfare case, enabling users to fulfill their key case management responsibilities. Provides access to external systems SDM and P-CIS. | CM Supervisor |
|  |  | Provides read and write access to the child welfare case, enabling users to fulfill their key case management responsibilities. Provides access to external systems SDM and P-CIS. | CM Worker |

### Resource Management: Placement Facility Maintenance Permissions

The following table illustrates the Resource Management: Placement Facility Maintenance Permissions in CWS/CMS and the mapping to the CWS-CARES permission.

| CWS/CMS Permission | CWS-CARES Permission |  |  |
| --- | --- | --- | --- |
| Category | Staff Person Privileges | Permission Description | CARES Worker Permission(s) |
| Access Authority | Resource Mgmt Placement Facility Maint and Resource Management | The RM Worker permission determines access user will be granted in CWS-CARES for RM. Responsible for creating and managing the RM Directory which consists of the various types of Providers found in CARES. | RM Worker |
|  |  | The RM Supervisor permission determines access user will be granted in CWS-CARES for RM. Responsible for managing and approving the work completed by the RM worker. | RM Supervisor |
|  |  | Only State Personnel can create, edit, and view a Tribe Organization in CARES | State Personnel |

### Administration Permissions

The following table illustrates the Administration Permissions in CWS/CMS and the mapping to the CWS-CARES permission.

| CWS/CMS Permission | CWS-CARES Permission |  |  |
| --- | --- | --- | --- |
| Category | Staff Person Privileges | Permission Description | CARES Permission |
| Staff Person | State Administration | The State Administrator permission determines access user will be granted in CWS-CARES. Creates and maintains counties, offices, units, caseloads and users at the State level using the CWS-CARES Administration Console. | State Administrator |
|  | County Administration | The County Administrator permission determines access user will be granted in CWS-CARES. Creates and maintains county offices, units, caseloads and users in the CWS-CARES Administration Console. | County Administrator |
|  | Office Administration | The Office Administrator permission determines access user will be granted in CWS-CARES. Creates and maintains offices, units, caseloads and users at the office level within the county using the CWS-CARES Administration Console. | Office Administrator |
| Access | System Administration |  | State Admin (For State Admin)<br>County Admin (For County Admin) |

### Override Authority Permissions – Read Only

The following table illustrates the Read Only Permissions in CWS/CMS and the mapping to the CWS-CARES permission.

| CWS/CMS Permission | CWS-CARES Permission |  |  |
| --- | --- | --- | --- |
| Category | Staff Person Privileges | Notes | CARES Override Access |
| Override Authority | Countywide Read | This override access allows read-only access based on your worker permissions within your county, excluding those marked with Sealed or Sensitive. Based on your worker permissions, you will be able to get read access to those set of records within your County. | Countywide Read |
|  | Officewide Read | This override access allows read-only access based on your worker permissions within your office, excluding those marked with Sealed or Sensitive. Based on your worker permissions, you will be able to get read access to those set of records within the Office. Default for all users in CARES. | Officewide Read |
|  | Statewide Read | This override access allows read-only access based on your worker permissions within the State, excluding those marked with Sealed or Sensitive and Tribal Jurisdiction records. Based on your worker permissions, you will be able to get read access to those set of records across the State. | Statewide Read |

### Override Authority Permissions – Read/Write

The following table illustrates the Read/Write Permissions in CWS/CMS and the mapping to the CWS-CARES permission.

| CWS/CMS Permission | CWS-CARES Permission |  |  |
| --- | --- | --- | --- |
| Category | Staff Person Privileges | Note | CARES Override Access |
| Override Authority | Countywide Read/Write | This override access allows read/write access based on your worker permissions within your county, excluding those marked with Sealed or Sensitive. Based on your worker permissions, you will be able to get read/write access to those set of records within the County except for those which are closed/approved. | Countywide Read/Write |
|  | Officewide Read/Write | Offices with Override access must be selected. Meaning that if you want a staff to only have read/write to one Office in the county, you would select that Office in CARES. If they need access to many offices, the applicable offices would then be selected. | Officewide Read/Write |

### Override Authority Permissions – Others

The following table illustrates the other selections of Override Authority Permissions in CWS/CMS and the mapping to the CWS-CARES permission.

| CWS/CMS Permission | CWS-CARES Permission |  |  |
| --- | --- | --- | --- |
| Category | Staff Person Privileges | Note | CARES Override Access |
| Override Authority | Approval Authority | This override access when selected, Workers with Transfer authority override access should be able to perform bulk assignments using the link from the home page, just like Admins, supervisors, and backup supervisors. In any units where they hold a worker role and have Transfer authority override access at the user level, they must be able to carry out bulk assignments on records associated with that unit or office, in the same way as the unit supervisor and backup supervisor. | Transfer Authority |
|  |  | This override access when selected, Workers with Approval authority override access should be able to view items requiring approval on their home page, similar to supervisors and backup supervisors. If a worker is granted approval authority and assigned as a unit member with the worker role, the system should automatically include that worker in the unit-level approval queue. In any units where they hold a worker role and have Approval authority override access at the user level, they must be able to approve records associated with that unit, just like the unit supervisor and backup supervisor. | Approval Authority |
