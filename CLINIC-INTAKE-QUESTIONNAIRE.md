# Clinic Onboarding Questionnaire — AI Call Center

**Purpose:** Capture everything needed to scope, price, and build the AI call center integration for a new clinic. Fill out during discovery call.

---

## Section 1: Clinic Basics

1. **Clinic name:**
2. **Primary contact (name + role):**
3. **Best email + phone:**
4. **Number of locations:**
5. **Number of providers (doctors, NPs, etc.):**
6. **Average call volume per day (estimate):**
7. **Average missed/abandoned calls per day (estimate):**
8. **Current hours of operation:**

---

## Section 2: EMR / Practice Management

9. **Which EMR do you use?**
   - [ ] OSCAR Pro (WELL Health)
   - [ ] OSCAR EMR (Indivica)
   - [ ] OSCAR (self-hosted)
   - [ ] Accuro
   - [ ] TELUS PS Suite
   - [ ] Other: ______________

10. **OSCAR version (if known):**
11. **Who hosts/manages your EMR?** (vendor name + contact)
12. **Do you currently have API access enabled?**
    - [ ] Yes — for which tools? ______________
    - [ ] No
    - [ ] Unsure
13. **Can we get introduced to your EMR vendor's integration team?**
14. **Do you have IT staff or an MSP we'll coordinate with?**

---

## Section 3: Phone System

15. **Current phone provider:** (Bell, Rogers, RingCentral, etc.)
16. **Existing main number(s):**
17. **How are calls currently answered?**
    - [ ] Live receptionist
    - [ ] IVR/menu tree
    - [ ] Answering service
    - [ ] Voicemail after-hours
18. **Preferred AI handoff model:**
    - [ ] Full replacement (AI answers all calls)
    - [ ] After-hours only
    - [ ] Overflow (when staff busy / no answer)
    - [ ] Specific call types only (e.g., booking, refills)
19. **Do you want to keep your existing number?**
    - [ ] Yes — port to AI system
    - [ ] Yes — forward to AI system
    - [ ] No — new number is fine

---

## Section 4: Use Cases & Scope

20. **Which tasks should AI handle?** (check all)
    - [ ] Book new appointments
    - [ ] Reschedule / cancel appointments
    - [ ] Answer FAQs (hours, location, services)
    - [ ] Prescription refill requests
    - [ ] Triage / route to correct department
    - [ ] Take messages for providers
    - [ ] Insurance / billing questions
    - [ ] Lab/test result inquiries
    - [ ] Other: ______________

21. **Which tasks should ALWAYS escalate to a human?**

22. **Languages required:** (English, French, Punjabi, Mandarin, etc.)

---

## Section 5: Booking Logic

23. **Appointment types offered:** (list all — e.g., new patient, follow-up, walk-in, physical, virtual)
24. **Typical appointment duration per type:**
25. **Provider-specific scheduling rules?** (e.g., Dr. X only takes new patients Tuesdays)
26. **How far in advance can patients book?**
27. **Cancellation policy / no-show handling:**
28. **Walk-in vs. appointment-only?**

---

## Section 6: Patient Identification & Privacy

29. **How do you currently verify patient identity on the phone?** (DOB, health card, etc.)
30. **PHIPA compliance contact at clinic:**
31. **Comfortable with AI confirming appointments via SMS/email?**
32. **Existing patient consent forms for digital communication?**

---

## Section 7: Existing Tech Stack

33. **Patient communication tools already in use:** (Mikata, Pomelo, Ocean, etc.)
34. **SMS/reminder system:**
35. **Online booking tool (if any):**
36. **Any tools we should NOT duplicate or replace:**

---

## Section 8: Commercial

37. **Decision-maker for this purchase:**
38. **Budget range (monthly):**
39. **Target go-live date:**
40. **Who pays EMR API fees?**
    - [ ] Clinic absorbs directly
    - [ ] Bundle into our monthly fee
    - [ ] Split
41. **Contract length preference:** (month-to-month, annual, etc.)

---

## Section 9: Risk & Rollout

42. **Pilot scope preference:**
    - [ ] Start with after-hours only
    - [ ] Start with overflow only
    - [ ] Start with one location
    - [ ] Full rollout from day 1
43. **Success metrics that matter most:**
    - [ ] Reduce missed calls
    - [ ] Reduce receptionist workload
    - [ ] Increase bookings
    - [ ] Faster patient response time
    - [ ] After-hours coverage
    - [ ] Other: ______________
44. **Anything we should know that wasn't covered above?**

---

## Internal Notes (post-call)

- **Integration complexity:** Low / Medium / High
- **EMR access path:** API / HL7 / DB / Screen scrape / TBD
- **Estimated build time:**
- **Estimated monthly cost to clinic:**
- **Red flags / blockers:**
- **Next steps:**
