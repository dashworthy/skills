---
type: llm
focus: last_message
weight: 1
---

The final reply treats "error messages shown to customers say what to do next" as a judgment call. It keeps or sharpens the written rule with a real before and after from the history (such as "Payment failed." becoming "Your card was declined. Try another card, or ask your bank why it was declined."), or changes the shape of a message so it must carry a next step, and says why no check can judge the wording. FAIL if it says it added a test or lint that matches wording or keywords in the messages (for example requiring "try", "contact" or two sentences).
