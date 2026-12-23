---
id: "training-214"
kind: "training-qa"
title: "When cutting and pasting to screening narrative, the text looked normal, but for many people, when the ERRD document was generated there were lots of boxes instead of spaces between words, what causes that?"
updated: "2026-09-08"
categories: ["Screening & Referrals"]
url: "https://static-cwds-io.s3.us-west-1.amazonaws.com/uploads/portals/implementation/Quick+Access/CWS-CARES+V1/Parking+Lot+Responses/Parking+Lot+Responses+(Updated+11.24.2026).xlsx"
---

When copying text from sources like Word, emails, or web pages, hidden special characters (called Non-Breaking Spaces) get pasted in alongside the text instead of regular spaces. The browser displays these as normal-looking spaces in the Screening Narrative, but when the ERRD document is generated, the PDF engine doesn't recognize those special characters and replaces them with boxes.

Quick fix: Use Ctrl + Shift + V (Windows) or Cmd + Shift + V (Mac) to paste as plain text, which strips out the hidden characters before they cause issues.
