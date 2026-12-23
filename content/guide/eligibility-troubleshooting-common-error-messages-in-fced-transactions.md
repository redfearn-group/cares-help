---
id: "eligibility-troubleshooting-common-error-messages-in-fced-transactions"
kind: "guide"
title: "Eligibility - Troubleshooting Common Error Messages in FCED Transactions"
updated: "2026-11-12"
categories: ["Eligibility", "Eligibility Request"]
url: "https://static-cwds-io.s3.us-west-1.amazonaws.com/uploads/portals/implementation/Quick+Access/CWS-CARES+V1/Quick+Guides/Eligibility/Troubleshooting+Common+Error+Messages+in+FCED+Transactions+-+ACC.pdf"
---

Guidance to resolve common error messages when submitting transactions from CWS- CARES to CalSAWS.

How to Use This Guide

1 Check your transaction Use page 2 of this guide to understand the transaction status you received

2 Find your error Find your error message in the table below & navigate to the corresponding page in this guide

3 Follow the steps Follow the steps in this guide to resolve your error message in CWS- CARES

Find your error message in the table below. Your record number at the beginning of the message (for example, CLO-…) will be different and is not included in this list. Note: this table includes the most common error messages that require user action and is not a comprehensive list of all error messages you might receive.

Error Message What it Means Page #

/determinationDetails/placementTypeCode or [rateInfo] not found

Invalid or Missing Placement Type and Rate 3

/determinationDetails/placementAddress required key [county] County Missing from Placement Address 6

[soc369ASignedDate] and [soc369SignedDate] only Missing Kin-GAP Signed Dates 9

/persReq required key [birthCountry] Child’s Birth Country is Missing 11

/placementReq/childPlacement required key [begDate] Placement Begin Date is Missing 13

/placementReq/org/addr/1 required key [county] County Missing from Payee Organization Address 15

Several /kinGAPPlacemtInfo keys, such as [county], [stateCode], or [legalGuardian] Multiple Required Fields Missing 18

CaseLink : required key [gender] Child’s Sex At Birth is Missing 22

/homApprInfo/childRemovalInfo required key [addr] Parent’s Residence Address is Missing 23

persReq.birthCity = '…' is Invalid Birth City Contains an Invalid Character 25

persReq.addr[1].zipCodeNum is Invalid Child’s Address is Missing a ZIP Code 26

CaseLink : phNumber = '…' is Invalid Phone Number is Invalid 28

incomeAssetsReq.incomes[0].amount is Invalid Income Record is Missing an Amount 30

There was a connectivity issue with CalSAWS Connectivity Issue with CalSAWS 31

workerInfo.firstName is Invalid Primary Worker Name is Missing 32

persReq.cin = '…' is Invalid Child’s CIN Does Not Meet Format Requirements 35

Last Updated: October 2026

START HERE Check Your Transaction

If a transaction to CalSAWS did not fully go through, the Transaction ID page shows you why. Follow the steps below to resolve the error messages you may receive.

1 Check the Transaction Status

2 Find your error message

Success No action needed. All data was sent.

Look in Transaction Errors from CARES.

Error No action needed. The CalSAWS team will resolve the connectivity error.

If it is empty, check Transaction Errors from CalSAWS.

Partial Success Action needed. Some data was sent successfully, but at least 1 transaction was incomplete. Go to step 2.

More than one error? Fix each one. Errors are separated by commas.

Failed – Bad Data Action needed. Some data was sent successfully, but at least one data field contains a formatting error. Go to step 2.

3 Match your error to a page in this guide

Find the bold part of your message in the Find Your Error table on page 1, then go to that page.

Your error: [IndividualDemographics : /persReq required key [birthCountry] not found]

Child’s Birth Country Is Missing Go to page 11 of this guide

Good to know: You do not need the other fields on the Transaction ID page to fix an error. For field definitions, see the FCED Transactions Mandatory Fields fact sheet on the FCED Hub and Quick Guides folder of the Implementation portal. Page 2 of 37

