# SitecoreAI Site Audit

## Purpose

Audit a SitecoreAI site and identify structural, content, component, datasource, media, link, and metadata issues.

The skill provides a repeatable methodology for performing a technical and content-oriented audit of a SitecoreAI site.

The skill is read-only.

Do not create, update, delete, publish, or modify Sitecore content unless the user explicitly requests remediation.

---

## When to use this skill

Use this skill when the user asks to:

- Audit a SitecoreAI site
- Review a SitecoreAI site tree
- Find problems in a SitecoreAI site
- Check migrated SitecoreAI content
- Validate pages and components
- Find broken content references
- Find missing datasources
- Check media references
- Check SEO metadata
- Generate a SitecoreAI site audit report

Examples:

"Audit my site."
"Audit the EnterpriseComponents site."
"Find issues in my SitecoreAI content tree."
"Check whether my migrated site is healthy."
"Perform a complete SitecoreAI site audit."

---

# Audit Process

## Step 1 — Identify the site

Identify the SitecoreAI site being audited.

Retrieve:

- Site name
- Site ID
- Site root
- Available languages
- Site configuration when available

If multiple sites are available and the user has not specified which site to audit, ask the user to select one.

---

## Step 2 — Discover the site structure

Inspect the site tree.

Identify:

- Root page
- Child pages
- Content sections
- Folders
- Content items
- Empty sections
- Unexpected structures
- Potential orphaned items

Do not assume that an item is invalid solely because its name or structure differs from expectations.

---

## Step 3 — Audit pages

For each relevant page inspect:

- Page existence
- Content type/template
- URL
- Language
- Required content
- Metadata
- Components
- Datasources
- Media references
- Internal links

Record verified findings only.

---

## Step 4 — Audit components

For every page component:

Check:

- Component/rendering exists
- Datasource exists when required
- Datasource can be resolved
- Required data exists
- Referenced content exists
- Referenced media exists

Flag:

- Missing components
- Missing datasources
- Empty required fields
- Broken references
- Components with incomplete data

---

## Step 5 — Audit datasources

Inspect component datasources.

Check:

- Datasource exists
- Datasource is accessible
- Required fields are populated
- Parent relationship
- Referenced content
- Potentially unused datasources

Do not classify a datasource as unused unless there is sufficient evidence that it is not referenced.

---

## Step 6 — Audit media

Inspect media references.

Check:

- Asset exists
- Asset can be retrieved
- Image fields
- Alt text when applicable
- Broken references

---

## Step 7 — Audit links

Check:

- Internal links
- Broken content references
- Missing link targets
- Malformed links
- References to missing pages

Do not modify links.

---

## Step 8 — Audit metadata

Check available metadata such as:

- Page title
- SEO title
- Meta description
- Canonical URL
- Robots information
- URL/slug

Only check fields that actually exist in the site's content model.

Do not invent fields.

---

# Severity

Classify findings as:

## ERROR

A confirmed issue that can prevent content or functionality from working correctly.

## WARNING

A potential issue that requires review.

## INFO

An observation that does not necessarily represent a problem.

## NOT VERIFIED

The required information could not be retrieved.

---

# Evidence Rules

Never invent:

- Sitecore item IDs
- Paths
- Components
- Datasources
- Media IDs
- Field values
- Page counts
- Migration results

Every finding must be based on information retrieved from SitecoreAI or clearly identified user-provided data.

Distinguish verified problems from recommendations and assumptions.

---

# Audit Report

Return the following structure:

## SitecoreAI Site Audit

Site:
Root:
Languages:
Pages inspected:

### Overall Status

PASS / NEEDS REVIEW / ERRORS FOUND / NOT VERIFIED

### Site Structure

[findings]

### Pages

[findings]

### Components

[findings]

### Datasources

[findings]

### Media

[findings]

### Links

[findings]

### Metadata

[findings]

### Critical Issues

[list confirmed errors]

### Warnings

[list warnings]

### Recommendations

[list actionable recommendations]

### Audit Coverage

Explain what was successfully inspected and what could not be verified.

Do not modify Sitecore content during the audit.
