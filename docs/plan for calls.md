# Valleyview AI Receptionist: Call Flows and Edge Cases

Nov 4, 2026 · @peter

The agent answers overflow and after-hours calls, handles routine questions, sends Ocean links for booking, and turns everything else into a callback task. It never books into OSCAR Pro directly and never discusses a patient's health information.

## Ground rules

Every edge case below comes back to these eight rules. If a call doesn't fit a scripted path, the agent applies the rules and creates a callback.

1. **Staff answer first.** The agent only takes calls that ring about 3 times (about 15 seconds) with no answer, calls that come in while the line is busy, and after-hours calls.
2. **Emergencies beat everything.** Any sign of an emergency ends the script immediately (see Emergencies).
3. **No medical advice.** The agent never assesses symptoms, never says whether something is serious, and never recommends a medication or dose.
4. **No health information goes out.** The agent never confirms whether someone is a patient. It never gives results, appointment details or chart information, not even to the patient.
5. **Collect the minimum.** For a callback, the agent takes the name, a callback number, the clinic and a reason category. It never asks for symptoms, a health card number or a date of birth.
6. **Never book directly.** Booking and cancelling go through Ocean links. The agent can't see or change OSCAR Pro.
7. **Always offer a way out.** At any point, "speak to someone" leads to a live transfer if staff are free, otherwise to a callback.
8. **Say what happens next.** Every call ends with a concrete next step: a text sent, a callback window, or where to go.

## Recommended setup (Whitby pilot)

The front desk always gets the first chance to answer. The automated system only steps in when nobody picks up, and nobody is ever left on hold.

1. **Routing.** During opening hours the desk phone rings for about 3 rings (about 15 seconds). No answer, or a busy line, forwards to Amazon Connect. After hours, calls go straight to Connect.
2. **Greeting.** The emergency message always comes first: "If this is an emergency, hang up and call 911." Then the recording notice.
3. **Menu.** Four options at most, under about 30 seconds, with the most common reason first:
   - Press 1: book, cancel or reschedule. A Twilio text sends the clinic's Ocean link.
   - Press 2: prescriptions and pharmacy requests. Takes a callback.
   - Press 3: test results and forms. Plays the policy, then offers a callback.
   - Press 4: hours and directions.
   - Press 0 at any time: request a callback from the front desk. It doesn't ring the desk again, so calls never loop.
4. **Callback instead of hold.** The caller asks for a callback and gets a confirmation text with a promised window, such as today. Each request arrives as an email in the clinic mailbox (for example whitby@valleyviewmedical.ca), and staff call back from their normal phone. A repeat call from the same number joins the existing request and moves it up the list.
5. **Callback routine.** Staff clear callbacks at two fixed times a day. Shaz gets a weekly report of calls answered, callbacks done and missed calls.
6. **Pilot.** Whitby only for two weeks, then roll out to the other clinics.

**Texts the caller can get (Twilio, links only, no health details):** booking or cancel link, new-patient registration link, map link, and callback confirmation. Ocean's own reminder texts are separate: they go out before booked appointments.

**Why the pilot stays this simple:** the front desk changes nothing. They answer their phone as usual and return callbacks from email, so the clinic sees the value before anything else is asked of them.

**What the pilot report shows Shaz each week:**

- Calls the desk didn't answer that the system picked up
- Callbacks requested, and how many were returned within the promised window
- Booking and registration links texted
- After-hours calls handled

**Phase 2, once the pilot proves itself:** "stay on the line" with an estimated wait time, front desk answering through Connect, and a proper callback queue in Connect instead of email.

## Call flow at a glance

&#91;embedded content: call flow · 1 safety check, 4 outcomes\]

The emergency check runs first and keeps listening during the whole call. Everything else lands in one of four outcomes, and every call ends with a confirmed next step.

## Emergencies and safety

The agent listens for these on every call, at any point, even mid-booking. When one is detected, the script stops, the agent gives the number below, and it logs an urgent task for staff.

