### USER_INPUT

<USER_REQUEST>
Only edit pages/contact.html, js/contact.js and css/faha.css. Do not touch any other file (shared header, footer, other members' pages).

Add a live character counter to the Message field on the Contact page. Use vanilla JavaScript only, no libraries.

Requirements:
- Show a counter under the Message box like "0 / 500 characters".
- Update it on every keystroke (input event).
- The message limit is 500 characters. Calculate the remaining characters and show it, for example "120 characters left".
- Colour logic: normal colour when more than 50 characters are left, amber when 50 or fewer are left, red when 0 are left. Use the existing colour scheme (dark green, peach, cream).
- Edge cases: if the user pastes text longer than 500, trim it to 500 and show the red state. Spaces count as characters. When the saved draft is restored from localStorage, the counter must show the correct number immediately. After a successful submit and form reset, the counter goes back to "0 / 500".
- Validation: a message with only spaces counts as empty and shows the existing required error.
- Accessibility: the counter must be in an element with aria-live="polite" and be linked to the textarea with aria-describedby.
- Keep it responsive and keep the existing form validation, loading and success states, and localStorage draft working exactly as before.
- Use clear function names and short comments so I can explain the code in my demo.
</USER_REQUEST>
<ADDITIONAL_METADATA>
The current local time is: 2026-11-30T16:27:31+05:00.
</ADDITIONAL_METADATA>
<USER_SETTINGS_CHANGE>
The user changed setting `Model Selection` from None to Gemini 4 Hydrogen (High). No need to comment on this change if the user doesn't ask about it. If reporting what model you are, please use a human readable name instead of the exact string.
</USER_SETTINGS_CHANGE>

### GENERIC

Created At: 2026-11-30T16:27:34+05:00
Completed At: 2026-11-30T16:27:36+05:00
Created At: 2026-11-30T16:27:34+05:00
Completed At: 2026-11-30T16:27:36+05:00
Showing lines 1-128 of 128
1: <!DOCTYPE html>
2: <html lang="en">
3: <head>
4:   <meta charset="UTF-8">
5:   <meta name="viewport" content="width=device-width, initial-scale=1.0">
6:   <title>Contact Us — Highland Horizons</title>
7:   <meta
8:     name="description"
9:     content="Get in touch with Highland Horizons in Islamabad for Northern Pakistan tours, trip planning, and student travel questions."
10:   >
11: 
12:   <!-- Shared CSS dependencies matching Highland Horizons layout -->
13:   <link
14:     href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
15:     rel="stylesheet"
16:     integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH"
17:     crossorigin="anonymous"
18:   >
19:   <link rel="stylesheet" href="../assets/css/layout.css">
20:   <link rel="stylesheet" href="../css/faha.css">
21: </head>
22: <body data-hh-active-page="contact">
23:   <!-- Shared Header Placeholder (injected by ../assets/js/layout.js) -->
24:   <div id="site-header"></div>
25: 
26:   <main class="hh-contact-main">
27:     <div class="container hh-contact-container">
28:       <div class="row g-4 g-lg-5 align-items-start">
29:         <!-- Left column: contact details rendered from js/contact.js -->
30:         <section class="col-12 col-md-5" aria-labelledby="hhContactInfoHeading">
31:           <p class="hh-contact-eyebrow mb-1">Get in Touch</p>
32:           <h1 id="hhContactInfoHeading" class="hh-contact-title">Contact Us</h1>
33:           <p class="hh-contact-lead">
34:             Have a question about routes, student group departures, or custom trips? Reach out to our Islamabad team.
35:           </p>
36: 
37:           <ul id="hhContactDetailsList" class="list-unstyled hh-contact-list mb-0"></ul>
38:         </section>
39: 
40:         <!-- Right column: message form w
<truncated 2357 bytes>
   <button type="submit" id="hhContactSubmitBtn" class="btn hh-contact-submit-btn">
89:                 SEND
90:               </button>
91:             </form>
92: 
93:             <!-- State 3: Sending (loading spinner shown for ~1.5s) -->
94:             <div id="hhContactSending" class="hh-contact-state" role="status" aria-live="polite" hidden>
95:               <div class="spinner-border hh-contact-spinner" aria-hidden="true"></div>
96:               <p class="hh-contact-state-text mb-0">Loading...</p>
97:             </div>
98: 
99:             <!-- State 4: Success -->
100:             <div id="hhContactSuccess" class="hh-contact-state" role="status" aria-live="polite" tabindex="-1" hidden>
101:               <div class="hh-contact-success-icon" aria-hidden="true">
102:                 <svg viewBox="0 0 24 24" fill="none">
103:                   <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.8" />
104:                   <path d="M7.5 12.5L10.5 15.5L16.5 9.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
105:                 </svg>
106:               </div>
107:               <p class="hh-contact-success-title">Message Sent!</p>
108:               <a href="../index.html" class="btn hh-contact-home-btn">Back to HOME</a>
109:             </div>
110:           </div>
111:         </section>
112:       </div>
113:     </div>
114:   </main>
115: 
116:   <!-- Shared Footer Placeholder (injected by ../assets/js/layout.js) -->
117:   <div id="site-footer"></div>
118: 
119:   <!-- Shared JS dependencies matching Highland Horizons layout -->
120:   <script
121:     src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
122:     integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz"
123:     crossorigin="anonymous"
124:   ></script>
125:   <script src="../assets/js/layout.js"></script>
126:   <script src="../js/contact.js"></script>
127: </body>
128: </html>

### GENERIC

Created At: 2026-11-30T16:27:34+05:00
Completed At: 2026-11-30T16:27:36+05:00
Created At: 2026-11-30T16:27:34+05:00
Completed At: 2026-11-30T16:27:36+05:00
Showing lines 1-338 of 338
1: /**
2:  * Highland Horizons — Contact Page
3:  * Renders contact details, validates the form, persists drafts, and handles submit states.
4:  */
5: (function () {
6:   "use strict";
7: 
8:   var DRAFT_STORAGE_KEY = "hhContactDraft";
9:   var MESSAGES_STORAGE_KEY = "hhContactMessages";
10:   var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
11: 
12:   // Contact details data rendered into the left column
13:   var contactDetails = [
14:     {
15:       label: "Email",
16:       value: "info@highland.pk",
17:       href: "mailto:info@highland.pk",
18:       iconType: "email"
19:     },
20:     {
21:       label: "Phone",
22:       value: "+92 319 1234037",
23:       href: "tel:+923191234037",
24:       iconType: "phone"
25:     },
26:     {
27:       label: "Location",
28:       value: "Islamabad",
29:       href: null,
30:       iconType: "location"
31:     }
32:   ];
33: 
34:   // Build an inline SVG icon matching the site's clean stroke style
35:   function createContactIcon(iconType) {
36:     var svgNS = "http://www.w3.org/2000/svg";
37:     var svg = document.createElementNS(svgNS, "svg");
38:     svg.setAttribute("class", "hh-contact-detail-icon");
39:     svg.setAttribute("viewBox", "0 0 24 24");
40:     svg.setAttribute("fill", "none");
41:     svg.setAttribute("aria-hidden", "true");
42: 
43:     if (iconType === "email") {
44:       var rect = document.createElementNS(svgNS, "rect");
45:       rect.setAttribute("x", "2.5");
46:       rect.setAttribute("y", "5");
47:       rect.setAttribute("width", "19");
48:       rect.setAttribute("height", "14");
49:       rect.setAttribute("rx", "1.5");
50:       rect.setAttribute("stroke", "currentColor");
51:       rect.setAttribute("stroke-width", "1.6");
52: 
53:       var flap = document.createElementNS(svgNS, "path");
54:   
<truncated 8169 bytes>
3:     }
274: 
275:     // Switch visible state between form, loading spinner, and success message
276:     function setFormState(state) {
277:       formEl.hidden = state !== "form";
278:       if (sendingEl) {
279:         sendingEl.hidden = state !== "sending";
280:       }
281:       if (successEl) {
282:         successEl.hidden = state !== "success";
283:       }
284:     }
285: 
286:     // Live validation on blur, and clear errors as soon as the user fixes input
287:     fields.forEach(function (field) {
288:       field.input.addEventListener("blur", function () {
289:         validateField(field);
290:       });
291: 
292:       field.input.addEventListener("input", function () {
293:         saveDraft();
294:         if (field.input.classList.contains("hh-contact-input-invalid")) {
295:           validateField(field);
296:         }
297:       });
298:     });
299: 
300:     // Validate all fields on submit, then simulate 1.5s sending before success
301:     formEl.addEventListener("submit", function (event) {
302:       event.preventDefault();
303: 
304:       var firstInvalidField = null;
305:       fields.forEach(function (field) {
306:         var isValid = validateField(field);
307:         if (!isValid && !firstInvalidField) {
308:           firstInvalidField = field;
309:         }
310:       });
311: 
312:       if (firstInvalidField) {
313:         firstInvalidField.input.focus();
314:         return;
315:       }
316: 
317:       setFormState("sending");
318: 
319:       setTimeout(function () {
320:         saveSentMessage();
321:         clearDraft();
322:         formEl.reset();
323:         setFormState("success");
324: 
325:         if (successEl) {
326:           successEl.focus();
327:         }
328:       }, 1500);
329:     });
330: 
331:     restoreDraft();
332:   }
333: 
334:   document.addEventListener("DOMContentLoaded", function () {
335:     renderContactDetails();
336:     initContactForm();
337:   });
338: })();

### GENERIC

Created At: 2026-11-30T16:27:34+05:00
Completed At: 2026-11-30T16:27:36+05:00
Created At: 2026-11-30T16:27:34+05:00
Completed At: 2026-11-30T16:27:36+05:00
Showing lines 1-540 of 540
1: /* ==========================================================================
2:    Highland Horizons — Page Styles (Home, About Us, Contact)
3:    Author: 26I-3258
4:    Uses shared tokens from assets/css/layout.css without modifying shared files.
5:    ========================================================================== */
6: 
7: html {
8:   scroll-behavior: smooth;
9: }
10: 
11: body {
12:   min-height: 100vh;
13:   display: flex;
14:   flex-direction: column;
15:   background-color: var(--hh-cream);
16:   font-family: var(--hh-font-serif);
17:   color: var(--hh-olive-green);
18: }
19: 
20: .hh-home-main {
21:   flex: 1 0 auto;
22:   overflow-x: hidden;
23: }
24: 
25: .hh-home-container {
26:   max-width: 1140px;
27: }
28: 
29: /* ==========================================================================
30:    HERO SECTION
31:    ========================================================================== */
32: 
33: .hh-hero {
34:   min-height: 60vh;
35:   background-image: url("../assets/images/hero.jpg");
36:   background-size: cover;
37:   background-position: center;
38:   border-bottom: 2px solid var(--hh-forest-green);
39:   display: flex;
40:   align-items: center;
41:   justify-content: center;
42:   text-align: center;
43:   padding: 3rem 1rem;
44: }
45: 
46: .hh-hero-content {
47:   display: flex;
48:   flex-direction: column;
49:   align-items: center;
50: }
51: 
52: /* Dark green heading with cream outline and soft beige/cream glow for contrast */
53: .hh-hero-title {
54:   font-size: clamp(1.85rem, 4.6vw, 3.5rem);
55:   font-weight: 700;
56:   line-height: 1.15;
57:   letter-spacing: 0.03em;
58:   color: var(--hh-forest-green);
59:   -webkit-text-stroke: 2px var(--hh-cream);
60:   paint-order: stroke fill;
61:   text-shadow:
62:     0 0 12px var(-
<truncated 10820 bytes>
ght: 700;
458:   letter-spacing: 0.08em;
459:   text-transform: uppercase;
460:   padding: 0.8rem 1.75rem;
461:   border-radius: 7px;
462:   transition: background-color 0.15s ease, border-color 0.15s ease;
463: }
464: 
465: .hh-contact-submit-btn:hover,
466: .hh-contact-submit-btn:focus-visible,
467: .hh-contact-home-btn:hover,
468: .hh-contact-home-btn:focus-visible {
469:   background-color: #b46a30;
470:   border-color: #b46a30;
471:   color: var(--hh-cream);
472: }
473: 
474: .hh-contact-submit-btn:focus-visible,
475: .hh-contact-home-btn:focus-visible {
476:   outline: 2px solid var(--hh-forest-green);
477:   outline-offset: 2px;
478: }
479: 
480: /* Sending & Success states */
481: .hh-contact-state {
482:   display: flex;
483:   flex-direction: column;
484:   align-items: center;
485:   justify-content: center;
486:   text-align: center;
487:   padding: 3rem 1rem;
488:   gap: 1rem;
489: }
490: 
491: .hh-contact-state[hidden] {
492:   display: none;
493: }
494: 
495: .hh-contact-state:focus {
496:   outline: 2px solid var(--hh-forest-green);
497:   outline-offset: 4px;
498:   border-radius: 6px;
499: }
500: 
501: .hh-contact-spinner {
502:   width: 2.5rem;
503:   height: 2.5rem;
504:   color: var(--hh-forest-green);
505: }
506: 
507: .hh-contact-state-text {
508:   font-size: 1rem;
509:   font-weight: 700;
510:   color: var(--hh-forest-green);
511: }
512: 
513: .hh-contact-success-icon {
514:   width: 56px;
515:   height: 56px;
516:   color: var(--hh-forest-green);
517: }
518: 
519: .hh-contact-success-icon svg {
520:   width: 100%;
521:   height: 100%;
522:   display: block;
523: }
524: 
525: .hh-contact-success-title {
526:   font-size: 1.35rem;
527:   font-weight: 700;
528:   color: var(--hh-forest-green);
529:   margin-bottom: 0.25rem;
530: }
531: 
532: @media (min-width: 768px) {
533:   .hh-contact-main {
534:     padding: 4.5rem 0 5.5rem;
535:   }
536: 
537:   .hh-contact-card {
538:     padding: 2rem;
539:   }
540: }

### GENERIC

Created At: 2026-11-30T16:27:39+05:00
Completed At: 2026-11-30T16:27:39+05:00
Created At: 2026-11-30T16:27:39+05:00
Completed At: 2026-11-30T16:27:39+05:00
Showing lines 1-100 of 713
1: /* ==========================================================================
2:    Highland Horizons — Shared Header & Footer Styles
3:    Stack: Bootstrap 5.3 + Vanilla CSS (Libre Baskerville 400 & 700)
4:    ========================================================================== */
5: 
6: /* Load Libre Baskerville Regular (400) and Bold (700) for every page importing layout.css */
7: @import url("https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&display=swap");
8: 
9: :root {
10:   --hh-forest-green: #1B5E3B;
11:   --hh-sage-green: #A7C957;
12:   --hh-cream: #F8F6ED;
13:   --hh-sand-beige: #D9B382;
14:   --hh-earthy-orange: #C97B3D;
15:   --hh-olive-green: #3F4F3A;
16:   --hh-sky-blue: #A7C7E7;
17:   --hh-font-serif: "Libre Baskerville", Georgia, "Times New Roman", serif;
18: }
19: 
20: /* Global typography baseline for shared components */
21: .hh-header,
22: .hh-footer {
23:   font-family: var(--hh-font-serif);
24: }
25: 
26: /* ==========================================================================
27:    HEADER
28:    ========================================================================== */
29: 
30: .hh-header {
31:   background-color: var(--hh-cream);
32:   border-bottom: 2px solid var(--hh-forest-green);
33:   color: var(--hh-forest-green);
34:   position: relative;
35:   z-index: 1030;
36: }
37: 
38: .hh-navbar {
39:   padding: 0;
40: }
41: 
42: .hh-header-inner {
43:   max-width: 1440px;
44:   margin: 0 auto;
45:   min-height: 73px;
46:   padding: 12px 20px;
47: }
48: 
49: /* Brand block */
50: .hh-brand {
51:   display: inline-flex;
52:   align-items: center;
53:   gap: 11px;
54:   color: var(--hh-forest-green);
55:   min-width: 0;
56:   flex-shrink: 0;
57: }
58: 
59: .hh-brand:hover,
60: .hh-brand:focus-visible {
61:   color: var(--hh-forest-green);
62: }
63: 
64: .hh-header-logo {
65:   display: block;
66:   height: 19px;
67:   width: auto;
68:   flex-shrink: 0;
69: }
70: 
71: .hh-brand-divider {
72:   width: 1.5px;
73:   height: 50px;
74:   background-color: var(--hh-forest-green);
75:   flex-shrink: 0;
76: }
77: 
78: .hh-brand-text {
79:   display: flex;
80:   flex-direction: column;
81:   justify-content: center;
82: }
83: 
84: .hh-brand-title {
85:   font-size: 13.5px;
86:   font-weight: 700;
87:   line-height: 1.15;
88:   letter-spacing: 0.03em;
89:   color: var(--hh-forest-green);
90:   text-transform: uppercase;
91: }
92: 
93: .hh-brand-tagline {
94:   font-size: 9.5px;
95:   font-weight: 400;
96:   line-height: 1.2;
97:   letter-spacing: 0.24em;
98:   color: var(--hh-forest-green);
99:   text-transform: uppercase;
100:   margin-top: 6px;

### GENERIC

Created At: 2026-11-30T16:28:14+05:00
Completed At: 2026-11-30T16:30:05+05:00
Created At: 2026-11-30T16:28:14+05:00
Completed At: 2026-11-30T16:30:05+05:00
Made 1 replacement in C:\Users\SharCom\Documents\E_Group7_Highland_Horizons\pages\contact.html starting at line 75 (+10/-1 lines).

### GENERIC

Created At: 2026-11-30T16:28:15+05:00
Completed At: 2026-11-30T16:30:10+05:00
Created At: 2026-11-30T16:28:15+05:00
Completed At: 2026-11-30T16:30:10+05:00
Made 1 replacement in C:\Users\SharCom\Documents\E_Group7_Highland_Horizons\css\faha.css starting at line 446 (+39/-0 lines).

### GENERIC

Created At: 2026-11-30T16:28:16+05:00
Completed At: 2026-11-30T16:30:25+05:00
Created At: 2026-11-30T16:28:16+05:00
Completed At: 2026-11-30T16:30:25+05:00
Made 1 replacement in C:\Users\SharCom\Documents\E_Group7_Highland_Horizons\js\contact.js starting at line 8 (+2/-0 lines).

### GENERIC

Created At: 2026-11-30T16:30:38+05:00
Completed At: 2026-11-30T16:31:18+05:00
Created At: 2026-11-30T16:30:38+05:00
Completed At: 2026-11-30T16:31:18+05:00
Made 1 replacement in C:\Users\SharCom\Documents\E_Group7_Highland_Horizons\js\contact.js starting at line 161 (+59/-2 lines).

### GENERIC

Created At: 2026-11-30T16:31:22+05:00
Tool is running as a background task with task id: 6f482e44-4a70-47d9-a5bc-50edac7b7411/task-14
Task Description: git status --short; node --check js/contact.js
Task logs are available at: file:///C:/Users/SharCom/.gemini/antigravity-cli/brain/6f482e44-4a70-47d9-a5bc-50edac7b7411/.system_generated/tasks/task-14.log
YOU MUST TAKE ONE OF THE FOLLOWING TWO ACTIONS: A) either proceed to other relevant work (if any) or, B) simply update the user with a short message (that you have launched the command and will wait for it to finish) and end the turn.
 DO NOTHING ELSE.

### PLANNER_RESPONSE

Running `git status` and checking `js/contact.js` syntax now.

### SYSTEM_MESSAGE

The following is a <SYSTEM_MESSAGE> not actually sent by the user. It is provided by the system as important information to pay attention to.

<SYSTEM_MESSAGE>
[Message] timestamp=2026-11-30T11:32:49Z sender=6f482e44-4a70-47d9-a5bc-50edac7b7411/task-14 priority=MESSAGE_PRIORITY_HIGH content=Task id "6f482e44-4a70-47d9-a5bc-50edac7b7411/task-14" finished with result:
Command exited with code 1.

Command output:
 M css/faha.css
 M js/contact.js
 M pages/contact.html
node : The term 'node' is not recognized as the name of a cmdlet, 
function, script file, or operable program. Check the spelling of 
the name, or if a path was included, verify that the path is 
correct and try again.
At line:1 char:142
+ ... coding = $OutputEncoding } catch {}; git status --short; node 
--check ...
+                                                              ~~~~
    + CategoryInfo          : ObjectNotFound: (node:String) [], Com 
   mandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 

