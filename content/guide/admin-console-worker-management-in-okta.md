---
id: "admin-console-worker-management-in-okta"
kind: "guide"
title: "Admin Console - Worker Management in Okta"
updated: "2026-06-17"
categories: ["Admin Console"]
url: "https://static-cwds-io.s3.us-west-1.amazonaws.com/uploads/portals/implementation/Quick+Access/CWS-CARES+V1/Quick+Guides/Admin+Console/Admin+Console+-+Worker+Management+in+Okta+-+Updated+06.17.2026.docx"
---

## Worker Management in Okta

As a County Administrator, you are responsible for managing user access to CWS-CARES through Okta. Okta is a secure Single Sign-On (SSO) solution that manages user identities and access permissions.

In CWS-CARES, Administrators can create new user accounts, update user profile information, assign access to the appropriate CWS-CARES environment, and reset passwords for users in dedicated counties.

### Create a New User

To manage a user in CWS-CARES and assign the appropriate worker permissions, the Administrator must first create the new user profile in Okta.

**NOTE:** Caregiver/RFA Applicant and CBO (Service Provider) accounts are not created or managed within OKTA.

To create a new user in Okta, follow these steps:

**STEP 1:** Click the **Admin** button on the upper right corner of the **CWS-CARES Dashboard**.

**STEP 2:** Click the **Send me an email** button and enter the **verification code** that is sent to the admin account email address. This will elevate the permissions to be able to create new users.

**STEP 3:** Select the **Directory** tab, then the **People** subtab from the left navigation menu.

**STEP 4:** Enter the new user’s name or email address in the **Search** field to ensure the user is not already provisioned.

**NOTE**: If the user already exists in the People page, then the provisioning process is not needed. Select the username link and skip to the Edit a User Profile lesson for instructions. If the user does not yet exist, continue to the next step.

**STEP 5:** Click the **Add person** button.

**STEP 6:** Complete the fields on the **Add Person** pop-up:

- First Name
- Last Name
- Username: Enter a fictitious email address. (i.e. name@nomail.otsi.ca.gov)
  - The username should be all lower-case characters
- Primary Email
- Groups: Type a group that you administer, then select the option from the picklist.
  - A County Administrator will only be able to select a group they administer.
  - For counties with 2 words (i.e., Los Angeles), start by typing the first two letters, then choose an option from the picklist.
- CARES User From: Select the user’s County from the picklist.
- Activation: Defaults to **Activate Now**. Change to **Activate Later.**

**STEP 7:** Click the **Save** button.

### Update a User Profile

To edit a user profile to enter the workers’ information and provision environment access, follow these steps:

**STEP 1:** Enter the **person’s name, person’s email,** or **person’s username** in the **search** field.

**STEP 2:** Click the **Search** button (magnifying glass symbol to the right of search bar).

The results section below will display the user that was just created, along with other accounts with related attributes (i.e. same First and Last name).

**STEP 3:** Under the **Person & username** column, select the person’s **name** which displays as a hyperlink.

**STEP 4:** Check the **User Status**.

- If the user is **Staged** or **Active**, continue to the next step.
- If the User is **Deactivated** or **Suspended**, select the **Activate** button to activate the user.
- If the user is **Suspended**, then you must next select the **Unlock Account** button.

**STEP 5:** Click the **Profile** tab and then select the **Edit** button on the **Attributes** form.

**STEP 6:** Enter all known information on the **Attributes** form.

**STEP 7:** (Integrated Counties with SSO Only) Enter the **Object ID** followed by the county’s domain in the **County SSO Identifier** field (i.e. XXXXXXXXXX@examplecountyname.gov).

**NOTE**: The **Object ID** is a unique identifier tied to the user’s county identity system and is provided by the county’s technical team. It must match exactly and may be a 5–16-character alphanumeric value. If entered inaccurately, users cannot log in.

**STEP 8:** Select **CARES Staff** from the **CWS-CARES ProdSim** picklist to grant the user staff access to the environment.

**STEP 9:** Click the **Save** button.

**NOTE:** Once this step is complete, dedicated county users who are not using SSO will receive an activation email to set up their password.

### Reset User Password [Dedicated Counties Only]

Only Dedicated Counties who are not using SSO will be able to reset passwords in CWS-CARES. Integrated Counties with SSO will need to refer to their systems team for assistance with passwords.

**NOTE**: The user would have had to activate their account and set up the password to reset it.

To reset a password for a user in a dedicated county, follow these steps:

**STEP 1:** Enter the **person’s name, email, or username** in the **search** field and then click the **Search** button.

**STEP 2:** Under the **Person & Username** column, click on the name of the user link.

**STEP 3:** Select the **Reset or Remove Password** button in the users profile page.

**STEP 4:** Select the **Send a reset password email** radio button and then click the **Reset password** button.

**NOTE:**

- The email will be sent to the user’s primary email.
- If the user has an Okta-sourced password, it is automatically reset.
- If the user has a AD or LDAP password, it is not reset until the user clicks the link in the email. The link expires in 1 hour.
