# Errors

An error has a `code`, usually a `fix`, and a `userMessage` you can show the user.
When `step` and `field` are given, correct that place and propose again.

| Code | What to do |
|---|---|
| `accessCheckPending` | Retry in a few seconds |
| `serverNotFound` | The server is not shared, GuyBot is not on it, or the user no longer manages it. They change servers in Connections in the dashboard |
| `operationUnknown`, `inputInvalid` | Read `get_module_guide` again, then fix the field |
| `useListOperation` | Use the `.add`, `.update` or `.remove` operation |
| `refUnknown`, `refWrongType`, `refNotAllowedHere` | Fix the key, the order or the field |
| `alreadyConfigured` | Remove that step |
| `presetWithConfig` | Use the preset or your own settings, not both |
| `panelOnly`, `punishmentOnlyInPanel`, `weakensProtection`, `widensPunishmentPower` | Not possible here. Give the user `panelUrl` |
| `planTooLarge` | Split the plan |
| `planLimit` | Without `step`: too many plans are waiting. Ask the user to decide on them, or cancel your own old ones. With `step`: the server has reached the Discord limit of channels or roles. Reuse existing ones or ask the user to remove unused ones |
| `planOutdated` | Something changed. Read the settings again and make a new plan |
| `planExpired` | Offer to propose it again |
| `auth.mfaRequired` | The user turns on two-factor authentication in Discord, then disconnects and reconnects this app |
| `connectionRevoked` | The user has to connect again |
| `raidActive` | Wait until the alarm ends |
| `moduleDisabled` | Temporarily turned off by the GuyBot team. Try later |
| `stepUncertain` | Ask the user to check Discord. Do not repeat the step blindly |

- If you are told to slow down, wait the number of seconds given.
- If `propose_plan` ends without an answer, call `list_plans` first. The plan may
  already exist.
- After a failed step the later steps are skipped. Make a new plan only for what is
  missing, with real IDs for what was already created.
- After two failed attempts at the same step, stop and tell the user what blocks it.
