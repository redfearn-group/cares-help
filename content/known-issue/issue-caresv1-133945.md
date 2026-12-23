---
id: "issue-caresv1-133945"
kind: "known-issue"
title: "Remove the requirement for the Parent’s address in the Home of Removal API"
updated: "2026-12-21"
categories: ["Eligibility"]
url: "https://static-cwds-io.s3.us-west-1.amazonaws.com/uploads/portals/implementation/Quick+Access/CWS-CARES+V1/Interim+Guidance+Desk+Guides/CWS-CARES+Interim+Workaround+Guidance+Index.xlsx"
---

**What is happening**

Documenting Home of Removal information to support federal eligibility determinations.

The information for the Home of Removal will not send to CalSAWS if one or both parents don’t have an address. The Home of Removal information is provided to help the CalSAWS Eligibility Worker complete a determination of Federal eligibility.

**What to do**

Option 1: Add in placeholder data for the Parent’s Residence Address (API will succeed so other data can go through)

1. Go to the Person profile of the parent that we are adding to the home of removal

2. Within the Contact Information Accordion, click on the address left navigation.

3. Create a new address of type = Residence.

4. In Address Line 1, type in enter the value UNKNOWN and zip code 00000 if required.

5. Next, put in your county and city

6. Ensure that you do not select a suggested address that overrides what was put in Address line 1.

7. Click on Save on the address record

8. You can verify the population of the address in the home of removal screen in the eligibility record

9. Click submit data to CalSAWS to send the information now. If you skip this step, the data will go in the overnight batch.

Option 2: If the user’s county process is to not add an address for unhoused parent or parents with current address unknown, the CARES Eligibility Resource can skip entering these details but will need to manually provide the information regarding Home of Removal persons and their income and property to CalSAWS.

If you do not add the residence address for the parent, the Home of Removal API will not go through to CalSAWS. You will see this when you have submitted data to CalSAWS and are reviewing the transactions in the “Transactions – To CalSAWS” Screen.

1. Verify what information is needed to share with the CalSAWS worker by reviewing the home of removal screen on the eligibility record.

2. Manually communicate information about the parent by reaching out to the CalSAWS eligibility resource (contact information in eligibility summary screen)

3. Once an address is known for the parent, add the residence address in the person profile and the transaction should successfully send through once you have clicked Submit Data to CalSAWS.

**Planned fix release:** 1.2.0
