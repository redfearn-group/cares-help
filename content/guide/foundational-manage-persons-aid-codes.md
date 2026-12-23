---
id: "foundational-manage-persons-aid-codes"
kind: "guide"
title: "Foundational - Manage Persons - Aid Codes"
updated: "2026-11-04"
categories: ["Foundational > Persons > Manage Persons"]
url: "https://static-cwds-io.s3.us-west-1.amazonaws.com/uploads/portals/implementation/Quick+Access/CWS-CARES+V1/Quick+Guides/Foundational/Persons/Manage+Persons/Foundational+-+Manage+Persons+-+Aid+Codes+-+Updated+11.04.2026.docx"
---

## Aid Codes

In this lesson you will learn how to create, edit and view Aid Codes in a Person Record. The aid codes are necessary to complete a State ID.

## Create Aid Codes

To create an Aid Code, follow these steps:

**STEP 1:** On the left navigation panel within the **Person** record, click the **Identification Information** tab then the **Aid Codes** subtab.

**STEP 2:** On the **Aid Code** section, click the **New** button.

**STEP 3:** On the **Aid Code Information** section, complete the following mandatory fields:

- Aid Code
- Start Date

**STEP 4:** Click the **Save** button.

**NOTE:**

- User is not allowed to input future date for Start Date and End Date.
- Only one manually created aid code may be active at any time (without end date). If a user proceeds to create a new aid code when another aid code is active, system will automatically end date existing aid code with yesterday's date. If the start date of existing aid code is today, then the system will automatically end date existing aid code with today's date as end date.

## View/Edit Aid Codes

To edit or view an Aid Code, follow these steps:

**STEP 1:** On the **Aid Code Information** section, click the **Aid Code ID** link or click the **dropdown arrow** to the right and click **Edit** to view and edit the current information as needed.

**STEP 2:** Click the **Save** button.

**NOTE:**

- Only the end date of the aid code can be edited if it is associated to State ID.
- The end date of the aid code must be less than or equal to associated State ID end date.
- An aid code can be end dated even if associated State ID is not end dated.
- Aid code record will not be editable after it reaches end date.
- Aid codes received from CalSAWS will have creation Type set to 'Auto'. These records will not be editable.
- Aid codes received from CalSAWS may have future end date. If a new aid code is received from CalSAWS, and an active manually created aid code record with no end date already exists with the same aid code value, the system will end date the existing manually created aid code record. System will allow user to create aid code only if the person is not associated to any payment authorization, or if associated to payment authorization, the latest Determination Result must not be Active.
- If multiple aid codes are received from CalSAWS at the same time, the system will consider the aid code which has the latest start date as the ongoing aid code which can be used to associate to a State ID.
