# Accessibility Review Checklist

Use this checklist for the `accessibility-release-review` workflow. Mark each item as pass, fail, not applicable, or not verified. A static code review cannot prove behavior that requires a browser, screen reader, or visual inspection.

## Structure And Semantics

- [ ] The page has an appropriate primary heading and a logical heading order.
- [ ] Landmarks and navigation regions use semantic elements and useful labels where needed.
- [ ] Interactive behavior uses native links, buttons, form controls, or dialogs where appropriate.
- [ ] Tables, lists, and repeated content use semantics that match their structure.

## Keyboard And Focus

- [ ] Every interactive control is reachable and usable with the keyboard.
- [ ] Tab order follows the visual and task order without unexpected traps.
- [ ] Focus is visible and remains on a meaningful control after state changes.
- [ ] Keyboard activation works for controls, including Enter or Space as appropriate.
- [ ] Escape closes dismissible dialogs or menus when expected.
- [ ] Opening a dialog moves focus into it, and closing it returns focus sensibly.

## Names, Labels, And Alternatives

- [ ] Every input has an associated visible label or an intentional accessible name.
- [ ] Required fields and validation constraints are communicated clearly.
- [ ] Icon-only buttons have accessible labels and, when useful, tooltips.
- [ ] Images have meaningful alt text, or are marked decorative when appropriate.
- [ ] Link and button text describes the action or destination without relying on context alone.

## Feedback And Errors

- [ ] Loading, empty, success, and error states are distinct and understandable.
- [ ] Error messages identify what went wrong and how to recover.
- [ ] Dynamic status or result updates are exposed appropriately without stealing focus.
- [ ] Invalid fields can be identified by assistive technology and are not communicated only by color.

## Visual And Responsive Checks

- [ ] Text and controls remain readable at increased zoom and narrow widths.
- [ ] Visible focus indicators have enough contrast and are not clipped.
- [ ] Text, icons, borders, and controls do not rely on color alone to convey meaning.
- [ ] Content does not overlap, clip, or become unreachable when labels or errors grow.
- [ ] Contrast should be checked with an automated or manual tool when available; source inspection alone is insufficient.

## Release Evidence

- [ ] Relevant unit tests pass.
- [ ] Type-check and production build pass when configured.
- [ ] Browser keyboard and focus checks were performed, or their absence is reported.
- [ ] Screen-reader, contrast, zoom, and reduced-motion checks were performed when in scope, or their absence is reported.
- [ ] Findings include severity, affected location, user impact, and a focused next step.
