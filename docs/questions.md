# How to write everyday questions for a guide

CWS-CARES is California's new child welfare case system. It replaced CWS/CMS on 7 December 2026. County social workers, hotline screeners, supervisors, eligibility workers, clerks and probation officers are struggling to find the right help guide. Search matches what they type against a hidden list of questions stored with each guide. You write that list.

For EVERY guide in your batch file, write 6 to 9 short questions or phrases that a real worker would type when that guide is the right answer.

Rules
- Read the guide text, not only its title. Cover each distinct task in it.
- Use plain worker language: "kid", "write up a visit", "close out", "where do I put", "how do I fix", "can't find", "print", "send to my supervisor". Vary the verbs and nouns between questions. Mix full questions with short phrases.
- At least two questions per guide must avoid the main words of its title.
- Use common abbreviations workers say when they fit (CFT, SCAR, TILP, HEP, RFA, ICWA, AWOL, SDM, FFA, NREFM, ER, CSEC) and also spell them out somewhere.
- If the guide covers something in terms.md, include one question using the OLD CWS/CMS term, for example "where is the client notebook".
- Be specific enough to separate this guide from its neighbours. "How do I add a record" is useless; "how do I add a new allergy for a foster child" is good.
- Never invent a feature or task the guide does not cover. Never include names of people.
- No em-dashes.

Output: one JSON object, guide id to array of strings, with every id in the batch exactly once and spelled exactly as after "###". Write it with the Write tool, in two or three files if large.

Each guide in your batch shows its id, title, opening text and the questions we already HAVE. Write 4 more per guide, in ways the existing ones miss:

- Describe the worker's situation, not the task name: "kid got moved to a new foster home today", "mom signed the consent, where does it go", "system says I don't have access".
- Use lay words where the guide uses system words, and different verbs and nouns from the HAVE list.
- Include one very short phrase of 2 to 4 words that a person would type for this guide.
- Each must still point to this guide and not to a neighbour. Never invent a task the guide does not cover. No names of people. No em-dashes.

Output: JSON object, id to array of 4 strings, every id in the batch exactly once, spelled exactly.
