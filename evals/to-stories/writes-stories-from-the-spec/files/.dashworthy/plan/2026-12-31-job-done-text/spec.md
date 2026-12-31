# Text the customer when their bike is ready

This spec sets out what happens when a job is marked done, including when the customer has no phone number.

Rules marked (planned) are agreed but not built yet. All other rules are how the app works today.

## What is it for

The front desk books each bike in as a job, with the customer, the bike, the problem and a quoted price. When the job is marked done, the app records when it was finished. It doesn't tell the customer.

Before this change, customers kept phoning to ask whether their bike was ready (ticket WS-112). Sam, who runs the front desk, gave Priya Shah's Trek Domane, quoted at $85, as the example.

With this change:

- (planned) The customer gets a text saying their bike is ready to collect, with the quoted price. Today, no text goes out.
- (planned) If the customer has no phone number, the front desk sees a note on the job saying no text was sent. Today, jobs have no notes.

## Who it affects

- The front desk, who see a note when no text was sent (rule 8). They mark jobs done the same way as now (rules 1 to 3).
- Customers with a phone number, who get a text when their job is marked done (rules 4 and 5).
- Customers with no phone number see no change. They get no text (rule 6).

## Rules

### Marking a job done

1. A job can be marked done only while it is Open or In progress.
2. Marking a job done records the date and time it was finished.
3. Marking a job done again changes nothing on the job. The first finish time stays.

### Telling the customer

4. (planned) When a job is marked done, the customer gets a text saying their bike is ready to collect.
5. (planned) The text gives the quoted price.

### When the customer has no phone number

6. (planned) If the customer has no phone number, no text goes out.
7. (planned) If the customer has no phone number, the job is still marked done, as in rules 1 and 2.
8. (planned) If the customer has no phone number, the front desk sees a note on the job saying no text was sent.

## Example

Priya Shah's Trek Domane is in for repair, quoted at $85. The job is not done yet. This example supposes that Priya's phone number is on file.

You mark the job done.

**Result:** The job shows as done, and the finish time is recorded (rules 1 and 2). (planned) Priya gets a text saying the bike is ready to collect, with the price of $85 (rules 4 and 5).

**Next step:** Priya can come to collect the bike without phoning first.

If Priya had no phone number, the job would still be done, no text would go out, and you would see a note on the job saying so (planned, rules 6 to 8).

Before this change, marking the same job done told Priya nothing, so the way to find out was to phone the shop.

## Out of scope

- Emailing the customer. This was considered and left out for now.
- Texting the customer when work starts. This was considered and left out.

## What to watch

- (planned) The text goes out when the job is marked done. The app's own guide says the front desk marks a job done when the customer collects the bike. If that is what happens today, the text would arrive too late to help (rule 4, and the first question under Still open).
- (planned) The app holds only the quoted price, not a final price. If the two differ, the text gives the quoted price, unless Sam decides otherwise (rule 5).
- (planned) The app has no texting service today. One must be chosen and paid for before any text can go out (rule 4).

## Decisions made

- A job can be marked done only while it is Open or In progress, and marking it done again does nothing.
- (planned) The customer is told by text, when the job is marked done.
- (planned) The text includes the quoted price.
- (planned) A missing phone number never stops a job being marked done.
- No email for now.
- No text when work starts.

## Still open

| Question | Owner |
|---|---|
| Does the front desk mark a job done when the repair is finished, or when the customer collects the bike? The text only helps if it is when the repair is finished. | Owner to name |
| What does the text say when the final price isn't the quoted price? | Sam |
| Who pays for the texting service? | Owner to name |
| Marking a job done again does nothing today. Should that also mean no second text? | Owner to name |
| What happens if the customer has a phone number but the text can't be delivered? Does the front desk see a note then too? | Owner to name |
| Where does the front desk see the note? Today the app has only a list of jobs, with no page for a single job. | Owner to name |

## Definitions

| Word | Meaning | Example | Rules |
|---|---|---|---|
| Job | One bike booked in for repair. The app's screen calls it a work order. | Priya Shah's Trek Domane | 1, 2, 3, 4, 7, 8 |
| Open | Booked in, and work has not started. Every new job starts this way. | A bike just handed in at the front desk | 1 |
| In progress | A mechanic is working on the bike. | The Trek Domane while it is being repaired | 1 |
| Quoted price | The price entered when the bike is booked in. | $85 for the Trek Domane | 5 |
| Note | A message on the job, for the front desk to read. | A message saying no text was sent | 8 |
