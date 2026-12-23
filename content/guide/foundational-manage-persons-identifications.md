---
id: "foundational-manage-persons-identifications"
kind: "guide"
title: "Foundational - Manage Persons - Identifications"
updated: "2026-11-18"
categories: ["Foundational > Persons > Manage Persons"]
url: "https://static-cwds-io.s3.us-west-1.amazonaws.com/uploads/portals/implementation/Quick+Access/CWS-CARES+V1/Quick+Guides/Foundational/Persons/Manage+Persons/Foundational+-+Manage+Persons+-+Identifications+-+Updated+11.18.2026.docx"
---

## Identifications

In this lesson you will learn how to create, view, and edit Identification records for a Person in CWS-CARES.

## Create New Identification Record

To create an Identifications record, (for State ID- see section below) follow these steps:

**STEP 1:** On the left navigation panel within the **Person** record, click the **Identification Information** tab then the **Identifications** subtab.

**STEP 2:** On the **Identifications** section, click the **New** button.

**STEP 3:** Complete the following mandatory fields in the **Identification Information** section:

- Identifier Type
- Identifier Value

**STEP 4:** Click the **Save** button.

## Create State ID Identification Record

To add new State ID Identification Information, follow these steps:

**STEP 1:** Click the **New** button in the **Identifications** section.

**STEP 2:** On the New Identification page, in the **Identification Information** section, complete the following mandatory fields.

- **Identifier Type:** Select **State ID**
- ID Start Date

**STEP 3:** On the **State ID Information** section**,** complete the following mandatory fields:

- Serial Number
- Assistance Unit
- Person Number
- Aid Code

**STEP 4:** Click the **Save** button.

**Note:**

- County Code, Serial Number, Assistance Unit, Person Number and Aid code value are combined to form a State ID.
- Start Date of State ID should be earlier than or same as Start Date of active Aid Code.
- End Date of State ID must be later than or same as associated Aid Code end date.
- User is not allowed to input future date for Start Date, but future date is allowed for End Date.
- Only one State ID can be active in a county.
- County, Serial Number, and Person Number fields will be read only after they are saved.
- State ID record will not be editable after it reaches end date.
- If user creates or edits State ID and attempts to link aid code record, the system will allow the user to select only active aid code record which does not have end date or has future end date (Aid code records created by CalSAWS may have future end date).
- If multiple active CalSAWS aid code records exist, user will be able to select only the ongoing Aid Code (the record with latest start date will be considered as ongoing Aid Code).
- If user attempts to end date a State ID, the system will allow the user to enter the End Date even if associated Aid Code record is not end dated.
- If user attempts to create a subsequent State ID, the Start Date must be one day later than the End Date of the previous State ID.

## View/Edit Identification Records

To view or edit an Identifications record, follow these steps:

**STEP 1:** On the **Identifications** section, click the **Identification ID** link or click the **dropdown arrow** to the right then click **Edit.**

**NOTE:** If updates are made, click the **Save** button to record your changes.
