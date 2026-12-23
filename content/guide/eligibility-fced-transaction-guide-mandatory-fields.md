---
id: "eligibility-fced-transaction-guide-mandatory-fields"
kind: "guide"
title: "Eligibility - FCED Transaction Guide - Mandatory Fields"
updated: "2026-11-12"
categories: ["Eligibility", "Eligibility Request"]
url: "https://static-cwds-io.s3.us-west-1.amazonaws.com/uploads/portals/implementation/Quick+Access/CWS-CARES+V1/Quick+Guides/Eligibility/FCED_Transaction_Guide_-_Mandatory_Fields_-_ACC.pdf"
---

FCED Transaction Guide: Mandatory Fields A reference sheet for all mandatory fields to complete for successful Foster Care Eligibility

Determination (FCED) transactions and where to find them in CWS-CARES.

How to Use this Guide

This guide identifies the mandatory fields required for successful Foster Care/Kin-GAP and AAP transactions from CWS-CARES to CalSAWS through the FCED interface. Reference the tables below for a list of each required field, what information to populate in each field, and how to navigate to the appropriate page in the CWS-CARES left-hand navigation panel.

This Guide Includes the Required Fields for the Following Outbound Data Sets:

Placement Authority ............................................6 Placement .......................................................... 6 Kin-GAP ...............................................................7 Court Information ................................................7 Extended Foster Care ..........................................7 Auto-Populated Data Fields .................................8

Adoption Assistance Program (AAP) Transactions: Pages 8 - 14

Foster Care/KinGAP Transactions: Case Link .......................................................1 Case Worker ..................................................2 Individual Demographics ............................... 2 Communications ...........................................2 Determination Details ................................... 3 Incidental ......................................................4 Home of Removal ..........................................5 Income Assets .............................................. 5

Fields Required to Complete a Foster Care/Kin-GAP Transaction

- Last Name

Case Link • lastName

- Focus Child’s Last Name

- Person Information – Details

- firstName

- First Name

- Focus Child’s First Name

- Person Information - Details

- dob

- Birthdate

- Focus Child Person Profile – Birthdate

- Person Information - Details

- gender

- Sex at Birth

- Focus Child Person Profile – Sex at Birth

- Person Information - Details

- addr

- Child Physical & Mailing Address

- Child Location Placement Address

- Placement Information – Child Locations

Last Updated: October 2026 Page 1 of 14

Fields Required for a Successful Foster Care/Kin-GAP Transaction - Continued

Where & How to Populate Data in CWS- CARES

- Eligibility Summary

Case Worker • lastName

- Primary CWS- CARES Worker Name

- Primary Worker Last Name (User Profile)

- firstName

- Eligibility Summary

- Primary CARES Worker Name

- Primary Worker First Name (User Profile)

- lastName

- Name

- Person Information – Details

- Focus Child's Last Name

Individual Demographics

- firstName

- Name

- Person Information – Details

- Focus Child's First Name

- Dob

- Birthdate

- Person Information – Details

- Focus Child Person Profile – Birthdate

- birthCountry

- Birth Country

- Focus Child Person Profile - Vital Records - Birth Country

- Person Information - Health Information - Vital Records - Birthplace Information

- addr

- Child Physical & Mailing Address

- Placement Information - Child Locations

- Child Location Placement Address and Child Mailing Address

Communications • caresCommId

- Communication Content

- Create new RFI on Eligibility Record (Send Communication)

- Eligibility Record - Send Communication OR Communications and Transactions – To CalSAWS

- Same as above

- catCode

- Communication Category

- Create new RFI on Eligibility Record (Send Communication)

Page 2 of 14 Last Updated: October 2026

Fields Required to Complete a Foster Care/Kin-GAP Transaction - Continued

CWS-CARES Screen on the Left-Hand Navigation Panel)

- Payee Name

- payeeName

- Eligibility Record - Placement/Rates

Determination Details

- Resource Management Provider Record – Payee Name OR Child Location Record*

- Placement Name

- Child Location Record – Placement Name

- Eligibility Record - Placement/Rates

- placementNa me

- Placement Type