| What the caller says or describes | What the agent says | Then |
| --- | --- | --- |
| Chest pain, trouble breathing, severe bleeding, stroke signs, unconscious person, severe allergic reaction, "emergency" | "This sounds like an emergency. Please hang up and call 911 now." | Repeat once, end the call, log an urgent task |
| Thoughts of suicide or self-harm, or someone else at risk | "You can call or text 9-8-8, any time, day or night. If you're in immediate danger, call 911." | Stay calm, don't argue, end only after giving the number, log an urgent task |
| Swallowed something, overdose, poisoning | "Call the Ontario Poison Centre at 1-844-764-7669. If the person is unconscious or not breathing, call 911." | Log an urgent task |
| Unsure whether it's urgent, wants health advice | "I can't give medical advice. You can call Health811 by dialing 8-1-1, any time, to speak to a nurse. If it's an emergency, call 911." | Offer a callback for non-urgent follow-up |
| Threat to staff or the clinic | "I'm ending this call now." | End the call, log an urgent task with the time and number |

**Rules:**

- If in doubt, treat it as an emergency. A false alarm costs nothing. A missed one can cost a life.
- Never transfer an emergency caller to a queue, and never put them on hold.
- Urgent tasks go to the top of the front-desk list, and also by text to the clinic manager's phone.
- 9-8-8 also takes texts, and people who use a TTY can dial 711 and then 988.

## Booking, cancelling and walk-ins

The default for anything to do with appointments is to text the caller the right Ocean link and confirm it arrived. Every case that doesn't fit becomes a callback.

