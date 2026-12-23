---
id: "calsaws-transaction-error-guide-mandatory-fields"
kind: "guide"
title: "CalSAWS Transaction Error Guide: Mandatory Fields"
updated: "2026-11-12"
categories: ["Eligibility", "Eligibility Request"]
url: "https://static-cwds-io.s3.us-west-1.amazonaws.com/uploads/portals/implementation/Quick+Access/CWS-CARES+V1/Quick+Guides/Eligibility/CalSAWS+Transaction+Error+Guide.xlsx"
---

Mandatory Fields – Required Fields for Successful FCED Transaction

| Outbound Data Set | Mandatory Fields<br>(Interface Field Name) | CWS-CARES Field Name | CWS-CARES Screen (Left Hand Navigation Panel) | Mapping (Where/How to Populate) |
| --- | --- | --- | --- | --- |
| Case Link | lastName | Name | Person Information - Details | Focus Child's Last Name |
|  | firstName | Name | Person Information - Details | Focus Child's First Name |
|  | dob | Birthdate | Person Information - Details | Focus Child Person Profile - Birthdate |
|  | gender | Sex at Birth | Person Information - Details | Focus Child Person Profile - Sex at Birth |
|  | addr | Child Physical and Mailing Address | Placement Information - Child Locations | Child Location Placement Address |
| Case Worker | lastName | Primary CARES Worker Name | Summary - Highlights Pannel | Primary Worker Last Name (User Profile) |
|  | firstName | Primary CARES Worker Name | Summary - Highlights Pannel | Primary Worker First Name (User Profile) |
| Individual Demographics | lastName | Name | Person Information - Details | Focus Child's Last Name |
|  | firstName | Name | Person Information - Details | Focus Child's First Name |
|  | dob | Birthdate | Person Information - Details | Focus Child Person Profile - Birthdate |
|  | birthCountry | Birth Country | Person Information - Health Information - Vital Records - Birthplace Information | Focus Child Person Profile - Vital Records - Birth Country |
|  | addr | Child Physical and Mailing Address | Placement Information - Child Locations | Child Location Placement Address and Child Mailing Address |
| Communications | caresCommId | Communication Content | Eligibility Record - Send Communication | Create new RFI on Eligibility Record (Send Communication) |
|  | catCode | Communication Category | Eligibility Record - Send Communication | Create new RFI on Eligibility Record (Send Communication) |
| Determination Details | payeeName | Payee Name | Eligibility Record - Placement/Rates | If child is placed with a provider in the RM directory: Resource Management Provider Record - Payee Name<br>If child is placed in a manually created provider option on the case: Child Location Record - Payee can be the legal guardian, primary substitute caregiver, or the Focus young adult depending on the placement |
|  | placementName | Placement Name | Eligibility Record - Placement/Rates | Child Location Record - Placement Name |
|  | placementTypeCode | Placement Type | Eligibility Record - Placement/Rates | Child Location Record - Placement Name |
|  | placemenrBegDate | Placement Start Date | Eligibility Record - Placement/Rates | Child Location - Placement Address |
|  | placementAddress | Placement Address | Eligibility Record - Placement/Rates | Child Location - Placement Address |
|  | placementAddress.county | County of Placement | Eligibility Record - Details | Child Location - Placement Address |
|  | rateInfo | New Rates in Rate Requested (add at least 1) | Placement Information - Child Locations - Rates | Child Location Record - Rates |
|  | rateInfo.rateTypeCode | Rate Type | Placement Information - Child Locations - Rates | Child Location Record - Rates |
|  | rateInfo.begDate | Rate Start Date | Placement Information - Child Locations - Rates | Child Location Record - Rates |
| Incidental | rateTypeCode | Rate Type | Placement Information - Child Locations - Rates | Child Location Record - Rates |
|  | rateAmount | Rate Amount | Placement Information - Child Locations - Rates | Child Location Record - Rates |
|  | begDate | Rate Start Date | Placement Information - Child Locations - Rates | Child Location Record - Rates |
|  | endDate | Rate End Date | Placement Information - Child Locations - Rates | Child Location Record - Rates |
|  | payeeName | Payee Name | Eligibility Record - Placement/Rates | If child is placed with a provider in the RM directory: Resource Management Provider Record - Payee Name<br>If child is placed in a manually created provider option on the case: Child Location Record - Payee can be the legal guardian, primary substitute caregiver, or the Focus young adult depending on the placement (will be the payee address on the child location record) |
|  | payeeAddress | Payee Mailing Address | Eligibility Record - Placement/Rates | If child is placed with a provider in the RM directory: Resource Management Provider Record - Payee Address<br>If child is placed in a manually created provider option on the case: Child Location Record - Payee can be the legal guardian, primary substitute caregiver, or the Focus young adult depending on the placement (will be the payee address on the child location record) |
| Home of Removal | remvFromPersFirstName | Name of Person 1 from whom Child Removed | Eligibility Record - Foster Care Eligibility Request Information - SOC 158A | SOC 158A Eligibility Screen: Mapped to Removed from Person on Removal Record |
|  | remvFromPersLastName | Name of Person 1 from whom Child Removed | Eligibility Record - Foster Care Eligibility Request Information - SOC 158A | SOC 158A Eligibility Screen: Mapped to Removed from Person on Removal Record |
|  | personInfo.firstName | Name of either Parent or Sibling | Placement Information - Removals - Home of Removal | Parent, legal guardian, or indian custodian first name |
|  | personInfo.lastName | Name of either Parent or Sibling | Placement Information - Removals - Home of Removal | Parent, legal guardian, or indian custodian first name |
| Income Assets | income.type | Income Type | Eligibility Record - Child Income and Property - Income Information | Add new income for the focus child |
|  | icnome.startDate | Income Start Date | Eligibility Record - Child Income and Property - Income Information | Add new income for the focus child |
|  | income.frequency | Income Frequency | Eligibility Record - Child Income and Property - Income Information | Add new income for the focus child |
|  | income.amount | Income current value | Eligibility Record - Child Income and Property - Income Information | Add new income for the focus child |
|  | assets.type | Property Type | Eligibility Record - Child Income and Property - Property Information | Add new property for the focus child |
|  | assets.startDate | Property Start Date | Eligibility Record - Child Income and Property - Property Information | Add new property for the focus child |
|  | assets.amount | Property Current Value | Eligibility Record - Child Income and Property - Property Information | Add new property for the focus child |
| Placement Authority | placemtAuthCode | Placement Authority | Placement Information - Removals - Legal Authority | SOC 158A Eligibility Screen: Mapped to the Legal authority value on the removal record |
|  | beginDate | Placement Authority Start Date | Placement Information - Removals - Legal Authority | SOC 158A Eligibility Screen: Mapped to the Legal authority value on the removal record |
| Placement | placemtRelshp | Placement Relationship | Placement Information - Child Locations - Rates | Child Location record - placement relationship |
|  | type | Placement Type | Placement Information - Child Locations - Rates | Child Location record - placement type |
|  | begDate | Placement Start Date | Placement Information - Child Locations - Rates | Child Location record - placement start date |
|  | org.resourceName | Placement Name | Placement Information - Child Locations - Rates | Child Location record - placement Name |
|  | org.payee | Payee Name | Eligibility Record - Placement/Rates | If the placement provider has an oversight agency (determined by the operated by field in Resource Management), Payee name is pulled from the operated by agency |
|  | org.addr | Payee Mailing Address | Eligibility Record - Placement/Rates | If the placement provider has an oversight agency (determined by the operated by field in Resource Management), Payee name is pulled from the operated by agency |
| Kingap | legalGuardian | Name of Legal Guardian | Eligibility Record - Kin-GAP Information - Kin-Gap Information Details | Name of the legal guardian added as a role on the case |
|  | relshpTypeCode | Relationship to Child | Eligibility Record - Kin-GAP Information - Kin-Gap Information Details | Relationship to the child from the legal guardian's person profile |
|  | addr | Payee Mailing Address, Payee Physical Address | Eligibility Record - Kin-GAP Information - Kin-Gap Information Details | Legal Guardian's (role on case) Residence Address and Mailing Address |
|  | addr.stateCode | Payee Mailing Address, Payee Physical Address | Eligibility Record - Kin-GAP Information - Kin-Gap Information Details | Legal Guardian's (role on case) Residence Address and Mailing Address |
|  | addr.county | Payee Mailing Address, Payee Physical Address | Eligibility Record - Kin-GAP Information - Kin-Gap Information Details | Legal Guardian's (role on case) Residence Address and Mailing Address |
| Court Info | placemtAuthCode | Placement Authority | Placement Information - Removals - Legal Authority | SOC 158A Eligibility Screen: Mapped to the Legal authority value on the removal record |
|  | beginDate | Placement Authority Start Date | Placement Information - Removals - Legal Authority | SOC 158A Eligibility Screen: Mapped to the Legal authority value on the removal record |
| Extended Foster Care | SOC161Date | Date SOC 161 Signed | Eligibility Record - Extended Foster Care Information - SOC 161 | Eligibility Record SOC 161 |
|  | partptnReq | Participation Activities | Eligibility Record - Extended Foster Care Information - SOC 161 | Eligibility Record SOC 161 |
| AAP: Adoption Assitance |  |  |  | No fields are required, The AAP 2 must be in a final status then this API will be triggered |
| AAP: Case Link | addr not found | Address of Adoptive Parent | Prospective Adoptive Parent | To submit for Case Link, the FC 8, AAP 4, and AAP 2 must be in final status. The Prospective Adoptive Parent must have a mailing address and residential address |
