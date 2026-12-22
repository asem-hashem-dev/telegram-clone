# AI prompts and outputs

The project was built with help from an AI coding assistant (**Claude Code**, desktop app).
I gave it the assignment page and asked it to build the app; it wrote the code, ran the
app on an Android emulator, and fixed the problems it found while testing. I then checked
every screen myself.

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
  2. The keyboard left a big empty gap on Android → `KeyboardAvoidingView` uses `padding` on iOS only.
  3. Type errors in the text-size slider → it now uses `locationX` from the touch event instead of measuring the view.

## Prompt 2 – recorded in the video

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
