# Decisions

## Rendering and data

Next.js statically generates the English and Russian pages. CSS media queries
and grid implement the responsive frames. React hydrates the interactive
controls. There is no application server, database, external API, analytics or
service worker in the production artifact.

The calculator derives its result from the prototype's area base prices and
property and control adjustments. The test matrix compares every combination
with the raw USD bounds and deadlines from Figma.

## Static security

The build hashes the generated inline scripts and applies matching integrity
attributes to the initial framework chunks. The per-document CSP delegates
dynamic script loading to the trusted framework bootstrap. This enables a strict
policy while serving pre-rendered pages. Publish the HTML and its response
policies as one artifact.

The demo enquiry form has no submission URL and uses `method="dialog"`.
The header policy blocks form navigation. Browser memory holds field values
only while the dialog is open.