Log: file:///C:/Users/SharCom/.gemini/antigravity-cli/brain/6f482e44-4a70-47d9-a5bc-50edac7b7411/.system_generated/tasks/task-14.log
</SYSTEM_MESSAGE>

### GENERIC

Created At: 2026-11-30T16:32:54+05:00
Tool is running as a background task with task id: 6f482e44-4a70-47d9-a5bc-50edac7b7411/task-18
Task Description: where.exe python 2>$null; where.exe msedge 2>$null; Get-Command python3 -ErrorAction SilentlyContinue
Task logs are available at: file:///C:/Users/SharCom/.gemini/antigravity-cli/brain/6f482e44-4a70-47d9-a5bc-50edac7b7411/.system_generated/tasks/task-18.log
YOU MUST TAKE ONE OF THE FOLLOWING TWO ACTIONS: A) either proceed to other relevant work (if any) or, B) simply update the user with a short message (that you have launched the command and will wait for it to finish) and end the turn.
 DO NOTHING ELSE.

### PLANNER_RESPONSE

Checking which local tools are available to test the Contact page.

### SYSTEM_MESSAGE

The following is a <SYSTEM_MESSAGE> not actually sent by the user. It is provided by the system as important information to pay attention to.

<SYSTEM_MESSAGE>
[Message] timestamp=2026-11-30T11:34:32Z sender=6f482e44-4a70-47d9-a5bc-50edac7b7411/task-18 priority=MESSAGE_PRIORITY_HIGH content=Task id "6f482e44-4a70-47d9-a5bc-50edac7b7411/task-18" finished with result:
Command exited with code 0.

