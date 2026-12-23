---
id: "fced-connectivity-practice-guide"
kind: "practice"
title: "FCED Connectivity - Practice Guide"
updated: "2026-11-12"
categories: []
url: "https://static-cwds-io.s3.us-west-1.amazonaws.com/uploads/portals/implementation/Quick+Access/CWS-CARES+V1/Supplemental+Training/Practice+Guides/FCED+Connectivity+-+Practice+Guide+-+Updated+11.12.2026.docx"
---

## FCED Connectivity Demonstration - Practice Guide

The Foster Care Eligibility and Determination Training is an instructor-led, scenario-based demonstration that prepares participants to perform key actions and business processes using data and scenarios that reflect production conditions. This training phase provides participants with both functional knowledge and hands-on experience to support their readiness.

The Foster Care Eligibility and Determination (FCED) module supports the determination of eligibility to foster care funding and Medi-Cal programs in California. California Statewide Automated Welfare System (CalSAWS) is the system in which the actual determination of Eligibility resides.

### Lesson 1: Review Activity/Course Summary

#### Course Summary

This course will cover the areas of CWS-CARES functionality related to Foster Care Eligibility and Determination functionality. This includes components designed to support the collection and communication of information necessary for the determination and redetermination of Eligibility for children in Foster Care, Kin-Gap, Non-Related Legal Guardianships and Alternative Care settings.

**Disclaimer:** The Foster Care Eligibility Determination functionality is presently functioning in the Prod Sim environment, however, connectivity with CalSAWS is limited in the 104-training environment, therefore, there will likely be error messages during the demo. This is known and will not be the issue when Go Live happens.

This demonstration is intended to showcase the Functionality to submit directly to CalSAWS for the Foster Care Eligibility Determination (FCED) section of CARES. The answers used in the demo may not reflect how questions would be answered in practice. Please follow your county’s guidelines and directives regarding data entry details. We encourage you to explore FCED in Prod Sim thoroughly to ensure you are familiar with the information available. Today is a demonstration only and you do not need to follow along in CARES at this time.

### Lesson 2: Eligibility Determination

#### Scenario Narrative

After the child is placed, a CARES Eligibility Resource is assigned to the case and begins the eligibility process. Submitting data to CalSAWS will initiate a Case Link being created for collaboration between CARES and CalSAWS. The worker can then enter placement rate information for the focus child. Depending on county practice, supervisor approval may be required before rate information is sent to CalSAWS.

The CARES Eligibility Resource then reviews and verifies information needed to determine foster care eligibility. Data from the child's case and person record is shared with CalSAWS through the SOC 158A and FC 2. Additional income, property, and home removal information is entered as needed. The SOC 158A and FC 2 are then generated and signed according to county procedures.

Once CalSAWS receives the required information and approves the eligibility determination, the child becomes eligible for foster care funding.

#### Reviewing and updating Eligibility Records in CARES

After a Child Location record is completed, CARES automatically creates an Eligibility record. The Eligibility process determines whether a child qualifies for foster care funding, including emergency placements with relatives or non-relative extended family members before Resource Family Approval.

The Eligibility Resource worker responds to the reminder prompt and is taken to the child's Eligibility record, which is prepopulated with available information from CARES source records (such as the Person Profile, Case Record, Screening Record, and Child Location).

**STEP 1:** On the **Case** page, select the **Placement Information** tab and then the **Eligibility** subtab.

**STEP 2:** On the **Eligibility** section, click the **Eligibility ID** link.

**NOTE:** The initial **Eligibility Record** is created when the **Child Location** (Placement Record) is completed in CWS-CARES.

#### Review/Update Eligibility Record

Provide a brief overview of the left navigation panel in the Eligibility Record.

**STEP 1:** On the **Eligibility** page, review and update the **Eligibility Record** as needed. Important subtabs to review in the left navigation panel include:

- Details
- Placement/Rates
- Child Income & Property
- **Foster Care Eligibility Request Information** (SOC 158A and FC 2)
- **Child Support Eligibility Request Information** (CW51)
- **Medi-Cal Eligibility Request Information** (MC250)
- **Extended Foster Care Information** (for Non-Minor Dependents)  (SOC 161, SOC 157A, FC 2 NM)
- **Kin-GAP Information** (for relative legal guardians) (Kin-GAP Information Details, SOC 369, SOC 369A)
- **Communications & Transactions** (To CalSAWS and From CalSAWS)
- **Review CalSAWS Data** (Person Profile information, Payee and Placement information.
- **Assignments** (This shows all people assigned in CARES to this case)

#### Verifying information in the Eligibility Record

Check the information for accuracy, particularly in the **Mandatory Child Eligibility Request Information** section of the Details page. Most of the information on this page populates from other areas in CARES.

Check the information for accuracy, particularly in the **Mandatory Child Eligibility Request Information** section, which is on the **Details** page. Most of the information on this page populates from other areas in CARES. (add where to direct people to update the info)

If this information is wrong or missing, entries/corrections need to occur within the other areas of the system from which that information is populating.

**STEP 1:** Continuing on the **Eligibility** record, select the **Details** tab on the left navigation panel.

**STEP 2:** Once you are in the **Details** page, review the Mandatory Child Eligibility request Information section.

**NOTE:**

- The **CalSAWS Case ID** and the **Payment County** will populate on the Eligibility highlights panel when the link is established.
- Additional information captured on the Eligibility Record will wait in queue. If the user tries to click the Submit Data to CalSAWS button again before the Case Link is complete, it may create an error notification. Wait until the link is established to submit any additional information.
- The submission will enter a queue until the case link is established, which can take several days.

### Lesson 3: Rates

#### Location of Rates in Placement Records

**STEP 1:** Continuing on the Eligibility page, select the **Placement/Rates** tab on the left navigation panel.

**STEP 2:** In the **Placement/Rates** section, select the **Placement Name** hyperlink.

**STEP 3:** Select the **Rates** tab on the left navigation panel.

**STEP 4:** In the **Rate Requested** section, select the **New** button.

**STEP 5:** In the **Rate Information** section:

**Note:** we will just be showing the various dropdowns in this area for now. Please note that an On Going rate must be entered before an Additional Rate or an Incidental Rate can be added.

- **Rate Category:** User selected picklist (**Additional, Incidental, and Ongoing**)
- Rate Type:

**Note:** This picklist is determined by what is selected in the Rate Category.

**Additional - Rate Types:** Additional, ETR, Infant Supplement, and Specialized Care Increment (SCI)

**Incidental - Rate Types:** Back to School Allowance, Clothing Allowance, Expectant Parent Payment, FC Incidental Payment, Funeral Costs, and Rate Patch.

**Ongoing - Rate Types:** Such as, Dual Agency - RC-California Early Start Intervention (P1), Dual Agency - RC-Lanterman Developmental Disability (P2), Innovative Model of Care (IMC), ISFO – ISFC – Family Only, Non-Standard, Regional Center Vendorized, and Standard State Rate

**Note**: Depending on which Rate Type is chosen, additional fields may occur.

- **Frequency:** User selected picklist (Daily, Monthly, and Weekly).
- **Rate Start Date:** User created

**STEP 6:** In the **CARES Approval Workflow Information** section:

- **CWS-CARES Approval Workflow Needed?** field, select the **No-Rate ready to be s**
- **ent to CalSAWS** radio button.

**NOTE**:

- Counties who use this workflow may differ in their business practice regarding which rates this is used for. When using the CWS-CARES approval workflow, the rate will not be added to the Rate Requested section on the Eligibility Record or sent to CalSAWS until the supervisor approves the rate. If the CWS-CARES approval workflow is not used, the rates will be considered approved and automatically added to the Rate Requested section on the Eligibility Record.
- If the approval workflow is used, select the **Yes** option which will show additional fields. Select an option from the **Approval Supervisor** picklist menu and click the **Save** button.
- If the approval workflow will not be used, select the **No – Rate ready to be sent to CalSAWS** option and click the **Save** button.

#### Entering and Requesting Placement Rates

**STEP 1:** Continuing on the Eligibility page, and in the **Placement/Rates** tab .

**STEP 2:** In the **Placement/Rates** section, select the **Placement Name** hyperlink.

**STEP 3:** Select the **Rates** tab on the left navigation panel.

**STEP 4:** In the **Rate Requested** section, select the **New** button.

**STEP 5:** In the **Rate Information** section:

- **Rate Category:** Select **Ongoing**
- **Rate Type:** Select **State Standard Rate**
- **Rate Subtype:** Select **Level of Care**
- **LOC Type:** Select **Basic Level Rate**
- **Frequency:** Select **Monthly**
- **Rate Start Date:** Select today’s date

**NOTE:**

- The options in the **Rate Type** field are dependent upon the selection made in the **Rate Category** field.
- Additional fields may dynamically populate based on the selection in the **Rate Subtype** field. For example, if **State Standard Rate** is selected as the **Rate Type** and **Level of Care** for the **Rate Subtype**, the **LOC Type** field will display.

**STEP 6:** In the **CARES Approval Workflow Information** section:

- **Use CARES Approval Workflow? Yes and No – Rate ready to be sent to CalSAWs radio buttons.** Select **No**

**STEP 7:** Click the **Save** button.

**STEP 8:** Close the **Rate** and return to the **Child Location** page

#### Incidental Rates

**STEP 1:** Continuing in the **Rates** tab on the left navigation panel.

**STEP 2:** In the **Rate Requested** section, select the **New** button.

**STEP 3:** In the **Rate Information** section:

- **Rate Category:** Select **Incidental**
- **Rate Type:** Select **Clothing Allowance**
- **Rate Subtype:** Select **Clothing Allowance Initial**
- **Rate Amount:** User created enter **$500**
- **Frequency:** Select **Monthly**
- **Rate Start Date:** Select today’s date
- **Rate End Date:** Select today’s date

**STEP 4:** In the **CARES Approval Workflow Information** section:

- **Use CARES Approval Workflow? Yes and No – Rate ready to be sent to CalSAWs radio buttons.** Select **No**

**STEP 5:** Click the **Save** button.

**STEP 6:** Close the **Rate** and return to the **Child Location** page

#### Additional Rates

**STEP 1:** Continuing in the **Rates** tab on the left navigation panel.

**STEP 2:** In the **Rate Requested** section, select the **New** button.

**STEP 3:** In the **Rate Information** section:

- **Rate Category:** Select **Additional**
- **Rate Type:** Select **Specialized Care Increment (SCI)**
- **Rate Subtype:** Select **Social Worker Authorized**
- **Rate Amount:** User created enter **$500**
- **Frequency:** Select **Monthly**
- **Rate Start Date:** Select today’s date

**STEP 4:** In the **CARES Approval Workflow Information** section:

- **Use CARES Approval Workflow? Yes and No – Rate ready to be sent to CalSAWs radio buttons.** Select **No**

**STEP 5:** Click the **Save** button.

**STEP 6:** Close the **Rate** and **Child Locations** pages to navigate back to the **Eligibility** page.

#### Placement / Rates Page in the Eligibility Record

**STEP 1:** On the **Eligibility** page select the **Placement/Rates** tab in the left navigation panel.

The **Placement/Rates** page will populate.

**STEP 2: Review** the following sections to verify that the information is accurate:

- Placement/Rates
- Placement Information
- Payee Information
- Primary Substitute Care Provider Information
- Infant Supplemental Rate Information
- Rates Requested

### Lesson 4: Eligibility Information

#### Complete SOC 158A (Foster Child’s Data Record and AFDC-FC Certification)

To complete the SOC 158A in CWS-CARES, follow these steps:

**STEP 1:** Continuing on the **Eligibility** page

Within the **Eligibility** record, click the **Foster Care Eligibility Request Information** tab, if necessary, then click on the **SOC 158A** subtab on the left navigation panel.

**NOTE:** Clicking on the word in the navigation panel, not just the pulldown caret, will default to the **SOC 158A** selection.

The page will display the following sections:

- Assignment Data
- Case Data
- Removal Data
- Court Data
- Placement Data
- Inter-County Transfer Data
- Case Plan Data
- Adoption Data
- ICPC Data

**NOTE:** Most of the information contained in these sections is populated from other areas within CWS-CARES, such as **Court Data** and **Placement Data**.

**STEP 2:** On the **Removal Data** section, select an option from the **Family Structure** (Married Couple)

**STEP 3:** Click **Save** if any changes are made.

**STEP 4: S**croll up to the top and click the **Submit Data to CalSAWS** button on the upper right-hand corner.

**NOTE:** If a case link is already established, the **CalSAWS Case ID** will populate on the Eligibility record. The case link will not display in the training environment and you will receive a red error banner at the top.

#### FC 2 Statement of Facts Supporting Eligibility for AFDC-FC (Foster Care)

**STEP 1:** Within the **Eligibility** record, click the **Foster Care Eligibility Request Information** tab, if necessary, then click on the **FC 2** subtab on the left navigation panel.

**STEP 2:** On the **Child Information** section, complete the following:

- **Reason worker is completing form for the Parent/Legal Guardian**: Select **Not available**.

**STEP 3:** Complete the **Deprivation – Initial Intake Only** section:

- **Would the services case file support a determination that the parent or relative from whom removed had minimal income and resources and that the child probably would have been eligible for public assistance in the month of removal?:** Select **Yes**
- **Are the mother and father living together at the Time of Removal?:** Select **Yes**
- **Has the child lived with the parent or relative from whom removed within the last six months? (Eligibility):** Select **Yes**

**STEP 4:** Click the **Save** button.

**STEP 5:** On the **Eligibility Record**, scroll up to the top and click the **Submit Data to CalSAWS** button on the upper right-hand corner.

#### Complete the CW51 Child Support: Good Cause Claim for Non-cooperation

**STEP 1:** Within the **Eligibility** record, click the **Child Support Eligibility Request Information** tab in the left navigation panel.

**NOTE:** The page will default to the **CW 51** subtab.

**STEP 2:** On the **Parent 1 Referred to Child Support**, complete the following:

- **Name of Parent**: Select the mother from the picklist

**STEP 3:** Complete the **Claim Determination – County Use Only** section:

- **Is there Good Cause?** Select **Yes-Do Not Refer for Child Support**
- **Reason for Good Cause**: Select **Parents' annual income is less than $100,000 or 400% of the federal poverty level**
- **Date of Determination:** Select **today’s date**

**STEP 4:** Complete the **Parent 2 Referred to Child Support**:

- **Name of Parent**: Select the father from the picklist

**STEP 5: Complete the Claim Determination – County Use Only** section**:**

- **Is there Good Cause?** Select **Yes-Do Not Refer for Child Support**
- **Reason for Good Cause**: Select **Parents' annual income is less than $100,000 or 400% of the federal poverty level**
- **Date of Determination:** Select **today’s date**

**NOTE:**

- If you select both parents, different selections can be made under each parent.
- Depending on the selections made, additional fields display.

**STEP 6:** Click the **Save** button.

**STEP 7:** On the **Eligibility Record**, scroll up to the top and click the **Submit Data to CalSAWS** button on the upper right-hand corner.

### Lesson 5: Documents

#### Managing Documents in the Eligibility Record

#### Generate SOC 158A and Upload the Signed Document

**STEP 1:** Within the **Eligibility** record page, click the **drop arrow to the right of the eSign** button and select **Generate Document** from the picklist.

The **Generate Document** window will display.

**STEP 2:** On the **Document Type** field select **SOC 158A**.

**STEP 3:** After selecting the document, the **Select a Date** field will display. Auto populated.

**STEP 4:** Click the **Generate** button.

**STEP 5:** To view the generated document, click the **Documents** tab on the left navigation panel.

**STEP 6:** On the **Document List** section, select the **dropdown arrow next to the SOC 158A** document.

- **NOTE**: A menu displays which allows you to perform the following functions: **Delete, Download, Print, Rename Document, Update Category & Type**, **Update Status**, **Upload New Version,** and **View**.

**STEP 7**: Select **Download** from the dropdown to open the document to view.

**Note:** Step 8 will be covered for the purpose of the demo. These steps may or may not be necessary based on your county’s software options.

**STEP 8**: Select **Print** from the dropdown to print and sign the document.

**STEP 9**: Select **Upload New Version** from the dropdown next to the 158A to upload the new signed version of the document.

- In the **Upload Version** section:
  - Document Status: Final
  - **Description:** User created text

**Note**: For the FCED interface, the description is not important. However, making sure the file name is explicit is helpful to the CalSAWS user (i.e., Ex: SOC158A11.12.26-signed)

  - **Upload Files:** Select file from your computer
  - Save

**STEP 10**: Select **Update Status** from the dropdown.

**STEP 11:** On the **Update Document Status** pop up, for **Document Status**, select **Final**.

**NOTE:** If the form is going to be submitted to CalSAWS, it needs to be in **Final** status.

### Lesson 6: Placement Information and Changes

#### Documenting a Placement Change

**STEP 1:** Continuing in the Eligibility page, select the **Placement/Rates** tab on the left navigation panel.

**STEP 2:** In the **Placement/Rates** section, select the **Placement Name** hyperlink.

**STEP 3:** Click on the **End Placement** button in the upper right corner**.**

**STEP 4:** On the **End Placement Details** page, in the **Current Placement End Details** section, select **Placement Change** in the **Select End Current Placement Reason** field.

**STEP 5:** Select **Child’s Behavior in** the **Reason for Placement Change.**

**STEP 6: Enter today’s date in** the **End Date (Eligibility)** date, and then select **Save & Proceed**.

**STEP 7:** Exit back to the main case page

**NOTE:** This information will populate to the Eligibility Record and should be shared with CalSAWS. If the CARES worker does not click send data, this inforrmation will automatically be sent to CalSAWS in the overnight batch.

**STEP 8:** From the Main **Case** page, navigate to and select the **Placement Information** tab. Then click the **Placement Search** subtab on the left navigation panel.

**STEP 9:** Complete the following on the **Placement Search**:

- **Placement Category:** Select **Resource Family Home.**

**STEP 10:** Click the **Search** button.

**STEP 11:** Click the Check box next to the location name of the preferred placement.

**STEP 12:** Click the **New Child** Location button.

**STEP 13:** On the **New Child Location** page, select the **Placement r**adio button and select **Next** in the bottom right-hand corner.

**STEP 14:** On the **Placement Information** section, complete the following:

- **Home/Facility Name** – Auto-populated
- **Start Date:** Enter the date of the Placement.
- **Placement Relationship**: Select **Non-Relative**.

**STEP 15:** Scroll down to **Provider Information** section and complete the following:

- **Primary Substitute Care Provider**: Select the Primary Substitute Care Provider’s Name from the picklist.

**STEP 16:** Scroll down to **Additional Placement Details** section and complete the following:

- **Are All Siblings Placed Together?**: Select **N/A, only child placed.**

**STEP 17: Scroll** down and click **Save**.

**Recording Absences**

**STEP 1:** Within the **Child Location** record, click the **Absences** tab on the left navigation panel.

**STEP 2:** On the **Absences** section, click the **New** button

**STEP 3:** On the **New Absence** record, select the **Unplanned** radio button then click the **Next** button.

**STEP 4:** Complete the following mandatory fields on the **Child Location Information** section, as well as any other relevant fields:

- **Start Date and Time**: Select yesterday’s date (to successfully save the record)
- **Reason for Absence**: Select **Unauthorized Absence from Placement** (**UAP)**
- **Was the last known physical location the placement?:** Click the **yes** radio button.

**NOTE**: Depending on the Reason for the Absence, additional mandatory sections and fields may appear.

**STEP 5:** On the **Absence Narrative** section, complete the **Absence Narrative** field

**STEP 6:** Click the **Save** button.

**NOTE**: When the absent Child is located, go back into the Unplanned Absence Record and Enter the End Date and Click Save again.

**STEP 7:** Click the **X** on the various tabs to navigate back to the Main **Case** page.

#### Sending Absence Communication to CalSAWS

**STEP 1:** Within the main **Case** page, select placement Information tab in the left navigation panel, then select the **Eligibility** subtab.

**STEP 2:** Click the **Eligibility ID** Link

**STEP 3:** Click on the **Send Communication** button in the upper right corner.

**STEP 4:** On the **Create New CalSAWS/Eligibility Communication** section, complete the following:

- **Request for Information Categories:** Select **Hold Request for the Following**
- **Communication Content Field**: Select **Hold payment until further clarification**

**STEP 5:** Click the **Save** button.

### Lesson 7: Communication and Transactions with CalSAWS

#### Communications and Transactions To CalSAWS

To view communications and transactions to CalSAWS, follow these steps:

**STEP 1:** Within the **Eligibility** record, click the **Communication & Transactions** tab then the **To CalSAWS** subtab on the left navigation panel.

**STEP 2:** View the **Communications to CalSAWS** and **Data Transaction to CalSAWS** sections.

#### Communications and Transactions From CalSAWS

To view communications and transactions from CalSAWS, follow these steps:

**STEP 1:** Within the **Eligibility** record, click the **Communication & Transactions** tab then the **From CalSAWS** subtab on the left navigation panel.

**STEP 2:** The information from CalSAWS will display on the **Communications from CalSAWS** and **Data Transaction from CalSAWS** sections.

#### Validate Documents Received from CalSAWS

**NOTE:** When uploading docs, only the following file types can be accepted by CalSAWS: jpg, jpeg, gif, png, tif, or pdf. If the CARES User uploads documents with file types other than these, the CalSAWS user will be unable to view them.

**STEP 1:** Within the **Eligibility** record, click the **Documents** tab on the left navigation panel.

**STEP 2:** On the **Documents from CalSAWS** section (if there are documents available, select the dropdown arrow select **Download**.)

### Lesson 8: Resources

Please refer to the FCED Hub for additional resources and training on eligibility. This site includes Demonstrations, training materials, FAQ’s, and other relevant materials.

CWS-CARES FCED Hub | Child Welfare Digital Services

**Eligibility Quick Guides**

Eligibility - CalSAWS Transaction Error Guide

FCED Transaction Guide - Mandatory Fields

Troubleshooting Common Error Messages in FCED Transactions

**Eligibility Training Videos**

Eligibility_ILT Course_Alternative Care

Eligibility_ILT Course_Foster Care Redetermination

Eligibility_ILT Course_Initial Foster Care Determination

Eligibility_ILT Course_Kin Gap4

Eligibility_ILT Course_NRLG
