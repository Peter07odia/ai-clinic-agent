# Cursor build prompt: Whitby phone pilot

Copy everything below this line into Cursor.

---

## Goal

Build the Whitby phone pilot for Valleyview Medical Centre in the existing Amazon Connect instance and Twilio account already set up in this repo. The clinic's front desk answers first. Calls they miss reach this Connect flow, which answers simple questions, texts links, and turns everything else into a callback email. Build for testing first: I'll call the Connect number directly from my own phone.

Before writing anything, read the repo and tell me what already exists: the Connect instance and region, contact flows, phone numbers, hours of operation, Lambda functions, Twilio setup, and any email sender. Reuse what's there. Show me the plan before you change anything.

## Hard rules

1. **No medical advice and no health information.** The flow never asks about symptoms, health card numbers or dates of birth, and never stores or logs them.
2. **Never book into OSCAR Pro.** Booking and cancelling only happen through Ocean links sent by text.
3. **Canada only.** All AWS resources in ca-central-1. Check the region before creating anything.
4. **Keypad menu only for the pilot.** No speech recognition, no Lex and no LLM in this version.
5. **Minimal data.** Store only the caller's phone number, the clinic, the reason category, timestamps and status. Logs must not contain message bodies beyond the template name.
6. **Test mode first.** A config flag `TEST_MODE=true` sends callback emails to the test inbox set in the `TEST_EMAIL` environment variable instead of the clinic mailbox. It stays on until I say otherwise.
7. **Every path ends cleanly.** No dead air, no endless loops, no unhandled errors. Any failure plays the fallback message and ends the call.
8. **Secrets stay in environment variables or AWS Secrets Manager,** never in code.

## Clinic config (Whitby only for now)

Put these in one config file so other clinics can be added later:

- Clinic name: Valleyview Medical Centre, Whitby
- Main number: 905-434-1662
- Address: 1916 Dundas St E, Unit 6, Whitby, ON L1N 2L6
- Ocean booking link: https://ocean.cognisantmd.com/online-booking/04f9eeaf-8434-4153-aa26-2d0c910f4020
- New patient registration: https://valleyviewmedical.ca/new-patient-form
- Clinic page: https://valleyviewmedical.ca/locations/whitby
- Fees page: https://valleyviewmedical.ca/service-fees
- Callback mailbox: whitby@valleyviewmedical.ca
- Hours: Mon to Fri 9 AM to 7 PM, Sat and Sun 10 AM to 3 PM. Mark these `CONFIRM` in the config, because Google shows different Friday and weekend hours. Don't block the build on this.
- Callback promise: "today" during opening hours, "the next business day" after hours

## Call flow

**1. Greeting (every call):** "Thank you for calling Valleyview Medical Centre in Whitby. If this is an emergency, please hang up and call 9 1 1. This call may be recorded. Please don't share health details on this line."

**2. Hours check:** during opening hours, add "Our team is busy helping patients right now." After hours, add "The clinic is closed right now," followed by the next opening time.

**3. Menu** (keypad, no more than 30 seconds):

- **Press 1** to book, cancel or reschedule an appointment.
- **Press 2** for prescriptions or pharmacy requests.
- **Press 3** for test results or forms.
- **Press 4** for hours and directions.
- **Press 0** to request a callback from the front desk.
- No input or a wrong key: repeat the menu once. Then play "Let me have someone call you back" and go to the callback path.

**4. Each option:**

- **1:** "I'll text you our booking link. You can also cancel from your reminder email." Send the booking text. Then: "If you also need a call back, press 0. Otherwise you can hang up."
- **2:** "Prescription renewals are reviewed by your doctor and usually need an appointment. I'll text you the booking link, and if a pharmacy sent the request, press 0 for a callback." Send the booking text.
- **3:** "For privacy, we can't share test results by phone. The clinic contacts patients when a result needs follow-up. Forms and notes are uninsured services with a fee." Send the fees text, then offer press 0 for a callback.
- **4:** Read the hours and the address. Send the directions text.
- **0:** go to the callback path.

**5. Callback path:**