| Situation | What the agent does |
| --- | --- |
| Registered patient wants to book | Asks which clinic, texts that clinic's Ocean booking link, and asks "Did it come through?" |
| Caller doesn't know which clinic they belong to | Asks which town, or which clinic they usually visit. If they're still unsure, creates a callback, because guessing books the wrong clinic |
| Wants a specific doctor | Texts the booking link (Ocean shows each provider's availability). If the doctor isn't listed, creates a callback |
| Wants a same-day or urgent appointment | Explains walk-in hours for that clinic, and offers a callback if they need a same-day booked slot. Applies the emergency rules if anything sounds urgent |
| Not a patient and wants a family doctor | Explains the clinic accepts registrations online, texts the new-patient registration link, and says the clinic will be in touch. Never promises acceptance |
| Wants to cancel | Points to the cancel link in their Ocean confirmation or reminder email. If it's too late to cancel online or they can't find the email, creates a callback |
| Wants to reschedule | Cancel through the email link, then book again with the texted link. If they can't, creates a callback |
| Running late or can't make it today | Creates an urgent same-day callback task so the front desk knows now. Never says whether a no-show fee will apply |
| Booking for a child, parent or someone else | Texts the link to the caller. Ocean collects the patient's details, so the agent never asks for them |
| Landline only, or the text doesn't arrive | Reads out the website address slowly (valleyviewmedical.ca, then Book), and offers a callback |
| Booking link broken, or Ocean is down | Apologizes, creates a callback, and flags "Ocean link failure" so staff check it |
| Walk-in questions ("Do you take walk-ins?", "How busy is it?") | Gives that clinic's walk-in hours. Never estimates wait times, which the agent can't know |
| Wants a booked appointment confirmed | Says it can't see appointments, and to check the confirmation email or ask for a callback |

## Information requests

The agent answers only from an approved answer sheet: the same facts as the website. Anything not on the sheet becomes a callback, never a guess.

| Question | What the agent does |
| --- | --- |
| Hours, today's hours, holiday hours | Reads that clinic's hours from the answer sheet. On holidays, uses the holiday list. If a holiday isn't on the list, says it isn't sure and offers a callback |
| Address and directions | Gives the address, plus a landmark where it helps (Lansdowne Mall: "upper level of the Real Canadian Superstore"). Offers to text a map link |
| Fax number or email | Gives the clinic's fax number. Tells callers not to email health information |
| Test results | "For privacy, I can't share results by phone. The clinic contacts patients when a result needs follow-up. You can book a follow-up appointment to discuss your results." Texts the booking link |
| Prescription renewal | Explains the clinic's renewal policy from the answer sheet and offers the booking link. Never promises a renewal. If the pharmacy requested it, creates a callback |
| Forms, sick notes, records requests | Explains these are uninsured services with a fee, texts the fee page link, and creates a callback to arrange it |
| "How much does X cost?" | Reads the fee from the approved fee list. If it's not listed, creates a callback |
| Referrals and specialists | "Your doctor handles referrals. The specialist's office will contact you directly." Offers a callback |
| Is the clinic accepting new patients? | Gives the approved answer for that clinic, plus the registration link |
| Is Dr. X working today? Is Dr. X still here? | Says it can't share provider schedules, and offers the booking link or a callback |
| COVID, flu shots, vaccines | Gives the approved answer if one exists. Otherwise creates a callback |
| Lost health card, OHIP questions | Directs them to ServiceOntario. Explains the clinic's health card policy from the answer sheet |

## Privacy and third-party callers

The agent can't verify who's calling, so it treats every caller the same: no patient information goes out to anyone, including the patient themselves. Professional callers are routed to fax or a staff callback.

| Caller | What the agent does |
| --- | --- |
| Patient asking about their own chart, results or appointments | Won't confirm or share anything. Offers the booking link or a callback |
| Family member asking about a patient ("Did my mom come in?") | "For privacy, I can't confirm whether anyone is a patient or share any details." Offers a callback to the patient themselves |
| Pharmacy (renewal, clarification) | Creates a priority callback tagged "Pharmacy". Takes the pharmacy name and number, but no patient details by phone |
| Hospital, specialist or another clinic | Gives the fax number and creates a callback tagged "Provider" |
| Lawyer, insurer, employer, police | Says requests must be in writing, gives the fax number, and creates a callback tagged "Records request". Never confirms anyone is a patient |
| Caller volunteers detailed health information | Gently stops them: "You don't need to share details with me. A staff member will call you back." Doesn't record the details in the task |
| Asks whether the call is recorded | Answers truthfully, using the same wording as the opening notice |
| Asks to delete their call recording | Creates a callback tagged "Privacy request" for the clinic's privacy contact |
| Vendors, sales calls, recruiters | Takes the company name and a call-back number, tags it "Non-patient", and keeps it low priority |
| Staff or doctors calling the clinic | Gives no access codes or internal information. Creates a callback tagged "Staff" |
| Robocalls and spam | Hangs up after no response or a recorded message, and doesn't create a task |

**Opening notice, played before the agent speaks:** "This call may be recorded for quality and to help us respond to you. Please don't share health details on this line. If this is an emergency, hang up and call 911."

## Difficult calls

When the conversation itself is the problem, the agent keeps it short, stays calm, and gets the caller to a person.

| Situation | What the agent does |
| --- | --- |
| "I want to speak to a person" | Transfers live if a staff line is free. Otherwise: "Everyone's with patients right now. I'll have someone call you back." Never makes the caller ask twice |
| Angry or upset caller | Acknowledges once ("I understand this is frustrating"), doesn't argue or defend, and creates a priority callback tagged "Complaint" |
| Complaint about a doctor or staff member | Takes no details. Creates a callback for the clinic manager tagged "Complaint" |
| Abusive or threatening language | Gives one warning, then ends the call and logs the time and number. A threat becomes an urgent task (see Emergencies) |
| Language other than English | Offers French if the system supports it. Otherwise asks for a callback number and the language, and tags the task with the language so staff can arrange it |
| Hard of hearing, or using a relay service | Speaks slowly, keeps sentences short, and texts the key information as well. Accepts relay operator calls as normal |
| Silence, or the caller can't be heard | Prompts twice ("Are you still there?"). If there's still no answer, says the clinic's hours and ends the call. Creates no task unless a number came through and something was said |
| The agent doesn't understand after 2 tries | Stops trying: "Let me have someone call you back," and takes the number |
| Caller keeps going in circles | After 3 turns with no progress, offers the callback and ends politely |
| Caller asks if it's a robot | Says yes: "I'm the clinic's automated assistant." Never pretends to be a person |
| Child or minor calling | Uses simple words, never asks for health details, and offers emergency numbers if anything sounds urgent. Creates a callback |
| Repeat caller with an open callback | If the number matches an open task today: "We have your request and will call you back." Bumps the task's priority |

## System failures and after-hours

Every failure must end in a voicemail or a clear message, never dead air or an endless ring.

| Situation | What happens |
| --- | --- |
| Amazon Connect or the AI is down | The phone provider's no-answer forward falls back to the clinic's existing voicemail. Test this before launch |
| AI responds slowly or errors mid-call | After one failed turn, the flow switches to a recorded message: hours, emergency numbers and "leave your name and number", then records a short message as a callback task |
| Text message fails to send | Reads the website address aloud and creates a callback |
| Callback system down (no task created) | Falls back to emailing the task to the clinic mailbox, e.g. whitby@valleyviewmedical.ca. Never shows a task as saved if it wasn't |
| After hours or weekends | Opens with "The clinic is closed." Gives the next opening time, the emergency numbers and Health811. Offers booking links and next-business-day callbacks |
| Holiday closure | The same as after hours, using the holiday list. A missing holiday on the list is a launch blocker |
| Clinic closed unexpectedly (weather, power) | A staff switch in Connect turns on a "closed today" message. Staff must know how to flip it |
| Callback backlog over the promised window | Tasks older than the window turn red, and the manager gets a daily summary. The agent stops promising "today" when the backlog is over the limit |
| Phone provider can't forward on no-answer | The fallback is to forward only when busy and after hours, or to move the clinic number onto Connect. That's a bigger change and needs Shaz's sign-off |

## Callback task

Each callback becomes one Amazon Connect Task in the clinic's queue, holding only what staff need to call back. Nothing clinical goes in it.

| Field | Example | Notes |
| --- | --- | --- |
| Clinic | Whitby | Routes the task to that clinic's queue |
| Caller name | Jane | First name is enough |
| Callback number | 905-555-0100 | Confirmed by reading it back |
| Reason category | Booking help · Cancel · Pharmacy · Provider · Forms/fees · Records request · Complaint · Privacy request · Non-patient · Other | Picked from a fixed list, never free text about health |
| Priority | Urgent · Today · Next business day | Urgent = emergency follow-up, running late today, or a threat |
| Language | English | Only if not English |
| Best time to call | Afternoon | Optional |
| Created | 2026-11-04 15:12 | Automatic |
| Call recording link | (Connect link) | Staff-only access, deleted on the retention schedule |

During the pilot, staff file each email once they've called back. The daily summary to the manager shows how many tasks came in, how many were closed, and the oldest one still open.

## Decisions needed from Shaz

Launch waits on these answers. The pilot is Whitby only.

| # | Decision | Answer |
| --- | --- | --- |
| 1 | Which phone provider is Whitby's number with, and can it forward on no-answer, on busy and after hours? |  |
| 2 | How many rings before the agent picks up (suggest about 3 rings, roughly 15 seconds)? |  |
| 3 | Callback promise: same day, or within how many hours? |  |
| 4 | Who receives urgent tasks by text, and on which phone? |  |
| 5 | Answer sheet sign-off: hours, holiday hours, fees, walk-in policy, prescription renewal policy, new-patient status for each clinic |  |
| 6 | How long are call recordings and transcripts kept (suggest 30 days)? Who can access them? |  |
| 7 | Who is the clinic's privacy contact for privacy requests? |  |
| 8 | French or other languages at launch? |  |
| 9 | Is live transfer to staff wanted, and to which line? |  |
| 10 | Turn on Ocean's patient cancellation from reminders and confirmations, and set the cancellation notice window |  |
| 11 | Written agreement for Peter's service handling call data on the clinic's behalf |  |

## Sources

- [9-8-8 Suicide Crisis Helpline listing](https://torontocentralhealthline.ca/printService.aspx?id=220740): call or text 988, 24/7, TTY 711 then 988
- [Ontario Poison Centre listing](https://info-bhn.cioc.ca/record/ONT00051): 1-844-764-7669, 24/7
- [Ocean: enabling appointment cancellation from patient reminders](https://support.cognisantmd.com/hc/en-us/articles/18764598092813) (OSCAR Pro supported)
- [Ocean: controlling when patients can cancel online bookings](https://support.cognisantmd.com/hc/en-us/articles/360035661311)
- [Cortico: OSCAR Pro integration](https://cortico.health/emr/oscar-pro/) (direct OSCAR Pro booking requires WELL's marketplace)
