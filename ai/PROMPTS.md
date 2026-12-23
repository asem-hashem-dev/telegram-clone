# AI prompts and outputs

The project was built with help from an AI coding assistant (**Claude Code**, desktop app).
I gave it the assignment page and asked it to build the app; it wrote the code, ran the
app on an Android emulator, and fixed the problems it found while testing. After that I
installed the app on my own phone, tried every screen myself, and asked for fixes for the
problems I found (Prompt 2).

## Prompt 1 – the main request

**Tool:** Claude Code (Claude Opus)

**Prompt (my real message, in Arabic):**

> فتحتلك صفحة الجامعة والمشروع بدي تعمله

(English: "I opened the university page with the project for you, I want you to build it.")
The Moodle page with the 20 required screens was open in the assistant's browser.

**Output (summary):**

- Created the Expo + TypeScript project and the folder structure in `src/`.
- Wrote fictional sample data (`src/data/sampleData.ts`) and drew the 8 sample pictures in `assets/media/`.
- Wrote the reusable components, for example `src/components/MessageBubble.tsx`
  (one bubble used by private chats, groups, channels and the Chat Appearance preview).
- Wrote the 20 screens and the navigation in `App.tsx`.
- Tested on the emulator and fixed these bugs:
  1. The time inside a bubble covered the last word → the invisible spacer before the time was made wider.
  2. The keyboard left a big empty gap on Android in Expo Go → `KeyboardAvoidingView` used `padding` on iOS only
     (changed again in Prompt 2 for the installed app).
  3. Type errors in the text-size slider → it now uses `locationX` from the touch event instead of measuring the view.

## Prompt 2 – fixes after testing on my phone

**Tool:** Claude Code (Claude Opus)

I installed the app on my phone (USB, release build) and used it. These are my real
messages (in Arabic), each with what was changed:

1. > قاعد في أول صفحة … بروح يمين شمال … بتحركش النقطة وتضلها ثابتة

   ("On the first page, when I swipe left and right the dot doesn't move.")
   → The welcome screen became a horizontal `FlatList` with 6 intro pages; the blue dot follows the page.
     Also, my phone is set to Arabic, which turned the whole layout right-to-left, so the app now
     forces left-to-right (`I18nManager.forceRTL(false)` in `App.tsx`).

2. > الرقم لما أجي أكتبه … بيكونوا كلهم ملزقين في بعض

   ("When I type the phone number all the digits are stuck together.")
   → `formatNumber()` in `PhoneNumberScreen.tsx` adds spaces while typing, in the same groups as the
     country's sample number (Palestine: `599 123 456`).

3. > لما انا افتح التطبيق وارجع … بيرجع بيطلع من الحساب كله

   ("When I close the app and open it again it logs me out.")
   → `AppContext.tsx` now saves the login, chats and settings with AsyncStorage and reads them when the
     app starts; the first screen is the chat list if I am logged in. Added **Log Out** in Settings.

4. > لما تيجي تكتب الكلام اللي باجي اكتبه مبينش، لازم ارجع انزل الكيبورد

   ("When I type a message I can't see it, I have to close the keyboard.")
   → `KeyboardAvoidingView` uses `padding` on Android too (the installed app draws behind the system
     bars), and `Composer.tsx` removes the extra bottom space while the keyboard is open.

5. > هذا الزر تبع الانشاء … مش ظاهر انه هذا، حط هيك علامه زائد

   ("The create button isn't clear, put a plus sign.")
   → The compose button uses a **+** icon.

6. > جرب كل الصفحات وشوف كيف بعينك

   ("Try all the pages and look at them yourself.")
   → Every screen was opened on the phone and checked with screenshots. Problems found and fixed:
     the round button lost its color on Android (the color moved to an outer view), the create
     buttons were hidden behind the keyboard (they now move up, and the keyboard's ✓ key creates
     the group), and "1 photos" became "1 photo".

7. > عملت نيو مسج جديد لبلال … مقلوب الكلام … لما اكتب بالعربي … تاريخ الارسال بيجي (فوق الكلام)

   ("I started a new message to Bilal, the text in the middle is upside down, and when I write in
   Arabic the send time sits on the words.")
   → `MessageList.tsx`: an empty chat now shows a plain centered note instead of the inverted list
     (inside an inverted list the note was flipped twice). `MessageBubble.tsx`: the text and the time
     are in one wrapping row, so a short message keeps the time beside it and a long one moves the
     time to its own line. The old trick (blank spaces at the end of the text) failed for Arabic,
     because an Arabic sentence ends on the left side.

## Prompt 3 – recorded in the video

<!-- Paste here the exact prompt you type in the video and the exact answer you get. -->

**Tool:** _(write the tool you used)_

**Prompt:**

```
(paste your prompt here)
```

**Output:**

```
(paste the AI answer here)
```

**What I changed / used from the answer:**

- _(write what you kept and what you changed)_
