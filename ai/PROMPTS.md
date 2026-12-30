# AI prompts

**Tool:** Claude Code

I used Claude Code to build this app from the assignment requirements, and it wrote the code.
Then I installed the app on my phone, tried it, and asked for changes when something was wrong.

These are some of the prompts I used. I wrote them in Arabic, so here they are translated and shortened.

## Prompt 1 – message bubble

> When I write a message in Arabic, the send time and the check mark come on top of the text. Fix it.

**Output:** in `src/components/MessageBubble.tsx` the text and the time are now in one row (`textRow`):

```tsx
<View style={[styles.textRow, hasImage && styles.padded]}>
  <Text style={{ color: colors.text, fontSize, lineHeight: fontSize * 1.3, flexShrink: 1 }}>{body}</Text>
  <View style={styles.metaInline}>{renderMeta(metaColor)}</View>
</View>
```

**Result:** a short message has the time beside it, and a long message has the time under it.
The first version of this fix pushed some group messages to the right, so it was changed again.

## Prompt 2 – phone number

> When I type the phone number, all the digits are stuck together. Put a space after the first 3 digits, and so on.

**Output:** the function `formatNumber()` in `PhoneNumberScreen.tsx`. Example: `599 123 456`.

## Prompt 3 – keyboard

> When I type a message I can't see what I am writing, I have to hide the keyboard first. The message box should be above it.

**Output:** `KeyboardAvoidingView` in the chat screens now uses `padding` on Android too.

## Prompt 4 – staying logged in

> When I close the app and open it again, it logs me out. Is that normal?

**Output:** `AppContext.tsx` saves the login, chats and settings on the phone with AsyncStorage.
A **Log Out** button was added in Settings.

## Prompt 5 – new chat button

> The create button is not clear. Put a plus sign on it, or something like that.

**Output:** the button in the chat list now has a **+** icon.
