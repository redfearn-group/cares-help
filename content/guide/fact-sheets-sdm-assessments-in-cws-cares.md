---
id: "fact-sheets-sdm-assessments-in-cws-cares"
kind: "guide"
title: "Fact Sheets - SDM Assessments in CWS-CARES"
updated: "2026-12-15"
categories: ["Foundational > Fact Sheets"]
url: "https://static-cwds-io.s3.us-west-1.amazonaws.com/uploads/portals/implementation/Quick+Access/CWS-CARES+V1/Quick+Guides/Foundational/Fact+Sheets/SDM+Assessments+in+CWS-CARES+Fact+Sheet+-+ACC.pdf"
---

SDM Assessments in CWS-CARES

Understanding the business rules that determine when SDM assessments can be initiated in CWS-CARES.

SDM Assessment Business Rules

Before a worker can initiate an SDM assessment, CWS-CARES checks the business rules tied to that assessment's unit of work (e.g. screening, referral, case management). If a rule is not met, the worker receives an error message. This fact sheet lists what must be in place for each SDM assessment and the error message the worker will see if it is not.

Business Rules

Units of Work

A unit of work is the part of CWS- CARES where an SDM assessment is initiated. For example:

Screening

Referral

Case Management

Are the instructions the system follows to help ensure information is complete, consistent, and handled correctly. They may check that required information is entered, show a message when something needs attention, or fill in a value automatically based on other information.

Rules for all SDM Assessments

One rule applies to every SDM assessment: the worker must have an active office and/or unit membership. Without it, the worker receives an error message when clicking New on the related list. Error messages appear in a red banner, like the example below.

Example: an error banner at the top of the New Assessments window. Page 2 and 3 lists messages and how to fix it.

When to contact the Help Desk

It may be a system issue if: • Everything listed for the assessment is in place, but you still can’t start it

- An assessment you expect isn’t available • You see an error message that isn’t on this sheet

Include the Referral or Case ID, the assessment you tried, and a screenshot of the message.

Last Updated: December 2026 Page 1 of 3

Fact Sheet: SDM Assessment in CWS-CARES

What Must Be in Place for Each Assessment

Each assessment below has its own requirements.

Assessment Where you start What must be in place

SDM Hotline Assessment Screening T he Screening Name must be entered before you cli

ck New . I n Case Management, the selected Primary and A

dditional Client(s) must also have a relationship d efined with the Focus Child.

SDM Risk Assessment Referral The Referral’s related Allegations must have an Allegation Conclusion.

SDM Congregate Care Safety Assessment

Referral Case Management

An active Child Location record must exist with an Organization where Placement Category = Congregate Care.

Case Management T he Service Component must be Family R

SDM Reunification Reassessment

eunification. T he selected Focus Child, and any Additional Clients w

ith the Role of Focus Child, must have an active R emoval episode. E veryone selected as Focus Child(ren), Primary C

aregiver, or Additional Clients must have a Date of B irth on their Person record.\* T he selected Primary and Additional Client(s) must

have a relationship defined with the Focus Child.

SDM Risk Assessment Referral Case Management

Same rules as SDM Reunification Reassessment except: S ervice Component must be Family Maintenance N

o-placement or Family Maintenance Post -placement

T he Focus Child does not need to be in an active Removal episode This requires the Service Component to be either Family Maintenance No-placement or Family Maintenance Post Placement.

A n active Child Location record with a Primary S

ubstitute Care Provider a dded.

SDM Substitute Care Provider Safety Assessment

Not listed? Assessments not listed here only require the general rule above.

\*A Date of Birth is required for assessment creation. If the exact date is unknown, enter an approximate Date of Birth based on the best information available.

Last Updated: December 2026 Page 2 of 3

Fact Sheet: SDM Assessment in CWS-CARES

Got an Error Message? Here’s What It Means

These messages are expected system behavior: a requirement isn’t met yet. Fix the item listed, then click New again.

If you see… Assessment and reason To fix it

Any assessment: you aren’t assigned to an active office or unit.

Ask your supervisor or County Administrator to confirm your office and unit membership.

“You do not have access to initiate an SDM Assessment. You must be aligned to an active office and/or unit.”

Enter the Screening Name, then click New.

Hotline: the Screening has no name.

“Screening Name is required in order to create the SDM Hotline Assessment.”

“Allegations must be concluded prior to creating a Risk Assessment”

Risk: an allegation on the Referral has no conclusion.

Add an Allegation Conclusion to each allegation.

“There is not an active placement with a Congregate Care facility.”

Congregate Care Safety: no active Child Location with a Congregate Care organization.

Check that the child’s current placement is an active Child Location with a Congregate Care organization.

“There is not an active placement with a Substitute Care Provider.”

Add the Primary Substitute Care Provider to the active Child Location.

SDM Substitute Care Provider Safety Assessment: the active Child Location has no Primary Substitute Care Provider.

This assessment is only available for Family Reunification cases.

Reunification: the case’s Service Component isn’t Family Reunification.

“This case does not meet the criteria for this type of assessment. The Service Component must be Family Reunification.”

Reunification: a listed child has no active Removal episode.

Check the Removal episode for each child listed.

“This case does not meet the criteria for this type of assessment because the following Focus Child(ren) are not in an active Removal episode: <Person 1 Name>, <Person 2 Name>, etc.”

Reunification: a selected person has no Date of Birth.

Add the Date of Birth to that person’s record.

“<Person Name> does not have their Date of Birth documented on their Person record. Their Date of Birth is required in order to cr create this type of assessment in SDM.”

Add the relationship between each listed person and the Focus Child.

SDM Risk Reassessment or SDM Reunification Reassessment : a listed person has no relationship to the Focus Child.

“The following Assessment Person’s do not have a relationship defined with the Focus Child. You must add their relationship(s) prior to initiating this type of assessment: <Person 1 Name>, <Person 2 Name>, etc.”

Last Updated: December 2026 Page 3 of 3