- Use the caller ID as the callback number. "Is the number you're calling from the best one to reach you? Press 1 for yes, or enter a 10-digit number now." Read back any number entered and confirm it.
- If the caller ID is blocked or unknown, ask for a 10-digit number. After two failed attempts, play the fallback message.
- Save the request, send the callback email, and send the confirmation text.
- End with: "Thanks. Someone from the clinic will call you back \[today / the next business day\]. Goodbye."

**6. Fallback message (any error):** "Sorry, we're having trouble right now. Please call back later, or visit valleyviewmedical.ca. If this is an emergency, hang up and call 9 1 1." Then end the call.

## Text messages (Twilio)

Links and the clinic name only, no health details. Send from the existing Twilio number, and handle STOP replies by not texting that number again.

- **Booking:** "Valleyview Whitby: book or cancel here: \[Ocean link\]. Questions? Call 905-434-1662."
- **Directions:** "Valleyview Whitby: 1916 Dundas St E, Unit 6, Whitby. Map: \[Google Maps link\]. Hours: \[hours\]."
- **Fees:** "Valleyview Whitby: uninsured service fees are listed here: https://valleyviewmedical.ca/service-fees"
- **Callback confirmation:** "Valleyview Whitby: we've received your callback request. We'll call you back \[today / the next business day\]."
- **New patients** (template only for now): "Valleyview Whitby: register as a new patient here: https://valleyviewmedical.ca/new-patient-form"

If a text fails to send, the flow says "I couldn't send the text. You can also visit valleyviewmedical.ca," then continues. Never claim a text was sent if it wasn't.

## Callback email

Use the repo's existing email sender if there is one. Otherwise use Amazon SES in ca-central-1. In TEST\_MODE, the email goes to the test inbox set in the `TEST_EMAIL` environment variable instead.

- **Subject:** "Callback: \[reason\] - \[phone\] - \[today/next business day\]"
- **Body:** clinic, callback number, reason category (Booking help, Prescription or pharmacy, Results or forms, Front desk, or Other), time of call, whether it was after hours, and whether it's a repeat request. Nothing else.
- **Repeat callers:** store each request in a DynamoDB table keyed by phone number and date, with a 30-day TTL. If the same number already has an open request today, don't send a second email. Send one marked "REPEAT: caller tried again at \[time\]", and play "We already have your request, and we've moved it up the list."

## Weekly pilot report

A scheduled job every Monday at 8 AM Eastern emails a summary to me (and later to Shaz) with:

- Calls reaching the flow, split by opening hours and after hours
- Menu choices (counts for 1, 2, 3, 4 and 0)
- Callback requests and repeat requests
- Texts sent and failed
- Calls that hit the fallback message

Counts only, no phone numbers in the report.

## Edge cases to handle

- Caller ID blocked or international: ask for a number, and validate it as 10 digits starting with a valid area code.
- Caller presses keys during prompts: allow barge-in on the menu.
- Caller hangs up mid-flow: if no callback number was confirmed, save nothing.
- Twilio or the email sender is down: retry once, then log the error and play the fallback message.
- Holiday or unexpected closure: add a `CLOSED_TODAY` flag in config that switches on the after-hours greeting with a custom line.
- Hours change: hours live in Connect hours of operation, not hard-coded in the flow.

## Test plan (run with me, from my phone, calling the Connect number)

Show me each result before moving on.

1. Call during opening hours and press 1: I hear the booking message and receive the booking text.
2. Press 2, then 3, then 4: correct messages, and the right texts arrive.
3. Press 0 and accept my caller ID: a callback email arrives in my Gmail, plus a confirmation text.
4. Press 0 and enter a different number: it's read back, and the email shows the new number.
5. Call again within an hour and press 0: I hear "we already have your request" and a REPEAT email arrives.
6. Press nothing: the menu repeats once, then goes to the callback path.
7. Simulate after hours (temporarily change hours of operation or use a test flag): the closed greeting and next-business-day wording.
8. Break the Twilio credentials in a test environment: the fallback wording plays, and nothing crashes.
9. Check the logs and DynamoDB: no message bodies, nothing beyond the allowed fields.

## When you're done

Give me a short report: what you built, the resources created (with their region), the config values I still need to confirm (the hours marked CONFIRM), what failed in testing, and anything you weren't sure about. Don't switch TEST\_MODE off or connect the clinic's real number until I approve.
