---
id: "issue-caresv1-115374"
kind: "known-issue"
title: "Refinement Story - Person Address start date should not be mandatory (required for data conversion)"
updated: "2026-12-21"
categories: ["Shared Services - Person Profile"]
url: "https://static-cwds-io.s3.us-west-1.amazonaws.com/uploads/portals/implementation/Quick+Access/CWS-CARES+V1/Interim+Guidance+Desk+Guides/CWS-CARES+Interim+Workaround+Guidance+Index.xlsx"
---

**What is happening**

The "Start Date" for an address is required and defaults to the creation date of the record and allows the user to edit the field if a different Start Date is known. In a future release, the Start Date field will be required only for Placement, Absence, and JV140: Legal Mailing Address, and the user will be able to indicate if the Start Date of an address is an approximate date.

**What to do**

If a person's address start date is unknown, record the address and note that the start date is unknown in the address notes. Do not enter today's date as a placeholder.

**Planned fix release:** 1.1.0