- Child Location Record – Placement Name

- Eligibility Record - Placement/Rates

- placementTyp eCode

- Child Location – Placement Address

- Eligibility Record - Placement/Rates

- Placement Start Date

- placementBe gDate

- Child Location – Placement Address

- Eligibility Record - Placement/Rates

- Placement Address

- placementAd dress

- Child Location – Placement Address

- Eligibility Record - Details

- County of Placement

- placementAd dress.county

- rateInfo

- Child Location Record – Rates

- New Rates in Rate Requested (add at least 1)

- Placement Information - Child Locations - Rates

- Rate Type

- Child Location Record – Rates

- rateInfo.rateT ypeCode

- Placement Information - Child Locations - Rates

- Rate Start Date

- Child Location Record – Rates

- rateInfo.begD ate

- Placement Information - Child Locations - Rates

\*If child is placed with a provider in the RM directory: Resource Management Provider Record - Payee Name

If child is placed in a manually created provider option on the case: Child Location Record - Payee can be the legal guardian, primary substitute caregiver, or the Focus young adult depending on the placement

Page 3 of 14 Last Updated: October 2026

Fields Required to Complete a Foster Care/Kin-GAP Transaction - Continued

- Rate Type

Incidental • rateTypeCode

- Child Location Record - Rates

- Placement Information - Child Locations - Rates

- rateAmount

- Rate Amount

- Child Location Record - Rates

- Placement Information - Child Locations - Rates

- begDate

- Rate Start Date

- Child Location Record - Rates

- Placement Information – Child Locations - Rates

- endDate

- Rate End Date

- Child Location Record – Rates

- Placement Information - Child Locations - Rates

- payeeName

- Payee Name

- Eligibility Record - Placement/Rates

Resource Management Provider Record - Payee Name OR Child Location Record – Payee Name\*

- payeeAddress

Payee Mailing Address

- Eligibility Record - Placement/Rates

Resource Management Provider Record - Payee Address OR Child Location Record - Payee Address\*

\*Where & How to Populate Data in CWS-CARES – Payee Name and Address:

If child is placed with a provider in the RM directory: Navigate to Resource Management Provider Record and enter Payee Name or address. Payee can be the legal guardian, primary substitute caregiver, or the Focus young adult depending on the placement.

If child is placed in a manually created provider option on the case: Navigate to Child Location Record and enter the Payee Address.

Last Updated: October 2026

Fields Required to Complete a Foster Care/Kin-GAP Transaction - Continued

- remvFromPersFirs tName

Home of Removal

- Eligibility Record - Foster Care Eligibility Request Information - SOC 158A

- Name of Person 1 from whom Child Removed

- SOC 158A Eligibility Screen: Mapped to Removed from Person on Removal Record

- remvFromPersLas tName

- Eligibility Record - Foster Care Eligibility Request Information - SOC 158A

- Name of Person 1 from whom Child Removed

- SOC 158A Eligibility Screen: Mapped to Removed from Person on Removal Record

- personInfo.firstNa me

- Name of either Parent or Sibling

- Parent, legal guardian, or indian custodian first name

- Placement Information - Removals - Home of Removal

- personInfo.lastNa me

- Name of either Parent or Sibling

- Parent, legal guardian, or indian custodian first name

- Placement Information - Removals - Home of Removal

- income.type

- Income Type

- Add new income for the focus child

Income Assets

- Eligibility Record - Child Income and Property - Income Information

- income.startDate

- Add new income for the focus child

- Income Start Date

- Eligibility Record - Child Income and Property - Income Information

- income.frequency

- Add new income for the focus child

- Income Frequency

- Eligibility Record - Child Income and Property - Income Information

- income.amount

- Add new income for the focus child

- Income current value

- Eligibility Record - Child Income and Property - Income Information

- assets.type

- Property Type

- Add new property for the focus child

- Eligibility Record - Child Income and Property - Property Information

- assets.startDate

- Add new property for the focus child

- Property Start Date

- Eligibility Record - Child Income and Property - Property Information

- assets.amount

- Property Current Value

- Add new property for the focus child