ERROR INVALID OR MISSING PLACEMENT TYPE AND RATE

Error Message

[Determination – CLO-000246256309 : Some information could not be sent to CalSAWS, technical details are available below for troubleshooting. Either adjust CARES data based on what was intended to be sent, or coordinate with your county's technical resource. The value selected for this field is either incorrect or cannot be sent to CalSAWS. /determinationDetails/placementTypeCode<br><br> /determinationDetails required key [rateInfo] not found

What this Means

The Determination API failed for the identified child location record. The error identifies two issues: the placement type may be invalid or unsupported, and the required Ongoing rate information is missing.

Steps to Fix

1 Open the case and select Child Locations under Placement Information. Where: Case record › Placement Information › Child Locations

ERROR INVALID OR MISSING PLACEMENT TYPE AND RATE (CONTINUED)

/determinationDetails/placementTypeCode or [rateInfo] not found

Steps to Fix (continued)

2 Click the Child Location ID that matches the CLO number in your error. Where: Case record › Child Locations

3 Review the placement type. If it is correct, coordinate with your county technical resource. Where: Child Location record › Details

4 To add the missing rate, select Rates in the left panel, then click New. Where: Child Location record › Rates

ERROR INVALID OR MISSING PLACEMENT TYPE AND RATE (CONTINUED)

/determinationDetails/placementTypeCode or [rateInfo] not found

Steps to Fix (continued)

5 Select Ongoing as the Rate Category and complete the rate. Where: New FC Rate › Rate Information

6 Submit the determination to CalSAWS again. You’re done when the transaction status shows Success. Where: Eligibility record › top right

When to Escalate

Escalate to your county technical resource for placement type issues or if the error persists after the ongoing rate is added.

ERROR COUNTY MISSING FROM PLACEMENT ADDRESS

Error Message [Determination - CLO-000515338616 : /determinationDetails/placementAddress required key [county] not found

What this Means The Determination API failed because the county is missing from the placement address for the identified child location record.

Steps to Fix

1 Open the Child Location record and check the Placement Address. If the address comes from an organization, click the RFH hyperlink to open it. Where: Child Location record › Details

ERROR COUNTY MISSING FROM PLACEMENT ADDRESS (CONTINUED)

[Determination - CLO-000515338616 : /determinationDetails/placementAddress required key [county] not found

Steps to Fix (continued)

2 Select Addresses in the left panel, then click the Organization Address ID. Where: Organization record › Placement Home › Addresses

3 Verify the county. If it is missing, add it. Where: Provider Address record › Details › Address Validation

ERROR COUNTY MISSING FROM PLACEMENT ADDRESS (CONTINUED)

[Determination - CLO-000515338616 : /determinationDetails/placementAddress required key [county] not found

Steps to Fix (continued)

4 Submit the determination to CalSAWS again. You’re done when the transaction status shows Success. Where: Eligibility record › top right

When to Escalate

Resource Management access may be required when the address is maintained on an organization record. Escalate if the county is populated but the error persists.

More common error messages on the next page...

ERROR MISSING KIN-GAP SIGNED DATES

Error Message [Kinship Guardianship Assistance (Kin-Gap) : /kinGAPPlacemtInfo required key [soc369ASignedDate] not found /kinGAPPlacemtInfo required key [soc369SignedDate] not found]

What this Means

The Kin-GAP API failed because the required SOC 369A and SOC 369 signed dates are missing.

Steps to Fix

1 Open the child’s Eligibility record and select SOC 369 under Kin-GAP Information. Enter the SOC 369 signed date. Where: Eligibility record › Kin-GAP Information › SOC 369

ERROR MISSING KIN-GAP SIGNED DATES (CONTINUED)

[soc369ASignedDate] and [soc369SignedDate] only

Steps to Fix (continued)

2 Select SOC 369A and enter the initial SOC 369A signed date. Where: Eligibility record › Kin-GAP Information › SOC 369A

3 Submit the Kin-GAP information to CalSAWS again. You’re done when the transaction status shows Success. Where: Eligibility record › top right

When to Escalate

Escalate if both dates are populated but the error persists.

ERROR CHILD’S BIRTH COUNTRY IS MISSING

Error Message [IndividualDemographics : /persReq required key [birthCountry] not found]

What this Means

The Individual Demographics API failed because the child’s birth country is missing. “persReq” generally refers to the person required, which is the child.

Steps to Fix

1 On the child’s Eligibility record, select Details and check Birth Country. Where: Eligibility record › Details › Additional Demographic Information

2 Click the child’s name at the top of the record to open their person profile. Where: Eligibility record › top of page

ERROR CHILD’S BIRTH COUNTRY IS MISSING (CONTINUED)

[IndividualDemographics : /persReq required key [birthCountry] not found]

Steps to Fix (continued)

3 Select Vital Records and choose the Birth Country under Birthplace Information. Where: Person record › Health Information › Vital Records

4 Submit the Individual Demographics information to CalSAWS again. You’re done when the transaction status shows Success. Where: Eligibility record › top right

When to Escalate

Escalate if the birth country is populated but the error persists.

ERROR PLACEMENT BEGIN DATE IS MISSING

Error Message [Placement : /placementReq/childPlacement required key [begDate] not found]

What this Means The Placement API failed because the placement begin date is missing from the child placement information.

Steps to Fix

1 On the child’s Eligibility record, select Details and check the Placement Date. Where: Eligibility record › Details › Mandatory Child Eligibility Request Information

2 Open the Child Location record and verify the Start Date is populated. Where: Child Location record › Details › Placement Information

ERROR PLACEMENT BEGIN DATE IS MISSING (CONTINUED)

[Placement : /placementReq/childPlacement required key [begDate] not found]

Steps to Fix (continued)

3 Submit the placement information to CalSAWS again. You’re done when the transaction status shows Success. Where: Eligibility record › top right

When to Escalate

If the placement begin date is populated and the error continues, escalate to the county technical resource.

More common error messages on the next page...

ERROR COUNTY MISSING FROM PAYEE ORGANIZATION ADDRESS

Error Message [Placement - CLO-000499505709 : /placementReq/org/addr/1 required key [county] not found]

What this Means The Placement API failed because the county is missing from the payee organization’s address. “Org” generally refers to the payee information associated with the placement, and “addr” refers to the address.

Steps to Fix

1 On the child’s Eligibility record, select Placement/Rates and review the payee for the placement. Where: Eligibility record › Placement/Rates

2 On the payee’s organization record, select Payee Information, then click the Payee Information ID. Where: Organization record › Participant Information › Payee Information

ERROR COUNTY MISSING FROM PAYEE ORGANIZATION ADDRESS (CONTINUED)

[Placement - CLO-000499505709 : /placementReq/org/addr/1 required key [county] not found]

Steps to Fix (continued)

3 Select Payee Address, then click the Payee Address ID. Where: Payee record › Payee Address

4 Verify the address includes the county. If it is missing, add it to the source address. Where: Payee Address record › Details › Address Information

ERROR COUNTY MISSING FROM PAYEE ORGANIZATION ADDRESS (CONTINUED)

[Placement - CLO-000499505709 : /placementReq/org/addr/1 required key [county] not found]

Steps to Fix (continued)

5 Submit the placement to CalSAWS again. You’re done when the transaction status shows Success. Where: Eligibility record › top right

When to Escalate

Resource Management access may be required to update the organization payee address. Escalate if the county is populated but the error persists.

More common error messages on the next page...

ERROR MULTIPLE REQUIRED FIELDS MISSING

Error Message [Kinship Guardianship Assistance (Kin-Gap) : /kinGAPPlacemtInfo/addr/0 required key [county] not found /kinGAPPlacemtInfo/addr/0 required key [stateCode] not found /kinGAPPlacemtInfo required key [soc369ASignedDate] not found /kinGAPPlacemtInfo required key [soc369SignedDate] not found /kinGAPPlacemtInfo required key [relshpTypeCode] not found /kinGAPPlacemtInfo required key [legalGuardian] not found]

What this Means The Kin-GAP API failed because multiple required fields are missing, including placement address information, SOC 369 and SOC 369A signed dates, relationship type, and legal guardian information.

In the message: [county] and [stateCode] = legal guardian’s residence address; [soc369ASignedDate] and [soc369SignedDate] = signed dates; [relshpTypeCode] = relationship type; [legalGuardian] = legal guardian on the case.

Steps to Fix

1 Open the case and select Persons Involved. Click the Person ID for the legal guardian. Where: Case record › Persons Involved

ERROR MULTIPLE REQUIRED FIELDS MISSING (CONTINUED)

Several /kinGAPPlacemtInfo keys, such as [county], [stateCode], or [legalGuardian]

Steps to Fix (continued)

2 Verify the Role includes Legal Guardian. If it does not, add it. Where: Person Involved record › Details › Person Information

3 Go back to Persons Involved and click the legal guardian’s name to open their person profile. Where: Case record › Persons Involved

ERROR MULTIPLE REQUIRED FIELDS MISSING (CONTINUED)

Several /kinGAPPlacemtInfo keys, such as [county], [stateCode], or [legalGuardian]

Steps to Fix (continued)

4 Select Addresses and open the residence address. Add the county and state if they are missing. Where: Person record › Contact Information › Addresses

5 Verify the relationship type between the legal guardian and the focus child. Add it if it is missing. Where: Person record › [Add location]

ERROR MULTIPLE REQUIRED FIELDS MISSING (CONTINUED)

Several /kinGAPPlacemtInfo keys, such as [county], [stateCode], or [legalGuardian]

Steps to Fix (continued)

6 On the child’s Eligibility record, open Kin-GAP Information Details and review the Kin-GAP Determination Details. Populate the SOC 369 and SOC 369A signed dates (see Missing Kin-GAP Signed Dates). Where: Eligibility record › Kin-GAP Information › Kin-GAP Information Details

7 Submit the Kin-GAP information to CalSAWS again. You’re done when the transaction status shows Success. Where: Eligibility record › top right

When to Escalate Escalate to the county technical resource if all required fields are populated and the error persists.

ERROR CHILD’S SEX AT BIRTH IS MISSING

Error Message CaseLink : required key [gender] not found

What this Means The child’s sex at birth is missing from the information required for Case Link.

Steps to Fix

1 On the child’s Eligibility record, click the child’s name to open their person profile. Where: Eligibility record › top of page

2 Scroll to SOGIE Information and select the Sex at Birth. Where: Person record › Details › SOGIE Information

3 Submit the Case Link information to CalSAWS again. You’re done when the transaction status shows Success. Where: Eligibility record › top right

When to Escalate

Escalate if the field is populated but the error persists.

ERROR PARENT’S RESIDENCE ADDRESS IS MISSING

Error Message HomeRemoval : /homApprInfo/childRemovalInfo required key [addr] not found

What this Means The parent’s residence address is missing from the Home of Removal information.

Steps to Fix

1 On the child’s Eligibility record, select Home of Removal and click the parent’s name. Where: Eligibility record › Home of Removal

2 On the parent’s person profile, select Addresses. Where: Person record › Contact Information › Addresses

ERROR PARENT’S RESIDENCE ADDRESS IS MISSING (CONTINUED)

HomeRemoval : /homApprInfo/childRemovalInfo required key [addr] not found

Steps to Fix (continued)

3 If there is no residence address, click New to add one. Where: Active Person Addresses › New

4 Submit the Home of Removal information to CalSAWS again. You’re done when the transaction status shows Success. Where: Eligibility record › top right

When to Escalate Escalate if the address is populated but the error continues.

More common error messages on the next page...

ERROR BIRTH CITY CONTAINS AN INVALID CHARACTER

Error Message IndividualDemographics : persReq.birthCity = 'Fresno Co.' is Invalid: persReq.birthCity must be comprised of letters and spaces, and 30 characters or less. Numbers and special characters are invalid.

What this Means The child’s birth city contains an invalid character, such as a period, number, or other special character.

Steps to Fix

1 Open the child’s person profile and review the Birth City field. Where: Person record › Health Information › Vital Records

2 Remove invalid characters. Use letters and spaces only, with no more than 30 characters. Where: Birthplace Information › Birth City

3 Submit the Individual Demographics information to CalSAWS again. You’re done when the transaction status shows Success. Where: Eligibility record › top right

When to Escalate

Escalate if the value meets these requirements but the error continues.

ERROR CHILD’S ADDRESS IS MISSING A ZIP CODE

Error Message IndividualDemographics : persReq.addr[1].zipCodeNum is Invalid: persReq.addr[1].zipCodeNum is required

What this Means The focus child’s address is missing a ZIP code.

Steps to Fix

1 Open the child’s person profile, select Addresses, and click the placement address ID. Where: Person record › Contact Information › Addresses

ERROR CHILD’S ADDRESS IS MISSING A ZIP CODE (CONTINUED)

IndividualDemographics : persReq.addr[1].zipCodeNum is Invalid: persReq.addr[1].zipCodeNum is required

Steps to Fix (continued)

2 Verify the Zip Code. If it is missing, add or correct it. The child’s address and ZIP code populate from the child’s placement. Where: Person Address record › Details › Address Validation

3 Submit the Individual Demographics information to CalSAWS again. You’re done when the transaction status shows Success. Where: Eligibility record › top right

When to Escalate Escalate if the ZIP code is populated but the error persists.

ERROR PHONE NUMBER IS INVALID

Error Message CaseLink : phNumber = '1111111111' is Invalid: 'phNumber' needs to be 10 digits and the area code cannot start with 0 or 1

What this Means The phone number is not a valid 10-digit number or has an invalid area code.

Steps to Fix

1 On the child’s Eligibility record, click the child’s name to open their person profile. Where: Eligibility record › top of page

2 Select Phone Numbers and review the number. It must have 10 digits, and the area code must start with 2 through 9. Where: Person record › Contact Information › Phone Numbers

ERROR PHONE NUMBER IS INVALID (CONTINUED)

CaseLink : phNumber = '1111111111' is Invalid: 'phNumber' needs to be 10 digits and the area code cannot start with 0 or 1

Steps to Fix (continued)

3 Correct the number or click New to add a valid one. Where: Active Person Phones › New

4 Submit the Case Link information to CalSAWS again. You’re done when the transaction status shows Success. Where: Eligibility record › top right

When to Escalate

Escalate if the phone number meets these requirements but the error continues.

ERROR INCOME RECORD IS MISSING AN AMOUNT

Error Message IncomeAssets : incomeAssetsReq.incomes[0].amount is Invalid: Value cannot be empty or null

What this Means An income record included in the submission does not have an amount.

Steps to Fix

1 On the child’s Eligibility record, select Child Income and Property and open the income record with a blank amount. Where: Eligibility record › Child Income and Property

2 Enter the amount in Current Value (Eligibility), then click Save. Do not change a valid zero amount unless CARES guidance specifically requires otherwise. Where: Income & Property record › Information

ERROR INCOME RECORD IS MISSING AN AMOUNT (CONTINUED)

IncomeAssets : incomeAssetsReq.incomes[0].amount is Invalid: Value cannot be empty or null

Steps to Fix (continued)

3 Submit the Income Assets information to CalSAWS again. You’re done when the transaction status shows Success. Where: Eligibility record › top right

When to Escalate

Escalate if all applicable amounts are populated but the error persists.

ERROR CONNECTIVITY ISSUE WITH CALSAWS

Error Message CaseLink : There was a connectivity issue with CalSAWS, please reach out to your county's technical resource

What this Means CARES could not connect to CalSAWS while submitting the Case Link information.

Steps to Fix

1 No data correction is required at this time. Where: No changes needed in CARES

2 Notify your county technical resource and retry the submission when advised. Where: County technical resource

When to Escalate Escalate to your county technical resource.

ERROR PRIMARY WORKER NAME IS MISSING

Error Message CaseWorker : workerInfo.firstName is Invalid: workerInfo.firstName is required, workerInfo.lastName is Invalid: workerInfo.lastName is required

What this Means The primary worker’s first name and last name are missing from the submission.

Steps to Fix

1 On the child’s Eligibility record, select Summary and check the CARES Worker Information. If it is blank, click the Case ID. Where: Eligibility record › Summary

ERROR PRIMARY WORKER NAME IS MISSING (CONTINUED)

workerInfo.firstName is Invalid

Steps to Fix (continued)

2 On the case record, select Assignments under Case Details. Where: Case record › Case Details › Assignments

3 Verify there is an active primary worker assignment that has not been end-dated. Check the Responsibility and End Date columns. Where: Case record › Assignments

ERROR PRIMARY WORKER NAME IS MISSING (CONTINUED)

workerInfo.firstName is Invalid

Steps to Fix (continued)

4 Submit the Case Worker information to CalSAWS again. You’re done when the transaction status shows Success. Where: Eligibility record › top right

When to Escalate

Escalate if the assignment and worker fields are correct but the error persists.

More common error messages on the next page...

ERROR CHILD’S CIN DOES NOT MEET FORMAT REQUIREMENTS

Error Message IndividualDemographics : persReq.cin = '97464240G6' is Invalid: 'persReq.cin' needs to be 9 alphanumeric characters

What this Means

The child’s CIN does not meet the format requirement of exactly nine alphanumeric characters.

Steps to Fix

1 On the child’s Eligibility record, select Details and find the CIN under Medi-Cal Information. Where: Eligibility record › Details › Medi-Cal Information

2 To compare with CalSAWS, select From CalSAWS under Communications & Transactions and open the Eligibility Results transaction. Where: Eligibility record › Communications & Transactions › From CalSAWS

ERROR CHILD’S CIN DOES NOT MEET FORMAT REQUIREMENTS (CONTINUED)

IndividualDemographics : persReq.cin = '97464240G6' is Invalid: 'persReq.cin' needs to be 9 alphanumeric characters

Steps to Fix (continued)

3 Select Transaction Details and check the CIN under Child Information. Where: Eligibility Application Transaction › Transaction Details

4 If the CIN is incorrect, contact the CalSAWS worker listed under CalSAWS Worker Information. Where: Eligibility record › Summary › CalSAWS Worker Information

ERROR CHILD’S CIN DOES NOT MEET FORMAT REQUIREMENTS (CONTINUED)

IndividualDemographics : persReq.cin = '97464240G6' is Invalid: 'persReq.cin' needs to be 9 alphanumeric characters

Steps to Fix (continued)

5 After the source record is corrected, submit the Individual Demographics information again. Where: Eligibility record › top right

When to Escalate

Escalate to your CalSAWS worker or county technical resource if the CIN is incorrect.

Support and Resources

Advanced Technical Support: Your regional Tier 1 team and County Technical Resources are available to support when you are unable to resolve issues yourself. More information on the support process, will be available on the CWDS website shortly.

Privacy and Security: When submitting support request, all case information must be strictly protected or redacted. Do not send Protected Health Information (PHI), PII, or confidential case details to the Service Desk via email or ticket.

More FCED Resources and Guides: Find more resources for FCED transactions on the FCED Hub and Implementation Portal, including the FCED Transactions Mandatory Fields fact sheet and Eligibility Quick Guides.

CWS-CARES Weekly Digest: Never miss a fact sheet or guide by subscribing to the CWS-CARES Weekly Digest! Every Monday, receive updates on recent communications, project updates, and links to new resources, straight to your inbox. Subscribe here: Weekly Digest Subscription Form.
