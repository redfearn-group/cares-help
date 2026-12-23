---
id: "training-841"
kind: "training-qa"
title: "How often will data refresh? One report has two columns, with one saying last update nearly 24 hours ago while the note says data refreshes every hour."
updated: "2026-11-04"
categories: ["Reports"]
url: "https://static-cwds-io.s3.us-west-1.amazonaws.com/uploads/portals/implementation/Quick+Access/CWS-CARES+V1/Parking+Lot+Responses/Parking+Lot+Responses+(Updated+11.24.2026).xlsx"
---

The Tableau dashboard is successfully running its extract job every hour. However, if the underlying data warehouse table or data model feeding that report is only recalculated or loaded on a daily/nightly batch cycle (typically overnight), the hourly report refresh simply re-pulls the same daily snapshot until the next overnight batch completes.