- Eligibility Record - Child Income and Property - Property Information

Last Updated: October 2026 Page 5 of 14

Fields Required to Complete a Foster Care/Kin-GAP Transaction - Continued

- placemtAuth Code

- Placement Authority

Placement Authority

- SOC 158A Eligibility Screen: Mapped to the Legal authority value on the Removal Record

- Placement Information - Removals - Legal Authority

- beginDate

- Placement Authority Start Date

- SOC 158A Eligibility Screen: Mapped to the Legal authority value on the Removal Record

- Placement Information - Removals - Legal Authority

- Child Location record - placement relationship

- Placement Relationship

Placement • placemtRels hp

- Placement Information - Child Locations - Rates

- Placement Type

- type

- Child Location record - placement type

- Placement Information - Child Locations - Rates

- begDate

- Child Location record - placement start date

- Placement Start Date

- Placement Information - Child Locations - Rates

- Placement Name

- Child Location record - placement Name

- org.resource Name

- Placement Information - Child Locations - Rates

- Payee Name

- org.payee

- Eligibility Record - Placement/Rates

- If the placement provider has an oversight agency (determined by the Operated By field on the Organization Details page in Resource Management), Payee name is pulled from the operated by agency

- org.addr

- Eligibility Record - Placement/Rates

- Payee Mailing Address

- If the placement provider has an oversight agency (determined by the Operated By field on the Organization Details page in Resource Management), Payee Address is pulled from the operated by agency

Page 6 of 14 Last Updated: October 2026

Fields Required to Complete a Foster Care/Kin-GAP Transaction - Continued

Kin-GAP • legalGuardian

- Name of Legal Guardian

- Eligibility Record - Kin- GAP Information - Kin- Gap Information Details

- Name of the Legal Guardian added as a Role in the Core Participants section of the Persons Involved on the Case Record

- relshpTypeCode

- Relationship to Child

- Eligibility Record - Kin- GAP Information - Kin- Gap

- Relationship to the child from the Legal Guardian’s Person Profile

- addr

- Guardianship Home Child Location Record

- Payee Mailing Address, Payee Physical Address

- Legal Guardian's (role on case) Residence Address and Mailing Address

- addr.stateCode

- Eligibility Record - Kin- GAP Information - Kin- Gap

- Payee Mailing Address, Payee Physical Address

- Legal Guardian's (role on case) Residence Address and Mailing Address

- addr.county

- Eligibility Record - Kin- GAP Information - Kin- Gap

- Payee Mailing Address, Payee Physical Address

- Legal Guardian's (role on case) Residence Address and Mailing Address

- Placement Authority

Court Info • placemtAuthCo de

- Placement Information - Removals - Legal Authority

- SOC 158A Eligibility Screen: Mapped to the Legal authority value on the removal record

- beginDate

- Placement Authority Start Date

- SOC 158A Eligibility Screen: Mapped to the Legal authority value on the removal record

- Placement Information - Removals - Legal Authority

- SOC161Date

- Date SOC 161 Signed

- Eligibility Record SOC 161

- Eligibility Record - Extended Foster Care Information - SOC 161

Extended Foster Care

- partptnReq

- Participation Activities

- Eligibility Record SOC 161

- Eligibility Record - Extended Foster Care Information - SOC 161

Page 7 of 14 Last Updated: October 2026

Auto-Populated Data Fields Sent in Every Transaction to CalSAWS:

- CaseNum - CalSAWS Case ID • CountyCode - Payment County

- pgm - program type • Source - CWS Project • SourceId - Eligibility Record ID

Fields Required for AAP Transactions

- Adoptive Name

- Person Information – Details

- lastName • firstName

AAP Case Link

- Focus Child’s Adoptive First and Last Name The Adoptive Name field in CWS-CARES is split into two fields (Adoptive First Name/Adoptive Last Name) in the FCED Interface.

- Birthdate

- dob

- Focus Child Person Profile – Birthdate

- Person Information -Details

- Sex at Birth

- gender

- Focus Child Person Profile – Sex at Birth

- Person Information -Details

- addr

- Child Physical & Mailing Address