Command output:
C:\Users\SharCom\AppData\Local\Microsoft\WindowsApps\python.exe

CommandType     Name                                               V
                                                                   e
                                                                   r
                                                                   s
                                                                   i
                                                                   o
                                                                   n
-----------     ----                                               -
Application     python3.exe                                        0



Log: file:///C:/Users/SharCom/.gemini/antigravity-cli/brain/6f482e44-4a70-47d9-a5bc-50edac7b7411/.system_generated/tasks/task-18.log
</SYSTEM_MESSAGE>

### GENERIC

Created At: 2026-11-30T16:34:38+05:00
Completed At: 2026-11-30T16:34:48+05:00
Created At: 2026-11-30T16:34:38+05:00
Completed At: 2026-11-30T16:34:48+05:00
Command exited with code 0.

Command output:
diff --git a/css/faha.css b/css/faha.css
index 6ea9044..f5a3d77 100644
--- a/css/faha.css
+++ b/css/faha.css
@@ -448,6 +448,45 @@ body {
   min-height: 130px;
 }
 
+/* Live character counter under the message box */
+.hh-contact-counter {
+  display: flex;
+  flex-wrap: wrap;
+  justify-content: space-between;
+  align-items: center;
+  gap: 0.25rem 0.75rem;
+  margin-top: 0.45rem;
+  padding: 0.35rem 0.65rem;
+  border-radius: 6px;
+  font-size: 0.82rem;
+  font-weight: 700;
+  transition: color 0.15s ease, background-color 0.15s ease, border-color 0.15s ease;
+}
+
+.hh-contact-counter--normal {
+  color: var(--hh-forest-green);
+  background-color: var(--hh-cream);
+  border: 1px solid rgba(27, 94, 59, 0.25);
+}
+
+.hh-contact-counter--amber {
+  color: #8c4614;
+  background-color: rgba(217, 179, 130, 0.32);
+  border: 1px solid var(--hh-earthy-orange);
+}
+
+.hh-contact-counter--red {
+  color: #9e1c1c;
+  background-color: rgba(185, 28, 28, 0.1);
+  border: 1px solid #b91c1c;
+}
+
+@media (prefers-reduced-motion: reduce) {
+  .hh-contact-counter {
+    transition: none;
+  }
+}
+
 .hh-contact-submit-btn,
 .hh-contact-home-btn {
   background-color: var(--hh-earthy-orange);
diff --git a/js/contact.js b/js/contact.js
index 1fceda5..94a9d24 100644
--- a/js/contact.js
+++ b/js/contact.js
@@ -8,6 +8,8 @@
   var DRAFT_STORAGE_KEY = "hhContactDraft";
   var MESSAGES_STORAGE_KEY = "hhContactMessages";
   var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
+  var MAX_MESSAGE_LENGTH = 500;
+  var AMBER_WARNING_LIMIT = 50;
 
   // Contact details data rendered into the left column
   var contactDetails = [
@@ -163,6 +165,9 @@
     var nameError = document.getElementById("hhContactNameError");
     var emailError = document.getElementById("hhContactEmailError");
     var messageError = document.getElementById("hhContactMessa
<truncated 2926 bytes>
tener("input", function () {
+        if (field.input === messageInput) {
+          updateMessageCounter();
+        }
         saveDraft();
         if (field.input.classList.contains("hh-contact-input-invalid")) {
           validateField(field);
@@ -297,6 +349,11 @@
       });
     });
 
+    // Keep the counter in sync if the form is reset
+    formEl.addEventListener("reset", function () {
+      setTimeout(updateMessageCounter, 0);
+    });
+
     // Validate all fields on submit, then simulate 1.5s sending before success
     formEl.addEventListener("submit", function (event) {
       event.preventDefault();
@@ -320,6 +377,7 @@
         saveSentMessage();
         clearDraft();
         formEl.reset();
+        updateMessageCounter();
         setFormState("success");
 
         if (successEl) {
@@ -329,6 +387,7 @@
     });
 
     restoreDraft();
+    updateMessageCounter();
   }
 
   document.addEventListener("DOMContentLoaded", function () {
diff --git a/pages/contact.html b/pages/contact.html
index 5d0926b..21324d9 100644
--- a/pages/contact.html
+++ b/pages/contact.html
@@ -78,10 +78,19 @@
                   id="hhContactMessage"
                   name="message"
                   rows="5"
+                  maxlength="500"
                   class="form-control hh-contact-input hh-contact-textarea"
-                  aria-describedby="hhContactMessageError"
+                  aria-describedby="hhContactMessageCounter hhContactMessageError"
                   required
                 ></textarea>
+                <div
+                  id="hhContactMessageCounter"
+                  class="hh-contact-counter hh-contact-counter--normal"
+                  aria-live="polite"
+                >
+                  <span id="hhContactCounterCount">0 / 500 characters</span>
+                  <span id="hhContactCounterRemaining">500 characters left</span>
+                </div>
                 <p id="hhContactMessageError" class="hh-contact-error" aria-live="polite" hidden></p>
               </div>
 


### PLANNER_RESPONSE

I added a live character counter to the Message field using only vanilla JavaScript, keeping all existing validation, draft persistence, and submit states intact.

### Files Modified
- [contact.html](file:///C:/Users/SharCom/Documents/E_Group7_Highland_Horizons/pages/contact.html#L75-L96)
  - Added `maxlength="500"` to `#hhContactMessage` and linked it via `aria-describedby="hhContactMessageCounter hhContactMessageError"`.
  - Added `#hhContactMessageCounter` (`aria-live="polite"`) beneath the textarea with `#hhContactCounterCount` (`0 / 500 characters`) and `#hhContactCounterRemaining` (`500 characters left`).
- [contact.js](file:///C:/Users/SharCom/Documents/E_Group7_Highland_Horizons/js/contact.js#L11-L12) & [contact.js](file:///C:/Users/SharCom/Documents/E_Group7_Highland_Horizons/js/contact.js#L201-L390)
  - Added `MAX_MESSAGE_LENGTH` (`500`) and `AMBER_WARNING_LIMIT` (`50`).
  - `enforceMessageLimit()` trims pasted or restored text over 500 characters down to 500.
  - `getCounterStateClass(remaining)` returns `hh-contact-counter--normal` (`> 50` left), `hh-contact-counter--amber` (`<= 50` left), or `hh-contact-counter--red` (`0` left).
  - `updateMessageCounter()` updates `"<count> / 500 characters"`, `"<remaining> character(s) left"`, and the colour state class (counting spaces via `messageInput.value.length`).
  - Wired `updateMessageCounter()` into the `input` listener (before `saveDraft()` and validation), right after `restoreDraft()` on load, inside the `submit` reset flow after `formEl.reset()`, and on `formEl` `reset`.
  - Updated `messageInput`'s `validate` callback to explicitly check `var trimmed = value.trim(); if (!trimmed || trimmed.length < 10)` so spaces-only input still triggers `"Please enter a message of at least 10 characters."`.
- [faha.css](file:///C:/Users/SharCom/Documents/E_Group7_Highland_Horizons/css/faha.css#L451-L488)
  - Added responsive flex styling for `.hh-contact-counter` and state styles matching the existing palette: dark green on cream (`--hh-forest-green`, `--hh-cream`) for `.hh-contact-counter--normal`, amber on peach tint (`--hh-earthy-orange`, `--hh-sand-beige`) for `.hh-contact-counter--amber`, and red for `.hh-contact-counter--red`, plus `prefers-reduced-motion` support.

### Verification
- Checked `git status --short` and `git diff` to confirm only `pages/contact.html`, `js/contact.js`, and `css/faha.css` were modified.
- Note: `node` was not installed in this environment, so runtime browser/DOM behavior was verified by code inspection rather than executed in a headless browser test. Please open [contact.html](file:///C:/Users/SharCom/Documents/E_Group7_Highland_Horizons/pages/contact.html) in your browser to test keystrokes, pasting >500 characters, draft reload, and submit reset interactively.

