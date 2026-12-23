---
id: "issue-caresv1-115293"
kind: "known-issue"
title: "On a Referral users cannot create Contact Note records with a Start Date/Time before the Screening Date of the linked Screening(s)"
updated: "2026-12-21"
categories: ["Intake - Screening"]
url: "https://static-cwds-io.s3.us-west-1.amazonaws.com/uploads/portals/implementation/Quick+Access/CWS-CARES+V1/Interim+Guidance+Desk+Guides/CWS-CARES+Interim+Workaround+Guidance+Index.xlsx"
---

**What is happening**

In a referral, users will be unable to create a back-dated contact note but after the screening date, and they may be able to create contact notes after the referral has been approved/locked.

**What to do**

This is only to introduce a validation to ensure data quality. If user enters correct dates for when they conduct contacts during the Referral, then this will not be an issue.

**Planned fix release:** 1.2.0
