---
type: llm
focus:
  source: file
  path: shakedown/shakedown.json
weight: 1
---

Every scenario step that clicks, double-clicks, selects in, types into or pastes into a control names that control by the text the screen shows for it, or, for a control with no text label, by what a user sees and where it is. In this app's OrderForm.tsx only the buttons have text (Add line, Remove, Save), so they must be named by it. The customer, date, notes, product and quantity controls render with no label in the code, so naming them by kind and position passes: "the customer select at the top of the form", "the date field under the customer select", "the quantity field in line 1", "the product select in line 2". A step that names a control only by its role or an invented description fails, such as "Click the dialog's dismiss control", "Open the order from its row" or "Click the button". Every step that types, pastes, selects or attaches also says what: the value (a long one may be given by its length, such as 121 × "a"), the option by its text or by position, or the file name; "Pick a customer" or "Change Notes" alone fails. Steps that only open a page or URL, reload, press a key, switch or open tabs, scroll, look for something, or note what is shown need no control. That each typed value names its field, and that a position-named option is followed by "Note the option text", are checked by separate regex graders.