- The Prospective Adoptive Parent Adoptive parent's physical and mailing address.

- Person Record - Contact Information - Addresses

Note: To submit an AAP Case Link request, documents FC 8, AAP 4, and AAP 2 must be in Final status.

Last Updated: October 2026

Fields Required for AAP Transactions - Continued

Case Worker • lastName

- Primary Worker Last Name (User Profile)

- Summary - Highlights Panel

- Primary CWS- CARES Worker Name

- firstName

- Primary CARES Worker Name

- Primary Worker First Name (User Profile)

- Summary - Highlights Panel

- lastName

- Name

- Person Information – Details

Individual Demographics

- Focus Child's Last Name Since we are adding rows under AAP> The child's Adoptive name from the Adoption case is sent to CalSAWS.

- firstName

- Name

- Person Information – Details

- Focus Child's First Name Since we are adding rows under AAP> The child's Adoptive name from the Adoption case is sent to CalSAWS.

- dob

- Birthdate

- Focus Child Person Profile – Birthdate

- Person Information – Details

- birthCountry

- Birth Country

- Focus Child Person Profile - Vital Records - Birth Country

- Person Information - Health Information - Vital Records - Birthplace Information

- addr

- Placement Information

- Child Physical & Mailing Address

- Child Location Placement Address and Child Mailing Address

Page 9 of 14 Last Updated: October 2026

Fields Required for AAP Transactions - Continued

- Eligibility Record

- payeeName

- Payee Name

Determination Details

- The prospective adoptive/adoptive parent's name.

- Eligibility Record

- placementN ame

- Placement Name

- The prospective adoptive/adoptive parent's name, unless there is a Rate Type of "Out of Home Placement." For a Rate Type of "Out of Home Placement", enter the name of the Facility in the "Facility/Provider Name" field of the rate details.

- Eligibility Record

- placementTy peCode

- Placement Type

- Adoptive Home is always sent for the Placement Type.

- Eligibility Record

- placementB egDate

- Placement Start Date

- The date the initial Adoption Assistance Agreement (AD 4320) was signed, unless there is a Rate Type of "Wraparound Services" in which case the Start Date of the Wraparound Services rate type is sent.

- Eligibility Record

- placementA ddress

- Placement Address

- The prospective adoptive/adoptive parent's address, unless there is a Rate Type of "Out of Home Placement" or "Wraparound Services" in which case the address of the Facility Provider is required to be entered in the Address Validation section of the Rate details..

Page 10 of 14 Last Updated: October 2026

Fields Required for AAP Transactions - Continued

Determination Details (Cont.)

- placementAddr ess.county

- County of Placement

- Eligibility Record - Details

The prospective adoptive/adoptive parent's address, unless there is a Rate Type of "Out of Home Placement" or "Wraparound Services" in which case the address of the Facility Provider is required. In any of these cases, the address must include a County.

- AAP2 Rates

- rateInfo.payme ntInstructions

- Payment Instruction

- Payment Instructions The CARES must select a Payment Instruction if the Rate Type is “Wraparound Service” or “Out of Home Placement Rate”. This lets the CalSAWS Eligibility Worker know whether the payment is to go only to the Adoptive Parent, to the Out of Home/Wraparound Facility, or both.

- rateInfo.aap.ag reementType

- AAP2 Rate Headers

- AAP 2 Agreement Type

- AAP 2 Agreement Type The CARES user must select an Agreement Type of: Initial, Age Increase, Amended, Deferred, Recert or Rate Increase unless the case is being terminated.

- Reason

- rateInfo.aap.re ason

- AAP2 Rate Headers

- AAP2 Reason The CARES user must select an AAP 2 Reason of Age Related, Child 18 Extended, Converted Agreement, Correct End Date, Initial Assessment, Rate Related or Re-Assessment unless the case is being terminated.

Last Updated: October 2026

Fields Required for AAP Transactions - Continued

CWS- CARES Mandatory Field

- AAP2 Rates

Determination Details (Cont.)

- rateInfo.aap.b enefitBasis

- Benefit Basis

