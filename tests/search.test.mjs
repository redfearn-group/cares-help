import test from "node:test";
import assert from "node:assert/strict";
import { buildIndex, openIndex, search, tokens } from "../site/search.js";

const doc = (id, title, body = "", questions = [], extra = {}) => ({ id, kind: "guide", title, body, questions, topics: [], url: "", updated: "2026-11-01", ...extra });
const ix = openIndex(buildIndex([
  doc("hearing", "Additional Hearings - Court Hearing Date", "Complete the Hearing Date and Time fields then click Save.", ["where do I put the court date"]),
  doc("address", "Recording an Unhoused Person's Address", "Enter the address on the Screening.", ["family has no home address"]),
  doc("profile", "Person Profile - View Record", "Open the Person Profile page.", ["where is the client notebook"]),
  doc("referral", "Create a Referral", "Promote the screening to a referral.", ["start a referral"]),
  doc("mfa", "Multi-Factor Authentication - Enroll", "Choose an authenticator.", ["got a new phone and can't log in"]),
  doc("old", "Caseload report", "Caseload report steps.", [], { updated: "2024-01-01" }),
  doc("new", "Caseload report", "Caseload report steps."),
]));
const top = q => search(ix, q).results[0]?.doc.id;

test("exact topic", () => assert.equal(top("How do I put in the date for a court hearing?"), "hearing"));
test("misspelled words still match", () => {
  assert.equal(top("homeless adress"), "address");
  assert.equal(top("create a referal"), "referral");
  assert.deepEqual(search(ix, "referal").corrected.length, 1);
});
test("a slip that also appears in a state document is still corrected", () => {
  const many = Array.from({ length: 60 }, (_, i) => doc("a" + i, `Address step ${i}`, "homeless address"));
  const big = openIndex(buildIndex([...many, doc("slip", "Mail", "adress"), doc("hotel", "Hotel", "hotel")]));
  assert.match(search(big, "homeles adress").results[0].doc.id, /^a\d/);
});
test("old CWS/CMS term finds the new one", () => assert.equal(top("Where did the client notebook go?"), "profile"));
test("everyday wording", () => assert.equal(top("new phone, locked out, can't sign in"), "mfa"));
test("empty and filler-only searches", () => {
  for (const q of ["", "   ", "how do I", "???", "<>&"]) assert.deepEqual([search(ix, q).results.length, search(ix, q).weak], [0, true]);
});
test("topic the guides do not cover is flagged as weak", () => assert.equal(search(ix, "parking validation cafeteria menu").weak, true));
test("newer document outranks an old one with the same text", () => assert.equal(top("caseload report"), "new"));
test("kinds filter", () => assert.equal(search(ix, "referral", { kinds: new Set(["faq"]) }).results.length, 0));
test("markup is treated as plain words", () => assert.deepEqual(tokens("<script>referral</script>"), ["script", "referral", "script"]));
test("close and closure are the same word", () => {
  const c = openIndex(buildIndex([doc("court", "Close Court Hearing"), doc("case", "Case Management - Perform Case Closure"), doc("unit", "Admin Console - Close a Unit")]));
  assert.equal(search(c, "how do I close a case").results[0].doc.id, "case");
});
