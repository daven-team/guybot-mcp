# Patterns

The shapes below are short. Check the current schema in `get_module_guide` first.

## Channel structure

```json
[
  { "key": "member", "operation": "role.create",
    "input": { "name": "Member", "color": 5763719, "hoist": true } },
  { "key": "info", "operation": "category.create", "input": { "name": "Information" } },
  { "key": "rules", "operation": "channel.create", "input": {
    "name": "rules", "type": "text", "categoryId": { "$ref": "info" },
    "topic": "Read this first", "access": { "template": "read_only" } } }
]
```

`type` is `text`, `voice`, `announcement` or `forum`. Voice channels take no topic.
Colors are decimal RGB numbers. Discord offers announcement and forum channels only
on Community servers, so use `text` if you are not sure.

## Welcome and goodbye

```json
{ "operation": "welcome.update", "input": { "patch": {
  "enabled": true,
  "channelId": "<channel ID>",
  "message": "Hi {user}, welcome to {server}!",
  "goodbye": { "enabled": true, "channelId": "<channel ID>", "message": "{username} left the server." }
} } }
```

For an image card, add `welcome.card.update` with `{ "enabled": true }`. Take other
variables from the guide.

## Tickets

Three steps: turn the module on, create the panel, publish it.

```json
[
  { "operation": "tickets.update", "input": { "patch": { "enabled": true } } },
  { "key": "support", "operation": "tickets.panel.create", "input": {
    "name": "Support", "style": "buttons", "channelId": "<channel ID>",
    "placeholder": null, "enabled": true, "position": 0,
    "payload": { "content": null, "embeds": [
      { "title": "Need help?", "description": "Press the button to open a ticket.", "color": 5793266 }
    ] },
    "options": [{
      "id": null, "label": "Help", "emoji": null, "buttonStyle": "primary",
      "description": null, "position": 0, "categoryId": "<category ID>",
      "overflowCategoryIds": [], "stateCategoryIds": {}, "mode": "channel",
      "namingTemplate": "ticket-{number}", "supportRoleIds": ["<staff role ID>"],
      "additionalRoleIds": [], "blacklistRoleIds": [], "bypassRoleIds": [],
      "permissionPreset": "standard", "permissionMatrix": null, "form": [],
      "maxOpenPerUser": 1, "maxOpenTotal": null, "cooldownSeconds": 0,
      "schedule": null, "escalatesToOptionId": null, "defaultPriority": "normal",
      "claimMode": "toggle", "claimReadonlyRest": false, "recycleChannels": false,
      "closeDm": true
    }]
  } },
  { "operation": "tickets.panel.publish", "input": { "panelId": { "$ref": "support" } } }
]
```

Each ticket type is one entry in `options`. Use one panel with several options, not
several panels. Ask which role answers tickets.

## Button roles

`roles.panel.create` posts the message at once, so do not add `roles.panel.publish`.
Role panels work when `selfServiceEnabled` is `true` in the `role` settings, which is
the default. If it is `false`, first add `roles.update` with
`{ "patch": { "selfServiceEnabled": true } }`. `enabled` is only for automatic roles.

```json
{ "operation": "roles.panel.create", "input": {
  "name": "Notifications", "channelId": "<channel ID>", "existingMessageId": null,
  "mechanism": "button", "mode": "toggle", "groupKey": null,
  "requiredRoleIds": [], "blockedRoleIds": [], "selfDestructSeconds": null,
  "dmOnReaction": false, "maxRolesPerUser": null,
  "payload": { "content": "Pick the notifications you want." },
  "options": [{
    "position": 0, "emoji": null, "label": "News", "description": null,
    "roleIds": ["<role ID>"], "action": "toggle", "cap": null,
    "temporarySeconds": null, "buttonStyle": "secondary"
  }]
} }
```

`mechanism` is `button`, `dropdown` or `reaction`. Roles with dangerous permissions
are refused.

For a role given to everyone on join, use `roles.update`:

```json
{ "operation": "roles.update", "input": { "patch": {
  "enabled": true,
  "autorole": { "immediate": { "enabled": true, "roleIds": ["<role ID>"] } }
} } }
```

Both `enabled` fields must be `true`. Check the outer one with `read_configuration`,
because `get_server_context` can show the `role` module as on while it is `false`.

## Automod

Read `automod_rules` first and reuse a fitting rule set. To delete invites but skip
moderators:

```json
[
  { "key": "links", "operation": "automod.ruleset.create", "input": { "name": "Links and invites" } },
  { "operation": "automod.rule.create", "input": {
    "rulesetId": { "$ref": "links" },
    "rule": {
      "name": "No invites", "enabled": true, "dryRun": false,
      "triggers": [{ "kind": "invites" }], "conditions": [],
      "actions": [{ "kind": "delete" }],
      "scope": { "affectedRoleIds": [], "ignoredRoleIds": ["<moderator role ID>"],
                 "affectedChannelIds": [], "ignoredChannelIds": [] }
    }
  } }
]
```

If the module is off, add `automod.update` with `{ "patch": { "enabled": true } }`.
A rule that warns, mutes, times out, kicks or bans must be saved with
`"enabled": false` or `"dryRun": true`. The user turns it on in the dashboard.

## Verification

Put these in one plan, in this order: the role, a `read_only` verification channel,
`security.update` with `patch.verification` (`enabled`, `roleId`, `channelId`), then
the `hidden_until_verified` channels. Saving enabled verification posts the message,
so do not add `security.verification.publish`. Tell the user that members who are
already on the server also need the role to see hidden channels.

## Logs

Use `logs.update` as in the plan example above. Event names look like
`message.delete`, `message.edit`, `member.join`, `member.leave`, `member.ban`,
`role.update`, `channel.delete`, `ticket.closed`. Turn on what staff will read. For a
quick start on a server without logs, `logs.setup` takes `{}`.

## Giveaways

Convert the end time to UTC with the server's time zone and repeat the local time to
the user. Create the draft, then publish it with a reference.

```json
[
  { "key": "nitro", "operation": "giveaway.create_draft", "input": {
    "prize": "Discord Nitro", "description": "One month of Nitro.",
    "channelId": "<channel ID>", "winnersCount": 1, "endsAt": "<ISO 8601 time in UTC>" } },
  { "operation": "giveaway.publish", "input": { "giveawayId": { "$ref": "nitro" } } }
]
```

The module must be on: `giveaways.update` with `{ "patch": { "enabled": true } }`.

## Levels

```json
[
  { "operation": "levels.update", "input": { "patch": {
    "enabled": true,
    "announcement": { "target": "channel", "channelId": "<channel ID>" } } } },
  { "operation": "levels.reward.add", "input": { "item": { "level": 10, "roleId": "<role ID>" } } }
]
```

## Automations

`automation.create` makes a draft from a trigger or a template. Its steps are added
with `automation.update`, which needs the real automation ID, so an automation with
your own steps takes two plans. Automations that punish, delete, send direct
messages, change the server or ping everyone are published by the user in the dashboard.