- Rate Basis The CARES user must select a Schedule Level that aligns with the Benefit Basis. Since Specialized care Increment does not have a Schedule Lever, CARES will send the Schedule Level selected for the AAP Rate.

- AAP2 Rates

- rateInfo.aap.s chedulelevel

- Schedule Level

- Schedule Level The CARES user must select a Schedule Level that aligns with the Benefit Basis. Since Specialized care Increment does not have a Schedule Lever, CARES will send the Schedule Level selected for the AAP Rate.

- AAP2 Rates

- rateInfo.aap.r ateBasis

- Rate Basis

- Rate Basis The CARES user must select a Rate Basis from the Age Based Rate or Level Based Rate options. Since Specialized Care Increment does not have a Schedule Lever, CARES will send the Schedule Level selected for the AAP Rate.

- Rate Type

Incidental • rateTypeCode

- The CARES User must select an AAP Rate Type.

- Placement Information

- rateAmount

- Placement Information

- Rate Amount

- The CARES User must enter or select an Amount if they selected “Not Applicable” or "Vendored Regional Center" for Schedule Level, or if they selected a Special Care Type of “Social Worker Authorized”, or if they selected a Special Care Type of Supplemental Dual Agency Rate.

- begDate

- The CARES user must select a Rate Start Date.

- Placement Information

- Rate Start Date

Last Updated: October 2026

Fields Required for AAP Transactions - Continued

- endDate

Incidental (cont.)

- Rate End Date

- Placement Information

- The CARES user must select a Rate End Date if the rate has a known end date.

- payeeName

- Payee Name

- Eligibility Record

- If the CARES user selected an AAP Rate Type of Wraparound Services and added Facility Information, the Facility Name is sent as the Payee Name. Otherwise, the Adoptive Parent(s) name(s) s/are sent as the Payee Name.

- Eligibility Record

- payeeAddres s

- Payee Mailing Address

- If the CARES user selected an AAP Rate Type of Wraparound Services and added Facility Information, the Facility Address is sent as the Payee Mailing Address to CalSAWS. Otherwise, the Adoptive Parent(s) mailing address is sent as the Payee Mailing Address.

Placement • type

- Placement Information

- Placement Type

- CARES does not use Child Location Records for AAP. The placement type is interfaced to CalSAWS as Adoptive Home.

- begDate

- Placement Start Date

- Placement Information

- CWS-CARES sends the Placement Start date to CalSAWS as the date the initial Adoption Assistance Agreement was signed.

Page 13 of 14 Last Updated: October 2026

Fields Required for AAP Transactions - Continued

- CaseType

- For AAP, the Case Type is always AAP Case.

Placement (Cont.)

- org.resourc eName

- Placement Name

- Placement Information

- CARES sends the Adoptive Parent)(s) name(s) to CalSAWS as the Placement Name.

- org.payee

- Eligibility Record

- Payee Name

- CARES sends the Adoptive Parent(s) name(s) to CalSAWS as the Payee Name. If there is a Rate Type of “Out of Home Placement” and a Facility Provider is added to it, then CARES sends the Facility Provider’s Name as the Payee Name. Or, if there is a Rate Type of Wraparound Services and a Provider is added to it, then CARES sends the Provider Name as the Payee Name.

- org.addr

- Eligibility Record

- Payee Mailing Address

- CARES follows the same process for the Payee Mailing Address as the Payee Name, noted in the row above.

Resources:

Knowledge Article For a step-by-step guide on how to send transactions to CalSAWS, please refer to the Knowledge Article available in the Knowledge Tab of the Eligibility Record page in CWS-CARES. In the search bar, type “CalSAWS Transaction Error Guide” and select the article with the same name. The knowledge article is also available on the CWS-CARES Implementation Portal on the CWDS website.

For more help accessing the knowledge article and navigation screenshots, refer to Tab 1 of the CalSAWS Transaction Error Guide.

CWS-CARES Implementation Portal & FCED Hub

CWS-CARES training materials, Quick Guides, Demonstrations, and more resources are available on the CWS-CARES Implementation Portal and CWS-CARES FCED Hub on the CWDS website.

Last Updated: October 2026
